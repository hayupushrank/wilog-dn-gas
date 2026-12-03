function requireAdmin(clientUser) {
  const user = resolveUserRole(clientUser);
  if (!user || user.role !== 'ADMIN') throw new Error('Admin privileges required.');
  return user;
}

function saveCreateDnRow(rowObj, clientUser) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return { success: false, error: 'Server busy.' };
  try {
    requireAdmin(clientUser);
    const sh = getTargetSpreadsheet().getSheetByName(CONFIG.TABS.CREATE_DN);
    const hRow = CONFIG.HEADER_ROWS.CREATE_DN;
    const headers = getTabHeaders('CREATE_DN');
    const cCreate = CONFIG.COLUMNS.CREATE_DN;
    if (!rowObj[cCreate.itemsJson]) rowObj[cCreate.itemsJson] = getSettingsMap().default_items || JSON.stringify(CONFIG.DEFAULT_ITEMS);
    if (!rowObj[cCreate.whOrigin]) rowObj[cCreate.whOrigin] = getSettingsMap().warehouse_title || '';

    if (rowObj._row) {
      const vals = headers.map(h => rowObj[h] !== undefined ? rowObj[h] : '');
      sh.getRange(Number(rowObj._row), 1, 1, headers.length).setValues([vals]);
    } else {
      rowObj[cCreate.no] = sh.getLastRow() - hRow + 1;
      const vals = headers.map(h => rowObj[h] !== undefined ? rowObj[h] : '');
      sh.appendRow(vals);
    }
    return { success: true, message: 'Order saved.' };
  } catch (err) { return { success: false, error: err.message }; }
  finally { lock.releaseLock(); }
}

function deleteRowBySheet(sheetName, rowIndex, clientUser) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return { success: false, error: 'Server busy.' };
  try {
    requireAdmin(clientUser);
    if (![CONFIG.TABS.CREATE_DN, CONFIG.TABS.DN_CREATED].includes(sheetName)) throw new Error('Invalid sheet.');
    getTargetSpreadsheet().getSheetByName(sheetName).deleteRow(Number(rowIndex));
    return { success: true, message: 'Record deleted.' };
  } catch (err) { return { success: false, error: err.message }; }
  finally { lock.releaseLock(); }
}

function saveSettingsAndUsers(settingsObj, usersList, clientUser) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return { success: false, error: 'Server busy.' };
  try {
    requireAdmin(clientUser);
    const ss = getTargetSpreadsheet();
    const setSh = ss.getSheetByName(CONFIG.TABS.SETTINGS);
    const entries = Object.entries(settingsObj);
    setSh.clearContents();
    setSh.getRange(1, 1, 1, 2).setValues([getTabHeaders('SETTINGS')]).setFontWeight('bold');
    if (entries.length) setSh.getRange(2, 1, entries.length, 2).setValues(entries);

    if (Array.isArray(usersList)) {
      const uSh = ss.getSheetByName(CONFIG.TABS.USERS);
      const uCols = CONFIG.COLUMNS.USERS;
      uSh.clearContents();
      uSh.getRange(1, 1, 1, 8).setValues([getTabHeaders('USERS')]).setFontWeight('bold');
      const rows = usersList.map(u => [u[uCols.username], u[uCols.pin], u[uCols.name], u[uCols.email], u[uCols.phone], u[uCols.whOrigin], u[uCols.role], u[uCols.active]]);
      if (rows.length) uSh.getRange(2, 1, rows.length, 8).setValues(rows);
    }
    return { success: true, message: 'Settings updated.' };
  } catch (err) { return { success: false, error: err.message }; }
  finally { lock.releaseLock(); }
}