function doGet(e) {
  setupDatabase();
  const tpl = HtmlService.createTemplateFromFile('Index');
  return tpl.evaluate()
    .setTitle('WILOG - AUCMA Delivery Note System')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function include(filename) { return HtmlService.createHtmlOutputFromFile(filename).getContent(); }

function getCachedRows(tabKey, user) {
  const cache = CacheService.getScriptCache();
  const key = 'rows_' + tabKey + '_' + (user.role === 'ADMIN' ? 'ALL' : String(user.whOrigin || '').trim());
  const hit = cache.get(key);
  if (hit) {
    try { return JSON.parse(hit); } catch (e) {}
  }
  const tabName = CONFIG.TABS[tabKey];
  const rows = filterByWhAccess(getSheetRows(tabName), user, tabKey);
  const serialized = JSON.stringify(rows);
  if (serialized.length < 95000) {
    try { cache.put(key, serialized, 180); } catch (e) {}
  }
  return rows;
}

function getSyncMeta(clientUser, includeConfig) {
  try {
    const user = resolveUserRole(clientUser);
    if (!user) return { success: false, error: 'Invalid username or PIN.' };
    const steps = ['CREATE_DN', 'DN_CREATED', 'REPRINT_LOG'];
    if (includeConfig) {
      steps.push('SETTINGS');
      if (user.role === 'ADMIN') steps.push('USERS');
    }
    const initialLimit = 200;
    const initial = {};
    steps.forEach(step => {
      if (step === 'SETTINGS') { initial[step] = { settings: getSettingsMap() }; return; }
      if (step === 'USERS') { initial[step] = { users: user.role === 'ADMIN' ? getSheetRows(CONFIG.TABS.USERS) : [] }; return; }
      const rows = getCachedRows(step, user);
      const slice = rows.slice(0, initialLimit).map(r => { r._hash = computeRowHash(r); return r; });
      initial[step] = { upserts: slice, deletedRows: [], total: rows.length };
    });
    return { success: true, user: user, steps: steps, initial: initial, chunkSize: 5000 };
  } catch (err) { return { success: false, error: err.message }; }
}

function computeRowHash(obj) {
  const copy = Object.assign({}, obj);
  delete copy._row;
  const digest = Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, JSON.stringify(copy));
  return digest.map(b => ('0' + (b & 0xFF).toString(16)).slice(-2)).join('');
}

function filterByWhAccess(rows, user, tabKey) {
  if (user.role === 'ADMIN') return rows;
  const whCol = CONFIG.COLUMNS[tabKey] && CONFIG.COLUMNS[tabKey].whOrigin;
  if (!whCol) return rows;
  const uWh = String(user.whOrigin || '').trim().toLowerCase();
  return rows.filter(r => String(r[whCol] || '').trim().toLowerCase() === uWh);
}

function getSyncChunk(stepKey, offset, limit, knownMap, isLastChunk, clientUser) {
  try {
    const user = resolveUserRole(clientUser);
    if (!user) return { success: false, error: 'Invalid username or PIN.' };
    const rows = getCachedRows(stepKey, user);
    const known = knownMap || {};
    const start = Math.max(0, Number(offset || 0));
    const end = Math.min(rows.length, start + Number(limit || 5000));
    const upserts = [];
    for (let i = start; i < end; i++) {
      const r = rows[i];
      const h = computeRowHash(r);
      r._hash = h;
      if (known[String(r._row)] !== h) upserts.push(r);
    }
    const activeRowKeys = {};
    if (isLastChunk) rows.forEach(r => { activeRowKeys[String(r._row)] = true; });
    const deletedRows = isLastChunk ? Object.keys(known).filter(k => !activeRowKeys[k]).map(Number) : [];
    return { success: true, step: stepKey, upserts: upserts, deletedRows: deletedRows, total: rows.length };
  } catch (err) { return { success: false, error: err.message }; }
}

function resolveUserRole(clientUser) {
  const uCols = CONFIG.COLUMNS.USERS;
  const users = getSheetRows(CONFIG.TABS.USERS).filter(u => String(u[uCols.active]).toUpperCase() === 'TRUE');
  const uname = (clientUser && clientUser.username ? String(clientUser.username) : '').trim().toLowerCase();
  const pin = (clientUser && clientUser.pin ? String(clientUser.pin) : '').trim();
  if (!uname || !pin) return null;
  const found = users.find(u =>
    String(u[uCols.username] || '').trim().toLowerCase() === uname &&
    String(u[uCols.pin] || '').trim() === pin
  );
  if (!found) return null;
  return {
    username: found[uCols.username], name: found[uCols.name],
    email: found[uCols.email] || '', phone: found[uCols.phone] || '',
    whOrigin: found[uCols.whOrigin] || '', role: String(found[uCols.role] || 'USER').toUpperCase()
  };
}