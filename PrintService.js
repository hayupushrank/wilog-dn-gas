function buildNoDn(noDo, tz) {
  const cleanDo = String(noDo || '').trim();
  const datePart = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
  return `${CONFIG.DN_PREFIX}-${datePart}-${cleanDo.slice(-7)}`;
}

function canAccessWh(user, whOrigin) {
  if (user.role === 'ADMIN') return true;
  return String(user.whOrigin || '').trim().toLowerCase() === String(whOrigin || '').trim().toLowerCase();
}

function getPreviewPrintInfo(payload, clientUser) {
  try {
    const user = resolveUserRole(clientUser);
    if (!user) return { success: false, error: 'Unauthorized user.' };
    const cCreate = CONFIG.COLUMNS.CREATE_DN;
    const cDn = CONFIG.COLUMNS.DN_CREATED;
    const noDo = String(payload[cCreate.noDo] || payload[cDn.noDo] || '').trim();
    if (!noDo) return { success: false, error: 'Cannot print: No DO is blank.' };
    const whOrigin = String(payload[cCreate.whOrigin] || payload[cDn.whOrigin] || getSettingsMap().warehouse_title || '').trim();
    if (!canAccessWh(user, whOrigin)) return { success: false, error: 'Access denied for this warehouse.' };

    const tz = Session.getScriptTimeZone();
    const existing = getSheetRows(CONFIG.TABS.DN_CREATED).find(r => String(r[cDn.noDo]).trim() === noDo);
    const noDn = existing && String(existing[cDn.noDn] || '').trim() ? String(existing[cDn.noDn]).trim() : buildNoDn(noDo, tz);

    const record = Object.assign({}, payload);
    record[cDn.noDo] = noDo;
    record[cDn.whOrigin] = existing ? (existing[cDn.whOrigin] || whOrigin) : whOrigin;
    record[cDn.noDn] = noDn;
    record.No_DN = noDn;
    if (!record[cDn.itemsJson] && !record[cCreate.itemsJson]) {
      record[cDn.itemsJson] = getSettingsMap().default_items || JSON.stringify(CONFIG.DEFAULT_ITEMS);
    }
    return { success: true, record: record, printCount: existing ? parseInt(existing[cDn.printStatus] || '0', 10) : 0 };
  } catch (err) { return { success: false, error: err.message }; }
}

function processPrintAction(payload, clientUser) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return { success: false, error: 'Server busy. Try again.' };
  try {
    const user = resolveUserRole(clientUser);
    if (!user) return { success: false, error: 'Unauthorized user.' };
    const cCreate = CONFIG.COLUMNS.CREATE_DN;
    const cDn = CONFIG.COLUMNS.DN_CREATED;
    const noDo = String(payload[cCreate.noDo] || payload[cDn.noDo] || '').trim();
    if (!noDo) return { success: false, error: 'Cannot print: No DO is blank.' };
    const whOrigin = String(payload[cCreate.whOrigin] || payload[cDn.whOrigin] || getSettingsMap().warehouse_title || '').trim();
    if (!canAccessWh(user, whOrigin)) return { success: false, error: 'Access denied for this warehouse.' };

    const ss = getTargetSpreadsheet();
    const dnSheet = ss.getSheetByName(CONFIG.TABS.DN_CREATED);
    const headers = getTabHeaders('DN_CREATED');
    const existing = getSheetRows(CONFIG.TABS.DN_CREATED).find(r => String(r[cDn.noDo]).trim() === noDo);
    const tz = Session.getScriptTimeZone();
    const nowStr = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd HH:mm');

    if (existing) {
      const currentCount = parseInt(existing[cDn.printStatus] || '0', 10);
      if (currentCount >= 1 && (!payload.reason || !payload.reason.trim())) return { success: false, error: 'Reprint reason is required.' };
      const savedNoDn = String(existing[cDn.noDn] || '').trim() || buildNoDn(noDo, tz);
      const nextCount = currentCount + 1;
      const dnCol = headers.indexOf(cDn.noDn) + 1;
      const statusCol = headers.indexOf(cDn.printStatus) + 1;
      if (dnCol > 0 && !String(existing[cDn.noDn] || '').trim()) dnSheet.getRange(existing._row, dnCol).setValue(savedNoDn);
      if (statusCol > 0) dnSheet.getRange(existing._row, statusCol).setValue(nextCount);
      if (currentCount >= 1) {
        ss.getSheetByName(CONFIG.TABS.REPRINT_LOG).appendRow([nowStr, existing[cDn.whOrigin] || whOrigin, savedNoDn, noDo, user.name, nextCount - 1, payload.reason.trim()]);
      }
      existing[cDn.noDn] = savedNoDn; existing.No_DN = savedNoDn; existing[cDn.printStatus] = String(nextCount);
      return { success: true, record: existing };
    }

    const noDn = buildNoDn(noDo, tz);
    const itemsJson = payload[cCreate.itemsJson] || getSettingsMap().default_items || JSON.stringify(CONFIG.DEFAULT_ITEMS);
    const rowMap = {
      [cDn.no]: dnSheet.getLastRow(), [cDn.whOrigin]: whOrigin, [cDn.datePickup]: nowStr, [cDn.user]: user.name,
      [cDn.noDn]: noDn, [cDn.noDo]: noDo, [cDn.planer]: payload[cCreate.planer] || payload[cDn.planer] || '',
      [cDn.partner]: payload[cCreate.partner] || '', [cDn.planPickupDate]: payload[cCreate.planPickupDate] || '',
      [cDn.mover]: payload[cCreate.mover] || '', [cDn.noTelp]: payload[cCreate.noTelp] || '', [cDn.nopol]: payload[cCreate.nopol] || '',
      [cDn.namaKopdes]: payload[cCreate.namaKopdes] || '', [cDn.nikKopdes]: payload[cCreate.nikKopdes] || '',
      [cDn.provinsi]: payload[cCreate.provinsi] || '', [cDn.kota]: payload[cCreate.kota] || '',
      [cDn.kecamatan]: payload[cCreate.kecamatan] || '', [cDn.desa]: payload[cCreate.desa] || '',
      [cDn.itemsJson]: itemsJson, [cDn.printStatus]: 1
    };
    const newRow = headers.map(h => rowMap[h] !== undefined ? rowMap[h] : '');
    dnSheet.appendRow(newRow);
    const record = { No_DN: noDn };
    headers.forEach((h, i) => { if (h) record[h] = String(newRow[i]); });
    record[cDn.noDn] = noDn;
    return { success: true, record: record };
  } catch (err) { return { success: false, error: err.message }; }
  finally { lock.releaseLock(); }
}