# Catatan proyek: Geological Globe (status sv36, 23 Des 2026; prediksi waktu tiba P dan S terpasang di seismogram; patch 37 STA/LTA aman di HP; patch 38 ambang II.KAPI dan patch 39 ambang AU.XMI sudah dibuat; tanda ambang belum terlihat di HP)

## Untuk AI yang melanjutkan
- Pengguna berbahasa Indonesia, bekerja di HP Android dengan Pydroid3 (tombol RUN). Teks di aplikasi: bahasa Inggris profesional dan ilmiah.
- Kerjakan hanya langkah yang diminta.
- JANGAN minta atau membaca HTML utuh (±49 MB pada status sebelum sv25; sekarang lebih besar). Pakai `geo_Map_svNN_ringkas.html` versi terbaru (±190 KB pada sv36, blok data dikosongkan; dibuat oleh `ringkas_html.py`, yang otomatis memilih geo_Map_svNN.html terbaru). Baca hanya bagian yang perlu (cari dengan penanda di bawah).
- Setiap perubahan = patch Python baru (patch 39 menghasilkan sv39), hanya pustaka bawaan, memakai `os.path.dirname(__file__)`, menolak dijalankan dua kali, dan menghentikan diri bila teks kait tidak ditemukan tepat satu kali.
- Uji patch pada file ringkas hanya memeriksa sintaks; tampilan data perlu dicek pengguna di HP.

## Rantai patch
sv7 → (patch 8: Deep Earth) → sv8 → (9: tampilan 3D) → sv9 → (10: ETOPO global) → sv10 → (11: saklar Data) → sv11 → (12: ubin BMNG 2 km) → sv12 → (13: ETOPO Indonesia) → sv13 → (14: latar ruang angkasa, penanda SV14-SPACE) → sv14 → (15: sesar aktif GEM, file patch_active_fault.py, penanda SV15-FAULTS) → sv15 → (16: 27 wilayah Slab2, file patch_slab2_semua.py, penanda SV16-SLAB) → sv16 → (17: konteks 3D slab, file patch_konteks_slab.py, penanda SV17-CTX) → sv17 → (18: toggle lapisan 3D slab, file patch_toggle_slab.py, penanda SV18-TOGGLE) → sv18 → (19: nyala tombol 3D slab, file patch_tombol_slab.py, penanda SV19-BTN) → sv19 → (20: mekanisme fokus Global CMT, file patch_gcmt.py, penanda SV20-GCMT) → sv20 → (21: ukuran dan ambang beachball, file patch_gcmt_ukuran.py, penanda SV21-GCMTSIZE) → sv21 → (22: mekanisme fokus di penampang subduksi, file patch_gcmt_penampang.py, penanda SV22-GCMTSEC) → sv22 → (23: vektor gerak lempeng, file patch_vektor_lempeng.py, penanda SV23-VEL) → sv23 → (24: ketukan vektor lebih mudah, file patch_ketuk_vektor.py, penanda SV24-TAP) → sv24 → (25: umur dasar samudra, file patch_umur_samudra.py, penanda SV25-AGE) → sv25 → (26: anomali magnetik EMAG2v3, file patch_magnetik.py, penanda SV26-MAG) → sv26 → (27: IGRF-14, file patch_igrf.py, penanda SV27-IGRF) → sv27 → (28: gravity disturbance, file patch_gravity.py, penanda SV28-GRAV) → sv28 → (29: perbaikan tampil panel, file patch_panel.py, penanda SV29-PANEL) → sv29 → (30: seismogram, file patch_seismogram.py, penanda SV30-SEIS) → sv30 → (31: hanya stasiun terbuka, file patch_stasiun_terbuka.py, penanda SV31-OPEN) → sv31 → (32: tampilan HUD, file patch_seismo_hud.py, penanda SV32-HUD) → sv32 → (33: perbaikan spektrogram dan keterangan, file patch_seismo_fix.py, penanda SV33-SPEC) → sv33 → (34: stasiun Raspberry Shake, file patch_raspberryshake.py, penanda SV34-AM) → sv34 → (35: prediksi P dan S, file patch_fase_PS.py, penanda SV35-PS) → sv35 → (36: tutup celah tabel dan daftar gempa terdekat, file patch_fase_cek.py, penanda SV36-FIX) → sv36 → (37: rasio STA/LTA, file patch_stalta.py, penanda SV37-STALTA) → sv37 → (38: tanda ambang KAPI, file patch_ambang.py, penanda SV38-THR) → sv38 → (39: ambang XMI, file patch_ambang_XMI.py, penanda SV39-XMI) → sv39

