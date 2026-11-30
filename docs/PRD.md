# Product Requirements Document (PRD)
## Personal Portfolio — Yuda Pebrian

**Status:** Draft 0.1  
**Platform target:** Website responsif, desktop dan mobile  
**Deployment yang direncanakan:** Vercel  
**Nama/brand opsional:** YP Labs (gunakan sebagai identitas personal/portfolio bila memang ingin ditampilkan)

## 1. Latar belakang
Portofolio ini menjadi pusat informasi profesional Yuda Pebrian untuk mendukung lamaran kerja dan kesempatan magang/entry-level. Fokus utamanya adalah broadcast support, livestream operations, multimedia/video editing, serta kemampuan teknis dari pendidikan Teknik Informatika.

Portofolio harus menunjukkan bukti konkret, bukan hanya daftar keterampilan. Karena itu, pengalaman livestream OBS, kanal YouTube, video TikTok, akun Instagram, dokumentasi PKM, dan proyek IoT perlu ditampilkan sebagai bukti visual dengan keterangan yang jujur.

## 2. Tujuan produk
1. Memperkenalkan profil, pendidikan, minat karier, dan kompetensi.
2. Menunjukkan bukti praktik livestream dan pemahaman alur operasional OBS.
3. Menunjukkan contoh hasil editing video/konten.
4. Menampilkan proyek akademik dan teknis secara ringkas namun dapat diverifikasi.
5. Memudahkan recruiter mengakses CV dan menghubungi pemilik portofolio.
6. Menyajikan profil yang relevan untuk posisi broadcast support, livestream operator, multimedia operator, video editor junior, dan peran teknis entry-level.

## 3. Target pengguna
- Recruiter dan HR perusahaan media/broadcast.
- Tim produksi, studio, livestream, dan multimedia.
- Perekrut posisi IT support/technical support entry-level.
- Dosen, mitra kegiatan, dan pihak yang ingin melihat proyek akademik.

## 4. Positioning dan pesan utama
**Positioning:** Lulusan Teknik Informatika yang memiliki ketertarikan dan pengalaman praktik mandiri di bidang livestreaming dan editing konten, serta mampu menggabungkan pemahaman teknis dengan kebutuhan operasional media.

**Pesan utama:** “Technical-minded media and livestream enthusiast.”

Hindari menyebut diri sebagai profesional berpengalaman atau mengklaim jam terbang komersial yang belum dapat dibuktikan. Pengalaman OBS yang dilakukan secara mandiri harus diberi label “praktik/proyek mandiri”.

## 5. Ruang lingkup halaman
### P0 — wajib untuk versi pertama
- Beranda / Hero: nama, headline, ringkasan, CTA Lihat Portofolio dan Unduh CV.
- Tentang Saya: latar pendidikan dan arah karier.
- Keahlian: Broadcast & Livestream, Video Editing, Technical/IT.
- Portofolio: kartu proyek dengan detail, gambar, peran, tools, dan tautan.
- Bukti Media: galeri screenshot YouTube Live, OBS, TikTok/video, Instagram.
- Pendidikan dan kegiatan: pendidikan serta PKM.
- Kontak dan tautan sosial.
- Responsive layout dan metadata dasar.

### P1 — setelah konten utama lengkap
- Detail proyek dalam modal/halaman tersendiri.
- Galeri lightbox untuk memperbesar screenshot.
- Bahasa Indonesia/Inggris.
- Animasi ringan saat scroll.
- Tombol unduh CV versi PDF.

### Di luar ruang lingkup awal
- Dashboard admin/CMS.
- Login pengguna.
- Blog dinamis.
- Backend database.
- Klaim statistik audiens atau performa yang tidak memiliki bukti.

## 6. Struktur navigasi
Beranda | Tentang | Keahlian | Portofolio | Pendidikan & Kegiatan | Kontak

## 7. Kebutuhan fungsional
- Pengunjung dapat berpindah ke setiap bagian melalui navigasi.
- Pengunjung dapat membuka tautan YouTube, TikTok, Instagram, dan LinkedIn (jika disediakan).
- Pengunjung dapat melihat screenshot dalam ukuran lebih besar.
- Pengunjung dapat mengunduh CV.
- Setiap proyek memiliki deskripsi, kontribusi pribadi, tools, status, dan bukti.
- Tautan eksternal dibuka dengan aman di tab baru.
- Website dapat digunakan pada layar ponsel.

## 8. Kebutuhan non-fungsional
- Mobile-first dan responsif.
- Gambar dikompresi ke WebP/AVIF bila memungkinkan.
- Kontras teks memadai dan ukuran font terbaca.
- Navigasi keyboard dasar dan alt text untuk gambar.
- Tidak menampilkan data pribadi sensitif pada screenshot.
- Waktu muat ringan; hindari animasi berat dan video autoplay.
- SEO dasar: title, description, Open Graph, favicon.

## 9. Kandidat konten portofolio
1. **Livestreaming dengan OBS — praktik mandiri**  
   Bukti: halaman YouTube Live/Streams, screenshot OBS, screenshot halaman siaran atau rekaman yang masih tersedia. Cantumkan bahwa siaran terakhir yang diketahui sekitar empat tahun lalu; jangan menyamarkan rentang waktu tersebut.
2. **Video Editing & Short-form Content**  
   Bukti: akun TikTok `@aduyy_03`, tautan video pilihan, screenshot grid/hasil edit. Konten yang disebutkan dibuat sekitar 2020–2021; konfirmasi tanggal dan kepemilikan sebelum dipublikasikan.
3. **PKM — Pemanfaatan AI**  
   Bukti dan detail belum lengkap. Konfirmasi judul resmi, tahun, skema, institusi/tim, peran pribadi, metode, luaran, dan status.
4. **IoT Air Quality Monitoring**  
   Sistem pemantauan kualitas udara berbasis ESP32, sensor, Firebase, dan dashboard web sebagai proyek tugas akhir. Jelaskan kontribusi yang benar-benar dikerjakan dan tampilkan diagram/screenshot yang tidak mengandung kredensial.
5. **Praktik teknis tambahan**  
   Perakitan/perawatan PC dan pengalaman menggunakan perangkat produksi cetak/DTF dapat dimasukkan jika relevan, dengan bukti dan deskripsi yang proporsional.

## 10. Kriteria penerimaan
- Semua bagian P0 tersedia dan berfungsi.
- Semua tautan telah diuji.
- Tidak ada placeholder atau klaim yang belum diverifikasi di versi publik.
- Semua gambar memiliki izin/merupakan milik sendiri atau boleh digunakan.
- CV dapat diunduh dan versi yang tampil adalah versi terbaru.
- Tampilan diuji minimal pada ponsel Android dan desktop.
- Build produksi berhasil tanpa error kritis.

## 11. Metrik keberhasilan
- Recruiter dapat memahami fokus karier dalam 10–15 detik pertama.
- Bukti livestream dan editing mudah ditemukan maksimal dalam dua interaksi.
- CV dan kontak dapat diakses dengan jelas.
- Tidak ada tautan rusak atau aset yang gagal dimuat.
