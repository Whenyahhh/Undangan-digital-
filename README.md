# Undangan Digital — Struktur Terpisah

## Struktur
- `index.html`: struktur halaman undangan.
- `css/style.css`: seluruh styling dan animasi CSS.
- `config/invitation.js`: data undangan yang bisa diubah.
- `js/main.js`: logika interaksi, hitung mundur, video halaman 1, dan rendering data.
- `assets/video/`: letakkan video halaman 1 di sini (`intro.mp4`, rasio 9:16, saat ini 1080x1920 60fps).
- `assets/images/gallery/`: tempat foto galeri.
- `assets/audio/`: tempat file musik lokal.
- `assets/icons/`: tempat ikon lokal.

## Cara menjalankan
Proyek ini memakai script biasa, jadi bisa dibuka langsung tanpa server. Pilih salah satu:
- **Run di VS Code:** buka folder `undangan-digital-terstruktur`, lalu tekan **F5** / **Ctrl+F5** (konfigurasi ada di `.vscode/launch.json`; perlu Chrome terpasang).
- **Klik dua kali** `index.html` di File Explorer, lalu pilih Chrome.
- **Live Server** juga bisa. Jika port bentrok, ganti `liveServer.settings.port` di Settings VS Code.

## Video halaman 1
Halaman pertama (setelah cover) kini berisi video, menggantikan animasi panggung penari.
1. Taruh videonya di `assets/video/intro.mp4` (rasio 9:16, H.264 + AAC, sebaiknya di bawah ~10 MB).
2. Atau ubah `video` di `config/invitation.js` ke path/URL lain. `videoPoster` (gambar sampul) dan `videoLoop` bersifat opsional.
3. Video diputar otomatis (tanpa suara) saat tamu menekan **Buka Undangan**.
4. Jika `video` dikosongkan atau file tidak ditemukan, halaman 1 otomatis disembunyikan dan undangan langsung mulai dari halaman berikutnya.

## Mengubah undangan
Edit `config/invitation.js` untuk mengubah nama, tanggal, profil pasangan, acara, cerita, galeri, kado, video, musik, dan konfigurasi lain.
Foto lokal gunakan path relatif dari `index.html`, misalnya `assets/images/cover.jpg`.
Foto galeri dapat ditambahkan ke array `gallery` di konfigurasi.
