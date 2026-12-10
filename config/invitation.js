// Ubah data undangan di file ini.
const C = {
  coupleShort: 'Lidia & Zidan',            // judul di cover & penutup
  dateISO: '2027-01-03T08:00:00+07:00',   // tanggal & jam akad (untuk hitung mundur)
  dateText: '03 . 01 . 2027',
  coverPhoto: 'assets/images/foto-cover.jpeg', 
  heroPhoto: 'assets/images/cover.jpeg',          // URL foto utama (kosongkan = placeholder)
  video: 'assets/video/Intro.mp4',        // HALAMAN 1: path/URL video (mp4, rasio 9:16). Kosongkan = halaman 1 tidak ditampilkan
  videoPoster: '',                        // gambar sampul video (opsional, tampil sebelum video jalan)
  videoLoop: true,                        // true = video diulang terus
  saveDatePhoto: 'assets/images/save-the-date.jpeg',                      // foto latar bagian Save the Date (kosongkan = latar maroon polos)
  musicVolume: 0.5,                       // volume musik: 0 (hening) sampai 1 (maksimal)
  music: 'assets/audio/musik.mp3',        // file musik latar (mp3). Kosongkan = tanpa musik
  quote: '“Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan dari jenismu sendiri, supaya kamu merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.”',
  quoteSrc: 'QS. Ar-Rum (30): 21',
  bride: { nick:'Lidia', full:'Bdn. Lidia Pitaloka, S.Keb', parents:'Putri dari Bapak M. Roni & Ibu Sartika Anita', ig:'https://instagram.com/lidiaptlka', photo:'assets/images/perempuan.jpg' },
  groom: { nick:'Zidan',  full:'Bripda Zidan Novri Yoestyo Ramadhan, S.H',   parents:'Putra dari Bapak AIPTU Suwartoyo & Ibu Yusminar, AMK', ig:'https://instagram.com/danznyr', photo:'assets/images/laki laki.jpg' },
  events: [
    { title:'Akad Nikah', day:'Minggu, 03 Januari 2027', time:'Pukul 07.30 WIB', place:'EV Garden', address:'Jl. Marsda Abdurahman saleh, Paal Merah', map:'https://maps.app.goo.gl/fiynnDK4U3L1Z3bNA?g_st=iw' },
    { title:'Resepsi',    day:'Minggu, 03 Januari 2027', time:'Pukul 10.00 WIB', place:'EV Garden', address:'Jl. Marsda Abdurahman saleh, Paal Merah', map:'https://maps.app.goo.gl/fiynnDK4U3L1Z3bNA?g_st=iw' }
  ],
  live: { show:true, text:'Saksikan acara kami secara virtual melalui tautan berikut.', label:'Buka Instagram', url:'https://www.instagram.com' },
  story: [
    { t:'Pertemuan Pertama', d:'Tidak ada yang terjadi secara kebetulan di dunia ini. Semua sudah diatur dengan indah oleh Allah SWT. Kami tidak pernah menyangka bahwa pertemuan sederhana di tahun 2022 menjadi awal dari sebuah perjalanan panjang yang membawa kami sampai dititik ini.' },
    { t:'Menjalin Hubungan', d:'Seiring berjalannya waktu, kedekatan itu tumbuh dengan sendirinya. Dari obrolan kecil perlahan hadir rasa nyaman yang membuat kami saling mengenal lebih jauh. Hingga akhirnya pada tahun yang sama yaitu 2022, kami memutuskan untuk melangkah dalam sebuah hubungan. ' },
    { t:'Lamaran', d:'Perjalanan kami bukan tanpa ujian. Namun setiap proses yang dilewati justru membawa kami semakin yakin satu sama lain. Sampai pada akhirnya, pada Mei 2026 kami dipertemukan dalam sebuah ikatan yang penuh doa dan restu keluarga. ' },
    { t:'Pernikahan', d:'Kami percaya, bukan karena bertemu lalu berjodoh. Tetapi berjodohlah maka Allah mempertemukan kami dengan cara terbaik-Nya. Dan dengan penuh rasa syukur, kami memutuskan untuk mengikrarkan janji suci pernikahan pada 03 Januari 2027. <br>Sebagaimana perkataan Ali bin Abi Thalib : “Apa yang menjadi takdirmu, akan menemukan jalannya untuk menemukanmu.” ',  }
  ],
  gallery: ['assets/images/galeri 1.jpeg', 'assets/images/galeri 4.jpeg', 'assets/images/galeri 2.jpeg', 'assets/images/galeri 5.jpeg', 'assets/images/galeri 3.jpeg', 'assets/images/galeri 6.jpeg'],                            // isi dengan URL foto, mis. ['foto1.jpg','foto2.jpg', ...]
  gift: { bank:'Seabank', no:'901965049675', name:'Lidia Pitaloka', address:'Jl. lingkar selatan rt 05, kenali asam bawah, kec. Kota baru' },
  thanks: 'Merupakan kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu. Atas doa dan restunya, kami ucapkan terima kasih.'
};
