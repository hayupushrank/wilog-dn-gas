const SEED_DATA = {
  CREATE_DN: [
    [1, 'Koperasi Desa Darma Buana', 'kdkmp_darmabuana_belitangii', 'DO-261121-0047', 'HARIS', 'BNI', '2026-11-27', 'Rio', '83854177227', 'BE 9094 AU', 'Sumatera Selatan', 'Kab. Ogan Komering Ulu Timur', 'Belitang II', 'Darma Buana', ''],
    [2, 'Koperasi Desa Karang Manik', 'kdkmp_karangmanik_belitangii', 'DO-261121-0048', 'HARIS', 'BNI', '2026-11-27', 'Rio', '83854177227', 'BE 9094 AU', 'Sumatera Selatan', 'Kab. Ogan Komering Ulu Timur', 'Belitang II', 'Karang Manik', ''],
    [3, 'Koperasi Desa Karya Maju', 'kdkmp_karyamaju_belitangiii', 'DO-261121-0068', 'FIKRI', 'BNI', '2026-11-27', 'EDI', '82382212247', 'P 8420 UA', 'Sumatera Selatan', 'Kab. Ogan Komering Ulu Timur', 'Belitang III', 'Karya Maju', ''],
    [4, 'Koperasi Desa Kutosari', 'kdkmp_kutosari_belitangiii', 'DO-261121-0069', 'FIKRI', 'BNI', '2026-11-27', 'EDI', '82382212247', 'P 8420 UA', 'Sumatera Selatan', 'Kab. Ogan Komering Ulu Timur', 'Belitang III', 'Kutosari', ''],
    [5, 'Koperasi Desa Nusa Agung', 'kdkmp_nusaagung_belitangiii', 'DO-261121-0070', 'FIKRI', 'BNI', '2026-11-27', 'EDI', '82382212247', 'P 8420 UA', 'Sumatera Selatan', 'Kab. Ogan Komering Ulu Timur', 'Belitang III', 'Nusa Agung', ''],
    [6, 'Koperasi Desa Nusa Maju', 'kdkmp_nusamaju_belitangiii', 'DO-261121-0071', 'FIKRI', 'BNI', '2026-11-27', 'EDI', '82382212247', 'P 8420 UA', 'Sumatera Selatan', 'Kab. Ogan Komering Ulu Timur', 'Belitang III', 'Nusa Maju', ''],
    [7, 'Koperasi Desa Ajuen', 'kdkmp_ajuen_peukanbada', '', 'FIKRI', 'BNI', '2026-11-27', 'Rio', '83854177227', 'BE 9094 AU', 'Aceh', 'Aceh Besar', 'Peukan Bada', 'Ajuen', ''],
    [8, 'Koperasi Desa Alue Gintong', 'kdkmp_aluegintong_seulimeum', '', 'FIKRI', 'BNI', '2026-11-27', 'EDI', '82382212247', 'P 8420 UA', 'Aceh', 'Aceh Besar', 'Seulimeum', 'Alue Gintong', ''],
    [9, 'Koperasi Desa Alue Naga', 'kdkmp_aluenaga_syiahkuala', '', 'FIKRI', 'BNI', '2026-11-27', 'EDI', '82382212247', 'P 8420 UA', 'Aceh', 'Kota Banda Aceh', 'Syiah Kuala', 'Alue Naga', ''],
    [10, 'Koperasi Desa Ateuk Anggok', 'kdkmp_ateukanggok_baiturrahman', '', 'FIKRI', 'BNI', '2026-11-28', 'EDI', '82382212248', 'P 8420 UA', 'Aceh', 'Kota Banda Aceh', 'Baiturrahman', 'Ateuk Anggok', '']
  ],

  DN_CREATED: [
    [1, '2026-11-16 22:00', 'Santoro', 'WLO-AUCMA-WH-2026-11-16-16-0103', 'DO-261121-0047', 'Haris', 'BNI', '2026-11-27', 'Rio', '83854177227', 'BE 9094 AU', 'Koperasi Desa Darma Buana', 'kdkmp_darmabuana_belitangii', 'Sumatera Selatan', 'Kab. Ogan Komering Ulu Timur', 'Belitang II', 'Darma Buana', '', 1],
    [2, '2026-11-18 00:00', 'Sanji', 'WLO-AUCMA-WH-2026-11-18-17-0090', 'DO-261121-0048', 'Haris', 'BNI', '2026-11-27', 'Rio', '83854177227', 'BE 9094 AU', 'Koperasi Desa Karang Manik', 'kdkmp_karangmanik_belitangii', 'Sumatera Selatan', 'Kab. Ogan Komering Ulu Timur', 'Belitang II', 'Karang Manik', '', 1],
    [3, '2026-11-19 00:10', 'Santoro', 'WLO-AUCMA-WH-2026-11-19-18-0077', 'DO-261121-0068', 'Haris', 'BNI', '2026-11-27', 'EDI', '82382212247', 'P 8420 UA', 'Koperasi Desa Karya Maju', 'kdkmp_karyamaju_belitangiii', 'Sumatera Selatan', 'Kab. Ogan Komering Ulu Timur', 'Belitang III', 'Karya Maju', '', 1],
    [4, '2026-11-19 00:00', 'Sanji', 'WLO-AUCMA-WH-2026-11-19-18-0072', 'DO-261121-0069', 'Fikri', 'BNI', '2026-11-27', 'EDI', '82382212247', 'P 8420 UA', 'Koperasi Desa Kutosari', 'kdkmp_kutosari_belitangiii', 'Sumatera Selatan', 'Kab. Ogan Komering Ulu Timur', 'Belitang III', 'Kutosari', '', 1],
    [5, '2026-11-19 00:00', 'Sanji', 'WLO-AUCMA-WH-2026-11-19-18-0071', 'DO-261121-0070', 'Fikri', 'BNI', '2026-11-27', 'EDI', '82382212247', 'P 8420 UA', 'Koperasi Desa Nusa Agung', 'kdkmp_nusaagung_belitangiii', 'Sumatera Selatan', 'Kab. Ogan Komering Ulu Timur', 'Belitang III', 'Nusa Agung', '', 1],
    [6, '2026-11-19 00:00', 'Sanji', 'WLO-AUCMA-WH-2026-11-19-18-0076', 'DO-261121-0071', 'Fikri', 'BNI', '2026-11-27', 'EDI', '82382212247', 'P 8420 UA', 'Koperasi Desa Nusa Maju', 'kdkmp_nusamaju_belitangiii', 'Kalimantan Tengah', 'Kab. Barito Selatan', 'Dusun Selatan', 'Buntok Kota', '', 1]
  ]
};