Masukan yang perlu disimpan: PREM_1s.csv, sum/sul_slab2 contours .in, ETOPO_2022 (stride 6) .nc, bmng_tiles.zip, ETOPO_2022_indonesia_60s.nc, folder slab2_data (27 berkas *_slab2_dep_*_contours.in, hasil unduh_slab2.py), gem_active_faults_harmonized.geojson (GEM Global Active Faults, (sumber blok gaf; CC BY-SA 4.0), folder gcmt_data (hasil unduh_gcmt.py: jan76_dec25.ndk.gz, berkas bulanan 2026, qcmt.ndk; sumber blok gcm), Itrf2020_Velocity_Estimator.html (sumber blok vel; wajib untuk patch 23), age.2020.1.GTS2012.6m.grd (EarthByte; (sumber blok agd; wajib untuk patch 25), emag2_025.tiff (sumber blok mgd; patch 26), igrf14coeffs.txt (sumber blok igd; patch 27), gravity_disturbance*.gdf (XGM2019e, sumber blok gvd; patch 28), all-station*.txt (daftar FDSN station; patch 30).

## Penanda blok skrip di HTML
| Penanda | Isi |
|---|---|
| (skrip utama) | globe ortografik: `draw`, `fwd`, `inv`, `coast`, `marble` (Blue Marble WebGL2), `pick_point`, `zoom` (k 1–40) |
| PLATES-PATCH | objek `PL`, lempeng PB2002 |
| SV-PATCH, SV3-LIVE, SV4-VOLC, SV7-TIME | objek `SV`: gempa, gunung api, data terbaru |
| SV8-DEEP | objek `DE`: PREM dan penampang subduksi |
| SV9-3D | objek `V3`: potongan bumi 3D dan slab 3D |
| SV10-TOPO | objek `TP`: elevasi global 0,1° |
| SV11-SWITCH | `window.CLEAN`: saklar lapisan data |
| SV12-HD | objek `HD`: 72 ubin citra 30° |
| SV13-TOPO-ID | objek `TD`: detail 1/60° 94–142°BT, 12°LS–8°LU |
| SV14-SPACE | latar ruang angkasa |
| SV17-CTX | objek `CX`; membungkus `drawSlab`: batas lempeng (PL.S), sesar (FA.f), gunung api (SV.v), label kedalaman kontur, bingkai lintang-bujur dan skala di bidang z=0; tombol `#cx17` |
| SV16-SLAB | daftar `SLN` (27 nama wilayah) dan pemilih wilayah `#slr` di 3D slab; `DE.slab` kini 27 wilayah (indeks 0 sum, 1 sul) |
| SV20-GCMT | objek `FM`: mekanisme fokus (tombol `#fmech`, panel `#gpl`, ketuk bola untuk detail); `fmBall` menggambar double couple terbaik dari sumbu T dan P |
| SV22-GCMTSEC | bola fokus di penampang `#cs` (dilihat dari samping, belahan jauh), `fmsBall`, `DE.hit`, `DE.sec`, `DE.fmz`; keterangan `#fmsn`, detail `#fmsi` |
| SV15-FAULTS | objek `FA`: sesar aktif GEM (tombol Faults, enam kelas, ketuk garis untuk detail) |
| SV23-VEL | objek `VL`: vektor lempeng (tombol `#vgnss`, `#vpmm`, `#vnnr`; panel `#vpl`, detail `#vinfo`); `vlPlate`, `vlModel`, `vlArrow` |
| SV24-TAP | perbaikan ketukan vektor (disisipkan ke dalam SV23-VEL) |
| SV25-AGE | objek `AG`: umur dasar samudra (tombol `#sfage`, panel `#agl`, legenda `#agc`, status `#ags`; `agLoad`, `agShow`; digambar lewat `AGD`) |
| SV26-MAG | objek `MG`: anomali magnetik kerak (tombol `#sfmag`, panel `#mgl`; digambar lewat `MGD`; saling eksklusif dengan Seafloor age) |
| SV27-IGRF | objek `IG`: garis isogonik dan D, I, F (tombol `#sfigrf`, panel `#igp`, penggeser `#igr`); `igAt`, `igField`, `igLines` |
| SV28-GRAV | objek `GV`: gravity disturbance (tombol `#sfgrav`, panel `#gvl`; digambar lewat `GVD`) |
| SV29-PANEL | `pnSync`: membungkus `plSetOn` agar panel lapisan mengikuti tombolnya |
| SV30-SEIS | objek `SG`: seismogram (tombol `#sfseis`, panel `#sgp`, pilihan `#sgs`, `#sgc`, `#sgm`; `sgLoad`, `sgPick`); segitiga stasiun di globe |
| SV31-OPEN | di dalam `sgLoad`: memakai lokasi (`s[5]`) dan kanal (`s[6]`) hasil pengecekan |
| SV32-HUD | objek `HU`: `huLoad`, `msDecode` (miniSEED, Steim1/2), `huFFT`, `huDraw` (kanvas `#sgv` di `#sgh`); gambar EarthScope jadi cadangan |
| SV33-SPEC | di `huDraw`: spektrogram merata-ratakan seluruh jendela tiap kolom |
| SV34-AM | di `huLoad`: stasiun AM memakai server Raspberry Shake, waktu akhir mundur 31 menit, tanpa gambar cadangan EarthScope |
| SV35-PS | tabel `TT` (ak135), objek `PS`, `ttAt`, `psDraw` (membungkus `huDraw`), teks `#sgq` |
| SV36-FIX | di dalam blok SV35-PS: pengisian celah `TT` dan fungsi `psNone` |
| SV37-STALTA | `slBiquad`, `slText`; dipanggil di baris daftar prediksi |
| SV38-THR | `slMark`; II.KAPI BHZ |
| SV39-XMI | di dalam blok SV38-THR: tabel ambang per stasiun (II.KAPI, AU.XMI) |

## Blok data (`script type="text/plain"`)
ne10 (pantai), bmng (citra dasar), plt (lempeng), sqd (gempa), vod (gunung api), prd (PREM), sld (slab), etp (ETOPO global), hd{baris}_{kolom} (ubin), etpid (ETOPO Indonesia), gaf (sesar aktif), gcm (mekanisme fokus), vel (stasiun GNSS, kutub lempeng, poligon), agd (umur dasar samudra), mgd (anomali magnetik), igd (koefisien IGRF-14, ±9 KB), gvd (gravitasi, ±386 KB)

## Pola penting
- Fitur baru membungkus fungsi lama: `const x=draw; draw=function(){x(); ...}` (juga untuk `pick_point`, `deep`, `svPanel`).
- Lapisan raster digambar di dalam `draw` sebelum garis lintang-bujur, lewat `HDD`, `TPD`, `TDD`.
- Cache di `M.c17` (CX) tetap ada setelah tombol dimatikan, jadi penggambaran harus memeriksa `CX.on`, bukan hanya keberadaan data.
- `deep()` asli (tampilan prem/sub) mematikan kelas `on` semua tombol di `#deep`, termasuk tombol tersembunyi. Tombol baru di panel ini harus disinkronkan ulang saat digambar (contoh: SV19-BTN di `drawSlab`).
- `plSetOn` menampilkan semua `.pn` saat keluar dari tab Plates. Panel lapisan BARU wajib ditambahkan ke daftar di `pnSync` (SV29).
- Seafloor age, Magnetic anomaly, dan Gravity disturbance saling eksklusif (raster penuh).
- Data referensi: tiap patch menambah bagian ke `<details id="ref">`.

## Mekanisme fokus (sv20–sv21)
- Data: 6.893 gempa Mw ≥ 6,0, 1 Jan 1976 – 18 Des 2026, sekitar 294 KB (gzip + base64). Posisi = centroid. Mw = 2/3 (log10 M0 − 16,1), M0 dalam dyn·cm. Solusi standar menggantikan solusi cepat.
- Ambang tampil (SV21): zoom < 2: Mw ≥ 8,0 (simbol 70%); 2 sampai < 4: ≥ 7,2 (85%); 4 sampai < 8: ≥ 6,5; ≥ 8: ≥ 6,0. Simbol bertumpuk: hanya Mw terbesar yang digambar.
- Jenis: naik (plunge T ≥ 50°), normal (plunge P ≥ 60°), geser (plunge N ≥ 60°), selain itu oblik.
- Tersembunyi saat saklar Data mati dan di tampilan 3D Deep Earth.
- Sudah dicek pengguna di HP (22 Des 2026): tampilan 1× dan 40× serta ketukan berjalan baik.
- Memperbarui data: jalankan unduh_gcmt.py, lalu bangun ulang dari sv19 dengan patch 20 dan 21 (sv20 dan sv21 lama dipindahkan dulu). Daftar bulan di kedua skrip hanya untuk 2026 dan file dasar berakhir Des 2025; sesuaikan bila katalog berganti. Patch 20 tidak bisa diterapkan di atas HTML yang sudah memuatnya.
- `ringkas_html.py` sudah mengosongkan blok `gcm` dan `vel` (terlihat pada file ringkas sv24).

## Penampang (sv22)
- Muncul bila tombol Focal mech. menyala; Deep Earth → Subduction section. Gempa Mw ≥ 6,0 dalam koridor ±w km; bertumpuk: terbesar didahulukan.
- Sudut di dalam bola sebenarnya, sedangkan penampang diregangkan vertikal.
- Patch 22 mengubah dua baris `drawSec` (batas kedalaman `zm` dan penyimpanan `DE.sec`).
- Bangun ulang dari sv19: patch 20, 21, 22 berurutan.
- Belum ada tangkapan layar sv22: bila sesi baru membahas penampang, minta tangkapan layar dulu.

## Vektor gerak lempeng (sv23–sv24)
- GNSS: 1.364 stasiun ITRF2020-u2025, kecepatan horizontal. Stasiun INA-CORS sengaja tidak dimasukkan (disaring oleh patch 23).
- Model: ITRF2020-PMM (jingga, termasuk origin rate bias) atau NNR-MORVEL56 (hijau), saling eksklusif. Lempeng tanpa kutub PMM digambar dengan MORVEL. NNR tidak bisa dibandingkan langsung dengan ITRF2020.
- Skala panah: 40 px = 50 mm/yr. Stasiun ditipiskan (jarak minimal 20 px).
- Tersembunyi saat saklar Data mati dan di tampilan 3D Deep Earth.
- sv24: panel `#vpl` tetap tampil di tab Plates, radius ketuk stasiun 14 → 30 px, nilai model tampil di popup globe.

## Umur dasar samudra (sv25)
- Sumber: Seton dkk. (2020), doi:10.1029/2020GC009214; grid age.2020.1.GTS2012.6m (skala waktu GTS2012), NetCDF-3 klasik, 3601 × 1801, 6 menit busur.
- Blok `agd`: 3600 × 1801 nilai 16-bit (kode = umur × 10 dibulatkan + 1; 0 = tanpa umur), selisih per baris, byte rendah lalu byte tinggi, gzip + base64. 3.188.320 sel samudra; umur tertua 338,7 Ma.
- Dimuat saat tombol Seafloor age pertama kali dinyalakan; butuh WebGL2 dan DecompressionStream.
- Gambar: tekstur WebGL2 di `draw`, sesudah detail ETOPO Indonesia (`TDD`). Legenda 0–280+ Ma. Ketuk globe: umur sampel 0,1° terdekat dan nama periode.
- Tersembunyi saat saklar Data mati. Patch 25 juga membuat tombol `#layers` bisa turun baris (flex-wrap).
- Patch 25 membaca geo_Map_sv24.html, menolak bila sv25 sudah ada, dan berkait pada baris `TDD`, `</body>`, `<details id="ref">`.
- `ringkas_html.py` sudah mengosongkan blok `agd` (terlihat pada file ringkas sv25).
- Belum ada tangkapan layar sv25 di sesi pencatatan: bila sesi baru membahas lapisan ini, minta tangkapan layar dulu.

## Anomali magnetik (sv26)
- EMAG2v3 0,25°, 1440 × 720, int16 nT; warna biru–merah ±200 nT, dihaluskan hanya untuk tampilan; nilai ketuk asli. Belum ada tangkapan layar di sesi pencatatan.

## IGRF-14 (sv27)
- Derajat 13, interpolasi linear antar-epok, penggeser 1900–2030 (langkah 0,5), WGS84 tinggi 0. Garis tiap 10° dari grid 2°, lat ±88°.
- Diverifikasi: cocok dengan pyIGRF; F minimum 2025 = 22.071 nT dan posisi kutub dip cocok dengan Beggan dkk. (2026), EPS 78:127.
- Referensi: DOI Zenodo 10.5281/zenodo.14218973 (sesuai makalah), sudah diterapkan pengguna.
- Kekurangan diketahui: label berdesakan dekat kutub selatan; pengguna menyatakan cukup.

## Gravity disturbance (sv28)
- XGM2019e_2159, max degree 360, grid 0,5° (720 × 361 simpul, mulai utara), WGS84, zero-tide, suku derajat nol disertakan.
- Dihitung pada tinggi topografi di darat (sampai 6.191 m) dan h = 0 di laut; label wajib "Gravity disturbance", bukan "anomaly".
- int16 = mGal × 10, selisih per baris, byte rendah lalu tinggi. Rentang −365,9 s.d. +523,1 mGal; warna jenuh ±75 mGal.
- Referensi: Zingerle dkk. (2020), J. Geodesy 94, 66; data doi:10.5880/ICGEM.2019.007.

## Seismogram (sv30–sv31)
- Plot diminta langsung dari EarthScope timeseriesplot: komponen vertikal, tanpa filter, waktu UTC, diperbarui tiap 3 menit.
- sv31: 8 dari 47 stasiun terbuka saat dicek (23 Des 2026): II.KAPI, AU.XMI, IU.DAV (BHZ); MS.BESC, MS.KAPK (EHZ); MS.UBIN, PS.KOR (BHZ); TM.SKLT (HHZ). Semua GE (17) dan MY (14) tertutup.
- GE Indonesia (bersama BMKG) terbatas: GEOFON menjawab 403; perlu izin tertulis BMKG dan token auth GEOFON.
- Memperbarui daftar: jalankan patch_stasiun_terbuka.py pada geo_Map_sv30.html (sv31 lama dipindahkan dulu).
- KAPI dan XMI sudah tampil di HP (sv30). Tampilan sv31 belum ada tangkapan layarnya.
- Pengguna: untuk sekarang cukup stasiun tersebut.

## Seismogram HUD (sv32–sv33)
- Data mentah dari EarthScope fdsnws-dataselect; skala nm/s dari sensitivitas fdsnws-station. Penyegaran hanya mengambil data baru.
- Atas: gelombang (rerata dibuang, tanpa filter). Bawah: spektrogram (FFT 256, 0 sampai Nyquist).
- sv32 tampil baik di HP (II.KAPI). Tangkapan layar terakhir (AU.XMI) tampil baik; pengguna puas.

## Raspberry Shake (sv34)
- Sumber: data.raspberryshake.org/fdsnws (miniSEED, data berumur ≥ 30 menit, CORS `*`), jaringan AM, doi:10.7914/SN/AM. Lisensi membatasi penyebaran ulang data.
- Cek stasiun: cek_raspberryshake.py (tidak mengubah HTML) → hasil_raspberryshake.txt.
- Cek 23 Des 2026, Jawa–Bali: 5 dari 46 berdata: R5FE5 (Yogyakarta), RE0F3 (Tangerang Selatan), R8D56 (Denpasar), RE3E5 dan RE8E8 (Bali timur). Semua EHZ.
- Belum beres: RE8E8 tampil dalam counts, bukan nm/s (sensitivitas tidak terbaca); pengguna belum melaporkan hasil Refresh.
- Banyak lonjakan kemungkinan gangguan sekitar (kendaraan, mesin, listrik).

## Prediksi P dan S (sv35–sv36)
- Model ak135; tabel diunduh patch 35 dari auspass.edu.au/research/ak135/ak135t.txt, waktu tempuh dihitung di skrip (kedalaman sumber 0–700 km, jarak 0–98°). Patch 36 mengisi celah tabel dengan interpolasi linear.
- Gempa: USGS FDSN event, M ≥ 3,5, dari 30 menit sebelum awal jendela.
- Saringan tampil (bukan ambang deteksi): jarak ≤ 10°: M ≥ 3,5; ≤ 30°: M ≥ 4,5; lebih jauh: M ≥ 5,5. Maksimum 6 gempa.
- Garis P kuning, S merah muda, waktu UTC. Garis prediksi bukan bukti deteksi.
- Bila tidak ada prediksi: tampil jumlah gempa dari USGS dan tiga yang terdekat (tanpa saringan di atas).
- Tangkapan layar sv36 (II.KAPI, 6 jam): pesan "No predicted arrivals" tampil benar, 4 gempa; yang terdekat M 5,2 pada 7.523 km (di bawah saringan M 5,5). Garis P/S belum terlihat di tangkapan layar.

## STA/LTA (patch 37)
- Masukan geo_Map_sv36.html, keluaran geo_Map_sv37.html, tanpa unduhan.
- Band-pass hanya untuk perhitungan: jarak ≤ 10°: 1–8 Hz; lebih jauh: 0,5–2 Hz.
- STA 1 detik, LTA 30 detik tepat sebelumnya; rasio maksimum dari P−10 s sampai P+20 s.
- Pembanding: median dan maksimum dari sampai 10 jendela 30 detik sebelumnya (tampil bila minimal 5).
- Tampil di panel Near real-time seismogram, di akhir baris tiap gempa pada daftar prediksi.
- Patch 37 sudah dijalankan pengguna: aman.

## Ambang STA/LTA
- Skrip kumpul_rasio_stalta.py (II.KAPI, butuh geo_Map_sv37.html): M ≥ 5 dari katalog tertanam (sqd), M 4,0–4,9 radius 10° dari USGS, waveform EarthScope. Setahun sampai 15 Des 2026. Keluaran rasio_stalta_KAPI.csv; dapat dilanjutkan bila terputus.
- Ambang = persentil 99 dari 200 jendela derau (masih kasar, ditentukan sekitar 2 nilai tertinggi).

| II.KAPI BHZ | Ambang | Gempa di atas ambang | Derau median / maks |
|---|---|---|---|
| ≤ 10°, 1–8 Hz | 11,0 | 28/50 | 3,0 / 23,6 |
| > 10°, 0,5–2 Hz | 7,6 | 42/50 | 3,9 / 8,4 |

- Gempa dekat: 300–600 km lolos 21/25; 600–1.112 km 7/25; M ≥ 5 lolos 5/5; M 4,0–4,4 12/28. Sampel tidak berisi gempa < 300 km.
- Patch 38: baris prediksi menulis "Above/Below threshold"; bukan vonis "terdeteksi".

| AU.XMI BHZ | Ambang | Gempa di atas ambang | Derau median / maks | Rasio gempa median |
|---|---|---|---|---|
| ≤ 10°, 1–8 Hz | 8,5 | 21/50 | 3,1 / 12,5 | 5,6 |
| > 10°, 0,5–2 Hz | 8,9 | 12/50 | 4,1 / 9,2 | 5,8 |

- Skrip XMI: kumpul_rasio_XMI.py, keluaran rasio_stalta_XMI.csv, cara sama dengan KAPI.
- XMI jauh lebih lemah untuk gempa jauh (KAPI 42/50); "Below threshold" tidak berarti gempanya tidak ada.
- Stasiun yang diinginkan ambangnya hanya KAPI dan XMI.
- Tangkapan layar AU.XMI (1 jam): panel normal; USGS 0 gempa M ≥ 3,5, jadi STA/LTA belum tampil.

## Berikutnya
- Belum ada ide lanjutan yang disepakati setelah sv36; tunggu pilihan pengguna.
- Jalankan patch 39 (bila belum), lalu cek tanda ambang di HP saat ada gempa yang lolos saringan. Acuan STA/LTA: Allen (1978), BSSA 68:1521–1532.
- Menambah stasiun belum perlu; bila nanti, utamakan pesisir selatan Jawa Tengah dan Timur.
- `ringkas_html.py` mengosongkan semua blok data secara otomatis (isi ≥ 200 karakter), jadi blok baru tidak perlu didaftarkan. Sudah dicek pada sv29 ringkas (±150 KB).
- Koreksi DOI IGRF (10.5281/zenodo.14218973) sudah diterapkan pengguna (dikonfirmasi 23 Des 2026).
