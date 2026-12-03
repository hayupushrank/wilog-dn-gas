function getTabHeaders(tabKey) { return Object.values(CONFIG.COLUMNS[tabKey]); }

function setupDatabase() {
  const ss = getTargetSpreadsheet();
  Object.keys(CONFIG.TABS).forEach(tabKey => {
    const tabName = CONFIG.TABS[tabKey];
    const hRow = CONFIG.HEADER_ROWS[tabKey] || 1;
    const headers = getTabHeaders(tabKey);
    let sh = ss.getSheetByName(tabName);
    if (!sh) {
      sh = ss.insertSheet(tabName);
      sh.getRange(hRow, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');
      if (tabKey === 'SETTINGS') seedSettings(sh, hRow);
      if (tabKey === 'USERS') seedUsers(sh, hRow);
    }
  });
  if (CONFIG.ENABLE_AUTO_SEED) {
    seedRegions(false);
    seedSampleData(false);
  }
}

function seedSettings(sh, hRow) {
  const rows = [...CONFIG.DEFAULT_SETTINGS, ['default_items', JSON.stringify(CONFIG.DEFAULT_ITEMS)]];
  sh.getRange(hRow + 1, 1, rows.length, 2).setValues(rows);
}

function seedUsers(sh, hRow) {
  const rows = [
    ['admin', '1234', 'Admin WILOG', 'admin@wilog.co.id', '081200000001', 'ALL', 'ADMIN', 'TRUE'],
    ['wh_cikarang', '0000', 'Operator Cikarang', 'cikarang@wilog.co.id', '081200000002', 'WH KENARI AUCMA', 'USER', 'TRUE']
  ];
  sh.getRange(hRow + 1, 1, rows.length, rows[0].length).setValues(rows);
}

function seedSampleData(force, clientUser) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return { success: false, error: 'Server busy.' };
  try {
    if (clientUser) requireAdmin(clientUser);
    if (typeof SEED_DATA === 'undefined') return { success: false, error: 'SeedData.gs missing.' };
    const ss = getTargetSpreadsheet();
    const defaultItemsStr = JSON.stringify(CONFIG.DEFAULT_ITEMS);
    const defaultWh = CONFIG.DEFAULT_SETTINGS.find(s => s[0] === 'warehouse_title')[1];

    ['CREATE_DN', 'DN_CREATED'].forEach(tabKey => {
      const sh = ss.getSheetByName(CONFIG.TABS[tabKey]);
      if (!sh) return;
      const hRow = CONFIG.HEADER_ROWS[tabKey] || 1;
      const headers = getTabHeaders(tabKey);
      const itemsIdx = headers.indexOf('Items_JSON');
      const whIdx = headers.indexOf('WH_Origin');
      const rows = (SEED_DATA[tabKey] || []).map(r => {
        const obj = {};
        const map = tabKey === 'CREATE_DN'
          ? ['NO','Nama_Kopdes','Nik Kopdes','No_DO','PLANER','Partner','Plan_Pickup_Date','Mover','NO_Telp','NOPOL','Provinsi','Kota/Kabupaten','Kecamatan','Desa','Items_JSON']
          : ['NO','Date_Pickup','User','No_DN','No_DO','Planer','Partner','Plan_Pickup_Date','Mover','NO_Telp','NOPOL','Nama_Kopdes','Nik Kopdes','Provinsi','Kota/Kabupaten','Kecamatan','Desa','Items_JSON','Print_Status'];
        map.forEach((k, i) => { obj[k] = r[i] !== undefined ? r[i] : ''; });
        obj.WH_Origin = obj.WH_Origin || defaultWh;
        const out = headers.map(h => obj[h] !== undefined ? obj[h] : '');
        if (itemsIdx >= 0 && !out[itemsIdx]) out[itemsIdx] = defaultItemsStr;
        if (whIdx >= 0 && !out[whIdx]) out[whIdx] = defaultWh;
        return out;
      });
      if (rows.length && (force || sh.getLastRow() <= hRow)) {
        sh.getRange(hRow + 1, 1, rows.length, headers.length).setValues(rows);
      }
    });
    return { success: true, message: 'Sample data seeded.' };
  } catch (err) { return { success: false, error: err.message }; }
  finally { lock.releaseLock(); }
}

function getSheetRows(tabName) {
  const tabKey = Object.keys(CONFIG.TABS).find(k => CONFIG.TABS[k] === tabName);
  const hRow = tabKey ? CONFIG.HEADER_ROWS[tabKey] : 1;
  const sh = getTargetSpreadsheet().getSheetByName(tabName);
  if (!sh || sh.getLastRow() <= hRow) return [];
  const data = sh.getRange(hRow, 1, sh.getLastRow() - hRow + 1, sh.getLastColumn()).getValues();
  const headers = data[0].map(h => String(h).trim());
  const tz = Session.getScriptTimeZone();
  const defaultItemsStr = JSON.stringify(CONFIG.DEFAULT_ITEMS);

  return data.slice(1).filter(r => r.some(c => c !== '')).map((row, idx) => {
    const obj = { _row: hRow + idx + 1 };
    headers.forEach((h, i) => {
      let val = row[i];
      if (val instanceof Date) {
        val = (h === CONFIG.COLUMNS.CREATE_DN.planPickupDate)
          ? Utilities.formatDate(val, tz, 'yyyy-MM-dd')
          : Utilities.formatDate(val, tz, 'yyyy-MM-dd HH:mm');
      }
      obj[h] = val !== undefined && val !== null ? String(val) : '';
    });
    if ((tabKey === 'CREATE_DN' || tabKey === 'DN_CREATED') && !obj.Items_JSON) obj.Items_JSON = defaultItemsStr;
    return obj;
  });
}

function getSettingsMap() {
  const rows = getSheetRows(CONFIG.TABS.SETTINGS);
  const map = {};
  rows.forEach(r => { map[r[CONFIG.COLUMNS.SETTINGS.key]] = r[CONFIG.COLUMNS.SETTINGS.value]; });
  return map;
}