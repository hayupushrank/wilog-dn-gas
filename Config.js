const CONFIG = {
  SHEET_ID: '1_U83zh9zudId1laCyikMzNM12oYM2tCFanDRecB7BJw',
  ENABLE_AUTO_SEED: true,

  TABS: {
    CREATE_DN: 'CREATE DN',
    DN_CREATED: 'DN CREATED',
    REPRINT_LOG: 'REPRINT_LOG',
    REGIONS: 'REGIONS',
    SETTINGS: 'SETTINGS',
    USERS: 'USERS'
  },

  HEADER_ROWS: {
    CREATE_DN: 1, DN_CREATED: 1, REPRINT_LOG: 1,
    REGIONS: 1, SETTINGS: 1, USERS: 1
  },

  COLUMNS: {
    CREATE_DN: {
      no: 'NO', whOrigin: 'WH_Origin', namaKopdes: 'Nama_Kopdes', nikKopdes: 'Nik Kopdes',
      noDo: 'No_DO', planer: 'PLANER', partner: 'Partner', planPickupDate: 'Plan_Pickup_Date',
      mover: 'Mover', noTelp: 'NO_Telp', nopol: 'NOPOL', provinsi: 'Provinsi',
      kota: 'Kota/Kabupaten', kecamatan: 'Kecamatan', desa: 'Desa', itemsJson: 'Items_JSON'
    },
    DN_CREATED: {
      no: 'NO', whOrigin: 'WH_Origin', datePickup: 'Date_Pickup', user: 'User',
      noDn: 'No_DN', noDo: 'No_DO', planer: 'Planer', partner: 'Partner',
      planPickupDate: 'Plan_Pickup_Date', mover: 'Mover', noTelp: 'NO_Telp', nopol: 'NOPOL',
      namaKopdes: 'Nama_Kopdes', nikKopdes: 'Nik Kopdes', provinsi: 'Provinsi',
      kota: 'Kota/Kabupaten', kecamatan: 'Kecamatan', desa: 'Desa',
      itemsJson: 'Items_JSON', printStatus: 'Print_Status'
    },
    REPRINT_LOG: {
      timestamp: 'Timestamp', whOrigin: 'WH_Origin', noDn: 'No_DN', noDo: 'No_DO',
      user: 'User', reprintCount: 'Reprint_Count', reason: 'Reason'
    },
    REGIONS: {
      provinsi: 'Provinsi', kota: 'Kota/Kabupaten',
      kecamatan: 'Kecamatan', desa: 'Desa'
    },
    SETTINGS: { key: 'Key', value: 'Value' },
    USERS: {
      username: 'Username', pin: 'PIN', name: 'Name', email: 'Email',
      phone: 'Phone', whOrigin: 'WH_Origin', role: 'Role', active: 'Active'
    }
  },

  DN_PREFIX: 'WLO-AUCMA-WH',
  DEFAULT_ITEMS: [
    { name: 'AUCMA SD-616AIC', qty: 2 },
    { name: 'AUCMA SC-469AI', qty: 2 }
  ],
  DEFAULT_SETTINGS: [
    ['paper_size', 'A4 portrait'], ['color_aucma', '#dc2626'],
    ['color_logistic', '#2563eb'], ['color_inventory', '#16a34a'],
    ['company_name', 'PT. WIBOWO LINTAS LOGISTIK'], ['warehouse_title', 'WH KENARI AUCMA'],
    ['warehouse_loc', 'Kota Cikarang, Kab. Bekasi, Jawa Barat'],
    ['warehouse_addr', 'Jl. Kenari, Cicau, Kec. Cikarang Pusat, Kabupaten Bekasi, Jawa Barat 17530'],
    ['warehouse_short', 'WILOG - Cikarang Warehouse'],
    ['customer_default', 'PT AGRINAS PANGAN NUSANTARA (PERSERO)']
  ]
};

function getTargetSpreadsheet() { return SpreadsheetApp.openById(CONFIG.SHEET_ID); }