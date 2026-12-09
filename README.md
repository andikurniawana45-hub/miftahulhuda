# Pondok Pesantren International Al-Hikmah — Struktur File Terpisah (v12)

Pembaruan utama pada **v12**:
- Menambahkan penyimpanan cadangan lokal ke `localStorage` untuk jadwal sholat harian (`alhikmah_kab_semarang_prayer_v12_YYYY-MM-DD`) dan *offset* waktu (`alhikmah_kab_semarang_clock_offset_v12`).
- Menambahkan perluasan tabel *fallback* tahun berikutnya (`KAB_SEMARANG_2027_FALLBACK`, 1 Januari – 31 Desember 2027) serta pemetaan tanggal otomatis jika memasuki tahun sesudahnya saat koneksi API sedang tidak tersedia.
