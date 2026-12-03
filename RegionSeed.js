const REGION_ROWS = [
  ['Aceh', 'Kota Banda Aceh', 'Syiah Kuala', 'Alue Naga'],
  ['Aceh', 'Kota Banda Aceh', 'Baiturrahman', 'Ateuk Anggok'],
  ['Aceh', 'Aceh Besar', 'Peukan Bada', 'Ajuen'],
  ['Aceh', 'Aceh Besar', 'Seulimeum', 'Alue Gintong'],
  ['Sumatera Utara', 'Kota Medan', 'Medan Kota', 'Pasar Merah'],
  ['Sumatera Utara', 'Kab. Deli Serdang', 'Percut Sei Tuan', 'Kenangan'],
  ['Sumatera Barat', 'Kota Padang', 'Padang Timur', 'Jati'],
  ['Riau', 'Kota Pekanbaru', 'Tampan', 'Simpang Baru'],
  ['Kepulauan Riau', 'Kota Batam', 'Batam Kota', 'Baloi Permai'],
  ['Jambi', 'Kota Jambi', 'Telanaipura', 'Telanaipura'],
  ['Sumatera Selatan', 'Kota Palembang', 'Ilir Timur I', 'Bukit Kecil'],
  ['Sumatera Selatan', 'Kab. Ogan Komering Ulu Timur', 'Belitang II', 'Darma Buana'],
  ['Sumatera Selatan', 'Kab. Ogan Komering Ulu Timur', 'Belitang II', 'Karang Manik'],
  ['Sumatera Selatan', 'Kab. Ogan Komering Ulu Timur', 'Belitang III', 'Karya Maju'],
  ['Sumatera Selatan', 'Kab. Ogan Komering Ulu Timur', 'Belitang III', 'Kutosari'],
  ['Sumatera Selatan', 'Kab. Ogan Komering Ulu Timur', 'Belitang III', 'Nusa Agung'],
  ['Sumatera Selatan', 'Kab. Ogan Komering Ulu Timur', 'Belitang III', 'Nusa Maju'],
  ['Bengkulu', 'Kota Bengkulu', 'Ratu Agung', 'Kebun Kenanga'],
  ['Lampung', 'Kota Bandar Lampung', 'Sukarame', 'Sukarame'],
  ['Kepulauan Bangka Belitung', 'Kota Pangkalpinang', 'Bukit Intan', 'Air Itam'],
  ['DKI Jakarta', 'Kota Jakarta Pusat', 'Menteng', 'Menteng'],
  ['DKI Jakarta', 'Kota Jakarta Selatan', 'Kebayoran Baru', 'Senayan'],
  ['Jawa Barat', 'Kab. Bekasi', 'Cikarang Pusat', 'Cicau'],
  ['Jawa Barat', 'Kota Bandung', 'Bandung Wetan', 'Cihapit'],
  ['Banten', 'Kota Serang', 'Cipocok Jaya', 'Taman Baru'],
  ['Banten', 'Kota Serang', 'Taktakan', 'Drangong'],
  ['Jawa Tengah', 'Kota Semarang', 'Semarang Tengah', 'Pekunden'],
  ['DI Yogyakarta', 'Kota Yogyakarta', 'Danurejan', 'Tegalpanggung'],
  ['Jawa Timur', 'Kota Surabaya', 'Gubeng', 'Airlangga'],
  ['Bali', 'Kota Denpasar', 'Denpasar Selatan', 'Sanur'],
  ['Nusa Tenggara Barat', 'Kota Mataram', 'Cakranegara', 'Cakranegara Barat'],
  ['Nusa Tenggara Timur', 'Kota Kupang', 'Oebobo', 'Oebobo'],
  ['Kalimantan Barat', 'Kota Pontianak', 'Pontianak Kota', 'Darussalam'],
  ['Kalimantan Tengah', 'Kab. Barito Selatan', 'Dusun Selatan', 'Buntok Kota'],
  ['Kalimantan Tengah', 'Kota Palangka Raya', 'Jekan Raya', 'Palangka'],
  ['Kalimantan Selatan', 'Kota Banjarbaru', 'Banjarbaru Utara', 'Komet'],
  ['Kalimantan Timur', 'Kota Samarinda', 'Samarinda Ulu', 'Air Hitam'],
  ['Kalimantan Utara', 'Kota Tarakan', 'Tarakan Tengah', 'Sebengkok'],
  ['Sulawesi Utara', 'Kota Manado', 'Sario', 'Sario'],
  ['Sulawesi Tengah', 'Kota Palu', 'Palu Timur', 'Besusu Barat'],
  ['Sulawesi Selatan', 'Kota Makassar', 'Panakkukang', 'Masale'],
  ['Sulawesi Tenggara', 'Kota Kendari', 'Mandonga', 'Wua-Wua'],
  ['Gorontalo', 'Kota Gorontalo', 'Kota Selatan', 'Limba B'],
  ['Sulawesi Barat', 'Kab. Mamuju', 'Simboro', 'Rangass'],
  ['Maluku', 'Kota Ambon', 'Sirimau', 'Honipopu'],
  ['Maluku Utara', 'Kota Ternate', 'Ternate Tengah', 'Santiong'],
  ['Papua', 'Kota Jayapura', 'Jayapura Selatan', 'Entrop'],
  ['Papua Barat', 'Kab. Manokwari', 'Manokwari Barat', 'Sanggeng'],
  ['Papua Selatan', 'Kab. Merauke', 'Merauke', 'Maro'],
  ['Papua Tengah', 'Kab. Nabire', 'Nabire', 'Karang Mulia'],
  ['Papua Pegunungan', 'Kab. Jayawijaya', 'Wamena', 'Wamena Kota'],
  ['Papua Barat Daya', 'Kota Sorong', 'Sorong Timur', 'Klawuyuk']
];

function seedRegions(force, clientUser) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return { success: false, error: 'Server busy.' };
  try {
    if (clientUser) requireAdmin(clientUser);
    const sh = getTargetSpreadsheet().getSheetByName(CONFIG.TABS.REGIONS);
    if (!sh) return { success: false, error: 'REGIONS sheet missing.' };
    const hRow = CONFIG.HEADER_ROWS.REGIONS || 1;
    const headers = getTabHeaders('REGIONS');
    if (!force && sh.getLastRow() > hRow) return { success: true, message: 'Regions already seeded.' };
    if (force && sh.getLastRow() > hRow) {
      sh.getRange(hRow + 1, 1, sh.getLastRow() - hRow, headers.length).clearContent();
    }
    sh.getRange(hRow + 1, 1, REGION_ROWS.length, headers.length).setValues(REGION_ROWS);
    return { success: true, message: 'Regions seeded (' + REGION_ROWS.length + ' rows).' };
  } catch (err) {
    return { success: false, error: err.message };
  } finally {
    lock.releaseLock();
  }
}