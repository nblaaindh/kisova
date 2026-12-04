/* ============ Kisova — Modern Novel Website ============ */

/* ------------------------------------------------------------------
   IKON (SVG) — pengganti emoji. Pakai ik("nama", ukuran, terisi?)
   ------------------------------------------------------------------ */
const IKON = {
  pena: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  hati: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
  kompas: '<circle cx="12" cy="12" r="10"/><path d="M16.2 7.8l-2.1 6.3-6.3 2.1 2.1-6.3z"/>',
  lilin: '<path d="M12 2c1.6 2 2.2 3.2 2.2 4.3a2.2 2.2 0 0 1-4.4 0C9.8 5.2 10.4 4 12 2z"/><rect x="8" y="10" width="8" height="12" rx="1.5"/>',
  cangkir: '<path d="M17 8h1a4 4 0 0 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z"/><path d="M6 1v3M10 1v3M14 1v3"/>',
  planet: '<circle cx="12" cy="12" r="5"/><path d="M19.5 8.5c1.5 2.4-2.8 6.8-8.7 9.4M4.5 15.5C3 13.1 7.3 8.7 13.2 6.1"/>',
  headphone: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
  penanda: '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
  buku: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
  api: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.4 1-3 0 1.4 1 2.5 2.5 2.5z"/>',
  kilau: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
  komen: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  mata: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  bintang: '<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
  pengguna: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  tautan: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  tutup: '<path d="M18 6L6 18M6 6l12 12"/>',
  cek: '<path d="M20 6L9 17l-5-5"/>',
  jam: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  unduh: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  unggah: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
  awas: '<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01"/>',
  bendera: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7"/>',
  jeda: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
  sorot: '<path d="M9 11l-6 6v3h9l3-3M22 12l-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/>',
  kutip: '<path d="M3 21c3 0 7-1 7-8V5c0-1.2-.8-2-2-2H4c-1.2 0-2 .8-2 2v6c0 1.2.8 2 2 2h4M15 21c3 0 7-1 7-8V5c0-1.2-.8-2-2-2h-4c-1.2 0-2 .8-2 2v6c0 1.2.8 2 2 2h4"/>',
  salin: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  tambah: '<path d="M12 5v14M5 12h14"/>'
};
const IK_PENUH = new Set(["jeda"]);
function ik(nama, ukuran, penuh) {
  const u = ukuran || 16;
  const isi = IKON[nama] || "";
  const fill = penuh || IK_PENUH.has(nama) ? "currentColor" : "none";
  return `<svg class="ik" viewBox="0 0 24 24" width="${u}" height="${u}" fill="${fill}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${isi}</svg>`;
}
const ikBintang = (u) => ik("bintang", u, true);
const ikHati = (u, penuh) => ik("hati", u, penuh !== false);

/* ------------------------------------------------------------------
   DATA NOVEL
   Novel ber-id "menunggu-yang-mengusahakan" adalah CERITA PRIBADI (tugas dosen).
   Ganti isi `bab` dengan kisahmu sendiri / kisah bersama pasangan.
   ------------------------------------------------------------------ */
const R = (id, judul, penulis, tahun, genre, rating, warna, sinopsis, ringkas) => ({
  id, judul, penulis, tahun, genre, rating, warna, sinopsis,
  bab_total: 1, bab: [{ judul: "Ringkasan Cerita", isi: [ringkas] }]
});

const NOVEL = [
  {
    id: "menunggu-yang-mengusahakan",
    cover: "sebelum-kamu",
    judul: "Sebelum Kamu",
    penulis: "Nabillah Indah Fadillah",
    tahun: 2026,
    genre: "Cerita Pribadi",
    rating: 4.9,
    bab_total: 37,
    status: "Berlanjut",
    pribadi: true,
    warna: ["#5e1a3b", "#d9718f"],
    sinopsis:
      "Nana pernah menjadikan Arkan rumahnya, sampai ia sadar rumah itu tak lagi menunggunya pulang. Ia memilih pergi, lalu belajar baik-baik saja sendirian. Kemudian hadir Fariz, laki-laki yang perhatian dan royal, tetapi mudah cemburu dan takut kehilangan. Di antara luka lama dan rasa yang baru tumbuh, Nana harus memutuskan: sanggupkah ia percaya lagi tanpa kehilangan dirinya sendiri?",
    bab: [
      {
        label: "Pengenalan",
        judul: "Pengenalan Tokoh",
        isi: [
          "Sebelum mengikuti kisah mereka, kenali lima orang yang akan membawa cerita ini berjalan. Masing-masing punya cara sendiri dalam mencintai, bertahan, membuat kesalahan, dan belajar memahami arti sebuah hubungan.",
          "Alzeana Indah — Nana",
          "Alzeana Indah, yang akrab dipanggil Nana, adalah mahasiswi dengan paras cantik dan senyum yang mudah membuat suasana terasa hangat. Di depan orang-orang terdekat, ia ceria, ekspresif, sedikit manja, dan kadang suka mengomel untuk hal-hal kecil. Ia juga penyayang dan mudah mengingat perhatian sederhana. Namun, di balik sikapnya yang terlihat ringan, Nana menyimpan hati yang sensitif. Ketika pernah dikecewakan, ia belajar lebih berhati-hati dalam memberi kepercayaan. Ia bukan perempuan yang ingin selalu dimengerti tanpa bicara; ia hanya ingin didengarkan, dihargai, dan diperlakukan dengan jujur.",
          "Giviel Alfarizi — Fariz",
          "Giviel Alfarizi, yang lebih sering dipanggil Fariz, adalah seorang prajurit TNI Angkatan Darat. Pembawaannya tenang dan tegas, tetapi ia bisa berubah jahil ketika bersama teman-teman dekatnya. Dalam hubungan, Fariz dikenal perhatian, romantis, dan royal. Ia senang menunjukkan rasa sayang melalui hal-hal nyata, mulai dari memastikan Nana sudah makan hingga memberi kejutan kecil. Di balik sikap percaya dirinya, Fariz punya rasa takut kehilangan yang besar. Ia terkadang pencemburu dan bisa terlalu ingin memastikan orang yang disayanginya selalu dekat. Perjalanannya adalah belajar bahwa mencintai juga berarti memberi ruang, mendengarkan, dan menghormati batasan.",
          "Arkan Zergio",
          "Arkan Zergio pernah menjadi seseorang yang sangat berarti bagi Nana. Pada awal hubungan, ia manis, hangat, dan pandai membuat Nana merasa istimewa. Ia punya sisi perhatian yang membuat Nana percaya bahwa hubungan mereka akan bertahan lama. Namun, seiring waktu, Arkan mulai berubah. Kesibukan dan sikapnya yang semakin sulit diajak bicara membuat jarak di antara mereka tumbuh perlahan. Arkan bukan tokoh tanpa perasaan; ia memiliki kekurangan dan membuat pilihan yang melukai orang lain. Ketika Nana akhirnya pergi, penyesalan datang, tetapi tidak semua hal yang disesali bisa dikembalikan.",
          "Yola Virlya — Olla",
          "Yola Virlya, yang akrab dipanggil Olla, adalah sahabat dekat Nana sekaligus teman kuliahnya. Olla memiliki paras cantik, pembawaan ceria, dan suara yang sering kali paling mudah dikenali di antara keramaian. Ia cerewet, spontan, lucu, suka menggoda, dan selalu punya cerita untuk dibagikan. Meski sering menjadikan candaan sebagai cara mencairkan suasana, Olla sangat peka terhadap perubahan perasaan sahabatnya. Ia setia, berani menegur ketika Nana keliru, dan tidak pernah ingin Nana merasa menghadapi semuanya sendirian.",
          "Tomi Erlario",
          "Tomi Erlario adalah prajurit TNI Angkatan Laut, kekasih Olla, sekaligus sahabat dekat Fariz. Ia humoris, santai, dan gemar meledek teman-temannya—terutama Fariz ketika urusan hati mulai membuat sahabatnya itu salah tingkah. Di balik sifat jahilnya, Tomi adalah sosok yang suportif dan bisa diandalkan. Ia memahami kesibukan serta tuntutan tugas sebagai prajurit, sehingga hubungannya dengan Olla juga mengajarkan mereka untuk saling menunggu dan menjaga komunikasi. Tomi sering menjadi tempat Fariz meminta pendapat, tetapi ia juga berani mengingatkan Fariz ketika sahabatnya perlu memperbaiki sikap.",
          "Catatan: Tomi adalah sahabat dekat Fariz, bukan Arkan. Olla adalah kekasih Tomi."
        ]
      },
      {
        label: "Prolog",
        judul: "Ada Cerita Sebelum Kamu",
        isi: [
          "Ada hal-hal yang baru bisa kita pahami setelah semuanya berlalu. Dulu, aku mengira kehilangan selalu datang dengan suara keras: pintu yang dibanting, pertengkaran panjang, atau kalimat perpisahan yang diucapkan sambil menangis. Ternyata, kehilangan juga bisa datang dengan sangat pelan. Ia menyelinap lewat pesan yang semakin jarang dibalas, percakapan yang semakin pendek, dan seseorang yang masih menyebut kita dengan panggilan sayang tetapi sudah tidak benar-benar mendengarkan.",
          "Namaku Alzeana Indah. Orang-orang terdekat memanggilku Nana. Aku pernah menjadi perempuan yang mudah percaya pada janji. Aku bisa tersenyum hanya karena satu pesan selamat pagi, menyimpan bungkus hadiah kecil, atau membaca ulang percakapan sebelum tidur. Bagiku, cinta tidak harus selalu berupa hal besar. Kadang cukup seseorang yang mengingat jadwal kuliahku, bertanya apakah aku sudah makan, atau bersedia mendengar ceritaku yang berputar-putar.",
          "Aku pernah mengira hal-hal sederhana itu akan bertahan selamanya. Aku pernah membayangkan masa depan bersama seseorang, menyusun rencana yang bahkan belum tentu terjadi, lalu menganggapnya sebagai sesuatu yang pasti. Sampai akhirnya aku mengerti: tidak semua orang yang pernah berjanji tinggal benar-benar tahu bagaimana caranya bertahan.",
          "Setelah hubungan itu berakhir, aku tidak langsung menjadi perempuan yang kuat. Ada hari ketika aku bisa tertawa bersama Olla, sahabatku, lalu menangis begitu sampai kamar. Ada malam ketika tanganku masih refleks membuka ruang obrolan lama, meski aku tahu tidak ada lagi yang perlu kutunggu. Aku belajar bahwa pulih bukan berarti melupakan semuanya. Pulih berarti bisa mengingat tanpa selalu ingin kembali.",
          "Aku tidak sedang mencari seseorang untuk menggantikan masa lalu. Bahkan, untuk waktu yang cukup lama, aku merasa lebih aman jika tidak ada siapa-siapa yang mencoba mendekat. Aku ingin menyelesaikan kuliah, menikmati waktu bersama sahabat, dan belajar menyukai hidupku sendiri lagi.",
          "Lalu suatu malam, sebuah nama muncul di layar ponselku. Awalnya hanya komentar di siaran langsung TikTok, disusul pesan singkat yang terdengar biasa saja. Aku tidak tahu bahwa percakapan sederhana itu kelak akan membawaku pada seseorang yang juga punya kekurangan, rasa takut, dan cara mencintai yang harus dipelajari.",
          "Ini bukan cerita tentang seseorang yang datang lalu menyelamatkanku. Ini cerita tentang seorang perempuan yang pernah kehilangan dirinya, belajar menemukannya kembali, lalu bertemu seseorang yang bersedia berjalan di sampingnya. Namun, sebelum sampai ke sana, ada satu nama yang harus kuceritakan lebih dulu: Arkan Mahendra. Laki-laki yang pernah menjadi rumah, sebelum akhirnya membuatku belajar bahwa rumah seharusnya tidak membuat penghuninya merasa sendirian."
        ]
      },
      {
        label: "Bab 01",
        judul: "Laki-Laki yang Pernah Menjadi Rumah",
        isi: [
          "“Nana! Aku hitung sampai tiga, kalau kamu belum keluar juga aku berangkat sendiri!”",
          "Suara Olla terdengar dari ruang tengah. Nana yang masih berdiri di depan cermin langsung tertawa kecil. Ia mengambil sisir, merapikan bagian rambut yang terlepas dari ikatan, lalu menyambar tas di atas kursi.",
          "“Iya, Olla. Ini juga sudah selesai!”",
          "“Dari tadi kamu bilang selesai!”",
          "Nana membuka pintu kamar. “Sekarang beneran selesai.”",
          "Yola Virlya—yang sejak lama lebih suka dipanggil Olla—menatapnya dari ujung kepala sampai kaki. Olla memang selalu punya komentar untuk penampilan sahabatnya. Hari itu ia mengenakan atasan sederhana dengan celana jeans, rambut panjangnya dibiarkan tergerai. Wajahnya cantik dengan riasan tipis, sama seperti Nana yang selalu tampak manis meski hanya memakai lip tint dan bedak ringan.",
          "“Cantik,” kata Olla akhirnya.",
          "Nana tersenyum puas. “Nah, gitu dong.”",
          "“Tapi tetap telat.”",
          "“Ya ampun!”",
          "Mereka tertawa sambil berjalan menuju kampus. Di sepanjang jalan, Olla bercerita tentang dosen yang memberi tugas mendadak. Nana menimpali sesekali, sampai ponselnya bergetar.",
          "Arkan: Udah berangkat?",
          "Nana membalas sambil berjalan pelan.",
          "Nana: Ini baru jalan sama Olla.",
          "Arkan: Hati-hati. Jangan lupa sarapan.",
          "Nana: Iya, cerewet.",
          "Arkan: Aku serius. Nanti maag kamu kambuh.",
          "Senyum kecil muncul di wajah Nana. Olla yang berjalan di sampingnya langsung melirik.",
          "“Arkan?”",
          "Nana mengangguk.",
          "“Baru juga pagi, sudah laporan.”",
          "“Dia cuma nanya aku sudah berangkat atau belum.”",
          "“Terus ngingetin makan. Iya, iya. Pacar teladan.”",
          "“Jangan mulai.”",
          "Olla tertawa. “Aku nggak mulai apa-apa. Aku cuma saksi hubungan kalian yang kalau sehari nggak saling kabar mungkin bisa bikin satu kampung ikut panik.”",
          "Nana menyenggol lengan Olla. “Lebay.”",
          "Arkan Mahendra sudah menjadi bagian dari hari-hari Nana hampir dua tahun. Mereka pertama kali bertemu dalam kegiatan kampus. Saat itu Nana kerepotan membawa beberapa perlengkapan acara, dan Arkan menawarkan bantuan tanpa banyak bicara. Setelah kegiatan selesai, mereka bertukar akun media sosial. Awalnya hanya membahas hal-hal seputar acara, kemudian berlanjut menjadi obrolan tentang kuliah, makanan, musik, sampai cerita sebelum tidur.",
          "Arkan bukan tipe laki-laki yang selalu mengirim kata-kata romantis. Namun, ia punya cara sendiri untuk menunjukkan perhatian. Ia ingat jadwal kuliah Nana, tahu minuman yang biasa dipesan Nana, dan sering menunggu sampai Nana mengabari bahwa dirinya sudah sampai rumah.",
          "Siang itu, setelah kelas selesai, Nana keluar dari gedung kampus sambil mengipas wajah dengan buku catatan. Cuaca panas membuatnya ingin segera mencari minuman dingin. Ia sedang mencari Olla ketika seseorang memanggil namanya.",
          "“Nana.”",
          "Nana menoleh. Arkan berdiri dekat gerbang dengan dua gelas minuman di tangan. Kemeja kasual yang dikenakannya sedikit kusut, mungkin karena ia baru selesai beraktivitas.",
          "“Kamu ngapain ke sini?” tanya Nana, meski senyumnya sudah muncul.",
          "“Jemput pacar sendiri memang harus pakai surat izin?”",
          "“Nggak. Tapi kamu jauh-jauh ke sini.”",
          "Arkan menyerahkan satu gelas. “Katanya tadi kamu pusing. Aku pikir kamu belum minum.”",
          "Nana menerima minuman itu. “Makasih.”",
          "Olla muncul di belakangnya, lalu sengaja berdeham keras. “Aku ada di sini, ya. Jangan lupa dunia masih punya saksi.”",
          "Arkan tertawa. “Mau ikut makan?”",
          "“Kalau ditawari, tentu saja mau. Aku lapar.”",
          "Mereka bertiga berjalan ke tempat makan dekat kampus. Sepanjang jalan Olla bercerita tanpa jeda, sementara Nana dan Arkan sesekali bertukar pandang. Tidak ada yang istimewa dari siang itu. Mereka hanya makan, tertawa, lalu membicarakan tugas. Namun, bagi Nana, kebahagiaan memang sering muncul dari hal-hal yang tidak direncanakan.",
          "Setelah Olla pulang lebih dulu, Arkan mengantar Nana sampai dekat rumah. Sebelum berpisah, laki-laki itu bertanya, “Minggu depan kamu kosong?”",
          "“Kayaknya. Kenapa?”",
          "“Aku mau ajak kamu ke toko buku. Kamu pernah bilang mau cari novel yang sampulnya biru itu, kan?”",
          "Nana mengerjap. Ia bahkan hampir lupa pernah menyebutkannya. “Kamu masih ingat?”",
          "“Aku ingat kalau kamu cerita.”",
          "Nana menunduk, menyembunyikan senyum. “Ya sudah. Nanti kabari lagi.”",
          "Arkan mengangguk. “Masuk dulu. Jangan lupa makan malam.”",
          "“Iya, Pak.”",
          "“Dan jangan tidur kemalaman.”",
          "“Iya, Pak Arkan.”",
          "Arkan tertawa sebelum akhirnya pergi. Nana masuk rumah dengan perasaan hangat. Saat itu ia belum tahu bahwa kelak, justru hal sesederhana didengarkan akan menjadi sesuatu yang paling ia rindukan."
        ]
      },
      {
        label: "Bab 02",
        judul: "Hal-Hal Kecil yang Membuatku Jatuh Cinta",
        isi: [
          "Hubungan Nana dan Arkan tidak dibangun oleh kejutan besar. Mereka tumbuh dari kebiasaan-kebiasaan kecil yang dilakukan berulang kali. Pesan selamat pagi, foto langit sore, panggilan singkat sebelum tidur, dan pertanyaan sederhana tentang apakah hari masing-masing berjalan baik.",
          "Pada suatu malam, Nana sedang mengerjakan tugas di meja belajar. Rambutnya dicepol asal, beberapa lembar catatan berserakan, dan segelas air putih sudah hampir habis. Ponselnya bergetar. Nama Arkan muncul di layar.",
          "“Halo?” Nana mengangkat panggilan video itu.",
          "Wajah Arkan terlihat di layar. Ia sedang duduk di dalam kamar, mengenakan kaus hitam.",
          "“Belum tidur?”",
          "“Belum. Tugasnya banyak banget.”",
          "“Dari tadi?”",
          "“Iya. Dosenku kayaknya lupa kalau kami punya mata kuliah lain.”",
          "Arkan tertawa. “Mau ditemenin?”",
          "Nana mengangkat alis. “Kamu mau ngapain?”",
          "“Nggak ngapa-ngapain. Aku bisa telepon sambil kamu ngerjain tugas.”",
          "“Nanti kamu bosan.”",
          "“Kalau sama kamu, aku bisa pura-pura sibuk.”",
          "“Arkan!”",
          "Arkan tertawa lebih lepas. “Ya sudah, kerjain dulu. Aku di sini.”",
          "Nana meletakkan ponsel di samping laptop. Selama hampir satu jam mereka tidak banyak bicara. Sesekali Nana mengeluh karena menemukan bagian tugas yang sulit, dan Arkan menanggapi dengan candaan. Sesekali Arkan bertanya apakah Nana sudah minum. Kehadiran itu terasa menenangkan. Tidak harus selalu ada percakapan; kadang mengetahui seseorang tetap tinggal di ujung telepon sudah cukup.",
          "Ketika Nana akhirnya menutup laptop, jam sudah menunjukkan hampir tengah malam.",
          "“Sudah selesai?” tanya Arkan.",
          "“Sebagian. Sisanya besok.”",
          "“Bagus. Sekarang tidur.”",
          "“Kamu juga.”",
          "“Iya. Tapi kamu duluan.”",
          "Nana memicingkan mata. “Kenapa aku duluan?”",
          "“Biar aku lihat kamu merem.”",
          "“Apaan sih.”",
          "“Bercanda. Selamat tidur, Nana.”",
          "“Selamat tidur.”",
          "Sebelum memutus panggilan, Arkan berkata, “Makasih ya, sudah nemenin hari-hariku.”",
          "Nana tersenyum. “Harusnya aku yang bilang begitu.”",
          "Beberapa hari kemudian, Arkan mengajak Nana berjalan sore. Mereka membeli jajanan, lalu duduk di bangku taman yang tidak terlalu ramai. Matahari mulai turun dan udara terasa lebih sejuk.",
          "“Kalau nanti kamu sudah lulus, mau ngapain?” tanya Arkan.",
          "Nana berpikir sebentar. “Cari kerja. Bantu orang tua. Terus pengin punya usaha kecil.”",
          "“Usaha apa?”",
          "“Belum tahu. Pokoknya sesuatu yang aku suka. Mungkin toko kecil atau bisnis makanan.”",
          "Arkan mengangguk. “Bagus. Cari tahu pelan-pelan. Nanti aku dukung.”",
          "“Kamu sendiri?”",
          "“Aku pengin hidup stabil. Punya pekerjaan yang jelas, bisa bantu keluarga, dan bikin orang-orang yang aku sayang merasa aman.”",
          "“Termasuk aku?”",
          "Arkan menoleh. Senyumnya tipis, tetapi tatapannya hangat. “Terutama kamu.”",
          "Nana menunduk, pura-pura sibuk membuka bungkus makanan. Pipinya terasa hangat.",
          "“Kenapa?” goda Arkan.",
          "“Nggak kenapa-kenapa.”",
          "“Merah.”",
          "“Panas.”",
          "“Padahal matahari sudah hampir tenggelam.”",
          "“Arkan, makan saja.”",
          "Arkan tertawa. Nana ikut tertawa, lalu menyandarkan bahunya sebentar pada lengan laki-laki itu.",
          "Malamnya, Nana menceritakan percakapan tersebut kepada Olla melalui pesan.",
          "Nana: Tadi Arkan ngomong pengin bikin orang yang dia sayang merasa aman.",
          "Olla: Terus kamu meleleh?",
          "Nana: Sedikit.",
          "Olla: Sedikit katanya. Pasti senyum-senyum sendiri dari tadi.",
          "Nana: DIAM.",
          "Olla: Aku doakan langgeng. Tapi jangan sampai lupa sama teman sendiri kalau sudah bahagia.",
          "Nana: Nggak mungkin.",
          "Olla: Serius, Na. Aku senang lihat kamu bahagia. Tapi tetap punya mimpi sendiri, ya. Jangan semua rencana hidupmu cuma tentang pacar.",
          "Nana: Iya, Bu Olla.",
          "Olla: Aku memang ibu kehidupanmu.",
          "Nana tertawa membaca pesan itu. Ia tahu Olla selalu punya cara untuk menyelipkan nasihat di antara candaan.",
          "Pada masa itu, Nana merasa ia tidak perlu meminta terlalu banyak. Arkan hadir, Nana pun berusaha hadir. Jika salah satu sibuk, yang lain menunggu. Jika ada salah paham, mereka membicarakannya. Mereka belum sempurna, tetapi keduanya masih mau belajar.",
          "Suatu malam sebelum tidur, Arkan mengirim pesan.",
          "Arkan: Makasih ya, sudah jadi bagian dari hari-hariku.",
          "Nana: Makasih juga sudah selalu ada.",
          "Arkan: Jangan bosan sama aku.",
          "Nana: Kamu juga jangan bosan sama aku.",
          "Arkan: Nggak akan.",
          "Nana membaca pesan itu dua kali sebelum mematikan layar. Ia percaya. Bukan karena ia tidak tahu bahwa hubungan bisa berubah, melainkan karena saat itu Arkan memberinya cukup alasan untuk percaya."
        ]
      },
      {
        label: "Bab 03",
        judul: "Rencana-Rencana Kecil Tentang Masa Depan",
        isi: [
          "Sabtu sore, Nana dan Arkan menghabiskan waktu di toko buku. Mereka berjalan dari satu rak ke rak lain, saling menunjukkan judul yang menarik, lalu berdebat kecil tentang buku mana yang lebih bagus.",
          "“Kamu dari tadi masukin buku semua ke keranjang,” kata Arkan sambil melihat keranjang belanja Nana.",
          "“Aku cuma lihat-lihat.”",
          "Arkan menunjuk isi keranjang. “Kalau ini cuma lihat-lihat, berarti toko ini sebentar lagi tutup karena kehabisan stok.”",
          "Nana tertawa. “Satu lagi, ya.”",
          "“Katanya satu lagi dari tadi.”",
          "“Yang ini beda.”",
          "“Semua juga katanya beda.”",
          "Nana mengerucutkan bibir. “Kalau kamu nggak mau nemenin, bilang saja.”",
          "Arkan menggeleng sambil tersenyum. “Aku nggak bilang begitu. Pilih saja. Aku cuma heran bagaimana kamu bisa betah berjam-jam di antara rak buku.”",
          "“Karena seru.”",
          "“Aku tahu.”",
          "Pada akhirnya Arkan membayar satu buku yang paling lama Nana pegang. Nana sempat menolak, tetapi Arkan berkata bahwa itu hadiah kecil karena Nana sudah melewati minggu yang melelahkan.",
          "“Kamu nggak harus selalu beliin aku sesuatu,” ujar Nana ketika mereka keluar dari toko.",
          "“Aku tahu. Aku cuma mau.”",
          "“Kalau begitu, lain kali gantian aku yang traktir.”",
          "“Boleh. Aku tunggu.”",
          "Mereka mampir ke kedai kecil di dekat toko buku. Hujan turun tidak lama setelah pesanan datang. Dari balik kaca, Nana melihat orang-orang berlari mencari tempat berteduh. Suara hujan membuat kedai terasa lebih tenang.",
          "“Aku suka hujan kalau lagi nggak harus ke mana-mana,” kata Nana.",
          "“Aku suka kalau kamu lagi senang,” jawab Arkan.",
          "Nana memutar mata, tetapi senyumnya tidak hilang. “Kamu akhir-akhir ini gombal.”",
          "“Belajar dari siapa, ya?”",
          "“Jangan-jangan dari perempuan lain.”",
          "Arkan tertawa. “Kamu ini.” Ia meraih tangan Nana di atas meja. “Aku serius. Aku senang kalau kamu bahagia.”",
          "Nana menatap tangan mereka yang saling menggenggam. “Aku juga senang kalau kamu bahagia.”",
          "Percakapan berlanjut tentang rencana liburan, pekerjaan, dan kemungkinan tinggal di kota yang sama setelah lulus. Tidak ada keputusan besar yang dibuat. Mereka hanya menyusun bayangan masa depan dengan kalimat-kalimat sederhana.",
          "“Kalau nanti aku punya usaha, kamu mau bantu?” tanya Nana.",
          "“Bantu bagian apa?”",
          "“Bagian promosi.”",
          "“Kalau begitu aku minta gaji.”",
          "“Pacar sendiri minta gaji?”",
          "“Profesional.”",
          "Nana tertawa sampai bahunya berguncang. “Baiklah, nanti aku kasih diskon khusus.”",
          "“Harusnya gratis.”",
          "“Enak saja.”",
          "Di perjalanan pulang, Nana menyandarkan kepala sebentar di bahu Arkan saat mereka berhenti menunggu lampu lalu lintas. Ia merasa hari itu akan menjadi salah satu kenangan yang ingin ia simpan lama.",
          "Malamnya Olla menelepon.",
          "“Gimana kencannya?”",
          "“Seru. Aku dapat buku.”",
          "“Buku atau calon suami?”",
          "“Olla!”",
          "“Aku cuma bertanya. Kalian kalau ngobrol sudah kayak orang bikin proposal hidup bersama.”",
          "Nana tertawa. “Kami cuma cerita soal masa depan.”",
          "“Bagus. Tapi ingat, masa depan itu bukan cuma dibicarakan. Nanti harus sama-sama diusahakan.”",
          "“Iya, Bu Olla.”",
          "“Aku serius, Na.” Suara Olla melunak. “Aku senang lihat kamu bahagia. Aku cuma mau kamu tetap jadi Nana yang punya mimpi sendiri.”",
          "Nana terdiam sejenak. “Aku tetap punya mimpi sendiri, kok.”",
          "“Bagus. Dan kalau suatu hari ada yang bikin kamu sedih, cerita. Jangan dipendam sendirian.”",
          "“Pasti.”",
          "Setelah telepon berakhir, Nana membuka buku hadiah Arkan. Di halaman pertama, ada tulisan kecil: Untuk Nana, semoga kamu selalu punya alasan untuk tersenyum. Nana menyentuh tulisan itu dengan ujung jari.",
          "Dulu ia mengira cinta akan selalu terasa seperti sore itu: hangat, sederhana, dan tidak membuatnya ragu. Ia belum tahu bahwa suatu hari, ia akan mulai bertanya-tanya apakah seseorang masih mencintainya ketika ia bahkan tidak lagi punya waktu untuk mendengarkan."
        ]
      },
      {
        label: "Bab 04",
        judul: "Dua Orang yang Saling Mengusahakan",
        isi: [
          "Beberapa bulan berikutnya berjalan dengan ritme yang menyenangkan. Jadwal kuliah Nana semakin padat, sementara Arkan mulai sibuk dengan pekerjaannya. Meski begitu, mereka masih berusaha menyediakan waktu untuk satu sama lain.",
          "Jika Nana selesai kelas lebih awal, ia akan mengirim pesan. Jika Arkan punya waktu istirahat, ia menelepon sebentar. Tidak setiap hari mereka bisa bertemu, tetapi dulu mereka pandai membuat jarak terasa lebih pendek.",
          "Suatu siang, Nana baru selesai kelas ketika ponselnya bergetar.",
          "Arkan: Sudah makan?",
          "Nana: Belum. Mau cari makan sama Olla.",
          "Arkan: Jangan pedas-pedas. Kemarin kamu bilang perutmu nggak enak.",
          "Nana: Iya, Pak dokter.",
          "Arkan: Aku bukan dokter. Aku pacar yang khawatir.",
          "Nana tersenyum. Ia lalu mengirim foto makanan yang dipesannya bersama Olla. Arkan membalas dengan stiker tertawa.",
          "Sore harinya, Arkan menjemput Nana. Mereka berencana makan siang, tetapi hujan deras membuat mereka berhenti di sebuah minimarket. Nana membeli dua minuman hangat, sementara Arkan mencari tempat duduk di dekat jendela.",
          "“Capek?” tanya Nana.",
          "“Lumayan. Minggu ini kerjaan numpuk.”",
          "“Kalau kamu mau istirahat, kita nggak perlu jalan jauh-jauh.”",
          "Arkan menggeleng. “Aku sudah janji mau ketemu kamu.”",
          "“Tapi kamu juga perlu istirahat.”",
          "“Ketemu kamu juga istirahat.”",
          "Nana menatap Arkan beberapa detik. “Kamu tahu nggak, kadang aku nggak butuh diajak ke tempat bagus. Duduk begini juga nggak apa-apa.”",
          "“Aku tahu.”",
          "“Yang penting kita sama-sama punya waktu.”",
          "Arkan mengangguk. “Aku usahain, ya.”",
          "Dan pada masa itu, ia memang mengusahakannya. Ketika Nana bercerita tentang masalah dengan teman sekelas, Arkan mendengarkan. Ketika Arkan mengeluh tentang pekerjaan, Nana memberi ruang untuknya bercerita. Mereka belum sempurna, tetapi keduanya masih mau belajar.",
          "Di sisi lain, Olla juga sedang menjalani hubungannya sendiri dengan Tomi Erlario. Tomi adalah prajurit TNI Angkatan Laut dan teman dekat Giviel Alfarizi (Fariz). Jadwal tugas Tomi sering berubah, tetapi Olla belajar memahami kesibukan itu tanpa mengabaikan kebutuhannya sendiri.",
          "Suatu kali mereka berempat makan bersama. Tomi datang sedikit terlambat karena urusan tugas. Begitu duduk, ia langsung meminta maaf kepada Olla.",
          "“Maaf, sayang. Tadi ada yang harus diselesaikan.”",
          "Olla menyilangkan tangan, pura-pura memasang wajah kesal. “Aku sudah hampir menghabiskan kentangmu.”",
          "“Tidak apa-apa. Yang penting kamu nggak menghabiskan pacarmu.”",
          "Nana tertawa. Arkan menggeleng melihat tingkah Tomi.",
          "“Gombalanmu makin hari makin parah,” kata Arkan.",
          "“Belajar dari yang terbaik,” jawab Tomi sambil menunjuk dirinya sendiri.",
          "Olla menyikut lengan Tomi. “Makan dulu, Pak Tentara.”",
          "Mereka menghabiskan sore dengan obrolan ringan. Tomi bercerita tentang tugasnya, Arkan menimpali dengan candaan, sementara Nana dan Olla saling bertukar pandang setiap kali kedua laki-laki itu mulai membahas hal yang terlalu teknis.",
          "“Kalian kalau sudah ngobrol soal tugas, kami berdua jadi penonton,” kata Olla.",
          "“Biar kalian menikmati makan,” jawab Tomi.",
          "“Alasan,” sahut Nana.",
          "Mereka tertawa. Sebelum pulang, Arkan mengantar Nana sampai rumah. Di depan pagar, ia bertanya apakah Nana senang hari itu.",
          "“Senang. Olla lucu kalau lagi sama Tomi.”",
          "“Kalau kita?”",
          "Nana pura-pura berpikir. “Lumayan.”",
          "“Lumayan?”",
          "“Banget.”",
          "Arkan tertawa, lalu mengecup punggung tangan Nana dengan lembut. “Istirahat, ya. Kabari kalau sudah masuk.”",
          "Nana mengangguk. Malam itu ia pulang dengan keyakinan bahwa ia punya orang-orang yang bisa diajak tumbuh bersama. Ia tahu hubungan tidak selalu mudah, tetapi selama keduanya mau mengusahakan, ia percaya semuanya bisa dilewati."
        ]
      },
      {
        label: "Bab 05",
        judul: "Perubahan yang Datang Pelan-Pelan",
        isi: [
          "Perubahan itu tidak datang seperti badai. Tidak ada satu hari ketika Arkan tiba-tiba berubah menjadi orang asing. Semuanya justru dimulai dari hal-hal kecil yang mudah sekali dimaafkan.",
          "Pesan selamat pagi yang biasanya datang sebelum Nana bangun mulai bergeser menjadi pesan singkat menjelang siang. Panggilan malam yang dulu hampir selalu mereka lakukan mulai sering terlewat. Ketika Nana bertanya, Arkan menjawab bahwa pekerjaannya sedang banyak. Nana berusaha mengerti. Ia tahu setiap orang punya kesibukan, dan ia tidak ingin menjadi pasangan yang menuntut perhatian setiap saat.",
          "Suatu Senin, Nana mengirim foto langit sore dari halaman kampus.",
          "Nana: Langitnya bagus banget hari ini.",
          "Biasanya Arkan akan membalas dengan foto langit dari tempatnya berada, atau setidaknya menulis sesuatu yang membuat Nana tersenyum. Hari itu pesannya hanya dibaca. Satu jam berlalu. Dua jam. Baru menjelang malam, Arkan membalas.",
          "Arkan: Iya.",
          "Nana menatap satu kata itu agak lama. Ia mengetik beberapa kalimat, menghapusnya, lalu memilih bertanya hal sederhana.",
          "Nana: Kamu sibuk banget hari ini?",
          "Arkan: Lumayan. Kenapa?",
          "Nana: Nggak apa-apa. Cuma mau cerita.",
          "Arkan: Besok aja ya. Aku capek.",
          "Nana: Oke. Istirahat.",
          "Ia meletakkan ponsel di samping bantal. Tidak ada pertengkaran. Tidak ada kalimat kasar. Hanya ada perasaan kecil yang sulit dijelaskan, seperti sedang mengetuk pintu rumah sendiri tetapi tidak ada yang membukakan.",
          "Keesokan harinya, Nana mencoba lagi. Ia menelepon Arkan saat jeda kuliah. Panggilan itu tidak dijawab. Beberapa menit kemudian Arkan mengirim pesan.",
          "Arkan: Lagi ada urusan. Nanti aku telepon.",
          "Nana membalas dengan stiker jempol. Ia berusaha tidak berpikir macam-macam. Di kantin, Olla yang sedang makan mi ayam memperhatikan Nana berkali-kali membuka layar ponselnya.",
          "“Dari tadi kamu lihat HP terus,” kata Olla.",
          "“Nggak.”",
          "“Kalau nggak, kenapa layarnya dibuka tutup?”",
          "Nana mengaduk es tehnya. “Arkan lagi sibuk.”",
          "“Terus?”",
          "“Ya nggak apa-apa.”",
          "Olla tidak langsung menanggapi. Ia mengenal Nana cukup lama untuk tahu kapan sahabatnya sedang berusaha terlihat santai. “Kamu kangen ngobrol sama dia?”",
          "Nana tersenyum tipis. “Iya, sedikit.”",
          "“Bilang saja.”",
          "“Sudah. Dia bilang nanti.”",
          "“Kalau begitu tunggu nanti. Tapi jangan sampai kamu merasa harus meminta maaf cuma karena ingin ngobrol sama pacar sendiri.”",
          "Kalimat itu membuat Nana terdiam. Ia tahu Olla tidak sedang menyuruhnya bertengkar. Olla hanya mengingatkan bahwa kebutuhan untuk didengarkan bukanlah sesuatu yang memalukan.",
          "Malamnya, Arkan akhirnya menelepon. Nana mengangkat dengan cepat.",
          "“Halo.”",
          "“Halo. Lagi apa?”",
          "“Baru selesai mandi.”",
          "“Udah makan?”",
          "“Udah. Kamu?”",
          "“Udah.”",
          "Ada jeda. Nana menunggu Arkan bercerita tentang harinya, tetapi laki-laki itu terdengar sibuk dengan sesuatu di sekitarnya.",
          "“Kamu capek banget, ya?” tanya Nana.",
          "“Iya. Banyak kerjaan.”",
          "“Kalau begitu kamu istirahat aja. Aku cuma mau dengar suara kamu sebentar.”",
          "Arkan menghela napas pelan. “Aku telepon kamu, kan?”",
          "“Iya. Aku tahu.”",
          "“Terus?”",
          "“Nggak apa-apa.”",
          "Nana menahan kalimat yang sebenarnya ingin ia sampaikan: aku kangen obrolan kita yang dulu. Ia takut terdengar menuntut. Ia takut Arkan menganggapnya tidak mengerti kesibukan.",
          "Mereka mengakhiri panggilan beberapa menit kemudian. Nana berbaring, memandangi langit-langit kamar. Ia masih menyayangi Arkan. Mungkin justru karena itu ia terus mencari alasan untuk memaklumi perubahan yang semakin terasa.",
          "Hari-hari berikutnya berjalan dengan pola serupa. Arkan tetap mengirim kabar, tetapi lebih sering sekadar memberi tahu bahwa ia sedang sibuk. Nana mulai membiasakan diri mengisi waktu tanpa menunggu balasan. Ia mengerjakan tugas, pergi bersama Olla, dan mencoba tidak terus-menerus memeriksa ponsel.",
          "Namun, kebiasaan lama tidak mudah hilang. Setiap kali ada sesuatu yang lucu, tangannya masih ingin mengirimkannya kepada Arkan. Setiap kali melewati tempat yang pernah mereka kunjungi, ia masih ingin bercerita.",
          "Suatu sore, Nana mengirim pesan panjang tentang dosen yang salah menyebut namanya saat presentasi. Ia menambahkan beberapa emoji tertawa. Pesan itu dibaca, tetapi tidak dibalas sampai malam.",
          "Arkan: Wkwk.",
          "Hanya itu.",
          "Nana mengetik, “Kamu nggak mau dengar cerita lengkapnya?” lalu menghapusnya. Ia akhirnya membalas dengan emoji tertawa juga.",
          "Ia belum menyebut perubahan itu sebagai masalah. Ia hanya menyebutnya fase sibuk. Dan karena ia masih ingin hubungan mereka baik-baik saja, ia memilih percaya bahwa semuanya akan kembali seperti semula."
        ]
      },
      {
        label: "Bab 06",
        judul: "Selalu Ada Alasan untuk Memaklumi",
        isi: [
          "Nana mulai punya daftar alasan untuk menenangkan dirinya sendiri.",
          "Arkan tidak membalas karena sedang bekerja. Arkan tidak menelepon karena lelah. Arkan lupa bertanya tentang presentasinya karena banyak pikiran. Arkan membatalkan rencana bertemu karena ada urusan mendadak.",
          "Satu per satu alasan itu terdengar masuk akal. Tidak ada yang benar-benar mustahil terjadi. Namun, semakin lama daftar itu semakin panjang, sementara usaha untuk memperbaiki keadaan terasa semakin sedikit.",
          "Pada Jumat sore, Nana sudah bersiap sejak pukul tiga. Ia memilih pakaian yang sederhana, merapikan rambut, lalu mengirim pesan kepada Arkan bahwa dirinya sudah selesai bersiap. Mereka berencana makan bersama setelah beberapa minggu tidak punya waktu bertemu.",
          "Nana: Aku udah siap.",
          "Arkan: Na, kayaknya nggak jadi dulu.",
          "Nana membaca pesan itu dua kali.",
          "Nana: Kenapa?",
          "Arkan: Ada urusan. Maaf ya.",
          "Nana: Urusan kerja?",
          "Arkan: Iya. Nanti aku jelasin.",
          "Nana memandang pantulan dirinya di cermin. Ia sudah menolak ajakan Olla untuk pergi sore itu karena ingin bertemu Arkan. Rasa kecewa datang, tetapi ia tetap mencoba memahami.",
          "Nana: Oke. Semoga urusannya lancar.",
          "Arkan: Makasih.",
          "Tidak ada tawaran untuk mengganti hari. Tidak ada kalimat bahwa ia akan mengusahakan waktu lain. Nana menunggu beberapa menit, berharap Arkan menambahkan sesuatu. Namun, layar ponselnya tetap diam.",
          "Ia akhirnya mengganti pakaian dan duduk di tepi tempat tidur. Saat Olla menelepon, Nana mengangkat dengan suara yang dibuat biasa.",
          "“Jadi ketemu Arkan?”",
          "“Nggak jadi.”",
          "“Lho, kenapa?”",
          "“Ada urusan.”",
          "Olla terdiam sebentar. “Kamu mau keluar sama aku?”",
          "“Nggak usah. Aku di rumah aja.”",
          "“Na, aku bisa ke sana.”",
          "“Nggak perlu, Oll. Aku cuma mau istirahat.”",
          "“Yakin?”",
          "Nana menarik napas. “Iya. Makasih.”",
          "Setelah telepon berakhir, Nana membuka lemari dan menyimpan kembali pakaian yang tadi ia pilih. Ia tidak menangis. Ia bahkan tidak marah. Hanya ada kecewa yang terasa terlalu akrab.",
          "Malam itu Arkan tidak menghubunginya lagi.",
          "Dua hari kemudian mereka bertemu secara tidak sengaja di sebuah pusat perbelanjaan. Nana sedang berjalan bersama Olla ketika melihat Arkan di dekat eskalator. Ia tampak sedang berbicara dengan seseorang melalui telepon.",
          "“Bukannya itu Arkan?” bisik Olla.",
          "Nana mengangguk. “Iya.”",
          "Arkan melihat mereka dan menutup panggilan. “Nana.”",
          "“Hai,” jawab Nana.",
          "“Kamu di sini?”",
          "“Iya. Sama Olla.”",
          "Arkan mengangguk kepada Olla. “Apa kabar?”",
          "“Baik,” jawab Olla singkat, lalu melirik Nana.",
          "Nana mencoba tersenyum. “Kamu sendiri?”",
          "“Baik. Kemarin maaf, ya. Ada urusan.”",
          "“Iya, nggak apa-apa.”",
          "Arkan seperti hendak mengatakan sesuatu, tetapi ponselnya kembali bergetar. Ia melihat layar sebentar.",
          "“Aku harus pergi dulu,” katanya.",
          "Nana mengangguk. “Hati-hati.”",
          "Arkan pergi setelah berpamitan singkat. Olla menunggu sampai laki-laki itu cukup jauh sebelum bertanya, “Kamu benar-benar nggak apa-apa?”",
          "Nana mengangguk, tetapi matanya mengikuti punggung Arkan sampai menghilang di antara keramaian.",
          "“Na,” panggil Olla lembut.",
          "“Aku cuma bingung,” ujar Nana akhirnya. “Dulu kalau batal ketemu, dia pasti langsung cari hari lain. Sekarang rasanya aku yang harus mengerti terus.”",
          "Olla menggenggam tangan sahabatnya. “Kamu boleh mengerti kesibukannya, tapi dia juga harus mengerti perasaanmu.”",
          "Nana menunduk. Kalimat itu sederhana, tetapi terasa tepat mengenai sesuatu yang selama ini ia coba abaikan.",
          "Malamnya Nana mencoba membicarakan hal itu lewat telepon.",
          "“Kan kemarin aku sudah minta maaf,” kata Arkan setelah Nana menjelaskan perasaannya.",
          "“Aku tahu. Aku nggak sedang mempermasalahkan kamu batal datang. Aku cuma berharap kita bisa cari waktu lain.”",
          "“Ya nanti kalau aku senggang.”",
          "Nana menggigit bibir. “Aku ngerti kamu sibuk. Tapi aku juga pengin merasa kalau kamu memang mau ketemu aku.”",
          "“Ya aku mau. Kalau nggak mau, buat apa aku pacaran sama kamu?”",
          "Nana terdiam. Ia tidak tahu bagaimana menjelaskan bahwa keinginan bertemu tidak cukup hanya diucapkan. Ia ingin melihat usaha kecil, seperti ajakan mengganti hari atau sekadar memberi kepastian.",
          "“Aku cuma kangen kita yang dulu,” katanya pelan.",
          "Arkan menghela napas. “Kita nggak mungkin setiap hari kayak awal pacaran, Nana.”",
          "“Aku nggak minta setiap hari.”",
          "“Terus kamu maunya apa?”",
          "Pertanyaan itu membuat Nana kehilangan kata-kata. Ia ingin menjawab bahwa ia hanya ingin mereka saling mengusahakan, tetapi nada Arkan membuatnya merasa seolah-olah permintaannya berlebihan.",
          "“Sudahlah,” ujar Nana akhirnya. “Mungkin aku lagi sensitif.”",
          "“Ya sudah. Jangan dipikirin.”",
          "Panggilan berakhir tidak lama setelah itu. Nana meletakkan ponsel dan menatap meja belajarnya. Untuk pertama kalinya, ia bertanya-tanya apakah setiap kali ia menyampaikan perasaan, ia akan selalu berakhir dengan meminta maaf."
        ]
      },
      {
        label: "Bab 07",
        judul: "Percakapan yang Tidak Lagi Sama",
        isi: [
          "Nana mulai berhati-hati ketika ingin bercerita. Ia memilah mana hal yang pantas disampaikan dan mana yang sebaiknya disimpan sendiri. Bukan karena Arkan pernah melarangnya bercerita, melainkan karena respons yang ia terima sering membuatnya merasa sedang mengganggu.",
          "Pagi itu Nana mendapat kabar bahwa salah satu tugas kelompoknya bermasalah. Seorang anggota tidak mengerjakan bagian yang sudah dibagi, sehingga Nana dan teman-temannya harus menyelesaikan ulang sebagian materi. Ia ingin mengeluh sebentar kepada Arkan.",
          "Nana: Hari ini aku pusing banget.",
          "Arkan: Kenapa lagi?",
          "Nana: Tugas kelompokku berantakan. Aku harus ngerjain ulang bagian orang.",
          "Arkan: Ya sudah, kerjain aja. Namanya juga tugas kelompok.",
          "Nana membaca balasan itu. Ia tidak berharap Arkan menyelesaikan masalahnya. Ia hanya ingin didengarkan.",
          "Nana: Iya, cuma capek aja.",
          "Arkan: Jangan dibawa stres. Aku lagi ada kerjaan.",
          "Nana: Oke.",
          "Ia mengunci layar. Beberapa menit kemudian, Olla duduk di sebelahnya di perpustakaan.",
          "“Kenapa mukamu?”",
          "“Kenapa memang?”",
          "“Kayak habis ditinggal dosen pembimbing.”",
          "Nana tertawa kecil. “Aku cerita ke Arkan, tapi kayaknya dia lagi sibuk.”",
          "“Dia jawab apa?”",
          "“Disuruh kerjain aja.”",
          "Olla menghela napas. “Mungkin dia memang sedang nggak bisa fokus.”",
          "“Iya, aku tahu.”",
          "“Tapi kamu tetap boleh kecewa.”",
          "Nana menatap layar laptopnya. “Aku nggak tahu harus cerita ke siapa kalau bukan ke dia.”",
          "“Kamu bisa cerita ke aku.”",
          "“Aku nggak mau terus-terusan mengeluh ke kamu.”",
          "“Memangnya sahabat gunanya apa?” Olla mengangkat alis. “Aku juga cerita banyak ke kamu. Kita gantian jadi tempat sampah emosi, tapi yang versi sehat.”",
          "Nana tertawa. “Tempat sampah?”",
          "“Tempat curhat premium. Ada garansi.”",
          "Mereka tertawa bersama. Untuk sesaat, beban Nana terasa lebih ringan.",
          "Sore harinya, Arkan mengirim pesan seolah tidak ada percakapan yang tertinggal.",
          "Arkan: Kamu udah makan?",
          "Nana: Udah.",
          "Arkan: Lagi apa?",
          "Nana: Ngerjain tugas.",
          "Arkan: Oke.",
          "Percakapan itu berhenti. Nana memandangi layar, lalu meletakkan ponsel. Ia tidak ingin menjadi orang yang selalu memulai pembicaraan, tetapi ia juga tidak ingin hubungan mereka berubah menjadi dua orang yang hanya bertukar laporan.",
          "Beberapa hari kemudian, mereka akhirnya bertemu. Nana memilih membicarakan hal itu secara langsung. Mereka duduk di sebuah kedai yang tidak terlalu ramai. Arkan sedang melihat menu ketika Nana membuka percakapan.",
          "“Kan, aku mau ngomong sesuatu.”",
          "Arkan mengangkat kepala. “Apa?”",
          "“Aku ngerasa akhir-akhir ini kita jarang ngobrol. Kalau aku cerita, kamu sering jawab singkat. Aku tahu kamu sibuk, tapi aku kadang cuma butuh didengarkan.”",
          "Arkan meletakkan menu. “Aku kan sudah bilang lagi banyak kerjaan.”",
          "“Aku tahu. Aku nggak minta kamu selalu ada setiap saat.”",
          "“Terus kenapa dibahas lagi?”",
          "“Karena aku masih ngerasain hal yang sama.”",
          "Arkan menghela napas. “Nana, aku juga punya kehidupan sendiri. Aku nggak bisa terus-terusan pegang HP.”",
          "Nana mengangguk pelan. “Aku nggak pernah minta kamu terus pegang HP.”",
          "“Tapi kamu selalu mempermasalahkan kalau aku lama balas.”",
          "“Aku bukan mempermasalahkan lama balasnya. Aku mempermasalahkan cara kita ngobrol sekarang.”",
          "Arkan terdiam, lalu kembali melihat menu. “Sudahlah. Kita makan dulu.”",
          "Nana menatapnya. Ada banyak kalimat yang ingin ia keluarkan, tetapi ia menelannya satu per satu. Ia tidak ingin makan siang itu berubah menjadi pertengkaran.",
          "Mereka memesan makanan. Sepanjang makan, pembicaraan hanya berputar pada hal-hal ringan. Arkan bercerita tentang pekerjaannya. Nana menanggapi seperlunya. Ketika mereka berpisah, Arkan mencium keningnya dan berkata agar ia hati-hati di jalan.",
          "Dari luar, mereka masih terlihat seperti pasangan biasa. Namun, Nana pulang dengan perasaan bahwa ada bagian dari dirinya yang tidak sampai kepada Arkan.",
          "Malam itu ia membuka ruang obrolan mereka dan membaca beberapa pesan lama. Ada masa ketika Arkan menanggapi cerita Nana dengan pertanyaan, candaan, dan perhatian kecil. Sekarang, percakapan mereka lebih sering berakhir dengan “oke”, “nanti”, atau “aku sibuk”.",
          "Nana menghapus air mata yang jatuh tanpa disadarinya. Ia belum ingin menyerah. Ia masih berharap laki-laki yang dulu mendengarkannya akan kembali."
        ]
      },
      {
        label: "Bab 08",
        judul: "Nama Perempuan Itu",
        isi: [
          "Nama perempuan itu pertama kali muncul tanpa sengaja.",
          "Nana sedang duduk di ruang keluarga ketika sebuah unggahan muncul di beranda media sosialnya. Ia mengenali Arkan dari foto yang diunggah seseorang. Arkan berdiri bersama beberapa teman, tersenyum ke arah kamera. Tidak ada yang aneh. Nana bahkan hampir melewatinya sampai matanya menangkap sosok perempuan yang berdiri cukup dekat di samping Arkan.",
          "Nama akun perempuan itu tertulis di keterangan foto: @____.",
          "Nana tidak langsung berpikir buruk. Arkan punya teman perempuan, dan itu bukan sesuatu yang harus dipermasalahkan. Namun, entah kenapa ia membuka profil akun tersebut. Ada beberapa foto kegiatan yang sama, komentar yang saling dibalas, dan satu unggahan yang membuat Nana berhenti menggulir.",
          "Perempuan itu mengunggah foto bersama beberapa orang. Arkan ada di sana. Di kolom komentar, mereka saling bercanda dengan cara yang terasa akrab.",
          "Nana mengunci ponsel. Ia mencoba kembali menonton acara televisi, tetapi pikirannya sudah terlanjur berkelana.",
          "Ia menunggu sampai malam untuk bertanya. Bukan dengan nada menuduh, hanya ingin tahu.",
          "Nana: Tadi kamu pergi sama teman-teman?",
          "Arkan: Iya. Kenapa?",
          "Nana: Aku lihat foto kamu di postingan seseorang.",
          "Arkan: Oh, yang tadi. Iya, kumpul biasa.",
          "Nana: Itu teman kerja kamu?",
          "Arkan: Ada teman kerja, ada teman lain juga.",
          "Nana: Yang namanya siapa? Yang berdiri dekat kamu.",
          "Balasan Arkan datang beberapa menit kemudian.",
          "Arkan: Teman. Kenapa memang?",
          "Nana mengetik pelan.",
          "Nana: Nggak apa-apa. Cuma nanya.",
          "Arkan: Kamu mulai lagi?",
          "Nana berhenti mengetik. Ia membaca kalimat itu beberapa kali. “Mulai lagi” seolah pertanyaan sederhana sudah menjadi kesalahan.",
          "Nana: Aku cuma tanya, Kan.",
          "Arkan: Dia teman. Jangan bikin masalah dari hal kecil.",
          "Nana menahan napas. Ia ingin menjelaskan bahwa ia tidak sedang melarang Arkan berteman dengan siapa pun. Ia hanya merasa asing karena baru mengetahui ada seseorang yang cukup dekat dengan kehidupan Arkan, sementara akhir-akhir ini ia sendiri merasa semakin jauh.",
          "Nana: Aku nggak bilang kamu nggak boleh punya teman perempuan. Aku cuma pengin tahu.",
          "Arkan: Ya sudah. Sekarang sudah tahu.",
          "Percakapan berhenti di sana.",
          "Nana meletakkan ponsel di meja. Ia tidak punya bukti apa pun bahwa ada sesuatu yang salah. Ia juga tidak ingin menjadi pasangan yang memeriksa setiap gerak-gerik. Namun, ada perasaan tidak nyaman yang tidak bisa ia abaikan.",
          "Keesokan harinya, Olla datang ke rumah Nana untuk mengerjakan tugas. Mereka duduk di lantai kamar, laptop terbuka di antara tumpukan buku.",
          "“Kamu kenapa dari tadi diam?” tanya Olla.",
          "Nana menceritakan unggahan yang ia lihat dan percakapannya dengan Arkan.",
          "Olla mendengarkan sampai selesai. “Kamu tahu perempuan itu?”",
          "“Nggak. Baru lihat kemarin.”",
          "“Arkan pernah cerita?”",
          "“Belum pernah.”",
          "“Terus kamu sudah tanya?”",
          "“Sudah. Katanya teman.”",
          "Olla mengangguk. “Kalau memang teman, ya bisa saja. Tapi aku ngerti kenapa kamu jadi kepikiran, apalagi belakangan kalian memang lagi nggak baik-baik saja.”",
          "Nana memeluk lutut. “Aku takut kalau aku tanya lagi, dia bilang aku cari masalah.”",
          "“Jangan menyalahkan diri sendiri karena ingin kejelasan. Tapi jangan juga menyimpulkan sesuatu hanya dari satu foto.”",
          "“Aku tahu.”",
          "Olla menutup laptop sebentar. “Yang penting, lihat bagaimana dia memperlakukan kamu. Kalau dia bisa menjelaskan dengan baik, harusnya kamu nggak perlu merasa bersalah karena bertanya.”",
          "Nana mengangguk. Ia berusaha memegang nasihat itu.",
          "Malamnya, Arkan mengirim pesan seperti biasa.",
          "Arkan: Kamu sudah tidur?",
          "Nana: Belum.",
          "Arkan: Besok kamu ada kelas?",
          "Nana: Ada pagi.",
          "Arkan: Jangan tidur malam.",
          "Nana menatap pesan itu. Ada bagian dari dirinya yang ingin kembali pada percakapan ringan seperti dulu. Ia membalas dengan sederhana.",
          "Nana: Iya. Kamu juga.",
          "Ia tidak menanyakan perempuan itu lagi. Belum. Ia memilih menunggu, berharap rasa tidak nyaman itu hanya muncul karena hubungan mereka sedang renggang.",
          "Namun, sebelum tidur, Nana kembali teringat nama akun yang tadi dilihatnya. Ia tidak tahu mengapa nama itu terasa begitu mengganggu. Yang ia tahu, untuk pertama kalinya ia merasa ada sesuatu dalam hubungan mereka yang tidak ia pahami, dan Arkan tidak benar-benar ingin membantunya memahami."
        ]
      },
      {
        label: "Bab 09",
        judul: "Bukti yang Tidak Ingin Kutemukan",
        isi: [
          "Nana sebenarnya tidak berniat mencari tahu lebih jauh. Ia sudah berusaha meyakinkan dirinya bahwa perempuan bernama Alya itu hanya teman Arkan. Ia tidak ingin menjadi seseorang yang memeriksa akun orang lain, menghitung komentar, atau menyusun dugaan dari potongan-potongan kecil. Namun, kadang jawaban datang bukan ketika kita mencarinya, melainkan ketika kita sedang berusaha menghindarinya.",
          "Malam itu Nana sedang menyelesaikan tugas di kamar. Olla sudah pulang sejak sore. Ponselnya tergeletak di samping laptop, sesekali menyala karena notifikasi grup kelas. Ketika sebuah pesan masuk dari akun yang tidak terlalu dikenalnya, Nana sempat mengira itu pesan promosi.",
          "Akun itu mengirim tangkapan layar sebuah unggahan. Di bawahnya ada satu kalimat pendek: “Maaf, aku nggak tahu kamu masih sama dia.”",
          "Nana mengerutkan kening. Ia membuka pesan tersebut dan memperbesar gambar yang dikirim. Foto itu memperlihatkan Arkan dan Alya di sebuah tempat makan. Mereka duduk berhadapan, bukan dalam rombongan seperti foto yang pernah Nana lihat. Di meja ada dua gelas minuman. Keterangan unggahan itu sudah dihapus, tetapi waktu pengambilannya terlihat jelas: beberapa hari lalu, pada malam ketika Arkan mengatakan sedang menyelesaikan urusan pekerjaan.",
          "Jari Nana mendadak dingin.",
          "Ia membaca pesan dari akun itu lagi. “Kamu siapa?” ketiknya.",
          "Balasan datang setelah beberapa menit. Pengirimnya mengaku mengenal Alya dan tidak ingin ikut campur, tetapi merasa Nana berhak tahu karena ia pernah melihat Arkan memperkenalkan dirinya sebagai laki-laki yang sedang tidak punya pasangan.",
          "Nana menatap layar begitu lama sampai matanya terasa perih. Ia tidak langsung percaya sepenuhnya. Ia ingin ada penjelasan lain. Ia ingin foto itu salah waktu, salah orang, atau sekadar pertemuan biasa yang disalahartikan. Namun, ada satu hal yang membuat dadanya semakin sesak: tanggal foto itu sama dengan malam ketika ia menunggu panggilan Arkan yang tidak pernah datang.",
          "Nana membuka ruang obrolan Arkan. Ia menggulir ke pesan beberapa hari sebelumnya.",
          "Nana: Kamu jadi pulang cepat?",
          "Arkan: Iya, lagi ada urusan.",
          "Nana: Jangan lupa makan.",
          "Arkan: Iya.",
          "Nana menutup mata. Ia ingat malam itu. Ia bahkan sempat mengirim pesan lagi sebelum tidur, berharap Arkan mengabari bahwa semuanya baik-baik saja. Pesan itu hanya dibalas keesokan paginya dengan satu kata: “Pagi.”",
          "Nana meletakkan ponsel. Ia mencoba menarik napas panjang, tetapi dadanya terasa berat. Ia bangkit, berjalan ke kamar mandi, membasuh wajah, lalu kembali duduk di tepi kasur. Air matanya jatuh sebelum ia sempat memutuskan ingin menangis atau tidak.",
          "Ia menghubungi Olla.",
          "Panggilan tersambung pada dering kedua.",
          "“Na? Kenapa?”",
          "Nana mencoba bicara, tetapi suaranya patah. “Oll…”",
          "Olla langsung berubah serius. “Kamu kenapa? Ada apa?”",
          "“Aku dapat foto Arkan sama perempuan itu.”",
          "“Foto apa?”",
          "Nana mengirim tangkapan layar. Olla tidak langsung bicara setelah membukanya. Ia membaca pesan yang menyertai foto itu, lalu bertanya dengan hati-hati, “Kamu mau aku ke sana?”",
          "Nana mengangguk meski Olla tidak bisa melihatnya. “Iya. Bisa?”",
          "“Aku berangkat sekarang.”",
          "Selama menunggu Olla, Nana duduk memeluk bantal. Ia tidak tahu apa yang paling menyakitkan: kemungkinan Arkan berbohong, kenyataan bahwa ia mungkin dekat dengan perempuan lain, atau fakta bahwa selama ini Nana terus menyalahkan dirinya sendiri karena merasa kurang dimengerti.",
          "Ketika Olla tiba, Nana membuka pintu dengan mata sembap. Olla tidak langsung bertanya. Ia memeluk sahabatnya erat-erat dan membiarkan Nana menangis di bahunya.",
          "“Aku belum tahu semuanya,” kata Nana setelah beberapa lama. “Aku belum tanya Arkan.”",
          "“Kita nggak perlu memutuskan apa pun malam ini,” jawab Olla. “Kamu boleh tenang dulu.”",
          "“Tapi aku takut kalau ternyata benar.”",
          "Olla mengusap punggungnya. “Aku tahu.”",
          "“Aku selama ini berusaha ngerti dia, Oll. Aku pikir dia cuma sibuk. Aku pikir mungkin aku yang terlalu banyak minta.”",
          "“Kamu nggak salah karena ingin diperlakukan dengan jujur.”",
          "Nana menangis lagi. Malam itu ia tidak mencari jawaban dari internet, tidak menghubungi teman-teman Arkan, dan tidak mengirim pesan panjang. Ia hanya membiarkan dirinya merasa terluka. Untuk pertama kalinya, ia tidak buru-buru mencari alasan untuk membela seseorang yang belum tentu sedang membelanya.",
          "Menjelang tengah malam, Nana akhirnya membuka ruang obrolan Arkan. Ia mengetik satu pesan, menghapusnya, lalu mengetik ulang.",
          "Nana: Besok kita bisa ketemu? Ada yang mau aku tanyakan.",
          "Arkan: Tentang apa?",
          "Nana: Aku mau bicara langsung.",
          "Arkan: Sekarang aja.",
          "Nana: Besok, Kan.",
          "Arkan: Oke.",
          "Nana mematikan layar. Ia tidak ingin percakapan penting itu berlangsung melalui pesan singkat. Ia ingin melihat wajah Arkan ketika menjelaskan. Ia ingin mendengar kebenaran, sekalipun kebenaran itu akan menghancurkan sesuatu yang selama ini ia jaga.",
          "Olla tidur di kamar Nana malam itu. Sebelum memejamkan mata, ia berkata, “Apa pun yang terjadi besok, jangan merasa kamu harus menerima penjelasan yang nggak masuk akal hanya karena kamu masih sayang.”",
          "Nana mengangguk dalam gelap.",
          "“Aku takut kehilangan dia,” bisiknya.",
          "Olla menggenggam tangannya. “Aku tahu. Tapi jangan sampai karena takut kehilangan dia, kamu kehilangan dirimu sendiri.”",
          "Kalimat itu menetap di kepala Nana sampai pagi."
        ]
      },
      {
        label: "Bab 10",
        judul: "Ketika Kebenaran Akhirnya Terucap",
        isi: [
          "Nana memilih tempat bertemu yang cukup tenang. Ia datang lebih dulu, memesan air mineral, lalu duduk menghadap pintu. Sepanjang menunggu, ia berulang kali merapikan ujung lengan bajunya. Bukan karena bajunya kusut, melainkan karena tangannya tidak tahu harus melakukan apa.",
          "Arkan datang sekitar lima belas menit kemudian. Ia menarik kursi di hadapan Nana dan meletakkan ponsel di meja.",
          "“Kamu mau ngomong apa?” tanyanya.",
          "Nana menatapnya. “Aku mau tanya soal Alya.”",
          "Arkan menghela napas pendek. “Lagi?”",
          "“Aku dapat foto kalian berdua.”",
          "“Foto dari siapa?”",
          "“Itu bukan yang penting. Aku cuma mau tahu, kamu sebenarnya ada hubungan apa sama dia?”",
          "“Nggak ada.”",
          "“Kalau nggak ada, kenapa kamu ketemu dia berdua?”",
          "“Memangnya aku nggak boleh ketemu teman?”",
          "“Boleh. Aku nggak pernah bilang kamu nggak boleh punya teman. Tapi kamu bilang malam itu ada urusan pekerjaan. Kamu nggak bilang pergi sama dia.”",
          "Arkan mengusap wajah. “Aku tahu kamu bakal bereaksi begini.”",
          "Nana terdiam sesaat. “Jadi kamu memang sengaja nggak cerita?”",
          "“Karena aku tahu kamu akan salah paham.”",
          "“Aku bertanya karena ada hal yang kamu sembunyikan, Kan. Bukan karena aku ingin melarang kamu berteman.”",
          "Arkan melihat ke arah lain. Nana menunggu. Ia ingin Arkan menatapnya dan menjelaskan dengan jujur. Beberapa detik berlalu sebelum laki-laki itu berkata, “Kami memang sempat dekat.”",
          "Kata-kata itu terdengar begitu sederhana. Tidak ada suara keras, tidak ada benda jatuh, tetapi seolah seluruh suara di sekitar Nana menghilang.",
          "“Dekat seperti apa?” tanyanya pelan.",
          "Arkan diam.",
          "“Kan, aku perlu tahu.”",
          "“Kami sering ngobrol.”",
          "“Sejak kapan?”",
          "“Beberapa waktu.”",
          "“Waktu kita masih pacaran?”",
          "Arkan tidak menjawab. Dan diamnya sudah cukup menjadi jawaban.",
          "Nana menunduk. Ia meremas jemarinya sendiri agar tidak gemetar. “Kamu pernah bilang kamu sibuk kerja. Kamu bilang kamu capek. Sementara kamu punya waktu buat ketemu dia?”",
          "“Jangan dibesar-besarkan. Aku nggak bermaksud menyakiti kamu.”",
          "“Tapi kamu tetap melakukannya.”",
          "Arkan menghela napas. “Aku juga lagi bingung sama hubungan kita.”",
          "Nana mengangkat wajah. “Kalau kamu bingung, kenapa nggak ngomong ke aku? Kenapa harus ada orang lain dulu?”",
          "“Aku nggak tahu cara ngomongnya.”",
          "“Jadi kamu memilih membuat aku merasa semuanya baik-baik saja?”",
          "Arkan terdiam lagi. Nana bisa melihat bahwa laki-laki itu mulai tidak nyaman. Dulu, ketika mereka bertengkar, Arkan biasanya berusaha menenangkan. Sekarang ia justru terlihat ingin percakapan itu segera selesai.",
          "“Aku minta maaf,” katanya akhirnya.",
          "Nana mengangguk pelan. Ia menunggu kalimat berikutnya, tetapi tidak ada.",
          "“Cuma itu?”",
          "“Aku sudah bilang aku minta maaf.”",
          "“Terus kamu mau bagaimana?”",
          "Arkan mengusap tengkuk. “Aku nggak tahu.”",
          "Nana merasakan sesuatu di dalam dirinya patah dengan sangat tenang. Ia datang dengan harapan akan mendengar penjelasan, mungkin juga permintaan maaf yang sungguh-sungguh. Namun, yang ia temukan justru seseorang yang tidak tahu apakah masih ingin memperjuangkan hubungan mereka.",
          "“Aku selama ini berusaha mengerti kamu,” kata Nana. Suaranya bergetar, tetapi ia tetap melanjutkan. “Aku nggak marah kalau kamu sibuk. Aku nggak minta kamu selalu balas pesan. Aku cuma minta kamu jujur dan mau mendengarkan kalau aku bilang ada sesuatu yang bikin aku sakit hati.”",
          "“Nana…”",
          "“Biar aku selesai dulu.” Nana menarik napas. “Setiap kali aku bilang aku sedih, kamu bilang aku terlalu sensitif. Setiap kali aku ingin ngobrol, kamu bilang aku mempermasalahkan hal kecil. Aku terus berpikir mungkin aku harus lebih sabar. Tapi ternyata, selama aku sibuk memaklumi kamu, kamu malah membiarkan orang lain masuk.”",
          "Arkan menatap meja. “Aku salah.”",
          "“Iya,” jawab Nana. “Kamu salah.”",
          "Mereka diam cukup lama. Nana tidak tahu apakah ia sedang menunggu Arkan meminta kesempatan atau sedang mengumpulkan keberanian untuk pergi.",
          "“Aku masih sayang sama kamu,” kata Arkan akhirnya.",
          "Air mata Nana menggenang. “Aku juga pernah sangat sayang sama kamu.”",
          "“Pernah?”",
          "Nana menelan ludah. “Aku nggak tahu harus menyebut perasaanku sekarang apa. Aku masih peduli, tapi aku juga capek.”",
          "Arkan mencoba meraih tangannya. Nana menarik jemarinya perlahan, bukan dengan kasar, tetapi cukup jelas untuk menunjukkan bahwa ia belum ingin disentuh.",
          "“Aku butuh waktu,” kata Nana.",
          "Arkan mengangguk. “Oke.”",
          "Nana berdiri. Ia membayar minumannya sendiri, lalu mengambil tas. Sebelum pergi, ia menoleh sekali lagi.",
          "“Aku harap kamu belajar jujur, Kan. Bukan cuma supaya hubungan berikutnya berhasil, tapi karena orang lain juga punya perasaan.”",
          "Ia berjalan keluar tanpa menunggu jawaban.",
          "Di luar, udara terasa panas. Nana berhenti di sisi bangunan, membuka ponsel, lalu menelepon Olla. Begitu panggilan tersambung, ia hanya mampu berkata, “Oll, ternyata benar.”",
          "Olla tidak bertanya lebih jauh. “Kamu di mana? Aku jemput.”",
          "Nana menyebutkan lokasinya. Setelah itu, ia duduk di bangku dekat pintu masuk dan menangis tanpa suara. Ia tahu pembicaraan tadi belum menjawab semua pertanyaan. Namun, ia sudah mendengar hal yang paling ia takutkan: Arkan memang membiarkan kedekatan dengan perempuan lain tumbuh ketika mereka masih bersama."
        ]
      },
      {
        label: "Bab 11",
        judul: "Akhir dari Cerita Kita",
        isi: [
          "Olla datang tidak lama kemudian. Ia menemukan Nana duduk dengan mata merah dan tas yang dipeluk erat di pangkuan. Tanpa banyak bicara, Olla duduk di sampingnya.",
          "“Sudah selesai bicara?” tanya Olla lembut.",
          "Nana mengangguk.",
          "“Dia mengakui?”",
          "“Iya.”",
          "Olla menarik napas panjang. “Kamu mau pulang?”",
          "Nana mengangguk lagi. Kali ini ia tidak berusaha menahan air mata. Olla merangkul bahunya dan mengantarnya ke mobil.",
          "Sepanjang perjalanan, Nana lebih banyak diam. Ponselnya beberapa kali menyala, tetapi ia tidak membukanya. Ia tahu mungkin Arkan mengirim pesan. Untuk sementara, ia tidak sanggup membaca apa pun dari laki-laki itu.",
          "Sesampainya di rumah, Nana masuk kamar dan meletakkan tas di lantai. Ia duduk di tepi kasur, menatap buku hadiah Arkan yang masih tersimpan di meja. Tulisan di halaman pertama terasa berbeda sekarang. Dulu kalimat itu membuatnya tersenyum. Kini, ia tidak tahu apakah harus menyimpan buku itu atau memasukkannya ke dalam kotak.",
          "Olla duduk di sampingnya. “Kamu mau cerita?”",
          "“Aku nggak tahu harus mulai dari mana.”",
          "“Mulai dari yang paling ingin kamu keluarkan.”",
          "Nana menunduk. “Aku sedih karena dia dekat sama orang lain. Tapi aku juga sedih karena selama ini aku merasa sendirian, bahkan waktu masih punya pacar.”",
          "Olla mengangguk.",
          "“Aku berkali-kali mikir mungkin aku kurang pengertian. Mungkin aku terlalu sering cerita. Mungkin aku harus lebih santai. Ternyata bukan cuma soal dia sibuk.”",
          "“Kamu sudah berusaha, Na.”",
          "“Tapi kenapa rasanya tetap kayak aku yang gagal?”",
          "“Karena kamu kehilangan sesuatu yang kamu rawat dengan sungguh-sungguh. Wajar kalau kamu mencari-cari bagian mana yang salah. Tapi keputusan Arkan untuk tidak jujur adalah tanggung jawab Arkan, bukan kesalahan kamu.”",
          "Nana menutup wajah dengan kedua tangan. Olla membiarkannya menangis.",
          "Malam itu Arkan mengirim beberapa pesan.",
          "Arkan: Aku minta maaf.",
          "Arkan: Aku nggak mau semuanya berakhir begini.",
          "Arkan: Bisa kita bicara lagi?",
          "Nana membaca semuanya, tetapi tidak membalas. Ia belum siap. Ia juga tidak ingin memberi harapan hanya karena merasa kasihan.",
          "Menjelang tengah malam, sebuah pesan baru masuk.",
          "Arkan: Aku masih sayang kamu, Nana.",
          "Nana menatap kalimat itu lama. Dulu, ia mungkin akan langsung membalas bahwa ia juga sayang. Sekarang, ia menyadari bahwa kata-kata itu tidak cukup untuk menghapus kebohongan dan kesepian yang sudah ia rasakan.",
          "Ia akhirnya mengetik:",
          "Nana: Aku butuh waktu dan jarak. Tolong hormati itu dulu.",
          "Arkan: Aku ngerti.",
          "Nana meletakkan ponsel. Ia tidak memblokir Arkan malam itu. Ia hanya membiarkan ruang obrolan tersebut diam.",
          "Hari-hari setelahnya terasa aneh. Nana masih menjalani rutinitas: kuliah, mengerjakan tugas, makan, dan tidur. Namun, ada kebiasaan yang mendadak kehilangan tempat. Tidak ada lagi pesan untuk mengabari bahwa ia sudah sampai kampus. Tidak ada lagi panggilan sebelum tidur. Tidak ada lagi seseorang yang menanyakan apakah ia sudah makan.",
          "Beberapa kali Nana hampir mengirim pesan kepada Arkan ketika melihat sesuatu yang lucu. Jarinya bahkan sempat membuka ruang obrolan mereka. Namun, ia selalu berhenti sebelum menekan tombol kirim.",
          "Olla berusaha mengajaknya keluar. Mereka membeli makanan kesukaan Nana, menonton film, dan berjalan di toko buku. Pada awalnya Nana sering melamun. Tetapi Olla tidak memaksanya untuk segera ceria.",
          "“Kalau hari ini kamu cuma sanggup makan dan tidur, nggak apa-apa,” kata Olla suatu sore. “Besok kita coba lagi.”",
          "Nana tersenyum kecil. “Kamu nggak capek nemenin aku?”",
          "“Capek kalau kamu nggak mau makan. Kalau cuma nemenin kamu, belum.”",
          "Nana tertawa. Untuk pertama kalinya setelah beberapa hari, tawanya terdengar lebih lepas.",
          "Beberapa minggu kemudian, Nana mulai mengumpulkan barang-barang kecil yang mengingatkannya pada Arkan. Tiket tempat wisata, bungkus hadiah, dan catatan pendek ia masukkan ke sebuah kotak. Ia tidak membuangnya dengan marah. Ia hanya ingin menyimpannya di tempat yang tidak terus-menerus terlihat.",
          "Buku hadiah Arkan tetap ia simpan di rak. Ia belum sanggup membacanya lagi, tetapi ia juga tidak ingin menghapus seluruh masa lalu seolah tidak pernah ada.",
          "Sebab hubungan itu pernah membuatnya bahagia. Dan mengakui bahwa sesuatu pernah indah tidak berarti ia harus kembali ke sana."
        ]
      },
      {
        label: "Bab 12",
        judul: "Belajar Menjadi Baik-Baik Saja",
        isi: [
          "Pulih ternyata tidak berjalan lurus. Ada hari ketika Nana merasa sudah jauh lebih baik, lalu keesokan harinya sebuah lagu bisa membuatnya kembali mengingat banyak hal. Ada pagi ketika ia bangun dengan ringan, lalu malamnya ia menangis karena mimpi tentang seseorang yang sudah tidak lagi menjadi bagian dari hidupnya.",
          "Nana mulai membuat rutinitas kecil. Ia bangun lebih pagi, merapikan tempat tidur, sarapan sebelum berangkat kuliah, dan menyelesaikan tugas tanpa menunggu suasana hati sempurna. Ia kembali membaca novel yang sempat tertunda. Sesekali ia memasak bersama ibunya. Hal-hal sederhana itu perlahan mengisi ruang kosong yang dulu selalu ia sisakan untuk Arkan.",
          "Olla menjadi teman yang paling sering mengingatkannya untuk tidak mengurung diri.",
          "“Besok ikut aku, ya,” kata Olla melalui telepon.",
          "“Ke mana?”",
          "“Cari makan. Terus jalan-jalan sedikit.”",
          "“Aku ada tugas.”",
          "“Kerjakan pagi. Kita keluar sore.”",
          "Nana tertawa. “Kamu sudah bikin jadwal hidupku?”",
          "“Kalau aku nggak bikin, kamu bakal menghabiskan akhir pekan sama laptop dan pikiran sendiri.”",
          "“Memang tugasnya banyak.”",
          "“Dan kamu butuh udara.”",
          "Akhirnya Nana setuju. Mereka pergi ke sebuah pusat perbelanjaan, makan, lalu melihat-lihat toko pakaian. Olla mencoba beberapa baju dan meminta pendapat Nana untuk setiap pilihan.",
          "“Yang ini bagus nggak?”",
          "“Bagus.”",
          "“Jawabanmu terlalu cepat. Kamu lihat dulu.”",
          "Nana memperhatikan Olla dari ujung kepala sampai kaki. “Bagus. Cocok sama kamu.”",
          "“Kalau kamu?”",
          "“Aku cuma mau lihat-lihat.”",
          "Olla mengambil satu atasan dari rak dan menyodorkannya. “Coba ini.”",
          "“Aku nggak butuh.”",
          "“Bukan berarti kamu nggak boleh beli sesuatu yang kamu suka.”",
          "Nana akhirnya mencoba baju itu. Ketika melihat dirinya di cermin, ia tersenyum kecil. Bukan karena baju itu istimewa, tetapi karena ia mulai merasa nyaman memperhatikan dirinya sendiri lagi.",
          "Mereka duduk di kedai setelah berbelanja. Olla mengaduk minumannya sambil bertanya, “Kamu masih kepikiran Arkan?”",
          "Nana tidak langsung menjawab. “Kadang.”",
          "“Masih mau balikan?”",
          "Nana menatap meja. “Aku nggak tahu. Ada bagian dari aku yang kangen sama dia yang dulu. Tapi aku juga ingat bagaimana rasanya waktu dia nggak mau dengar aku.”",
          "Olla mengangguk. “Mungkin yang kamu rindukan bukan keadaan kalian sekarang. Kamu merindukan kenangan ketika semuanya masih baik.”",
          "Nana menghela napas. “Bisa jadi.”",
          "Ponsel Nana bergetar. Nama Arkan muncul. Pesannya singkat.",
          "Arkan: Kamu apa kabar?",
          "Nana menatap layar. Ia tidak merasa marah seperti hari pertama mengetahui semuanya. Namun, ia juga belum ingin membuka percakapan panjang.",
          "Nana: Baik. Semoga kamu juga baik.",
          "Arkan: Aku kangen ngobrol sama kamu.",
          "Nana membaca pesan itu, lalu meletakkan ponsel menghadap ke bawah.",
          "Olla tidak bertanya, tetapi ia melihat perubahan ekspresi Nana. “Dia?”",
          "Nana mengangguk.",
          "“Kamu mau balas?”",
          "“Sudah.”",
          "“Terus?”",
          "“Cukup.”",
          "Olla tersenyum tipis. “Kamu mulai bisa menentukan batas.”",
          "Nana menatap sahabatnya. “Aku masih belajar.”",
          "“Pelan-pelan.”",
          "Malam itu, setelah pulang, Nana membuka aplikasi catatan di ponselnya. Ia menulis beberapa kalimat untuk dirinya sendiri:",
          "Aku boleh sedih, tapi aku tidak harus kembali ke tempat yang membuatku merasa sendirian. Aku boleh mengingat hal baik tanpa menyangkal hal buruk. Aku tidak perlu membuktikan bahwa aku cukup baik untuk seseorang yang memilih tidak jujur.",
          "Ia membaca tulisan itu sekali lagi, lalu menyimpannya.",
          "Beberapa hari kemudian, Nana dan Olla menghabiskan waktu di kampus. Mereka duduk di bawah pohon rindang setelah kelas, membicarakan rencana liburan singkat dan tugas yang belum selesai. Nana tertawa ketika Olla salah menyebut nama dosen. Untuk pertama kalinya, ia menyadari bahwa dirinya bisa tertawa tanpa merasa sedang berpura-pura.",
          "“Eh, Na,” kata Olla tiba-tiba. “Kamu sadar nggak, akhir-akhir ini kamu sudah jarang melamun?”",
          "“Memangnya dulu aku sering?”",
          "“Sering banget. Kadang aku ngomong panjang, kamu cuma jawab ‘hmm’.”",
          "Nana tertawa. “Maaf.”",
          "“Nggak usah minta maaf. Aku cuma senang lihat kamu mulai balik jadi diri sendiri.”",
          "Nana menyandarkan punggung ke bangku. “Aku juga senang.”",
          "Ia tidak tahu kapan tepatnya luka itu akan benar-benar sembuh. Mungkin tidak ada tanggal pasti. Tetapi hari itu, di bawah langit yang cerah, Nana merasa dirinya sedang bergerak maju.",
          "Ia belum mencari cinta baru. Ia bahkan belum ingin memikirkan hubungan. Ia hanya ingin hidupnya terasa utuh tanpa harus menunggu seseorang mengisi setiap ruang.",
          "Dan untuk sekarang, itu sudah cukup."
        ]
      },
      {
        label: "Bab 13",
        judul: "Pertemuan yang Tidak Direncanakan",
        isi: [
          "Hari Sabtu itu sebenarnya tidak ada dalam rencana Nana. Ia hanya berniat menemani Olla membeli beberapa perlengkapan untuk tugas kuliah, lalu pulang sebelum sore. Namun, seperti kebanyakan rencana yang dibuat Olla, semuanya berubah begitu sahabatnya itu menerima telepon dari Tomi.",
          "“Sayang, kamu di mana?” suara Tomi terdengar dari pengeras suara ponsel Olla.",
          "“Di toko alat tulis. Kenapa?”",
          "“Aku sama Fariz mau makan di sekitar sini. Kalian sudah makan?”",
          "Olla menoleh kepada Nana dengan senyum yang langsung membuat Nana curiga.",
          "“Belum,” jawab Olla. “Kenapa?”",
          "“Ya sudah, gabung. Aku traktir.”",
          "“Wah, kalau soal traktir, aku bisa mengatur jadwal,” sahut Olla.",
          "Nana menggeleng sambil tertawa kecil. “Kamu itu kalau dengar kata makan gratis langsung berubah.”",
          "Olla menutup mikrofon sebentar. “Diam. Ini strategi mempertahankan hubungan.”",
          "“Strategi menghabiskan uang pacar,” balas Nana.",
          "Setengah jam kemudian, mereka tiba di sebuah tempat makan yang tidak terlalu ramai. Tomi sudah duduk di meja dekat jendela. Di hadapannya ada seorang laki-laki yang belum pernah Nana temui. Seragamnya tidak ia kenakan; ia memakai kaus gelap sederhana dan celana panjang. Rambutnya rapi, posturnya tegap, dan wajahnya terlihat tenang.",
          "“Itu Tomi,” bisik Olla, seolah Nana belum mengenal pacarnya sendiri. “Yang sebelahnya Fariz.”",
          "Nana mengangguk.",
          "“Assalamualaikum,” sapa Tomi ketika mereka mendekat.",
          "“Waalaikumsalam,” jawab Olla. Ia langsung duduk di samping Tomi, sementara Nana memilih kursi di seberang mereka.",
          "Tomi menunjuk laki-laki di sampingnya. “Nan, kenalin. Ini Giviel Alfarizi. Panggil Fariz. Teman dekatku.”",
          "Fariz berdiri sedikit untuk menyambut. “Hai. Fariz.”",
          "“Nana,” jawabnya singkat. “Alzeana.”",
          "“Sudah tahu,” kata Tomi cepat. “Olla sering cerita.”",
          "Olla langsung melotot. “Cerita apa?”",
          "“Cerita kalau sahabatmu ini suka menyuruh orang cepat-cepat kalau lagi lapar.”",
          "“Itu bukan cerita, itu fakta,” kata Nana.",
          "Fariz tersenyum tipis. “Berarti aku harus pesan makanan sebelum dimarahi.”",
          "Nana ikut tersenyum, sekadarnya. Percakapan itu ringan, tidak membuatnya merasa harus bersikap lebih ramah dari yang ia inginkan. Ia juga tidak merasa perlu menjelaskan apa pun tentang masa lalunya. Hari itu ia datang untuk makan bersama sahabatnya, bukan untuk mencari kenalan baru.",
          "Mereka berbincang tentang hal-hal sederhana. Tomi bercerita soal jadwal tugasnya yang berubah, Olla mengeluh karena sulit menentukan waktu bertemu, dan Nana sesekali menimpali dengan candaan. Fariz lebih banyak mendengarkan. Sesekali ia menanggapi ucapan Tomi, tetapi tidak berusaha mengambil alih percakapan.",
          "“Kamu kuliah di mana, Nan?” tanya Fariz ketika obrolan sempat berhenti.",
          "Nana menyebutkan kampus dan jurusannya.",
          "“Lagi sibuk-sibuknya tugas?”",
          "“Lumayan. Minggu ini ada beberapa tugas kelompok.”",
          "“Semangat,” ucap Fariz. “Jangan lupa istirahat juga.”",
          "Kalimat itu sederhana. Nana mengangguk dan kembali melihat menu, tidak memberi arti lebih pada ucapan tersebut.",
          "Setelah makan, Tomi mengajak mereka mengambil foto bersama. Olla berdiri di samping Tomi, sementara Nana berdiri agak ke pinggir. Fariz berada di sebelah Tomi. Ketika foto diambil, Olla sengaja menarik Nana mendekat.",
          "“Jangan jauh-jauh. Nanti kelihatan kayak bukan teman kami,” katanya.",
          "“Memang aku cuma ikut makan,” balas Nana.",
          "“Sudah, senyum!”",
          "Mereka tertawa tepat ketika kamera menangkap gambar.",
          "Dalam perjalanan pulang, Olla masih sibuk melihat foto-foto tadi. “Fariz orangnya baik, ya.”",
          "Nana meliriknya. “Kamu baru ngobrol sebentar.”",
          "“Justru dari ngobrol sebentar juga bisa kelihatan orang sopan atau enggak.”",
          "“Terus?”",
          "“Terus nggak ada. Aku cuma bilang.”",
          "Nana menggeleng. “Jangan mulai menjodoh-jodohkan.”",
          "Olla tertawa keras. “Aku belum bilang apa-apa!”",
          "“Tapi mukamu sudah.”",
          "Malamnya, Nana kembali ke rutinitas. Ia mandi, merapikan meja belajar, lalu membuka laptop untuk mengerjakan tugas. Pertemuan siang tadi hanya menjadi satu kejadian kecil di akhir pekan. Ia tidak menunggu pesan dari siapa pun dan tidak mencari tahu lebih jauh tentang laki-laki bernama Fariz itu.",
          "Ia bahkan hampir lupa wajahnya ketika sebuah notifikasi muncul di ponsel.",
          "Olla mengirim foto mereka berempat.",
          "Olla: lucu juga foto kita wkwk",
          "Nana: yang lucu cuma kamu sama Tomi",
          "Olla: ih. Fariz juga lumayan fotogenik ya",
          "Nana: OLLA.",
          "Olla: APA? AKU CUMA KOMENTAR.",
          "Nana tertawa sendiri. Setelah membalas dengan stiker, ia meletakkan ponsel dan kembali mengetik tugas.",
          "Ada pertemuan yang memang hanya menjadi pertemuan. Tidak semua orang yang baru dikenal harus diberi tempat khusus dalam hidup. Untuk saat itu, Nana masih ingin menjaga dunianya tetap sederhana: kuliah, sahabat, keluarga, dan dirinya sendiri."
        ]
      },
      {
        label: "Bab 14",
        judul: "Giviel Alfarizi",
        isi: [
          "Nama Giviel Alfarizi kembali muncul beberapa hari setelah pertemuan itu, bukan melalui pesan pribadi, melainkan dari cerita Olla yang tidak pernah kehabisan bahan obrolan.",
          "Sore itu Nana dan Olla sedang duduk di kantin kampus. Nana membuka laptop, sedangkan Olla sibuk membalas pesan Tomi.",
          "“Tomi bilang Fariz tadi nanya tugas kamu sudah selesai atau belum,” ujar Olla tiba-tiba.",
          "Nana mengangkat wajah. “Kenapa dia nanya?”",
          "“Katanya waktu makan kemarin kamu cerita ada tugas kelompok.”",
          "“Terus?”",
          "“Ya aku jawab belum tahu. Memangnya kenapa?”",
          "“Nggak kenapa-kenapa. Aku cuma heran kamu bisa tahu semua percakapan Tomi.”",
          "Olla terkekeh. “Pacarku itu sumber informasi terpercaya.”",
          "Nana kembali melihat layar laptop. “Bilang saja aku masih mengerjakan.”",
          "Olla mengetik balasan, lalu meletakkan ponselnya. “Fariz itu memang begitu. Kalau sudah kenal, dia suka memastikan orang-orang di sekitarnya baik-baik saja.”",
          "Nana tidak menjawab. Ia menghargai perhatian, tetapi belum ingin salah mengartikan keramahan seseorang. Ada bagian dari dirinya yang masih belajar membedakan perhatian tulus dengan janji-janji yang terdengar indah.",
          "Malam harinya, Nana sedang menggulir TikTok setelah menyelesaikan tugas. Ia mengunggah video singkat, lalu membalas beberapa komentar. Seperti biasa, ia tidak terlalu memikirkan siapa saja yang menonton. Akun itu menjadi tempatnya membagikan hal-hal ringan: potongan lagu, kegiatan sehari-hari, dan sesekali siaran langsung ketika sedang ingin mengobrol.",
          "Sementara itu, di tempat lain, Fariz sedang beristirahat setelah menyelesaikan beberapa urusan. Tomi mengirim tautan akun TikTok Nana ke grup percakapan mereka.",
          "Tomi: Ini akun Nana. Biar kalau mau lihat live-nya nggak nyasar.",
          "Fariz: Aku nggak minta.",
          "Tomi: Tapi kamu buka juga kan?",
          "Fariz: Berisik.",
          "Tomi: WKWKWK.",
          "Fariz membuka profil itu. Ia melihat beberapa video Nana, termasuk video sederhana ketika perempuan itu tertawa bersama Olla. Tidak ada hal yang berlebihan. Nana tampak ceria, tetapi dari beberapa unggahan ia juga terlihat menikmati waktunya sendiri.",
          "Fariz menonton satu video sampai selesai, lalu menutup aplikasi. Ia tidak langsung mengirim pesan. Baginya, mengenal seseorang tidak harus dimulai dengan membuat orang itu merasa sedang diperhatikan terus-menerus.",
          "Hari-hari berikutnya, ia beberapa kali melihat unggahan Nana lewat beranda. Kadang ia memberi tanda suka, kadang hanya menonton. Ia mulai mengenali hal-hal kecil: Nana suka menggunakan lagu yang sedang populer, sering mengunggah suasana langit, dan sesekali membuat video bersama Olla yang penuh tawa.",
          "Suatu malam Tomi meneleponnya.",
          "“Gimana?” tanya Tomi tanpa salam.",
          "“Gimana apanya?”",
          "“Jangan pura-pura. Kamu sudah lihat akun Nana?”",
          "“Sudah.”",
          "“Terus?”",
          "“Terus ya sudah.”",
          "Tomi tertawa. “Kamu kalau sama orang lain bisa banyak omong. Kalau ditanya soal perempuan, jawabannya pendek semua.”",
          "“Memangnya harus bagaimana?”",
          "“Kenalan. Ngobrol. Jangan cuma jadi penonton.”",
          "Fariz terdiam sejenak. “Aku nggak mau ganggu dia.”",
          "“Ya makanya kenalan baik-baik. Kalau dia nggak nyaman, jangan dipaksa.”",
          "“Aku tahu.”",
          "“Bagus. Satu lagi, jangan sok jadi pahlawan. Nana baru melewati hubungan yang nggak gampang. Olla pernah cerita sedikit.”",
          "Fariz menghela napas. “Aku nggak berniat jadi penyelamat siapa-siapa, Tom. Aku cuma mau kenal kalau dia juga mau.”",
          "“ Nah, itu baru benar.”",
          "Fariz menutup telepon setelah berpamitan. Ia kembali membuka TikTok, melihat Nana baru saja mengunggah video. Kali ini ia memberi tanda suka, lalu meletakkan ponsel.",
          "Di sisi lain, Nana sama sekali tidak tahu percakapan dua sahabat itu. Ia sedang duduk di kasur, menyisir rambut setelah mandi, lalu membalas pesan Olla tentang jadwal kuliah esok hari.",
          "Nana: Besok jangan telat.",
          "Olla: Kamu yang jangan lama pilih baju.",
          "Nana: Aku selalu tepat waktu.",
          "Olla: KITA PUNYA DEFINISI WAKTU YANG BERBEDA.",
          "Nana tertawa. Ia tidak menyadari bahwa sebuah perkenalan singkat di akhir pekan telah membuka kemungkinan percakapan baru. Namun, untuk saat ini, Fariz masih sebatas nama yang sesekali disebut Olla dan wajah yang pernah ia lihat di meja makan.",
          "Tidak lebih dari itu."
        ]
      },
      {
        label: "Bab 15",
        judul: "Malam di TikTok Live",
        isi: [
          "Malam Jumat itu Nana sedang tidak punya banyak kegiatan. Tugas yang harus dikumpulkan sudah selesai, Olla sedang menelepon Tomi, dan rumah terasa cukup tenang. Setelah beberapa menit menggulir TikTok, Nana memutuskan membuka siaran langsung.",
          "Ia menyandarkan ponsel pada penyangga kecil di meja, merapikan rambut, lalu menekan tombol mulai.",
          "“Halo, ada orang nggak?” sapanya sambil tersenyum.",
          "Beberapa penonton mulai masuk. Komentar bergerak satu per satu, sebagian menyapa, sebagian meminta Nana memutar lagu, dan beberapa hanya mengirim emoji.",
          "“Wah, ramai juga malam ini,” katanya. “Kalian sudah makan belum?”",
          "Ia membaca komentar yang muncul.",
          "Penonton: Kak nyanyi dong.",
          "Nana: Suara aku pas-pasan, ya. Jangan protes kalau telinga kalian sakit.",
          "Penonton lain: Lagu favorit kak.",
          "Nana menyebut satu lagu, lalu menyanyikan sedikit bagian yang ia hafal. Sesekali ia tertawa ketika salah lirik. Suasana live berlangsung santai. Ia tidak sedang berusaha membuat konten yang sempurna; ia hanya ingin mengobrol sebentar sebelum tidur.",
          "Beberapa menit kemudian, sebuah notifikasi hadiah muncul di layar. Nana berhenti membaca komentar.",
          "“Eh, terima kasih banyak!” ucapnya. “Wah, makasih, ya.”",
          "Hadiah lain menyusul. Lalu hadiah berikutnya. Nama akun yang mengirimkannya terlihat berulang kali di layar.",
          "Giviel Alfarizi.",
          "Nana mengerutkan kening, mencoba mengingat nama itu. Ia mengenalinya setelah beberapa detik.",
          "“Eh, Fariz?” katanya spontan. “Ini Fariz temannya Tomi, kan?”",
          "Komentar penonton langsung ramai.",
          "Penonton: Kenal kak?",
          "Nana tertawa kecil. “Pernah ketemu sekali. Temannya pacarnya sahabat aku.”",
          "Notifikasi hadiah kembali muncul. Nana buru-buru mengangkat tangan ke arah kamera, seolah Fariz bisa melihat gerakannya.",
          "“Sudah, sudah. Makasih banyak, tapi jangan banyak-banyak. Aku jadi nggak enak.”",
          "Di balik layar, Fariz membaca ucapan itu sambil tersenyum. Ia tidak ingin membuat Nana merasa harus membalas sesuatu. Ia hanya ikut meramaikan siaran dan menunjukkan bahwa ia mengenali pemilik akun tersebut.",
          "Tomi yang sedang berada di sampingnya melirik layar ponsel Fariz.",
          "“Wah, royal sekali,” godanya.",
          "“Diam.”",
          "“Dari tadi bilang nggak mau ganggu, sekarang kirim hadiah terus.”",
          "“Biar live-nya ramai.”",
          "“Alasan.”",
          "Fariz tidak menanggapi. Ia mengirim satu hadiah lagi, lalu berhenti ketika Nana kembali mengingatkan agar penonton tidak berlebihan.",
          "Di layar, Nana sedang membaca komentar.",
          "Penonton: Kak, itu yang kirim hadiah pacarnya?",
          "Nana tertawa. “Bukan. Teman kenalan saja.”",
          "Penonton: Cieee.",
          "“Jangan mulai, ya. Aku lagi live buat ngobrol, bukan buat dijodoh-jodohkan.”",
          "Ia mengalihkan pembicaraan ke topik lain. Ada yang bertanya tentang kuliah, ada yang bercerita baru putus, dan Nana menanggapi sebisanya. Ia tidak ingin membagikan kisah pribadinya terlalu jauh, tetapi ia juga tidak ingin membuat orang merasa sendirian.",
          "Hampir satu jam berlalu. Nana mulai menguap.",
          "“Kayaknya aku tutup dulu, ya. Besok harus bangun pagi. Terima kasih yang sudah mampir, yang sudah ngobrol, dan yang sudah kirim hadiah. Jangan lupa istirahat.”",
          "Sebelum menekan tombol selesai, ia melihat satu komentar terakhir dari akun Fariz.",
          "Fariz: Istirahat, Nan. Jangan begadang.",
          "Nana tersenyum kecil. “Iya, makasih, Fariz. Kamu juga.”",
          "Siaran langsung berakhir. Nana membereskan meja dan mengambil ponselnya. Ia melihat notifikasi hadiah dan beberapa komentar baru. Di antara semuanya, nama Fariz muncul di daftar orang yang mengikuti akun itu.",
          "Ia tidak terlalu memikirkannya. Ia hanya mengirim pesan kepada Olla.",
          "Nana: Tadi Fariz masuk live aku.",
          "Olla: HAHAHAHA SERIUS?",
          "Nana: Iya. Kirim hadiah banyak banget.",
          "Olla: WADUH. Tomi pasti tahu.",
          "Nana: Jangan kalian ledekin aku.",
          "Olla: Aku belum bilang apa-apa 😇",
          "Nana: Emoji kamu mencurigakan.",
          "Olla: Selamat tidur, calon—",
          "Nana: OLLA.",
          "Olla mengirim rentetan stiker tertawa. Nana ikut tertawa sebelum mematikan layar.",
          "Beberapa menit kemudian, sebuah pesan masuk dari akun yang sama.",
          "Giviel Alfarizi: Hai, Nana. Maaf kalau tadi terlalu ramai di live kamu.",
          "Nana membaca pesan itu. Ia mengenali nama pengirimnya, tetapi tetap berpikir sebentar sebelum membalas. Ia tidak ingin bersikap kasar, namun ia juga tidak mau memberi kesan bahwa dirinya langsung membuka ruang untuk kedekatan.",
          "Akhirnya ia mengetik singkat.",
          "Nana: Iya, nggak apa-apa. Makasih hadiahnya.",
          "Ia meletakkan ponsel, mengira percakapan akan selesai sampai di sana.",
          "Namun, beberapa detik kemudian, layar kembali menyala."
        ]
      },
      {
        label: "Bab 16",
        judul: "Dari TikTok Menuju WhatsApp",
        isi: [
          "Pesan kedua dari Fariz masuk ketika Nana sedang bersiap tidur.",
          "Fariz: Kamu masih bangun?",
          "Nana menatap layar beberapa saat. Ia bisa saja membalas besok pagi, tetapi pesan itu tidak terdengar mendesak. Ia akhirnya mengetik.",
          "Nana: Masih. Kenapa?",
          "Fariz: Mau tanya sesuatu, boleh?",
          "Nana: Tanya apa?",
          "Fariz: Boleh minta nomor WhatsApp kamu?",
          "Nana mengernyit. Ia membaca pesan itu sekali lagi, lalu meletakkan ponsel di samping bantal. Permintaan itu sebenarnya sederhana, tetapi memberikan nomor pribadi kepada seseorang yang baru beberapa kali ditemui bukan hal yang ingin ia lakukan terburu-buru.",
          "Ia membuka ruang obrolan Olla.",
          "Nana: Oll, Fariz minta nomor WA aku.",
          "Balasan Olla datang cepat.",
          "Olla: HAHAHAHA AKHIRNYA.",
          "Nana: Jangan heboh. Aku nanya serius.",
          "Olla: Menurutku dia orangnya baik. Tapi tetap terserah kamu. Kalau belum nyaman, nggak usah kasih.",
          "Nana: Aku juga mikir begitu.",
          "Olla: Kamu boleh kenalan pelan-pelan. Jangan merasa harus membalas perhatian siapa pun cuma karena dia baik.",
          "Nana membaca pesan itu dua kali. Ia tahu Olla tidak sedang mendorongnya untuk menerima Fariz. Sahabatnya hanya mengingatkan bahwa keputusan tetap ada di tangannya.",
          "Nana kembali ke TikTok.",
          "Nana: Mau apa?",
          "Fariz membalas tidak lama kemudian.",
          "Fariz: Mau kenal kamu lebih dekat, kalau kamu nggak keberatan.",
          "Nana: Kita kan sudah pernah ketemu.",
          "Fariz: Iya, tapi waktu itu cuma sempat ngobrol sebentar. Aku juga nggak mau ganggu kamu di sini terus.",
          "Nana: Aku nggak terlalu sering kasih nomor ke orang yang baru kenal.",
          "Fariz: Aku paham. Kalau kamu belum nyaman, nggak apa-apa. Aku nggak maksa.",
          "Nana memperhatikan kalimat terakhir itu. Tidak ada desakan, tidak ada pertanyaan berulang, dan tidak ada nada tersinggung. Fariz memberi ruang baginya untuk menolak.",
          "Ia berpikir sejenak. Mereka punya teman yang sama, Olla mengenal Fariz melalui Tomi, dan mereka sudah pernah bertemu langsung. Nana memutuskan bahwa ia bersedia mencoba berkenalan, tetapi tetap dengan batas yang jelas.",
          "Nana: Oke. Tapi kita kenalan biasa dulu, ya.",
          "Fariz: Tentu. Terima kasih sudah percaya.",
          "Nana mengirim nomor WhatsApp-nya. Setelah itu, ia langsung menambahkan satu pesan.",
          "Nana: Jangan telepon tiba-tiba, aku biasanya silent.",
          "Fariz: Siap. Aku chat dulu.",
          "Beberapa saat kemudian, pesan WhatsApp masuk dari nomor baru.",
          "Nomor tidak dikenal: Assalamualaikum, ini Fariz.",
          "Nana tersenyum kecil melihat cara Fariz memperkenalkan diri.",
          "Nana: Waalaikumsalam. Iya, aku simpan.",
          "Fariz: Sudah disimpan sebagai apa?",
          "Nana: Fariz.",
          "Fariz: Kirain disimpan “orang yang tadi kirim hadiah”.",
          "Nana tertawa.",
          "Nana: Mau disimpan apa memangnya?",
          "Fariz: Fariz saja cukup. Nanti kalau sudah kenal lebih lama, terserah kamu mau kasih nama apa.",
          "Nana: Percaya diri sekali.",
          "Fariz: Sedikit. Biar nggak kalah sama Tomi.",
          "Percakapan mereka berlanjut ringan. Fariz bertanya apakah Nana sudah selesai mengerjakan tugas, lalu menanyakan kegiatan kuliahnya. Nana menjawab secukupnya. Ia juga bertanya tentang pekerjaan Fariz, dan laki-laki itu menjelaskan bahwa ia anggota TNI AD. Fariz tidak banyak membicarakan hal yang bersifat pribadi atau tugas yang tidak bisa ia ceritakan. Ia hanya memberi gambaran umum tentang kesehariannya.",
          "Nana: Berarti jadwal kamu sering berubah?",
          "Fariz: Bisa begitu. Ada waktu yang cukup senggang, ada juga waktu yang padat. Kadang kalau sedang bertugas, aku nggak bisa pegang ponsel seperti biasa.",
          "Nana: Oh, begitu.",
          "Fariz: Kalau nanti aku lama balas, bukan berarti sengaja menghilang, ya. Tapi aku juga akan kabari kalau memang sedang ada waktu.",
          "Nana membaca pesan itu dengan tenang. Ia belum tahu bagaimana rasanya menjalin hubungan dengan seseorang yang memiliki pekerjaan seperti Fariz. Namun, ia menghargai penjelasan sejak awal.",
          "Nana: Oke. Aku juga kadang sibuk kuliah. Jadi kalau lama balas, bukan berarti marah.",
          "Fariz: Berarti kita sama-sama jangan buru-buru menyimpulkan.",
          "Nana: Setuju.",
          "Jam menunjukkan hampir tengah malam. Nana mulai mengantuk dan mengirim pesan bahwa ia akan tidur.",
          "Fariz: Istirahat, Nana. Semoga besok urusan kuliahnya lancar.",
          "Nana: Makasih. Kamu juga jangan begadang.",
          "Fariz: Siap. Selamat malam.",
          "Nana meletakkan ponselnya di meja kecil. Ia tidak merasa jantungnya berdebar seperti tokoh dalam cerita cinta yang sering dibaca Olla. Tidak ada musik romantis, tidak ada janji besar, dan tidak ada keyakinan bahwa laki-laki itu pasti akan menjadi seseorang yang istimewa.",
          "Yang ada hanya percakapan pertama dengan orang baru.",
          "Namun, sebelum tidur, Nana sempat membuka kontak yang baru saja ia simpan. Nama “Fariz” terlihat sederhana di layar. Ia menatapnya sebentar, lalu tersenyum tipis.",
          "Untuk pertama kalinya setelah sekian lama, ia tidak merasa harus menutup semua pintu rapat-rapat. Ia hanya belajar membukanya sedikit, cukup untuk melihat siapa yang berdiri di luar—tanpa lupa bahwa ia tetap berhak menentukan seberapa jauh seseorang boleh masuk."
        ]
      },
      {
        label: "Bab 17",
        judul: "Perhatian yang Datang tanpa Diminta",
        isi: [
          "Hari-hari setelah bertukar nomor WhatsApp berjalan dengan cara yang tidak Nana duga. Fariz tidak mengirim pesan setiap menit, tidak menuntut Nana selalu membalas cepat, dan tidak pernah marah ketika perempuan itu baru menjawab beberapa jam kemudian. Namun, hampir setiap hari selalu ada pesan singkat darinya.",
          "Kadang hanya ucapan selamat pagi. Kadang pertanyaan sederhana tentang jadwal kuliah. Sesekali Fariz mengirim foto langit dari tempatnya bertugas, tanpa penjelasan panjang.",
          "Fariz: Pagi, Nana. Semoga hari ini lancar.",
          "Nana: Pagi. Kamu juga, semangat tugasnya.",
          "Fariz: Sudah sarapan?",
          "Nana: Belum. Mau berangkat dulu.",
          "Fariz: Jangan lupa makan. Nanti kalau sudah sampai kampus, cari waktu sebentar.",
          "Nana membaca pesan itu sambil berjalan menuju kelas. Ia tersenyum kecil, lalu memasukkan ponsel ke tas. Perhatian semacam itu terasa menyenangkan, tetapi ia tetap mengingatkan dirinya sendiri agar tidak terburu-buru memberi arti.",
          "Siang harinya, Nana dan Olla duduk di kantin. Olla memperhatikan Nana yang beberapa kali mengecek ponsel.",
          "“Siapa?” tanyanya dengan nada menggoda.",
          "“Nggak ada.”",
          "“Kalau nggak ada, kenapa senyum-senyum?”",
          "Nana mengangkat alis. “Aku memang bisa senyum tanpa alasan.”",
          "“Bisa. Tapi biasanya kalau baca chat, senyumnya beda.”",
          "Nana menghela napas, lalu menunjukkan nama kontak di layar. “Fariz cuma nanya aku sudah makan atau belum.”",
          "Olla mencondongkan badan. “Terus kamu jawab apa?”",
          "“Belum.”",
          "“Sudah?”",
          "“Sudah apa?”",
          "“Sudah makan sekarang?”",
          "Nana tertawa. “Iya, ini mau pesan.”",
          "Olla mengangguk puas. “Bagus. Setidaknya perhatian dia bikin kamu ingat makan.”",
          "“Jangan dilebih-lebihkan.”",
          "“Aku nggak melebih-lebihkan. Aku cuma mengamati.”",
          "Tak lama kemudian, Nana memesan makanan. Ketika ia baru selesai makan, ponselnya kembali bergetar.",
          "Fariz: Kamu sudah makan?",
          "Nana: Sudah. Tadi makan sama Olla.",
          "Fariz: Syukurlah. Jangan sampai sibuk tugas terus lupa jaga diri.",
          "Nana: Iya, Pak.",
          "Fariz: Pak? Berarti aku sudah tua?",
          "Nana: Kan kamu tentara. Harus dipanggil pak.",
          "Fariz: Kalau begitu kamu harus siap dipanggil Bu.",
          "Nana tertawa membaca balasan itu. Ia tidak menyangka Fariz bisa membalas candaan dengan ringan. Obrolan mereka tidak selalu berisi rayuan. Kadang mereka membahas makanan, cuaca, film, atau hal-hal kecil yang terjadi hari itu.",
          "Beberapa hari kemudian, Nana sedang mengerjakan tugas kelompok di rumah. Waktu makan siang terlewat karena diskusi berjalan lebih lama dari perkiraan. Ketika akhirnya ia berhenti, ada pesan dari Fariz.",
          "Fariz: Lagi sibuk?",
          "Nana: Iya, tugas kelompok. Baru selesai.",
          "Fariz: Belum makan siang?",
          "Nana: Belum. Nanti saja.",
          "Fariz: Kalau aku kirim makanan, kamu mau?",
          "Nana sempat diam. Ia tidak ingin Fariz merasa harus mengurus kebutuhannya. Mereka baru saling mengenal, dan Nana tidak terbiasa menerima sesuatu dari orang yang belum dekat.",
          "Nana: Nggak usah, Fariz. Aku bisa pesan sendiri.",
          "Fariz: Aku tahu kamu bisa. Aku cuma ingin berbagi. Tapi kalau kamu nggak nyaman, nggak apa-apa.",
          "Nana menatap pesan itu beberapa saat. Ia menghargai cara Fariz memberi pilihan, bukan memaksakan niat baiknya.",
          "Nana: Kalau begitu, kali ini boleh. Tapi jangan sering-sering, ya.",
          "Fariz: Baik. Kirim alamat yang bisa dipakai kurir.",
          "Nana mengirim lokasi rumahnya dengan memastikan alamat yang dibagikan hanya untuk keperluan pesanan tersebut. Tak lama, Fariz mengirim tangkapan layar pesanan makanan.",
          "Fariz: Sudah dipesan. Perkiraan sampai sebentar lagi.",
          "Nana: Makasih. Tapi aku transfer setengahnya, ya.",
          "Fariz: Nggak perlu. Kali ini aku yang traktir.",
          "Nana: Fariz, aku nggak enak kalau selalu ditraktir.",
          "Fariz: Aku mengerti. Anggap saja sekali ini sebagai traktiran teman. Nanti kalau kamu mau gantian, kita cari tempat makan yang kamu suka.",
          "Nana akhirnya mengalah untuk kali itu. Ketika makanan datang, ia mengirim foto singkat sebagai tanda terima kasih.",
          "Nana: Sudah sampai. Makasih banyak.",
          "Fariz: Selamat makan.",
          "Nana: Kamu sudah makan?",
          "Fariz: Sudah. Jangan lupa istirahat setelah tugasnya selesai.",
          "Perhatian itu tidak membuat Nana langsung jatuh cinta. Namun, ia mulai memahami bahwa Fariz berusaha hadir dengan cara yang tidak selalu ramai. Dan bagi seseorang yang pernah merasa diabaikan, perhatian kecil yang konsisten kadang terasa lebih berarti daripada kalimat besar yang diucapkan sekali."
        ]
      },
      {
        label: "Bab 18",
        judul: "Belajar Mengenal Seseorang Lagi",
        isi: [
          "Nana mulai mengenal kebiasaan Fariz sedikit demi sedikit. Ia tahu laki-laki itu tidak selalu bisa membalas pesan dengan cepat. Ada hari ketika percakapan mereka berlangsung panjang, tetapi ada pula hari ketika Fariz hanya sempat mengirim satu pesan singkat sebelum kembali menjalankan tugas.",
          "Awalnya, Nana beberapa kali memandangi layar ketika balasan Fariz tidak kunjung datang. Bukan karena ia sudah bergantung pada pesan itu, melainkan karena pengalaman sebelumnya membuat jeda terasa lebih menakutkan daripada seharusnya.",
          "Suatu malam, setelah beberapa jam tidak mendapat kabar, Nana akhirnya menerima pesan.",
          "Fariz: Maaf baru balas. Tadi ada kegiatan yang harus diselesaikan dan ponsel tidak bisa dipegang.",
          "Nana: Nggak apa-apa. Aku juga tadi sibuk.",
          "Fariz: Kamu baik-baik saja?",
          "Nana: Iya. Cuma sempat mikir kamu mungkin lagi sibuk.",
          "Fariz: Memang. Kalau ada waktu yang memungkinkan, aku akan kabari. Aku nggak mau kamu menebak-nebak.",
          "Nana membaca pesan itu dengan tenang. Ia ingin percaya bahwa komunikasi bisa dibangun tanpa harus saling mengawasi. Maka ia mencoba jujur.",
          "Nana: Aku kadang agak sensitif kalau tiba-tiba nggak ada kabar. Bukan berarti kamu harus selalu pegang HP. Aku cuma masih belajar supaya nggak menghubungkan semuanya dengan kejadian dulu.",
          "Fariz: Terima kasih sudah cerita. Aku nggak akan menyuruh kamu langsung percaya. Kita pelan-pelan saja.",
          "Nana: Iya.",
          "Fariz: Kalau ada sesuatu yang bikin kamu nggak nyaman, bilang. Aku juga akan belajar memahami.",
          "Kalimat itu membuat Nana terdiam sejenak. Ia tidak ingin menaruh harapan terlalu tinggi, tetapi ia mengakui bahwa Fariz memberi ruang untuk percakapan yang jujur.",
          "Hari berikutnya, mereka melakukan panggilan suara untuk pertama kalinya. Fariz lebih dulu bertanya apakah Nana punya waktu luang.",
          "Fariz: Boleh telepon sebentar?",
          "Nana: Telepon biasa?",
          "Fariz: Iya. Kalau kamu nyaman.",
          "Nana: Boleh. Tapi sebentar saja, aku mau lanjut tugas.",
          "Panggilan tersambung beberapa detik kemudian.",
          "“Halo,” suara Fariz terdengar dari seberang.",
          "“Halo. Kedengaran?”",
          "“Jelas. Kamu lagi di rumah?”",
          "“Iya. Lagi di kamar.”",
          "“Capek?”",
          "“Lumayan. Tugas kelompoknya banyak revisi.”",
          "Fariz tertawa kecil. “Berarti harus sabar menghadapi teman kelompok.”",
          "“Harus sabar menghadapi semua orang,” jawab Nana. “Kamu sendiri bagaimana?”",
          "“Baik. Hari ini agak padat, tapi sekarang sudah ada waktu.”",
          "Mereka berbicara tentang banyak hal. Nana bercerita tentang dosen yang memberi tugas mendadak, sementara Fariz bercerita bahwa jadwalnya kadang berubah tanpa bisa diprediksi. Ia tidak menjelaskan hal-hal yang bersifat kedinasan, tetapi cukup membuat Nana mengerti bahwa pekerjaannya menuntut kedisiplinan dan kesiapan.",
          "“Kalau kamu sedang sibuk, bilang saja,” kata Nana. “Aku nggak mau mengganggu.”",
          "“Kamu nggak mengganggu. Tapi memang ada waktu tertentu ketika aku harus fokus.”",
          "“Aku paham.”",
          "“Dan kalau aku nggak bisa membalas, bukan berarti aku sengaja menghindar.”",
          "Nana tersenyum tipis. “Aku akan berusaha mengingat itu.”",
          "Fariz terdiam sebentar sebelum berkata, “Aku juga mau belajar. Aku tahu kamu punya kegiatan sendiri. Aku nggak mau membuat kamu merasa harus selalu tersedia.”",
          "Percakapan itu tidak berlangsung lama. Setelah sekitar dua puluh menit, Nana pamit untuk kembali mengerjakan tugas. Fariz tidak menahannya.",
          "“Kerjakan dulu. Semoga cepat selesai.”",
          "“Makasih. Kamu istirahat juga.”",
          "Panggilan berakhir. Nana menatap layar ponselnya yang kembali gelap. Ia tidak tahu ke mana perkenalan ini akan berjalan. Namun, untuk pertama kalinya, ia merasa bisa menyampaikan batas dan kebutuhannya tanpa harus takut dianggap merepotkan.",
          "Malam itu Olla meneleponnya.",
          "“Gimana, sudah teleponan?” tanya Olla begitu panggilan tersambung.",
          "Nana langsung tertawa. “Kamu dapat informasi dari mana?”",
          "“Dari insting sahabat.”",
          "“Baru sekali.”",
          "“Suara orang yang baru teleponan itu beda.”",
          "“Memangnya kamu bisa dengar dari suara?”",
          "“Bisa. Aku ahli.”",
          "Nana menggeleng sambil tertawa. Ia menceritakan percakapan mereka, termasuk bagaimana Fariz menjelaskan kesibukannya.",
          "Olla mendengarkan dengan serius. “Yang penting, Nan, kamu jangan merasa harus membalas semua kebaikannya dengan perasaan yang sama. Kenalan saja dulu.”",
          "“Iya. Aku tahu.”",
          "“Dan kalau ada yang bikin nggak nyaman, jangan dipendam.”",
          "Nana mengangguk. “Aku juga sedang belajar itu.”",
          "Setelah panggilan dengan Olla selesai, Nana kembali melihat percakapan dengan Fariz. Ia tidak menulis pesan baru. Ia hanya membiarkan obrolan itu tersimpan, tanpa buru-buru memberi nama pada sesuatu yang masih tumbuh."
        ]
      },
      {
        label: "Bab 19",
        judul: "Satu Hal yang Membuatku Kurang Nyaman",
        isi: [
          "Ada satu hal yang mulai mengganggu pikiran Nana ketika ia semakin sering melihat akun media sosial Fariz. Awalnya ia tidak sengaja membuka daftar akun yang diikuti laki-laki itu. Namun, setelah melihat banyak akun perempuan muncul di sana, Nana merasa dadanya sedikit mengencang.",
          "Ia tahu bahwa mengikuti akun seseorang di media sosial tidak otomatis berarti ada sesuatu. Ia juga tidak ingin mengatur siapa yang boleh atau tidak boleh diikuti Fariz. Namun, pengalaman bersama Arkan membuat hal-hal semacam itu kadang terasa lebih besar daripada kelihatannya.",
          "Nana menutup aplikasi, lalu kembali mengerjakan tugas. Ia mencoba mengabaikan rasa tidak nyaman itu. Tetapi semakin ia berusaha melupakannya, semakin pikirannya kembali ke daftar akun tadi.",
          "Malamnya, Fariz mengirim pesan.",
          "Fariz: Lagi apa?",
          "Nana: Lagi santai.",
          "Fariz: Hari ini kuliahnya bagaimana?",
          "Nana: Lancar. Kamu?",
          "Fariz: Baik. Ada yang mau aku ceritakan, tapi nanti kalau kamu sudah senggang.",
          "Nana: Sekarang juga boleh.",
          "Fariz: Kamu kenapa? Dari tadi jawabnya agak singkat.",
          "Nana terdiam. Ia tidak ingin membuat persoalan ini terdengar seperti tuduhan. Ia juga tidak ingin berpura-pura tidak ada apa-apa.",
          "Nana: Aku mau ngomong sesuatu, tapi takut kamu salah paham.",
          "Fariz: Coba cerita. Aku dengarkan.",
          "Nana menarik napas sebelum mengetik.",
          "Nana: Aku sempat lihat akun yang kamu ikuti. Banyak akun perempuan. Aku tahu itu akun kamu dan kamu bebas mengikuti siapa saja. Aku nggak mau mengatur. Cuma jujur, aku kurang nyaman melihatnya. Mungkin karena pengalaman dulu juga, jadi aku lebih sensitif soal hal seperti itu.",
          "Fariz membaca pesan itu cukup lama. Nana sempat berpikir bahwa ia seharusnya tidak mengirimkannya. Namun, balasan Fariz akhirnya muncul.",
          "Fariz: Terima kasih sudah bilang terus terang. Aku nggak tersinggung.",
          "Nana: Aku bukan mau melarang. Aku cuma nggak mau memendam sesuatu lalu jadi kepikiran sendiri.",
          "Fariz: Aku paham. Aku akan lihat lagi akun-akun yang aku ikuti. Kalau memang ada yang nggak penting dan cuma memenuhi daftar, aku bisa berhenti mengikuti. Itu keputusan aku sendiri, bukan karena kamu memaksa.",
          "Nana: Aku juga nggak mau kamu melakukan sesuatu cuma karena takut aku marah.",
          "Fariz: Aku tahu. Aku ingin kamu merasa aman, tapi aku juga ingin kita bisa membicarakan hal seperti ini tanpa saling mengatur.",
          "Nana membaca kalimat itu berulang kali. Ada rasa lega karena ia tidak disalahkan, tetapi ia tetap ingin memastikan bahwa pembicaraan tersebut tidak berubah menjadi kewajiban sepihak.",
          "Nana: Kita sama-sama jaga batas saja, ya.",
          "Fariz: Iya. Dan kalau ada hal lain yang membuat kamu kurang nyaman, bilang. Aku juga akan menyampaikan kalau ada sesuatu yang perlu dibicarakan.",
          "Malam itu Fariz benar-benar membuka daftar akun yang ia ikuti. Ia meninjau satu per satu, lalu berhenti mengikuti beberapa akun yang memang tidak lagi relevan baginya. Ia tidak mengirim tangkapan layar untuk meminta pujian. Ia hanya melakukannya sebagai keputusan pribadi.",
          "Beberapa hari kemudian, Nana menyadari perubahan itu. Jumlah akun yang diikuti Fariz berkurang cukup banyak.",
          "Nana: Kamu habis bersih-bersih following?",
          "Fariz: Iya. Ada beberapa akun yang memang sudah nggak perlu aku ikuti.",
          "Nana: Aku nggak menyuruh kamu sampai begitu.",
          "Fariz: Aku tahu. Aku melakukannya karena aku mau.",
          "Nana: Terima kasih sudah mempertimbangkan perasaanku. Tapi aku juga mau kita tetap saling percaya.",
          "Fariz: Setuju. Kepercayaan nggak bisa dibangun cuma dari daftar following.",
          "Nana tersenyum membaca balasannya. Ia tahu satu percakapan tidak serta-merta menghapus rasa takut yang ia bawa dari masa lalu. Namun, ia mulai belajar bahwa rasa tidak nyaman bisa disampaikan tanpa harus berubah menjadi pertengkaran.",
          "Di sisi lain, Fariz pun belajar bahwa perhatian bukan berarti ia harus selalu membenarkan dirinya sendiri. Ada hal-hal kecil yang mungkin terlihat sepele baginya, tetapi terasa penting bagi orang lain. Mendengarkan tidak membuatnya kehilangan kebebasan; justru membuat mereka lebih memahami batas masing-masing."
        ]
      },
      {
        label: "Bab 20",
        judul: "Rasa Takut Kehilangan",
        isi: [
          "Semakin hari, Fariz semakin sering mencari kesempatan untuk berbicara dengan Nana. Ketika jadwalnya memungkinkan, ia akan mengirim pesan lebih dulu. Jika sedang senggang, ia menawarkan panggilan suara atau video. Ia juga mulai mengingat hal-hal kecil yang pernah Nana ceritakan: minuman yang disukai, makanan yang tidak terlalu ia suka, dan kebiasaan Nana mengerjakan tugas sampai lupa waktu.",
          "Suatu sore, Nana mengunggah foto secangkir minuman di sebuah kafe. Ia sedang keluar bersama Olla untuk menyelesaikan tugas sekaligus mencari suasana baru.",
          "Fariz: Lagi di luar?",
          "Nana: Iya, sama Olla.",
          "Fariz: Di mana?",
          "Nana menyebutkan nama kafe.",
          "Fariz: Ramai?",
          "Nana: Lumayan. Kenapa?",
          "Fariz: Nggak apa-apa. Hati-hati pulangnya.",
          "Nana: Iya.",
          "Beberapa menit kemudian, pesan lain masuk.",
          "Fariz: Kamu pulang jam berapa?",
          "Nana: Belum tahu. Tugasnya belum selesai.",
          "Fariz: Jangan terlalu malam, ya.",
          "Nana membaca pesan itu tanpa langsung membalas. Ia mengerti Fariz mungkin khawatir, tetapi ia tidak ingin kebiasaan saling memberi kabar berubah menjadi kewajiban meminta izin.",
          "Nana: Aku kabari kalau sudah mau pulang. Tapi kalau tugasnya belum selesai, mungkin agak lama.",
          "Fariz: Baik. Aku cuma khawatir.",
          "Nana: Aku tahu. Tapi aku juga perlu menyelesaikan urusanku.",
          "Fariz: Iya. Maaf kalau terdengar seperti melarang.",
          "Nana: Nggak apa-apa. Kita saling mengerti saja.",
          "Di meja kafe, Olla memperhatikan Nana yang kembali mengetik.",
          "“Fariz?” tanyanya.",
          "Nana mengangguk.",
          "“Dia khawatir?”",
          "“Iya. Nanya aku pulang jam berapa.”",
          "Olla mengaduk minumannya. “Perhatian itu baik, tapi kamu tetap boleh punya waktu sendiri.”",
          "“Aku tahu. Aku juga nggak mau salah paham. Dia mungkin cuma khawatir.”",
          "“Betul. Tapi kalau nanti ada hal yang bikin kamu merasa dibatasi, omongin. Jangan tunggu sampai kamu kesal.”",
          "Nana mengangguk. Ia tahu Olla berbicara dari pengalaman menjalani hubungan dengan Tomi. Jadwal tugas Tomi sering berubah, dan mereka pun harus belajar membedakan rasa khawatir dengan keinginan mengendalikan.",
          "Malam itu, setelah pulang, Nana mengabari Fariz.",
          "Nana: Aku sudah sampai rumah.",
          "Fariz: Syukurlah. Capek?",
          "Nana: Lumayan. Tadi tugasnya selesai.",
          "Fariz: Istirahat, ya.",
          "Nana: Kamu juga.",
          "Fariz: Boleh VC sebentar?",
          "Nana: Boleh, tapi aku sambil beres-beres.",
          "Panggilan video tersambung. Wajah Fariz muncul di layar. Ia tampak lelah, tetapi tetap tersenyum ketika melihat Nana.",
          "“Halo,” sapa Fariz.",
          "“Halo. Kamu baru selesai kegiatan?”",
          "“Iya. Kamu sudah makan?”",
          "“Sudah. Kamu?”",
          "“Sudah juga.”",
          "Nana merapikan beberapa buku di meja. Fariz memperhatikan sebentar, lalu berkata, “Kamu tadi kelihatan senang di kafe.”",
          "“Lumayan. Keluar sebentar sama Olla bikin pikiran segar.”",
          "“Bagus. Sesekali memang perlu keluar.”",
          "Nana tersenyum. “Tadi kamu sempat khawatir aku pulang malam?”",
          "“Iya. Tapi aku sadar aku nggak boleh membuat kamu merasa harus pulang hanya karena aku bilang begitu.”",
          "“Kalau kamu khawatir, bilang saja. Aku bisa mengerti. Tapi aku juga ingin kamu percaya aku bisa menjaga diri.”",
          "Fariz mengangguk. “Aku akan belajar.”",
          "Mereka berbicara cukup lama. Sesekali Fariz bercanda, membuat Nana tertawa. Sebelum panggilan berakhir, Fariz menatap layar dengan ekspresi lebih serius.",
          "“Nana, boleh aku jujur?”",
          "“Boleh.”",
          "“Aku kadang takut kehilangan orang yang mulai dekat sama aku. Mungkin itu yang bikin aku suka ingin memastikan kamu baik-baik saja.”",
          "Nana terdiam sebentar. “Aku mengerti. Tapi rasa takut kehilangan jangan sampai membuat kita saling menahan, ya.”",
          "“Iya. Aku nggak mau begitu.”",
          "“Aku juga masih belajar percaya. Jadi kita sama-sama belajar.”",
          "Fariz tersenyum. “Terima kasih sudah mau mengenal aku pelan-pelan.”",
          "“Terima kasih juga karena nggak memaksa.”",
          "Panggilan berakhir setelah mereka saling mengucapkan selamat malam. Nana meletakkan ponsel di meja, lalu mematikan lampu kamar.",
          "Ia belum tahu apakah Fariz akan menjadi seseorang yang menetap. Ia juga belum tahu apakah dirinya sudah benar-benar siap untuk hubungan baru. Namun, satu hal mulai ia pahami: mengenal seseorang bukan berarti menyerahkan seluruh kendali atas hidupnya. Ia bisa menerima perhatian tanpa kehilangan kebebasan, bisa menyayangi tanpa mengabaikan dirinya sendiri.",
          "Dan Fariz, di tempatnya, mulai memahami bahwa rasa takut kehilangan tidak boleh menjadi alasan untuk membatasi seseorang yang sedang ia kenal."
        ]
      },
      {
        label: "Bab 21",
        judul: "Satu Panggilan Video yang Tidak Biasa",
        isi: [
          "Malam itu Nana sebenarnya sudah berniat tidur lebih awal. Tugas kuliah yang menumpuk membuat kepalanya terasa penuh, sementara sejak sore ia belum benar-benar beristirahat. Setelah mandi dan merapikan meja belajar, ia merebahkan tubuh di kasur sambil membuka ponsel.",
          "Satu pesan dari Fariz muncul.",
          "Fariz: Masih bangun?",
          "Nana: Masih. Kenapa?",
          "Fariz: Mau telepon, boleh?",
          "Nana: Telepon biasa?",
          "Fariz: Video call kalau kamu nyaman. Kalau enggak, suara aja juga enggak apa-apa.",
          "Nana tersenyum kecil membaca kalimat terakhir. Fariz memang sering terlihat percaya diri, tetapi belakangan ia mulai belajar memberi ruang untuk Nana memilih. Hal sederhana seperti itu membuat Nana merasa lebih tenang.",
          "Nana: VC aja. Tapi sebentar ya, aku capek.",
          "Fariz: Siap, Nona. Sebentar juga enggak apa-apa.",
          "Panggilan masuk beberapa detik kemudian. Wajah Fariz muncul di layar. Rambutnya sedikit berantakan, kaus gelap melekat di tubuhnya, dan latar belakangnya tampak seperti kamar tempat ia beristirahat setelah kegiatan.",
          "“Assalamualaikum,” sapa Fariz.",
          "“Waalaikumsalam. Tumben rapi banget salamnya.”",
          "“Biasanya memang enggak rapi?”",
          "“Kadang kayak orang mau nagih utang.”",
          "Fariz tertawa. “Kalau nagih, utangnya satu: waktu kamu.”",
          "“Gombal.”",
          "“Berhasil bikin kamu senyum, berarti enggak gagal.”",
          "Nana memutar mata, tetapi senyumnya tidak hilang. Mereka membicarakan hal-hal kecil: tugas Nana, kegiatan Fariz, makanan yang belum sempat ia beli, juga cerita Olla yang kembali mengomel karena Tomi terlambat membalas pesan. Fariz beberapa kali tertawa mendengar Nana menirukan suara sahabatnya.",
          "Di tengah percakapan, Fariz mendadak lebih diam. Ia memandang layar cukup lama sampai Nana mengernyit.",
          "“Kenapa?”",
          "“Enggak apa-apa.”",
          "“Kalau enggak apa-apa, kenapa lihat aku begitu?”",
          "“Lagi mikir.”",
          "“Mikir apa?”",
          "Fariz menghela napas pelan. “Aku senang bisa ngobrol sama kamu seperti ini. Dulu aku cuma bisa lihat kamu lewat layar, terus sekarang bisa dengar cerita kamu langsung.”",
          "Nana menunduk, memainkan ujung selimut. “Kamu jangan terlalu cepat berharap, ya.”",
          "“Aku enggak minta kamu buru-buru. Aku cuma mau kamu tahu kalau aku serius mengenal kamu.”",
          "Kalimat itu membuat Nana terdiam. Ia masih punya ketakutan yang kadang muncul tanpa permisi. Ia tidak ingin mengulang kesalahan dengan menaruh seluruh harapan pada seseorang sebelum benar-benar mengenalnya.",
          "“Aku masih belajar percaya,” ucapnya akhirnya.",
          "“Aku tahu. Dan kamu enggak harus membuktikan apa-apa malam ini.”",
          "Fariz tidak mendesak. Ia malah mengalihkan pembicaraan, menanyakan apakah Nana sudah minum air putih dan mengingatkannya untuk tidur jika matanya mulai berat. Perhatian yang tidak memaksa itu terasa berbeda.",
          "Sebelum panggilan berakhir, Fariz berkata, “Besok atau lusa, kalau kamu ada waktu, aku mau ngobrol agak serius. Bukan hal buruk.”",
          "Nana mengangkat alis. “Serius bagaimana?”",
          "“Rahasia sedikit.”",
          "“Fariz!”",
          "“Tenang. Aku enggak akan bikin kamu enggak nyaman.”",
          "Nana tertawa kecil. “Ya sudah. Nanti lihat jadwalku.”",
          "“Selamat istirahat, Nana.”",
          "“Kamu juga. Jangan begadang.”",
          "Panggilan terputus. Nana menatap layar yang kembali gelap. Ada rasa hangat yang pelan-pelan tumbuh, tetapi kali ini ia tidak ingin terburu-buru memberi nama pada perasaan itu. Ia ingin melihat apakah perhatian Fariz tetap ada ketika hari-hari mereka tidak selalu mudah.",
          "Sementara itu, di tempatnya, Fariz menurunkan ponsel dan mengembuskan napas panjang. Ia membuka ruang obrolan Tomi.",
          "Fariz: Besok malam bisa bantu gue?",
          "Tomi: Bantu apaan? Jangan bilang disuruh nyuci kapal.",
          "Fariz: Gue mau ngomong sesuatu ke Nana.",
          "Tomi: WADUH. Akhirnya. Mau nembak?",
          "Fariz: Iya. Tapi gue mau lewat VC.",
          "Tomi: Siap. Gue atur anak-anak. Jangan sampai lo salah ngomong, Jenderal cinta.",
          "Fariz: Berisik.",
          "Tomi: Tenang. Kita bantu. Tapi keputusan tetap di Nana, ya. Jangan bikin dia merasa harus jawab iya.",
          "Fariz membaca pesan itu dan mengangguk sendiri. Ia tahu Tomi benar. Ia boleh menyiapkan kata-kata terbaik, tetapi jawaban Nana tetap harus datang dari hati Nana sendiri."
        ]
      },
      {
        label: "Bab 22",
        judul: "Pacaran dengan Pak Tentara",
        isi: [
          "Sejak pagi, Fariz tampak lebih sering memeriksa ponselnya. Bukan karena ada kabar mendesak dari pekerjaan, melainkan karena malam nanti ia sudah merencanakan sesuatu yang membuat perutnya terasa tidak tenang.",
          "Tomi yang menyadari tingkahnya langsung menggoda.",
          "“Lo dari tadi cek layar terus. Nunggu pengumuman kenaikan pangkat atau nunggu balasan chat?”",
          "“Dua-duanya enggak.”",
          "“Berarti nunggu Nana.”",
          "Fariz hanya mendengus. Tomi tertawa puas.",
          "Di sisi lain, Nana sama sekali tidak tahu bahwa beberapa orang sedang menyiapkan kejutan kecil untuknya. Ia menjalani harinya seperti biasa. Kuliah, mengerjakan tugas bersama Olla, lalu pulang dengan kepala penuh catatan. Ketika Fariz mengirim pesan menanyakan apakah ia punya waktu malam nanti, Nana menjawab bahwa ia bisa setelah menyelesaikan tugas.",
          "Menjelang malam, Fariz mengirim pesan.",
          "Fariz: Kalau kamu sudah siap, kabari aku. Aku mau VC.",
          "Nana: Sekarang boleh.",
          "Fariz: Oke. Tunggu sebentar ya.",
          "Panggilan video masuk. Nana mengangkatnya sambil menyisir rambut dengan jari. Namun, begitu layar terbuka, ia melihat Fariz tidak sendirian.",
          "“Loh?” Nana spontan mendekatkan wajah ke layar. “Itu siapa aja?”",
          "Tomi muncul dari sisi layar sambil melambaikan tangan. Beberapa teman Fariz ikut terlihat, sebagian tersenyum lebar, sebagian lain sibuk menahan tawa.",
          "“Selamat malam, Nana!” seru Tomi.",
          "Nana langsung tertawa malu. “Ya ampun. Ini kenapa ramai banget?”",
          "“Tenang, kami cuma penonton,” jawab Tomi. “Pemeran utamanya satu orang itu.”",
          "Fariz menoleh tajam. “Tom.”",
          "“Iya, iya. Saya diam.”",
          "Nana mulai curiga. “Fariz, kamu mau ngapain?”",
          "Fariz menarik napas. Wajahnya yang biasanya santai kini terlihat serius. Ia duduk lebih tegak, memastikan suaranya terdengar jelas.",
          "“Nana, aku mau menyampaikan sesuatu. Aku sudah memikirkan ini, bukan cuma sehari dua hari. Aku senang mengenal kamu. Aku suka cara kamu bercerita, cara kamu tertawa, bahkan cara kamu ngomel kalau ada sesuatu yang menurut kamu enggak benar.”",
          "Nana menutup mulutnya, menahan senyum yang semakin lebar.",
          "“Aku tahu kamu pernah kecewa. Aku juga tahu mungkin ada bagian dari diri kamu yang masih takut untuk memulai lagi. Aku enggak bisa janji bahwa hubungan nanti selalu mudah, tapi aku bisa berjanji untuk belajar, mendengarkan, dan mengusahakan komunikasi yang baik. Aku enggak mau kamu merasa harus berubah jadi orang lain supaya bisa diterima sama aku.”",
          "Tomi yang semula ingin menggoda akhirnya ikut diam.",
          "Fariz melanjutkan, kali ini dengan nada sedikit lebih formal, tetapi tetap terdengar gugup.",
          "“Di tanggal ... bulan ... tahun 2026, tepat pada pukul ..., saya, Giviel Alfarizi, ingin menyatakan satu pertanyaan kepada Alzeana Indah. Apakah Alzeana Indah bersedia menjadi pasangan saya?”",
          "Nana terdiam. Matanya berpindah dari wajah Fariz ke wajah teman-temannya yang menunggu jawaban. Ia bisa melihat Fariz menahan napas.",
          "“Kalau Nana bersedia,” Fariz menambahkan, “aku ingin kita menjalani ini pelan-pelan. Saling mengenal lebih dalam, saling menjaga, dan saling mengingatkan kalau ada yang keliru. Aku enggak ingin cuma jadi orang yang datang membawa kata-kata manis. Aku ingin hadir dalam tindakan juga.”",
          "Nana menunduk sebentar. Ada rasa gugup, bahagia, sekaligus takut. Ia tidak ingin mengabaikan masa lalunya, tetapi ia juga tidak ingin membiarkan luka lama menentukan seluruh masa depannya.",
          "“Fariz,” panggilnya.",
          "“Iya?”",
          "“Aku mau.”",
          "Tomi langsung berseru paling keras. “WOOOO! DITERIMA!”",
          "Teman-teman Fariz ikut bertepuk tangan dan menggoda. Fariz tertawa lega, lalu menutup wajahnya sebentar dengan telapak tangan.",
          "“Serius?” tanyanya, seolah masih ingin memastikan.",
          "Nana mengangguk. “Iya, serius. Tapi kita jalanin baik-baik, ya. Jangan cuma semangat di awal.”",
          "“Insyaallah. Aku akan usahakan.”",
          "“Dan kalau ada masalah, dibicarakan. Jangan saling diam.”",
          "“Setuju.”",
          "Tomi kembali menyela, “Saya sebagai saksi meminta kalian jangan lupa kabari kalau ada acara makan-makan.”",
          "“Tom, bisa enggak sekali aja enggak minta makan?” Fariz tertawa.",
          "“Enggak bisa. Ini bagian dari tugas persahabatan.”",
          "Nana tertawa sampai bahunya bergetar. Malam itu, suasana yang awalnya membuatnya gugup berubah menjadi hangat. Setelah teman-teman Fariz pamit satu per satu, panggilan hanya menyisakan mereka berdua.",
          "“Jadi sekarang aku boleh panggil kamu pacar?” tanya Fariz.",
          "Nana mengangkat alis. “Memangnya tadi siapa yang ditembak?”",
          "“Berarti boleh?”",
          "“Boleh, Pak Tentara.”",
          "Fariz tersenyum lebar. “Kalau begitu, selamat malam, pacar.”",
          "“Selamat malam, Fariz.”",
          "Setelah panggilan berakhir, Nana membuka chat Olla. Ia mengetik cepat, lalu mengirimkan pesan suara dengan suara yang nyaris berbisik karena malu.",
          "“Ollaaa... aku diterima jadi pacarnya Fariz.”",
          "Balasan Olla datang hampir seketika, berupa rentetan pesan dan panggilan masuk. Nana tertawa sendiri. Ia tahu hubungan ini baru saja dimulai. Tidak ada jaminan semuanya akan selalu mudah. Namun malam itu, ia memberi dirinya kesempatan untuk bahagia tanpa harus melupakan pelajaran yang pernah ia dapatkan."
        ]
      },
      {
        label: "Bab 23",
        judul: "Arkan yang Belum Selesai",
        isi: [
          "Hari-hari pertama setelah resmi bersama Fariz terasa menyenangkan. Tidak ada perubahan besar dalam rutinitas Nana, tetapi ada seseorang yang kini menjadi tempatnya berbagi kabar. Fariz mengirim pesan ketika sempat, Nana membalas saat tidak sedang kuliah atau mengerjakan tugas. Mereka mulai terbiasa menyelipkan ucapan selamat pagi, bertanya sudah makan atau belum, dan mengucapkan selamat tidur meski kadang hanya lewat pesan singkat.",
          "Namun, masa lalu tidak selalu tahu kapan harus berhenti mengetuk.",
          "Sore itu, ketika Nana sedang duduk di kantin bersama Olla, sebuah nama muncul di layar ponselnya.",
          "Arkan Mahendra.",
          "Nana menatap notifikasi itu beberapa detik. Dadanya tidak lagi sesak seperti dulu, tetapi tetap ada rasa tidak nyaman yang sulit dijelaskan.",
          "Arkan: Nana, apa kabar?",
          "Arkan: Bisa ngobrol sebentar?",
          "Arkan: Aku tahu mungkin kamu enggak mau balas, tapi aku pengin jelasin beberapa hal.",
          "Olla yang melihat perubahan wajah sahabatnya langsung bertanya, “Arkan?”",
          "Nana mengangguk pelan.",
          "“Masih ngehubungin?”",
          "“Iya.”",
          "“Terus kamu mau balas?”",
          "Nana mengunci layar sebentar. “Aku enggak tahu harus jawab apa. Tapi aku juga enggak mau bikin semuanya jadi panjang.”",
          "Olla menggeser gelas minumnya. “Kamu enggak punya kewajiban buat membuka percakapan yang sudah kamu tutup. Kalau memang mau jawab, cukup jelas dan seperlunya.”",
          "Nana mengangguk. Ia membuka chat itu lagi dan mengetik.",
          "Nana: Aku baik. Kalau ada hal penting yang mau disampaikan, tulis saja di sini. Tapi aku rasa enggak perlu membahas hubungan kita lagi. Semoga kamu juga baik-baik.",
          "Ia membaca ulang pesannya sebelum mengirim. Tidak ada kalimat kasar, tidak ada sindiran, hanya batas yang ingin ia jaga.",
          "Balasan Arkan muncul beberapa menit kemudian.",
          "Arkan: Aku masih sering mikirin kamu.",
          "Arkan: Aku nyesel sama semuanya.",
          "Arkan: Apa kita enggak bisa mulai dari awal?",
          "Nana menghela napas. Ia pernah menunggu Arkan memperbaiki keadaan. Pernah berharap laki-laki itu kembali menjadi sosok yang dulu membuatnya merasa dicintai. Tetapi penyesalan yang datang belakangan tidak otomatis menghapus rasa sakit yang pernah ditinggalkan.",
          "Nana: Aku menghargai kalau kamu menyesal, tapi aku sudah memilih untuk melanjutkan hidup. Aku sedang menjalani hubungan dengan seseorang. Tolong hormati itu dan jangan menghubungiku untuk membahas hubungan kita lagi.",
          "Setelah mengirim pesan itu, Nana meletakkan ponselnya di meja.",
          "Olla mengusap punggung tangannya. “Kamu enggak apa-apa?”",
          "“Enggak apa-apa. Cuma aneh aja. Dulu aku pengin banget dia sadar, tapi sekarang waktu dia bilang nyesel, aku malah enggak tahu harus merasa apa.”",
          "“Karena kamu sudah melewati bagian paling sakitnya. Kamu enggak harus kembali cuma karena dia akhirnya mengerti.”",
          "Nana tersenyum tipis. “Makasih, Oll.”",
          "Malamnya, Nana menceritakan hal itu kepada Fariz. Ia tidak ingin menyembunyikan sesuatu yang mungkin kelak menimbulkan salah paham. Fariz sedang punya waktu istirahat ketika pesan Nana masuk.",
          "Nana: Aku mau cerita sesuatu.",
          "Fariz: Cerita aja. Aku dengerin.",
          "Nana: Arkan ngechat lagi tadi.",
          "Fariz: Dia bilang apa?",
          "Nana: Minta mulai dari awal. Aku sudah bilang aku enggak mau dan minta dia menghormati hubunganku sekarang.",
          "Fariz: Kamu nyaman cerita semuanya?",
          "Nana: Iya. Aku enggak mau kamu tahu dari orang lain atau salah paham.",
          "Fariz: Makasih sudah jujur. Aku percaya sama kamu.",
          "Nana membaca kalimat itu dua kali.",
          "Nana: Kamu enggak marah?",
          "Fariz: Aku enggak suka dia masih mengganggu kamu, tapi aku enggak akan marah ke kamu karena seseorang menghubungi kamu. Yang penting kamu sudah menyampaikan batas kamu.",
          "Nana: Aku takut kamu kepikiran.",
          "Fariz: Mungkin aku akan kepikiran sedikit. Aku juga manusia, bisa cemburu. Tapi aku enggak mau rasa cemburu bikin aku memperlakukan kamu seolah-olah kamu melakukan kesalahan.",
          "Nana merasakan bahunya mengendur. Ia tidak mengharapkan Fariz menjadi seseorang yang sama sekali tidak pernah cemburu. Ia hanya ingin perasaannya tidak dijadikan alasan untuk menuduh.",
          "Nana: Makasih sudah percaya.",
          "Fariz: Sama-sama. Kalau dia menghubungi lagi dan kamu merasa terganggu, kamu boleh blokir. Tapi itu keputusan kamu. Aku dukung apa pun yang bikin kamu merasa aman.",
          "Nana tersenyum. Ia tahu kepercayaan bukan sesuatu yang selesai dibangun dalam satu percakapan. Namun setidaknya malam itu, mereka mengambil langkah kecil yang benar.",
          "Sebelum tidur, Fariz mengirim satu pesan lagi.",
          "Fariz: Aku enggak bersaing sama masa lalu kamu, Nana. Aku cuma mau jadi bagian dari hari-hari kamu sekarang, kalau kamu masih mengizinkan.",
          "Nana membalas dengan singkat.",
          "Nana: Kamu sudah jadi bagian dari hari-hariku. Kita jaga sama-sama, ya.",
          "Ia meletakkan ponsel di samping bantal. Untuk pertama kalinya setelah sekian lama, nama Arkan tidak lagi membuatnya merasa harus memilih antara masa lalu dan masa depan. Ia sudah tahu ke mana ingin melangkah."
        ]
      },
      {
        label: "Bab 24",
        judul: "Cemburu yang Tidak Selalu Mudah",
        isi: [
          "Menjalani hubungan dengan seseorang yang memiliki jadwal berbeda bukan hal yang selalu mudah. Fariz bisa tiba-tiba sibuk, sementara Nana menjalani hari-hari kuliah dengan lingkar pertemanan yang tidak selalu bisa dipahami Fariz dari jauh. Mereka mulai belajar menyesuaikan diri, tetapi proses itu juga mempertemukan mereka dengan perasaan yang belum sepenuhnya bisa dikendalikan.",
          "Suatu sore, Nana mengunggah foto bersama teman-teman sekelasnya. Foto itu diambil setelah mereka menyelesaikan tugas kelompok. Ada beberapa laki-laki dan perempuan di dalamnya. Nana berdiri di tengah, tersenyum lebar, sementara salah satu teman laki-lakinya berdiri di sisi kanan.",
          "Fariz melihat unggahan itu ketika sedang membuka ponsel saat istirahat.",
          "Fariz: Yang sebelah kamu siapa?",
          "Nana: Teman sekelas. Kenapa?",
          "Fariz: Dekat?",
          "Nana: Teman kelompok, Fariz. Kami baru selesai tugas.",
          "Fariz: Oh.",
          "Nana menatap balasan singkat itu. Ia mengenal nada Fariz yang berubah ketika sedang menahan cemburu.",
          "Nana: Kamu cemburu?",
          "Fariz: Sedikit.",
          "Nana: Kalau ada yang bikin kamu enggak nyaman, bilang baik-baik. Jangan cuma jawab pendek terus bikin aku nebak-nebak.",
          "Fariz: Iya. Maaf. Aku lagi kepikiran aja.",
          "Nana tidak ingin memperbesar persoalan. Namun ia juga tidak mau setiap foto bersama teman-temannya berubah menjadi pemeriksaan.",
          "Malamnya, mereka melakukan panggilan suara. Fariz terdengar lebih tenang.",
          "“Aku mau jujur,” katanya. “Tadi aku cemburu lihat foto itu.”",
          "“Karena dia berdiri di sebelah aku?”",
          "“Iya. Aku tahu mungkin itu biasa aja. Tapi kadang aku takut ada orang lain yang lebih dekat sama kamu.”",
          "Nana menarik napas. “Aku bisa mengerti kamu cemburu. Tapi aku juga punya teman, punya kegiatan, dan enggak mungkin selalu menghindari semua laki-laki. Aku ingin kamu percaya bahwa aku bisa menjaga batas.”",
          "“Aku tahu. Aku juga enggak mau melarang kamu berteman.”",
          "“Kadang cara kamu bertanya bikin aku merasa seperti harus menjelaskan semua hal, padahal aku enggak melakukan sesuatu yang salah.”",
          "Fariz terdiam beberapa saat. “Aku minta maaf. Aku perlu belajar membedakan rasa takutku sendiri dengan sesuatu yang benar-benar terjadi.”",
          "Nana melembutkan suaranya. “Aku juga bisa bantu kamu merasa tenang. Aku enggak keberatan cerita kalau memang ada sesuatu yang perlu kamu tahu. Tapi aku enggak mau hubungan kita jadi tempat aku harus terus membuktikan diri.”",
          "“Enggak. Aku enggak mau begitu.”",
          "Mereka membicarakan batas yang terasa masuk akal bagi keduanya. Nana akan tetap terbuka tentang hal-hal yang memang relevan, tetapi ia tidak harus melaporkan setiap percakapan atau meminta izin untuk berkegiatan. Fariz boleh menyampaikan rasa cemburunya, tetapi ia perlu menyampaikannya tanpa tuduhan, larangan, atau membuat Nana merasa bersalah.",
          "“Aku juga mau bilang satu hal,” ujar Fariz setelah jeda. “Kalau suatu saat aku terlalu takut kehilangan sampai ngomong sesuatu yang bikin kamu enggak nyaman, tolong ingatkan aku. Tapi aku juga harus bertanggung jawab memperbaiki sikapku, bukan cuma menyuruh kamu memaklumi.”",
          "Nana tersenyum kecil. “Nah, itu baru benar.”",
          "Fariz tertawa pelan. “Jadi aku masih boleh cemburu sedikit?”",
          "“Boleh punya perasaan. Yang enggak boleh itu menjadikan perasaan sebagai alasan untuk mengatur hidup orang lain.”",
          "“Baik, Bu Nana.”",
          "“Jangan panggil Bu. Seram.”",
          "“Siap, sayang.”",
          "Nana tertawa. Percakapan itu tidak membuat semua rasa cemburu hilang. Mereka tahu mungkin akan ada hari ketika Fariz kembali merasa khawatir, atau Nana kembali lelah menjelaskan sesuatu. Namun mereka mulai memahami bahwa hubungan bukan tentang siapa yang paling kuat menahan perasaan, melainkan bagaimana keduanya bertanggung jawab atas perasaan masing-masing.",
          "Sebelum tidur, Fariz mengirim pesan.",
          "Fariz: Terima kasih sudah mau ngobrol, bukan langsung menyerah sama aku.",
          "Nana: Kita sama-sama belajar.",
          "Fariz: Aku mau jadi tempat yang aman buat kamu, bukan orang yang bikin kamu takut cerita.",
          "Nana: Kalau begitu, dengarkan aku kalau aku bicara. Itu sudah berarti banyak.",
          "Fariz: Aku ingat.",
          "Nana mematikan layar ponsel. Ia tidak menganggap satu percakapan sebagai bukti bahwa Fariz akan selalu benar. Begitu pula Fariz tidak bisa berharap Nana selalu mengerti tanpa pernah merasa lelah. Mereka masih dua orang yang sedang belajar mengenal cara masing-masing mencintai.",
          "Dan malam itu, mereka memilih untuk belajar tanpa saling menguasai."
        ]
      },
      {
        label: "Bab 25",
        judul: "Hal yang Tidak Pernah Kamu Dengarkan",
        isi: [
          "Awalnya, Nana mengira hari itu akan berjalan seperti biasanya. Ia baru selesai kuliah ketika Fariz mengirim pesan bahwa dirinya sedang punya waktu luang. Nana membalas dengan cerita tentang tugas kelompok yang membuatnya kesal sejak siang.",
          "Ada satu hal yang ingin ia ceritakan sejak beberapa hari terakhir: Fariz sering menghilang di tengah percakapan tanpa memberi kabar, lalu kembali seolah tidak terjadi apa-apa. Nana memahami pekerjaannya tidak selalu bisa ditinggalkan. Ia tidak menuntut Fariz membalas setiap menit. Yang ia harapkan hanya satu pesan singkat ketika Fariz tahu dirinya akan sulit dihubungi.",
          "Sore itu, Nana mencoba membicarakannya.",
          "Nana: Aku mau ngomong sesuatu, boleh?",
          "Fariz: Boleh, sayang. Ada apa?",
          "Nana: Akhir-akhir ini kalau kita lagi ngobrol terus kamu tiba-tiba hilang, aku suka bingung. Aku tahu kamu sibuk, aku enggak minta kamu selalu pegang HP. Tapi kalau sempat, kabarin aja kalau kamu bakal lama enggak bisa balas.",
          "Fariz: Aku kan memang sering ada kegiatan mendadak. Kamu juga sudah tahu.",
          "Nana: Iya, aku tahu. Aku bukan mempermasalahkan kamu sibuk. Aku cuma—",
          "Fariz: Aku enggak mungkin selalu kasih laporan setiap ada kegiatan, Nana. Kadang aku juga enggak tahu bakal dipanggil kapan.",
          "Nana terdiam. Ia membaca ulang pesannya sendiri, memastikan bahwa ia tidak sedang meminta sesuatu yang berlebihan.",
          "Nana: Aku enggak minta laporan. Aku cuma minta komunikasi sederhana.",
          "Fariz: Iya, nanti aku usahakan. Tapi kamu jangan terlalu dipikirkan. Kalau aku enggak balas berarti memang lagi ada urusan.",
          "Jawaban itu membuat Nana merasa kalimatnya tidak benar-benar sampai. Ia tidak sedang menuduh Fariz mengabaikannya dengan sengaja. Ia hanya ingin Fariz memahami bagaimana rasanya menunggu tanpa tahu apa-apa.",
          "Nana: Aku tahu maksudnya. Tapi kamu dengar dulu, ya. Aku lagi cerita apa yang aku rasakan.",
          "Fariz: Aku dengar kok. Aku juga sudah jelasin kondisiku.",
          "Percakapan itu berhenti di sana. Fariz mengira persoalannya selesai karena ia sudah menjelaskan alasan kesibukannya. Nana justru merasa semakin jauh. Penjelasan Fariz mungkin benar, tetapi ia tidak menjawab inti keluhannya.",
          "Malamnya, mereka kembali mengobrol lewat telepon. Fariz bercerita tentang kegiatannya, lalu bertanya mengapa Nana terdengar lebih pendiam.",
          "“Kamu kenapa?” tanyanya.",
          "“Enggak apa-apa.”",
          "“Dari tadi jawabnya begitu. Masih soal tadi?”",
          "Nana menarik napas. “Iya. Aku cuma merasa kamu enggak benar-benar dengar aku.”",
          "“Loh, aku sudah jelasin, kan?”",
          "“Itu dia, Fariz. Setiap aku bilang ada sesuatu yang bikin aku enggak nyaman, kamu langsung menjelaskan kenapa kamu melakukan itu. Aku belum selesai bicara, tapi kamu sudah membela diri.”",
          "Fariz menghela napas. “Aku bukan membela diri. Aku cuma mau kamu ngerti situasiku.”",
          "“Aku berusaha ngerti situasimu. Tapi kamu juga perlu berusaha ngerti perasaanku.”",
          "“Aku ngerti, Nana.”",
          "“Kalau kamu ngerti, kenapa dari tadi yang kamu bahas cuma alasan kamu?”",
          "Hening beberapa detik.",
          "Fariz mulai terdengar lelah. “Aku juga capek kalau setiap hal kecil jadi masalah.”",
          "Kalimat itu membuat dada Nana terasa sesak. Bukan karena ia ingin bertengkar, tetapi karena hal yang baginya penting kembali disebut sebagai masalah kecil.",
          "“Buat kamu mungkin kecil,” ucapnya pelan. “Buat aku ini tentang bagaimana kita berkomunikasi.”",
          "“Nanti kita bahas lagi kalau aku sudah lebih santai, ya.”",
          "Nana ingin mengatakan bahwa ia tidak butuh percakapan sempurna. Ia hanya ingin Fariz berhenti sebentar, mendengarkan sampai selesai, lalu mencoba memahami sebelum menjawab. Namun Fariz sudah mengalihkan pembicaraan.",
          "Malam itu, mereka mengakhiri telepon tanpa benar-benar menyelesaikan apa pun.",
          "Nana menatap langit-langit kamar. Ia teringat bagaimana dulu ia sering memilih diam karena takut dianggap terlalu banyak menuntut. Ia tidak ingin mengulang kebiasaan itu. Hubungan seharusnya menjadi tempat untuk menyampaikan hal yang mengganggu, bukan tempat seseorang harus menelan perasaannya supaya suasana tetap baik-baik saja.",
          "Di sisi lain, Fariz memandangi layar ponselnya. Ia merasa sudah menjelaskan keadaan dengan jujur. Ia belum menyadari bahwa kejujuran tentang kesibukannya tidak otomatis membuat Nana merasa didengarkan. Ada bagian dari percakapan yang luput ia tangkap: Nana tidak meminta Fariz berhenti sibuk. Nana meminta agar mereka tetap saling memberi kabar.",
          "Dan karena belum memahami itu, persoalan kecil tersebut tumbuh menjadi jarak yang lebih besar."
        ]
      },
      {
        label: "Bab 26",
        judul: "Malam tanpa Suaramu",
        isi: [
          "Keesokan harinya, Fariz mengirim pesan seperti biasa. Ia menanyakan apakah Nana sudah sarapan, mengingatkannya membawa payung, lalu mengirim foto langit pagi dari tempatnya bertugas. Nana membalas dengan ramah, tetapi tidak sepanjang biasanya.",
          "Fariz menyadari perubahan itu, meski belum tahu harus berbuat apa.",
          "Fariz: Kamu masih marah?",
          "Nana: Aku enggak mau marah-marah. Aku cuma masih kepikiran obrolan kita.",
          "Fariz: Aku kan sudah bilang nanti aku usahakan.",
          "Nana: Iya. Aku dengar.",
          "Fariz: Terus kenapa masih dingin?",
          "Nana: Aku bukan sengaja dingin. Aku sedang mencoba menenangkan diri.",
          "Fariz membaca pesan itu dengan dahi berkerut. Ia ingin semuanya kembali seperti biasa. Ia rindu Nana yang bercerita panjang, mengirim foto makanan, dan tertawa mendengar lelucon recehnya. Namun ia belum memahami bahwa Nana tidak bisa begitu saja kembali ceria ketika persoalan yang disampaikan belum sungguh-sungguh dibicarakan.",
          "Siang berlalu. Fariz mendapat kegiatan yang membuatnya tidak bisa memegang ponsel. Ketika akhirnya ia sempat membuka pesan, ia menemukan beberapa balasan singkat dari Nana. Ia mengetik beberapa kali, menghapusnya, lalu memilih mengirim pesan sederhana.",
          "Fariz: Nanti malam kita VC?",
          "Nana: Lihat nanti ya. Aku mau istirahat dulu.",
          "Sore itu, Olla datang ke kamar Nana membawa dua minuman dingin. Ia menemukan sahabatnya duduk di lantai dekat tempat tidur, laptop terbuka tetapi tidak disentuh.",
          "“Masih kepikiran Fariz?” tanya Olla.",
          "Nana mengangguk. “Aku bingung, Oll. Aku enggak minta dia selalu ada. Aku tahu pekerjaannya. Tapi setiap aku ngomong ada hal yang bikin aku sedih, dia malah menjelaskan kenapa dia begitu. Aku jadi merasa kayak harus minta maaf karena punya perasaan.”",
          "Olla duduk di sampingnya. “Kamu boleh memahami kesibukan dia tanpa menghapus kebutuhan kamu sendiri.”",
          "“Aku takut dia menganggap aku terlalu menuntut.”",
          "“Kalau kamu meminta dia membalas setiap detik, mungkin itu perlu dibicarakan. Tapi minta kabar ketika dia memang sempat? Itu bisa dibicarakan baik-baik. Yang penting kalian sama-sama cari jalan tengah.”",
          "Nana mengangguk pelan. “Aku cuma pengin dia dengar dulu. Enggak harus langsung punya jawaban.”",
          "“Sudah kamu bilang begitu?”",
          "“Sudah. Tapi rasanya dia lebih sibuk menjawab daripada mendengar.”",
          "Olla menggenggam tangan Nana sebentar. “Jangan paksa dirimu menyelesaikan semuanya malam ini. Kamu juga boleh istirahat.”",
          "Sementara itu, Fariz berbicara dengan Tomi lewat telepon. Tomi mendengarkan cerita Fariz tentang percakapannya dengan Nana, lalu bertanya, “Waktu Nana ngomong, lo kasih dia selesai ngomong enggak?”",
          "“Ya gue jawab.”",
          "“Bukan itu maksud gue. Lo dengerin dulu atau langsung kasih alasan?”",
          "Fariz terdiam.",
          "Tomi melanjutkan, “Gue juga kadang begitu sama Olla. Kalau dia bilang ada yang bikin dia enggak nyaman, refleks gue menjelaskan diri. Padahal mungkin yang dia butuh pertama kali bukan penjelasan. Dia mau tahu kalau perasaannya dianggap penting.”",
          "“Gue enggak bermaksud bikin Nana ngerasa begitu.”",
          "“Gue tahu. Tapi niat baik enggak otomatis bikin dampaknya jadi baik. Coba nanti lo tanya lagi, terus dengarkan sampai selesai. Jangan potong.”",
          "Fariz mengusap wajah. Ia mulai melihat bahwa ia terlalu fokus membuktikan dirinya punya alasan yang benar. Ia lupa bahwa Nana tidak sedang mengadili kesibukannya.",
          "Malam datang. Fariz mengirim pesan lagi.",
          "Fariz: Aku sudah selesai kegiatan. Kalau kamu masih mau, aku ingin dengar kamu cerita.",
          "Nana: Aku capek, Fariz. Besok saja ya.",
          "Fariz: Oke. Istirahat yang cukup.",
          "Fariz menatap layar. Ia ingin menelepon, tetapi ia ingat Nana sudah mengatakan ingin istirahat. Untuk pertama kalinya malam itu, ia menahan diri untuk tidak memaksakan percakapan.",
          "Nana berbaring dengan ponsel di samping bantal. Ia juga merindukan suara Fariz. Biasanya, sebelum tidur mereka saling bercerita sampai salah satu mengantuk. Namun malam itu ia memilih diam karena belum siap berpura-pura semuanya baik-baik saja.",
          "Di tempat berbeda, Fariz memutar ulang pesan suara Nana yang lama. Ada tawa kecil di sana, disusul cerita panjang tentang hal sepele di kampus. Ia baru menyadari betapa ia merindukan suara itu.",
          "Ia mengetik pesan, lalu mengirimkannya.",
          "Fariz: Aku kangen dengar suara kamu. Tapi aku enggak mau maksa. Kalau kamu sudah siap bicara, aku ada.",
          "Nana membaca pesan itu. Ia ingin membalas bahwa dirinya juga rindu. Namun ia belum ingin membiarkan rasa rindu menutupi hal yang perlu mereka selesaikan.",
          "Nana: Selamat malam, Fariz.",
          "Fariz: Selamat malam, Nana. Semoga tidurmu nyenyak.",
          "Malam itu mereka tidur tanpa panggilan. Bukan karena tidak saling menyayangi, melainkan karena ada percakapan yang belum selesai dan keduanya belum menemukan cara untuk kembali mendekat."
        ]
      },
      {
        label: "Bab 27",
        judul: "Tujuh Panggilan untuk Nana",
        isi: [
          "Pagi berikutnya, Nana menjalani hari dengan perasaan yang sedikit lebih tenang. Ia tidak lagi menangis seperti malam sebelumnya, tetapi masih belum ingin berbicara panjang. Ia menyelesaikan tugas, membantu Olla mencari bahan presentasi, lalu pulang menjelang sore.",
          "Fariz mengirim pesan beberapa kali. Ia tidak membanjiri Nana dengan pertanyaan. Ia hanya memberi kabar bahwa kegiatannya sudah selesai dan bertanya apakah Nana sudah makan. Nana membalas seperlunya.",
          "Malam semakin larut. Fariz duduk sendiri setelah memastikan urusannya selesai. Ia membuka ruang obrolan Nana dan membaca kembali pesan-pesan mereka. Ada banyak kalimat Nana yang sebelumnya ia jawab terlalu cepat. Ia mulai memahami bahwa persoalan mereka bukan tentang siapa yang paling sibuk atau siapa yang paling benar. Persoalannya adalah Nana merasa sendirian ketika mencoba menyampaikan sesuatu.",
          "Fariz menekan tombol panggilan video.",
          "Di kamar, Nana sedang membaca materi kuliah ketika ponselnya bergetar. Ia melihat nama Fariz di layar. Ia ragu, lalu membiarkan panggilan itu berakhir.",
          "<text>Catatan panggilan: Panggilan video tak terjawab (1/7)</text>",
          "Fariz menunggu beberapa menit. Ia tidak langsung menelepon lagi. Ia mengetik pesan singkat.",
          "Fariz: Kalau kamu belum siap, enggak apa-apa. Aku cuma ingin bicara kalau kamu bersedia.",
          "Nana membaca pesan itu, tetapi belum membalas. Ia meletakkan ponselnya dan kembali menatap buku. Namun pikirannya tidak benar-benar berada di sana.",
          "Beberapa menit kemudian, Fariz mencoba lagi.",
          "<text>Catatan panggilan: Panggilan video tak terjawab (2/7)</text>",
          "Nana menatap layar sampai panggilan berhenti. Ia ingin mengangkat, tetapi takut percakapan mereka kembali berputar pada hal yang sama.",
          "Panggilan ketiga datang setelah jeda.",
          "<text>Catatan panggilan: Panggilan video tak terjawab (3/7)</text>",
          "Fariz mengembuskan napas. Ia mulai gelisah. Biasanya ia bisa mendengar suara Nana sebelum tidur. Malam itu, bahkan melihat wajahnya di layar terasa sulit.",
          "Panggilan keempat masuk.",
          "<text>Catatan panggilan: Panggilan video tak terjawab (4/7)</text>",
          "Nana akhirnya mengirim pesan.",
          "Nana: Fariz, aku lihat kamu telepon. Aku belum siap ngobrol panjang.",
          "Fariz: Aku paham. Aku enggak akan minta kamu langsung baik-baik saja.",
          "Nana: Aku takut nanti kita malah berdebat lagi.",
          "Fariz: Aku juga enggak mau begitu.",
          "Fariz menunggu, berharap Nana bersedia bicara. Namun tidak ada balasan lagi. Ia memandang tombol panggilan, lalu memutuskan mencoba sekali lagi setelah beberapa menit.",
          "Panggilan kelima berdering.",
          "<text>Catatan panggilan: Panggilan video tak terjawab (5/7)</text>",
          "Nana menutup mata sebentar. Ia tidak membenci Fariz. Justru karena masih menyayanginya, ia ingin percakapan mereka berjalan dengan benar. Ia tidak ingin mengangkat hanya untuk mendengar Fariz kembali menjelaskan dirinya tanpa memberi ruang.",
          "Panggilan keenam masuk.",
          "<text>Catatan panggilan: Panggilan video tak terjawab (6/7)</text>",
          "Kali ini Fariz tidak langsung menekan tombol panggil lagi. Ia duduk diam, menimbang apakah sebaiknya berhenti. Ia tahu rindu bukan alasan untuk memaksa seseorang menjawab. Ia mengirim satu pesan terakhir.",
          "Fariz: Nana, ini panggilan terakhir malam ini. Kalau kamu enggak angkat, aku akan berhenti dan kasih kamu waktu. Aku cuma ingin minta maaf dan dengar kamu. Kamu enggak perlu jawab kalau belum siap.",
          "Nana membaca pesan itu. Ada sesuatu dalam kalimat Fariz yang terasa berbeda. Ia tidak menjanjikan akan membuat semuanya baik-baik saja. Ia hanya mengatakan ingin mendengar.",
          "Beberapa menit kemudian, panggilan ketujuh masuk.",
          "Nana menatap layar cukup lama. Lalu, sebelum deringnya berakhir, ia menggeser tombol hijau.",
          "<text>Catatan panggilan: Terjawab (7/7)</text>",
          "Wajah Fariz muncul. Ia tampak lelah, tetapi matanya langsung mencari wajah Nana.",
          "“Hai,” katanya pelan.",
          "“Hai.”",
          "“Terima kasih sudah angkat.”",
          "Nana mengangguk. “Kamu bilang ini panggilan terakhir.”",
          "“Iya. Aku akan pegang kata-kataku. Kalau kamu mau kita bicara, aku di sini. Kalau kamu cuma mau diam sebentar juga enggak apa-apa.”",
          "Nana memandangi wajahnya di layar. “Kamu benar-benar mau dengar?”",
          "“Mau.”",
          "“Bukan mau menjelaskan kenapa kamu begitu?”",
          "Fariz menggeleng. “Aku akan dengar dulu. Aku janji enggak memotong.”",
          "Nana menarik napas panjang. Ia belum tahu apakah malam itu akan menyelesaikan semuanya. Namun setidaknya, untuk pertama kalinya sejak pertengkaran mereka, ia merasa ada ruang untuk memulai percakapan tanpa harus berebut didengar.",
          "“Baik,” katanya. “Aku mau cerita.”",
          "Fariz mengangguk. “Aku dengarkan, sayang.”",
          "Dan Nana mulai berbicara."
        ]
      },
      {
        label: "Bab 28",
        judul: "Aku Hanya Ingin Didengarkan",
        isi: [
          "Nana tidak langsung melanjutkan ceritanya. Ia menatap layar, memastikan Fariz benar-benar memberi perhatian. Fariz tidak menyela. Ia hanya menunggu, sesekali mengangguk kecil.",
          "“Aku mau kamu tahu, aku enggak pernah keberatan kamu punya pekerjaan dan tanggung jawab,” Nana memulai. “Aku tahu ada hal-hal yang enggak bisa kamu tinggalkan. Aku juga enggak berharap kamu selalu ada setiap kali aku butuh.”",
          "Fariz tetap diam, membiarkan Nana menyelesaikan kalimatnya.",
          "“Tapi ketika kita sedang ngobrol, lalu kamu tiba-tiba hilang tanpa kabar, aku kadang merasa seperti sedang bicara sendirian. Aku enggak tahu kamu sibuk, sedang ada kegiatan, atau memang sudah enggak ingin ngobrol. Aku tahu mungkin buat kamu itu bukan hal besar. Tapi buat aku, kabar sederhana bisa membuat aku lebih tenang.”",
          "Nana berhenti sebentar. Fariz masih mendengarkan.",
          "“Yang bikin aku sedih bukan cuma soal kamu enggak membalas. Waktu aku mencoba menjelaskan, kamu langsung bilang kamu sibuk, kamu punya kegiatan, kamu enggak bisa selalu pegang HP. Aku tahu semua itu. Aku bahkan sudah bilang aku paham. Tapi kamu terus mengulang alasan itu sampai aku merasa seolah-olah aku sedang menyalahkan kamu.”",
          "Fariz menunduk. Ia ingin menjawab, tetapi menahan diri.",
          "“Aku cuma ingin kamu mendengarkan dulu. Aku ingin kamu bilang, ‘Aku ngerti kamu merasa begitu.’ Setelah itu kita bisa cari jalan keluarnya sama-sama. Aku enggak butuh kamu langsung berubah jadi orang yang selalu bisa membalas pesan.”",
          "Nana mengusap pipinya. Air matanya jatuh tanpa ia sadari.",
          "“Aku pernah ada di hubungan yang membuat aku merasa pendapatku enggak penting. Aku enggak mau membawa ketakutan itu ke hubungan kita. Tapi ketika kamu enggak mendengarkan aku, rasanya seperti aku kembali ke tempat yang sama. Aku jadi takut untuk ngomong, takut dianggap merepotkan, takut kalau aku jujur malah bikin kamu menjauh.”",
          "“Nana...” Fariz memanggil lirih.",
          "“Boleh aku selesai dulu?”",
          "Fariz langsung mengangguk. “Iya. Maaf.”",
          "Nana menarik napas. “Aku sayang sama kamu. Makanya aku mau ngomong. Kalau aku enggak peduli, mungkin aku akan diam dan membiarkan semuanya. Tapi aku enggak mau hubungan kita penuh hal yang dipendam.”",
          "Beberapa detik berlalu setelah Nana selesai. Fariz mengusap wajahnya. Ketika akhirnya bicara, suaranya lebih pelan dari biasanya.",
          "“Aku minta maaf.”",
          "Nana tidak menjawab.",
          "“Aku baru sadar tadi aku terlalu sibuk menjelaskan diri sendiri. Aku merasa kalau aku sudah memberi alasan, berarti masalahnya selesai. Padahal kamu bukan sedang meminta aku membuktikan bahwa aku punya alasan. Kamu sedang cerita bahwa ada sesuatu yang membuat kamu sedih.”",
          "Fariz berhenti sebentar, lalu melanjutkan.",
          "“Aku juga minta maaf karena bilang kamu membuat hal kecil jadi masalah. Aku enggak seharusnya mengecilkan sesuatu yang penting buat kamu. Mungkin buatku terlihat sederhana, tapi aku tetap perlu menghargai perasaanmu.”",
          "Nana menyeka air matanya. “Aku enggak mau kamu minta maaf cuma supaya aku berhenti nangis.”",
          "“Aku tahu. Aku juga enggak mau kamu merasa harus menangis dulu baru aku dengar.”",
          "Fariz menarik napas panjang. “Aku mau kita cari cara yang realistis. Kalau aku sedang ada kegiatan dan tahu bakal sulit dihubungi, aku akan kasih kabar sebelum mulai, selama situasinya memungkinkan. Kalau mendadak dan aku enggak sempat, begitu ada kesempatan aku akan menjelaskan. Tapi aku juga enggak mau menjanjikan sesuatu yang di luar kendaliku.”",
          "“Itu sudah cukup,” kata Nana. “Aku juga akan belajar enggak langsung berpikir macam-macam kalau kamu memang belum bisa membalas. Tapi aku butuh kamu enggak menganggap keluhanku sebagai serangan.”",
          "“Aku akan berusaha. Dan kalau aku mulai defensif lagi, kamu boleh bilang aku sedang enggak mendengarkan. Aku akan coba berhenti dan dengar ulang.”",
          "Nana mengangguk. “Aku juga akan berusaha ngomong dengan tenang. Kalau aku sedang terlalu emosi, mungkin aku perlu waktu sebentar sebelum membahasnya.”",
          "“Boleh. Kita enggak harus menyelesaikan semuanya dalam satu malam.”",
          "Untuk beberapa saat, mereka hanya saling memandang lewat layar. Wajah Nana masih basah oleh air mata. Fariz tampak ingin menghapusnya, meski ia hanya bisa menyentuh layar ponsel.",
          "“Jangan nangis sendirian lagi, ya,” ucap Fariz.",
          "Nana menggeleng pelan. “Aku enggak bisa janji enggak akan nangis. Tapi aku ingin kalau ada masalah, kita hadapi sama-sama.”",
          "“Iya. Aku enggak akan meminta kamu selalu kuat.”",
          "Nana tersenyum tipis. “Dan kamu juga enggak harus selalu punya jawaban.”",
          "Fariz tertawa kecil. “Berarti malam ini aku cukup jadi pendengar?”",
          "“Iya. Bagus juga ternyata.”",
          "“Wah, ternyata nilai aku naik.”",
          "“Jangan senang dulu. Masih harus dibuktikan.”",
          "“Siap.”",
          "Mereka lalu membicarakan hal-hal kecil. Fariz bercerita bahwa Tomi sempat menegurnya dan menyuruhnya belajar mendengarkan. Nana tertawa mendengar bagaimana Tomi mengaku pernah melakukan kesalahan serupa dengan Olla. Suasana perlahan mencair, tetapi mereka tidak berpura-pura bahwa persoalan itu sudah hilang sepenuhnya.",
          "Sebelum menutup panggilan, Fariz berkata, “Terima kasih karena masih mau menjelaskan apa yang kamu rasakan. Aku akan belajar supaya kamu enggak perlu mengulang hal yang sama berkali-kali.”",
          "“Aku juga terima kasih karena malam ini kamu mau dengar.”",
          "“Selamat tidur, Nana.”",
          "“Selamat tidur, Fariz.”",
          "Panggilan berakhir dengan perasaan yang lebih ringan. Tidak ada janji besar atau kata-kata bahwa mereka tidak akan pernah bertengkar lagi. Yang ada hanya kesepakatan sederhana: ketika salah satu berbicara, yang lain akan berusaha mendengarkan sebelum menjawab.",
          "Bagi Nana, itu berarti banyak. Ia tidak meminta seseorang yang selalu mengerti tanpa dijelaskan. Ia hanya ingin seseorang yang bersedia berhenti sejenak, menatapnya, dan mendengar sampai selesai.",
          "Karena kadang, yang paling dibutuhkan seseorang bukanlah solusi yang cepat.",
          "Melainkan perasaan bahwa suaranya sampai kepada orang yang ia sayangi."
        ]
      },
      {
        label: "Bab 29",
        judul: "Jangan Biasakan Aku Menangis Sendiri",
        isi: [
          "Pagi setelah panggilan panjang itu, Nana bangun dengan mata yang masih sedikit sembap. Ia sempat merasa malu mengingat dirinya menangis di depan Fariz. Namun ketika membuka ponsel, ia menemukan pesan yang dikirim Fariz beberapa menit sebelum subuh.",
          "Fariz: Aku enggak tahu kamu sudah tidur atau belum. Aku cuma mau bilang, terima kasih sudah jujur sama aku semalam. Aku enggak mau kamu terbiasa menahan semuanya sendirian. Kalau ada yang mengganggu, kita bicarakan. Aku mungkin enggak selalu langsung paham, tapi aku mau belajar.",
          "Nana membaca pesan itu perlahan. Ia membalas setelah mencuci muka dan membuat teh.",
          "Nana: Makasih juga sudah mau dengar. Aku enggak minta kamu selalu sempurna, Fariz. Aku cuma ingin kita sama-sama berusaha.",
          "Fariz: Iya, sayang. Semoga hari ini lebih ringan.",
          "Nana: Kamu juga. Jangan lupa makan.",
          "Hari itu berjalan cukup baik. Fariz memberi kabar ketika mulai sibuk, dan Nana tidak menuntut balasan cepat. Saat ada jeda, Fariz mengirim pesan singkat bahwa ia belum bisa mengobrol panjang. Hal sederhana itu membuat Nana merasa diperhatikan tanpa harus terus meminta.",
          "Namun hubungan tidak serta-merta berubah menjadi mudah hanya karena satu percakapan yang baik. Beberapa hari kemudian, Fariz kembali lupa memberi kabar karena kegiatan mendadak. Nana sempat merasa kesal, tetapi kali ini ia mencoba mengingat kesepakatan mereka.",
          "Ketika Fariz akhirnya menghubunginya, ia langsung meminta maaf.",
          "“Maaf ya, tadi benar-benar mendadak. Aku baru bisa pegang HP sekarang.”",
          "Nana mengangguk meski Fariz hanya bisa melihatnya lewat layar. “Iya, aku ngerti. Lain kali kalau memang sempat, kabarin.”",
          "“Iya. Aku akan ingat.”",
          "Mereka tidak menjadikan kejadian itu pertengkaran besar. Fariz berusaha memperbaiki, Nana berusaha memberi ruang, dan keduanya belajar bahwa perubahan tidak selalu terjadi dalam satu malam.",
          "Pada suatu malam, ketika mereka sedang melakukan panggilan video, Fariz bertanya, “Kamu masih suka takut kalau kita berantem?”",
          "Nana berpikir sejenak. “Kadang. Aku takut kalau aku menyampaikan sesuatu, kamu malah menjauh.”",
          "“Aku enggak mau menjauh cuma karena kita punya masalah.”",
          "“Aku juga enggak mau setiap perbedaan pendapat membuat kita merasa hubungan ini terancam.”",
          "Fariz mengangguk. “Kalau begitu, kita belajar menyelesaikan masalah tanpa saling mengancam untuk pergi.”",
          "Nana tersenyum. “Setuju.”",
          "Fariz lalu bercerita tentang Tomi yang mengirim foto makanan dengan porsi terlalu besar. Nana tertawa mendengar cerita itu. Percakapan mereka kembali ringan, tetapi ada sesuatu yang berubah: Nana mulai merasa bahwa ia boleh menyampaikan ketidaknyamanan tanpa harus kehilangan tempatnya.",
          "Sebelum tidur, Fariz berkata, “Aku mau kamu tetap punya suara di hubungan ini. Jangan diam cuma karena takut aku enggak suka mendengarnya.”",
          "Nana menatap layar. “Dan aku mau kamu tetap jadi dirimu sendiri. Aku enggak mau kamu merasa harus menuruti semua hal supaya aku senang.”",
          "“Berarti kita sepakat untuk saling mengingatkan.”",
          "“Iya.”",
          "Malam itu, Nana menutup panggilan dengan senyum kecil. Ia tidak lagi berharap hubungan yang tanpa air mata. Ia hanya berharap ketika air mata datang, mereka tidak membiarkan salah satunya menghadapinya sendirian."
        ]
      },
      {
        label: "Bab 30",
        judul: "Ketika Jarak Menguji Kesabaran",
        isi: [
          "Ada hari-hari ketika jarak terasa hanya seperti angka di peta. Nana bisa mengirim pesan, Fariz bisa membalas, dan suara mereka tetap tersambung lewat panggilan. Namun ada juga hari ketika jarak terasa panjang sekali—terutama saat Fariz menjalani kegiatan yang membuatnya sulit dihubungi.",
          "Minggu itu termasuk salah satunya.",
          "Sejak pagi Fariz sudah memberi tahu bahwa jadwalnya cukup padat. Ia mungkin tidak bisa membalas pesan selama beberapa waktu. Nana membalas dengan menyemangati, lalu menjalani aktivitas kampusnya sendiri.",
          "Siang berlalu tanpa kabar. Nana tidak terlalu memikirkannya karena sudah tahu keadaan Fariz. Ia makan bersama Olla, menyelesaikan tugas, lalu mampir ke toko alat tulis. Ketika pulang, ia mengirim foto langit sore.",
          "Nana: Langit hari ini bagus.",
          "Pesan itu belum dibaca.",
          "Menjelang malam, Nana mulai merasa rindu. Ia ingin bercerita tentang kejadian lucu di kampus, tetapi ia tahu Fariz belum tentu punya kesempatan. Ia meletakkan ponsel dan mencoba menonton serial. Sesekali matanya tetap melirik layar.",
          "Pukul yang semakin larut membuatnya mengantuk. Ia mengetik pesan sebelum tidur.",
          "Nana: Aku tidur dulu ya. Semoga kegiatan kamu lancar. Jangan lupa istirahat kalau sudah ada waktu.",
          "Fariz baru membaca pesan itu beberapa jam kemudian. Ia membalas dengan suara pelan melalui pesan suara.",
          "“Maaf baru bisa balas. Hari ini benar-benar padat. Aku baru selesai. Kamu pasti sudah tidur. Terima kasih sudah ngerti, ya. Aku kangen.”",
          "Pagi berikutnya Nana mendengarkan pesan suara itu sambil tersenyum. Ia membalas dengan ucapan selamat pagi dan mengingatkan Fariz untuk makan.",
          "Hari-hari seperti itu terus datang. Ada malam ketika mereka bisa mengobrol lama, ada malam ketika hanya sempat bertukar dua atau tiga pesan. Nana mulai memahami bahwa mencintai seseorang dengan tanggung jawab pekerjaan yang berbeda berarti harus punya kehidupan sendiri yang tetap berjalan.",
          "Ia tidak ingin seluruh harinya berhenti hanya karena menunggu balasan. Ia tetap kuliah, bertemu Olla, mengerjakan tugas, dan menikmati waktu bersama keluarga. Fariz pun belajar memberi kabar ketika memungkinkan, bukan sekadar menghilang lalu muncul tanpa penjelasan.",
          "Suatu malam, Fariz berhasil menelepon lebih awal.",
          "“Kamu lagi apa?” tanyanya.",
          "“Baru selesai belajar. Kamu?”",
          "“Baru ada waktu. Dari tadi pengin telepon.”",
          "Nana tertawa. “Aku juga kangen.”",
          "“Kalau aku lagi enggak bisa dihubungi, kamu jangan lupa senang-senang juga, ya. Jangan cuma nungguin aku.”",
          "“Aku enggak cuma nungguin kamu, Pak.”",
          "“Bagus. Aku juga enggak mau kamu kehilangan kegiatanmu sendiri.”",
          "Nana mengangguk. “Tapi kalau kamu sudah ada waktu, kabari. Aku senang kalau bisa dengar cerita kamu.”",
          "“Pasti.”",
          "Mereka lalu saling bercerita. Fariz menceritakan hal-hal yang bisa ia bagikan tentang harinya, sementara Nana bercerita tentang tugas dan rencana akhir pekan bersama Olla. Tidak semua detail pekerjaan Fariz bisa ia ceritakan, dan Nana menghormati batas itu.",
          "Di akhir panggilan, Fariz berkata, “Terima kasih sudah sabar.”",
          "Nana tersenyum. “Terima kasih juga sudah berusaha memberi kabar. Kita sama-sama punya dunia masing-masing, tapi tetap bisa menyediakan ruang buat satu sama lain.”",
          "Fariz mengangguk. “Aku suka kalimat itu.”",
          "Jarak masih ada. Jadwal yang tidak selalu sejalan juga belum berubah. Namun mereka mulai menemukan cara agar jarak tidak menjadi alasan untuk saling mengabaikan. Mereka belajar bahwa hadir bukan selalu berarti berada di samping seseorang. Kadang hadir berarti memberi kabar, menepati janji, dan tetap mengusahakan percakapan ketika kesempatan datang."
        ]
      },
      {
        label: "Bab 31",
        judul: "Olla dan Tomi, Dua Hati yang Sama-Sama Menunggu",
        isi: [
          "Olla selalu bilang bahwa memiliki pacar seorang prajurit berarti harus siap bersahabat dengan jadwal yang kadang sulit ditebak. Ia mengatakannya sambil tertawa, tetapi Nana tahu ada saat-saat ketika Olla juga merasa rindu dan kesal karena tidak bisa berbicara dengan Tomi sesuka hati.",
          "Sabtu siang, Nana dan Olla duduk di sebuah kafe kecil setelah menyelesaikan urusan kampus. Keduanya tampil rapi dengan gaya masing-masing. Olla mengenakan blus sederhana dan celana panjang, sementara Nana memilih atasan warna lembut. Beberapa kali orang yang lewat menoleh, tetapi mereka tidak terlalu memperhatikan.",
          "“Tomiku hari ini katanya ada waktu,” kata Olla sambil memeriksa ponsel.",
          "“Terus?”",
          "“Katanya mau telepon. Dari tadi aku tunggu.”",
          "Nana tertawa. “Kamu kalau nungguin Tomi mukanya beda.”",
          "“Apanya?”",
          "“Kayak orang lagi nunggu pengumuman beasiswa.”",
          "Olla mencubit lengan Nana pelan. “Diam. Kamu juga kalau Fariz telepon langsung senyum sendiri.”",
          "“Enggak.”",
          "“Bohong.”",
          "Belum sempat Nana membalas, panggilan video dari Tomi masuk. Olla langsung mengangkatnya. Wajah Tomi muncul dengan senyum lebar.",
          "“Selamat siang, perempuan paling cerewet sedunia.”",
          "Olla mendengus. “Baru juga angkat, sudah dihina.”",
          "“Bukan hinaan. Itu pujian.”",
          "“Pujian kok begitu?”",
          "Tomi tertawa. Ia kemudian melihat Nana di samping Olla. “Eh, Nana! Mana Fariz? Jangan-jangan kalian lagi rapat rahasia.”",
          "Nana melambaikan tangan. “Fariz lagi enggak sama aku, Tom.”",
          "“Ya sudah, sampaikan salam. Bilang Tomi ganteng.”",
          "Olla langsung menyahut, “Enggak ada yang mau menyampaikan itu.”",
          "Mereka tertawa. Percakapan berlanjut dengan cerita ringan. Tomi bertanya tentang kegiatan Olla, menanyakan apakah ia sudah makan, dan mengeluh karena beberapa hari terakhir mereka sulit menemukan waktu yang sama untuk menelepon.",
          "“Aku tahu kamu sibuk,” kata Olla. “Aku cuma kadang pengin cerita langsung. Kalau chat, rasanya beda.”",
          "Tomi mengangguk. “Aku juga. Makanya begitu ada waktu, aku langsung telepon. Maaf kalau beberapa hari ini susah dicari.”",
          "“Enggak apa-apa. Asal jangan lupa punya pacar.”",
          "“Mana mungkin lupa. Yang lupa itu kadang jam makan.”",
          "“Makanya makan yang benar.”",
          "Tomi tertawa. “Siap, Bu.”",
          "Setelah panggilan selesai, Olla meletakkan ponsel dengan senyum puas. Nana menatapnya jahil.",
          "“Senang?”",
          "“Lumayan.”",
          "“Cuma lumayan?”",
          "“Banget, deh.”",
          "Nana tertawa. Mereka kemudian membicarakan hubungan masing-masing. Olla bercerita bahwa Tomi kadang suka bercanda ketika dirinya sedang ingin serius. Nana menceritakan bahwa Fariz mulai belajar mendengarkan setelah mereka sempat bertengkar.",
          "“Bagus dong,” kata Olla. “Yang penting bukan cuma minta maaf, tapi ada perubahan.”",
          "“Iya. Aku juga masih belajar.”",
          "“Hubungan itu memang bukan lomba siapa paling sabar. Kalau satu orang terus yang mengerti, lama-lama capek.”",
          "Nana mengangguk. “Aku suka kalau kita bisa saling cerita begini.”",
          "“Harus. Kita jangan sampai sibuk pacaran terus lupa punya sahabat.”",
          "Sore itu, sebelum pulang, mereka mengambil foto bersama. Olla mengunggahnya ke media sosial dengan tulisan singkat tentang waktu bersama sahabat. Tidak lama kemudian Tomi berkomentar, disusul Fariz yang mengirim pesan kepada Nana.",
          "Fariz: Kalian cantik banget di foto.",
          "Nana: Makasih.",
          "Fariz: Jangan lupa makan sebelum pulang.",
          "Nana: Iya, Pak.",
          "Nana tersenyum menatap layar. Ia merasa beruntung memiliki Olla, seseorang yang bisa memahami hal-hal yang tidak selalu mudah ia jelaskan. Olla juga memiliki Tomi, yang meski sering bercanda, tetap berusaha menyediakan waktu.",
          "Mereka berempat tidak menjalani hubungan yang sempurna. Jadwal, jarak, rasa rindu, dan perbedaan cara berkomunikasi tetap menjadi bagian dari cerita. Namun mereka belajar bahwa cinta tidak seharusnya membuat seseorang kehilangan persahabatan, kegiatan, atau dirinya sendiri.",
          "Kadang, yang dibutuhkan hanya secangkir minuman, obrolan panjang dengan sahabat, dan pengingat bahwa hidup tetap luas di luar hubungan asmara."
        ]
      },
      {
        label: "Bab 32",
        judul: "Datang Membawa Niat Baik",
        isi: [
          "Beberapa bulan setelah hubungan mereka berjalan, Fariz mulai memikirkan langkah yang lebih serius. Ia tidak ingin terburu-buru membuat janji besar, tetapi ia ingin Nana tahu bahwa hubungannya bukan sesuatu yang ia jalani sekadar untuk mengisi waktu.",
          "Suatu malam, ia membicarakan hal itu melalui panggilan video.",
          "“Nana, aku mau tanya sesuatu.”",
          "“Apa?”",
          "“Kalau suatu hari aku datang ke rumah dan bertemu orang tua kamu, kamu nyaman?”",
          "Nana terdiam sebentar. “Kamu mau ketemu orang tuaku?”",
          "“Iya. Bukan untuk membicarakan pernikahan sekarang. Aku cuma ingin memperkenalkan diri dengan baik dan menunjukkan bahwa aku menghargai keluarga kamu.”",
          "Nana tersenyum kecil. “Aku perlu bicara dulu sama Mama dan Papa.”",
          "“Tentu. Aku enggak mau membuat kamu merasa harus mengatur semuanya mendadak.”",
          "Nana kemudian menyampaikan rencana itu kepada orang tuanya. Ibunya mendengarkan dengan tenang, sementara ayahnya bertanya beberapa hal tentang Fariz, pekerjaannya, dan bagaimana mereka saling mengenal.",
          "“Kalau memang niatnya baik, nanti ajak datang,” kata ibunya.",
          "Nana mengangguk. Ia merasa gugup membayangkan Fariz duduk di ruang tamu bersama orang tuanya. Ia juga tahu pertemuan itu bukan hal kecil bagi Fariz.",
          "Hari yang disepakati akhirnya tiba. Fariz datang dengan pakaian rapi dan sikap yang lebih tenang dari biasanya. Ia membawa buah tangan sederhana. Tomi sempat menggodanya melalui pesan sebelum berangkat.",
          "Tomi: Jangan lupa napas. Jangan sampai ditanya Papa Nana langsung pingsan.",
          "Fariz: Doain aja.",
          "Tomi: Kalau lancar, traktir.",
          "Fariz: Ujung-ujungnya makan.",
          "Nana menyambut Fariz di depan rumah. “Kamu gugup?”",
          "“Sedikit.”",
          "“Biasanya banyak omong.”",
          "“Sekarang aku sedang mengumpulkan kata-kata yang sopan.”",
          "Nana tertawa kecil, lalu mengajaknya masuk.",
          "Fariz menyalami kedua orang tua Nana dengan hormat. Ia memperkenalkan diri, menceritakan secara singkat pekerjaannya, dan menjelaskan bagaimana ia mengenal Nana. Ia tidak berusaha menampilkan diri sebagai orang yang sempurna. Ia menjawab pertanyaan dengan jujur, termasuk tentang kesibukan dan tanggung jawab pekerjaannya.",
          "Ayah Nana bertanya, “Apa yang membuat kamu ingin mengenal Nana lebih serius?”",
          "Fariz melirik Nana sebentar sebelum menjawab. “Saya merasa nyaman mengenal Nana, Pak. Saya menghargai cara dia berpikir dan bagaimana dia menjalani hidupnya. Saya tahu hubungan membutuhkan usaha dari dua orang. Saya datang bukan untuk meminta Bapak dan Ibu langsung percaya sepenuhnya kepada saya, tetapi saya ingin memperkenalkan diri dan menunjukkan niat baik saya.”",
          "Ibunya tersenyum tipis. “Hubungan itu memang perlu komunikasi. Apalagi pekerjaan kamu punya tanggung jawab sendiri.”",
          "“Iya, Bu. Saya memahami itu. Saya juga masih belajar mengatur waktu dan menjaga komunikasi dengan Nana. Saya tidak ingin kesibukan menjadi alasan untuk mengabaikan dia.”",
          "Nana menunduk, menyembunyikan senyum kecil. Ia teringat percakapan-percakapan mereka yang tidak selalu mudah. Mendengar Fariz mengakui bahwa ia masih belajar membuat Nana merasa dihargai.",
          "Ayahnya kemudian berkata, “Yang penting kalian saling menghormati. Jangan ada yang merasa paling berhak mengatur hidup yang lain. Kalau ada masalah, bicarakan baik-baik.”",
          "Fariz mengangguk. “Baik, Pak. Saya akan ingat.”",
          "Pertemuan berlangsung sederhana. Mereka berbincang tentang keluarga, kegiatan Nana, dan beberapa hal ringan. Fariz bahkan sempat tertawa ketika ibu Nana bercerita bahwa Nana sejak kecil sulit dibangunkan pagi-pagi.",
          "“Sekarang juga masih begitu, Bu,” kata Fariz tanpa sadar.",
          "Nana langsung menoleh. “Fariz!”",
          "Semua orang tertawa. Ketegangan yang semula terasa perlahan mencair.",
          "Saat Fariz berpamitan, ia kembali menyalami kedua orang tua Nana. Ia tidak meminta jawaban atau restu untuk langkah yang belum mereka rencanakan. Ia hanya berterima kasih karena sudah diterima berkunjung.",
          "Di teras, Nana mengantarnya sebentar.",
          "“Gimana?” tanyanya.",
          "Fariz menghela napas lega. “Aku masih hidup.”",
          "Nana tertawa. “Lebay.”",
          "“Papa kamu baik, tapi pertanyaannya bikin aku mikir.”",
          "“Memang harus begitu. Mereka ingin tahu siapa yang sedang dekat sama anaknya.”",
          "“Aku mengerti. Aku juga ingin mereka tahu aku menghargai kamu.”",
          "Nana menatap Fariz dengan senyum lembut. “Makasih sudah datang.”",
          "Fariz mengangguk. “Aku senang bisa mengenal keluarga kamu. Kita jalan pelan-pelan saja, ya.”",
          "“Iya. Belum perlu buru-buru.”",
          "Mereka sepakat bahwa pertemuan itu bukan tanda bahwa semua keputusan masa depan harus dibuat sekarang. Itu hanya satu langkah kecil untuk saling mengenal lebih jauh, dengan niat yang disampaikan secara terbuka."
        ]
      },
      {
        label: "Bab 33",
        judul: "Tentang Masa Depan yang Kita Bicarakan",
        isi: [
          "Malam setelah Fariz bertemu orang tua Nana, mereka kembali melakukan panggilan video. Kali ini suasananya jauh lebih santai. Fariz duduk bersandar, sementara Nana mengenakan pakaian rumah dan memeluk bantal kecil.",
          "“Masih kepikiran pertemuan tadi?” tanya Nana.",
          "“Sedikit. Aku ingin memberikan kesan yang baik.”",
          "“Menurutku kamu sudah baik.”",
          "“Semoga begitu.”",
          "Nana tersenyum. “Mama tadi bilang kamu sopan.”",
          "“Kalau Papa?”",
          "“Papa belum banyak komentar.”",
          "Fariz langsung menegakkan badan. “Itu artinya apa?”",
          "“Artinya jangan langsung panik.”",
          "Fariz tertawa. “Baiklah.”",
          "Setelah beberapa saat, pembicaraan mereka bergeser ke masa depan. Bukan rencana pernikahan atau tanggal tertentu, melainkan hal-hal yang ingin mereka capai masing-masing.",
          "Nana bercerita tentang keinginannya menyelesaikan kuliah dengan baik, mencoba pekerjaan yang ia sukai, dan tetap memiliki waktu untuk keluarga. Fariz mendengarkan, sesekali bertanya lebih jauh.",
          "“Aku ingin kamu tetap mengejar hal-hal yang kamu mau,” katanya. “Jangan merasa harus mengubah semua rencana hanya karena kita bersama.”",
          "“Kamu juga. Aku enggak mau kamu meninggalkan tanggung jawab atau cita-cita kamu.”",
          "Fariz mengangguk. “Kalau suatu hari kita punya kesempatan untuk tinggal di kota yang sama, tentu aku senang. Tapi kita harus lihat keadaan dan pekerjaan. Aku enggak mau menjanjikan sesuatu yang belum tentu bisa kita tentukan sekarang.”",
          "Nana tersenyum. “Aku lebih suka kamu jujur begitu daripada menjanjikan hal yang terdengar indah tapi belum jelas.”",
          "“Aku ingin kita punya rencana, tapi tetap realistis.”",
          "Mereka membicarakan banyak hal: bagaimana membagi waktu, bagaimana menyelesaikan konflik, bagaimana tetap dekat dengan keluarga, dan bagaimana menjaga kehidupan masing-masing. Ada beberapa hal yang belum mereka sepakati. Namun kali ini mereka tidak memaksakan jawaban.",
          "“Kalau nanti kita beda pendapat soal sesuatu, bagaimana?” tanya Nana.",
          "“Dibicarakan. Kalau perlu, kita ambil waktu untuk tenang, tapi jangan menghilang tanpa penjelasan.”",
          "“Kalau salah satu sedang sibuk?”",
          "“Kasih kabar saat memungkinkan. Dan jangan menganggap pasangan harus selalu tersedia.”",
          "Nana tertawa. “Kamu ingat pelajaran kita, ya?”",
          "“Harus. Aku enggak mau mengulang kesalahan yang sama.”",
          "Nana kemudian bercerita bahwa ia ingin suatu hari bisa melakukan perjalanan bersama orang-orang yang ia sayangi. Fariz mengatakan ia juga ingin punya waktu libur yang benar-benar bisa digunakan untuk beristirahat dan mengunjungi tempat baru.",
          "“Kalau nanti ada kesempatan, kita rencanakan,” kata Fariz.",
          "“Jangan cuma rencana.”",
          "“Kalau ada waktu dan keadaan memungkinkan, kita usahakan.”",
          "Nana tersenyum. “Nah, begitu.”",
          "Percakapan itu membuat Nana menyadari bahwa masa depan tidak harus selalu dibicarakan dengan kalimat besar. Kadang masa depan terlihat dari cara seseorang menghargai rencana kita hari ini. Dari bagaimana ia mendengarkan, memberi ruang, dan tidak meminta kita mengecilkan diri agar hubungan tetap berjalan.",
          "Fariz menatap layar. “Nana, aku enggak tahu nanti perjalanan kita akan seperti apa. Tapi aku ingin terus mengenal kamu, bukan cuma versi kamu yang sedang bahagia. Aku juga ingin belajar memahami kamu ketika sedang kecewa, lelah, atau butuh waktu sendiri.”",
          "Nana tersenyum lembut. “Aku juga ingin mengenal kamu lebih jauh. Bukan cuma saat kamu punya waktu luang, tapi juga memahami tanggung jawab dan hal-hal yang membuat kamu menjadi diri kamu.”",
          "“Berarti kita masih punya banyak hal untuk dipelajari.”",
          "“Banyak sekali.”",
          "Mereka tertawa. Tidak ada cincin, tidak ada pengumuman besar, dan tidak ada janji bahwa semuanya akan selalu mudah. Hanya dua orang yang duduk berjauhan, membicarakan kemungkinan-kemungkinan dengan hati yang lebih terbuka.",
          "Sebelum panggilan berakhir, Nana berkata, “Aku senang kita enggak terburu-buru.”",
          "Fariz mengangguk. “Aku juga. Yang penting kita tahu sedang berjalan ke arah yang sama.”",
          "Malam itu, Nana tidur dengan perasaan tenang. Ia tidak tahu persis bagaimana bentuk masa depan mereka. Namun ia tahu bahwa ia masih memiliki dirinya sendiri, impiannya sendiri, dan seseorang yang bersedia berjalan berdampingan tanpa meminta dirinya berhenti tumbuh."
        ]
      },
      {
        label: "Bab 34",
        judul: "Sebelum Kamu, Aku Memilih Diriku",
        isi: [
          "Ada satu hal yang belakangan sering Nana pikirkan: betapa jauh dirinya sudah berjalan.",
          "Dulu, ia pernah mengira kehilangan seseorang berarti kehilangan seluruh kemungkinan bahagia. Ia pernah menunggu pesan yang tidak datang, mencari penjelasan dari seseorang yang tidak mau menjelaskan, dan menyalahkan dirinya sendiri karena merasa terlalu banyak meminta. Ia pernah percaya bahwa jika ia cukup sabar, cukup mengerti, dan cukup diam, seseorang akan kembali memperlakukannya seperti awal hubungan mereka.",
          "Ternyata tidak semua hal bisa diperbaiki hanya dengan kesabaran satu orang.",
          "Perpisahan dengan Arkan mengajarinya bahwa mencintai seseorang tidak berarti harus menerima semua perlakuan. Ia belajar bahwa kata maaf perlu diikuti perubahan, bahwa perhatian tidak seharusnya membuat seseorang kehilangan kebebasan, dan bahwa hubungan yang baik memberi ruang bagi dua orang untuk tetap menjadi diri sendiri.",
          "Fariz datang setelah Nana melewati masa yang tidak mudah itu. Ia bukan penyelamat yang menghapus semua luka dalam satu malam. Ia juga bukan seseorang yang selalu benar. Mereka pernah salah paham, pernah bertengkar, dan pernah sama-sama kesulitan menemukan kata-kata yang tepat.",
          "Namun ada satu hal yang Nana hargai: mereka bersedia belajar.",
          "Sore itu, Nana duduk di taman kampus bersama Olla. Angin bergerak pelan, membawa suara kendaraan dari jalan di kejauhan. Olla sedang bercerita tentang Tomi yang kembali membuat lelucon tidak penting.",
          "“Kadang aku heran, kenapa aku bisa tahan sama orang itu,” kata Olla.",
          "Nana tertawa. “Karena kamu sayang.”",
          "“Jawaban yang sangat sederhana.”",
          "“Memang begitu, kan?”",
          "Olla menoleh. “Kalau kamu sama Fariz gimana?”",
          "Nana berpikir sejenak. “Baik. Masih belajar. Kadang ada hari yang menyenangkan, kadang ada hari yang bikin capek. Tapi aku merasa lebih berani ngomong sekarang.”",
          "“Bagus. Jangan hilangin diri kamu sendiri cuma karena punya pacar.”",
          "“Aku enggak mau. Aku tetap mau menyelesaikan kuliah, punya pekerjaan, dekat sama keluarga, dan punya waktu sama kamu.”",
          "Olla tersenyum. “Nah, itu baru Nana yang aku kenal.”",
          "Mereka mengambil foto bersama sebelum pulang. Di foto itu, keduanya tersenyum lebar. Tidak ada yang tahu berapa banyak hal yang sudah mereka lewati untuk sampai pada hari yang terlihat biasa itu.",
          "Malamnya, Fariz menelepon Nana. Ia sedang punya waktu istirahat dan ingin mendengar cerita tentang hari Nana.",
          "“Aku tadi ketemu Olla,” kata Nana.",
          "“Pasti banyak ketawa.”",
          "“Banget. Kami membicarakan kamu dan Tomi.”",
          "“Waduh. Apa yang dibicarakan?”",
          "“Rahasia perempuan.”",
          "Fariz tertawa. “Baiklah. Aku tidak akan bertanya.”",
          "Mereka berbincang cukup lama. Fariz bercerita tentang harinya, Nana menceritakan tugas kampus, lalu keduanya membahas rencana untuk bertemu ketika jadwal memungkinkan. Tidak ada kepastian tanggal, tetapi mereka berjanji akan mencari waktu yang tepat.",
          "Sebelum menutup panggilan, Fariz berkata, “Aku senang bisa jadi bagian dari hidup kamu.”",
          "Nana tersenyum. “Aku juga senang kamu ada.”",
          "“Aku harap kita bisa terus saling mengusahakan.”",
          "“Kita usahakan. Tapi jangan lupa, kita juga harus tetap menjaga diri sendiri.”",
          "Fariz mengangguk. “Iya. Aku ingin berjalan sama kamu, bukan mengambil alih jalan hidup kamu.”",
          "Kalimat itu tinggal di pikiran Nana bahkan setelah panggilan berakhir.",
          "Ia meletakkan ponsel, membuka jendela, dan memandang langit malam. Ia tidak lagi ingin mengukur kebahagiaan dari seberapa keras seseorang mengejarnya atau seberapa sering seseorang mengatakan tidak bisa hidup tanpanya. Ia ingin kebahagiaan yang tumbuh dari rasa hormat, kejujuran, dan usaha yang dilakukan dua arah.",
          "Nana masih punya banyak hal untuk dipelajari. Ia mungkin akan kembali takut, kembali kecewa, atau kembali menangis suatu hari nanti. Namun ia tidak ingin meninggalkan dirinya sendiri hanya demi mempertahankan seseorang.",
          "Sebelum Fariz datang, Nana sudah belajar memilih dirinya.",
          "Dan jika kelak mereka terus berjalan bersama, ia ingin cinta itu menjadi tempat dua orang tumbuh—bukan tempat salah satunya menghilang.",
          "Sebab pada akhirnya, seseorang boleh datang membawa cinta, tetapi kita tetap harus menjadi rumah bagi diri sendiri."
        ]
      },
      {
        label: "Epilog",
        judul: "Sebelum Kamu, Aku Memilih Diriku",
        isi: [
          "Waktu tidak pernah benar-benar berhenti untuk menunggu seseorang siap. Hari berganti, semester berjalan, pekerjaan datang dan pergi, sementara hubungan Nana dan Fariz terus menemukan bentuknya sendiri.",
          "Ada hari ketika mereka bisa berbicara sampai larut malam. Ada hari ketika pesan hanya sempat dibalas dengan singkat. Ada masa ketika Nana merasa rindu, dan ada masa ketika Fariz harus menyelesaikan tanggung jawabnya lebih dulu. Mereka tidak selalu berhasil melakukan semuanya dengan sempurna, tetapi mereka berusaha tidak membiarkan kesibukan berubah menjadi alasan untuk saling mengabaikan.",
          "Arkan menjadi bagian dari masa lalu yang tidak lagi mereka bicarakan setiap hari. Nana tidak membenci kenangan yang pernah ada, tetapi ia juga tidak ingin kembali tinggal di dalamnya. Ia belajar bahwa memaafkan tidak selalu berarti membuka pintu yang sama.",
          "Olla tetap menjadi sahabat yang selalu punya cerita. Tomi tetap menjadi laki-laki yang suka bercanda, tetapi tidak lupa menunjukkan keseriusannya kepada Olla. Mereka berempat sesekali bertukar kabar, tertawa, dan saling mengingatkan untuk tidak lupa menikmati hidup di luar hubungan masing-masing.",
          "Suatu malam, Fariz mengirim pesan kepada Nana.",
          "Fariz: Kalau nanti perjalanan kita panjang, kamu mau tetap belajar sama aku?",
          "Nana: Mau. Asal kita sama-sama belajar.",
          "Fariz: Aku enggak janji semuanya akan mudah.",
          "Nana: Aku juga enggak minta semuanya mudah.",
          "Fariz: Aku cuma ingin kita tetap saling memilih, tanpa kehilangan diri sendiri.",
          "Nana: Itu yang aku mau juga.",
          "Nana meletakkan ponsel dengan senyum kecil. Ia tidak tahu semua hal yang akan terjadi setelah malam itu. Tidak ada yang bisa memastikan jalan di depan selalu lurus. Namun ia tidak lagi merasa harus memiliki seluruh jawaban hari ini.",
          "Ia sudah memahami satu hal penting: cinta bukan tentang menemukan seseorang yang akan menyelesaikan semua luka. Cinta adalah pertemuan dua manusia yang bersedia bertanggung jawab atas dirinya sendiri, lalu memilih berjalan berdampingan.",
          "Sebelum Fariz, Nana pernah mencintai seseorang dan kehilangan dirinya dalam usaha mempertahankan hubungan. Setelah semuanya berakhir, ia belajar berdiri lagi. Ia belajar berkata tidak, belajar menyampaikan rasa tidak nyaman, belajar bahwa kesepian tidak harus diisi dengan hubungan yang salah.",
          "Lalu Fariz datang. Bukan sebagai akhir dari semua ketakutan, melainkan sebagai seseorang yang ingin ikut belajar menghadapi hari-hari bersama.",
          "Dan jika suatu hari cerita mereka berubah, Nana tahu ia tetap akan memiliki dirinya. Jika mereka terus bersama, ia berharap mereka akan terus tumbuh tanpa saling mengecilkan.",
          "Karena sebelum siapa pun datang dan mengetuk pintu hatinya, Nana akhirnya mengerti bahwa ia harus lebih dulu menjaga rumah di dalam dirinya sendiri.",
          "“Sebelum kamu, aku belajar memilih diriku. Dan jika suatu hari kita terus bersama, semoga kita tidak pernah berhenti memilih untuk tumbuh—bersama, tanpa kehilangan siapa diri kita.”"
        ]
      }
    ]
  },
  R("laskar-pelangi","Laskar Pelangi","Andrea Hirata",2005,"Drama",4.8,["#1f6f5c","#e0a84a"],
    "Sepuluh anak miskin di Belitung bersekolah di SD Muhammadiyah yang nyaris roboh, dengan semangat dua guru yang tak pernah menyerah.",
    "Bu Muslimah dan Pak Harfan mempertahankan sekolah kecil mereka. Lewat mata Ikal, kita mengenal Lintang yang jenius dan teman-teman lain yang membuktikan bahwa mimpi tidak mengenal kemiskinan."),
  R("bumi-manusia","Bumi Manusia","Pramoedya Ananta Toer",1980,"Drama",4.9,["#3a2418","#b7793f"],
    "Minke, pribumi terpelajar di masa kolonial, jatuh cinta pada Annelies dan berhadapan dengan ketidakadilan hukum penjajah.",
    "Di Surabaya akhir abad ke-19, Minke dekat dengan keluarga Nyai Ontosoroh yang tangguh. Cintanya pada Annelies menguji keberaniannya melawan sistem yang tidak memihak bangsanya."),
  R("dilan-1990","Dilan 1990","Pidi Baiq",2014,"Romansa",4.5,["#27408b","#e8c36a"],
    "Milea, siswi pindahan di Bandung, didekati Dilan, anak SMA unik dengan gombalan yang tidak biasa.",
    "Dari ramalan nyeleneh sampai kiriman TTS, Dilan perlahan memikat Milea. Cerita ini merekam manisnya cinta remaja di Bandung tahun 1990."),
  R("ayat-ayat-cinta","Ayat-Ayat Cinta","Habiburrahman El Shirazy",2004,"Romansa",4.6,["#0f5c4d","#d6b25e"],
    "Fahri, mahasiswa Indonesia di Universitas Al-Azhar Kairo, terjebak di antara beberapa perempuan yang mencintainya.",
    "Fahri berusaha menjaga prinsip dan imannya di tengah kehidupan Kairo. Ujian datang lewat cinta, persahabatan, dan fitnah yang mengubah hidupnya."),
  R("negeri-5-menara","Negeri 5 Menara","Ahmad Fuadi",2009,"Drama",4.7,["#1e3a5f","#e07a3f"],
    "Alif, anak Minang yang ingin sekolah umum, dikirim orang tuanya ke pesantren di Jawa Timur.",
    "Bersama lima sahabat di Pondok Madani, Alif belajar arti 'man jadda wajada': siapa bersungguh-sungguh akan berhasil, dan bermimpi sampai ke ujung dunia."),
  R("perahu-kertas","Perahu Kertas","Dee Lestari",2009,"Romansa",4.5,["#a23b72","#f2b5a0"],
    "Kugy, pengkhayal yang suka menulis dongeng, dan Keenan, pelukis berbakat, bertemu lalu saling menemukan jalan hidup.",
    "Keduanya sibuk mengejar mimpi dan menghindari perasaan sendiri. Lewat pertemuan dan perpisahan, mereka belajar memilih hal yang paling mereka cintai."),
  R("supernova-kpbj","Supernova: Ksatria, Puteri, dan Bintang Jatuh","Dee Lestari",2001,"Fiksi Ilmiah",4.4,["#241553","#7a5cff"],
    "Dimas dan Reuben menulis kisah yang memadukan sains dan spiritualitas, dan tokoh rekaan mereka mulai terasa nyata.",
    "Cerita berlapis tentang cinta, ilmu pengetahuan, dan pencarian makna. Kisah Ferre, Rana, dan Diva menyatu dengan tulisan dua tokoh utamanya."),
  R("cantik-itu-luka","Cantik Itu Luka","Eka Kurniawan",2002,"Fantasi",4.5,["#5c1a1a","#c97b5a"],
    "Dewi Ayu bangkit dari kubur setelah dua puluh satu tahun dan menyaksikan nasib anak cucunya.",
    "Dengan gaya realisme magis, novel ini menelusuri sejarah satu keluarga dari masa kolonial sampai pascakemerdekaan, penuh kutukan, cinta, dan kekerasan."),
  R("harry-potter-1","Harry Potter dan Batu Bertuah","J.K. Rowling",1997,"Fantasi",4.9,["#3b1f5c","#c9a227"],
    "Harry, anak yatim yang hidup bersama keluarga pamannya, ternyata seorang penyihir dan diundang ke Hogwarts.",
    "Di sekolah sihir itu Harry mendapat sahabat, Ron dan Hermione, lalu menyadari ada yang mengincar Batu Bertuah yang tersimpan di dalam kastil."),
  R("and-then-there-were-none","And Then There Were None","Agatha Christie",1939,"Thriller",4.7,["#16202b","#7f8c8d"],
    "Sepuluh orang asing diundang ke sebuah pulau terpencil dan satu per satu tewas mengikuti sebuah sajak.",
    "Terputus dari dunia luar, para tamu saling curiga karena pembunuhnya pasti salah satu dari mereka. Setiap korban mempersempit pilihan yang tersisa."),
  R("1984","1984","George Orwell",1949,"Fiksi Ilmiah",4.7,["#1c1c1c","#c0392b"],
    "Winston Smith hidup di negara yang diawasi Big Brother, tempat bahkan pikiran pun bisa dianggap kejahatan.",
    "Winston diam-diam memberontak lewat buku harian dan hubungan terlarang. Novel ini menggambarkan dunia ketika kebenaran bisa ditulis ulang oleh penguasa."),
  R("3726-mdpl","3726 MDPL","Nurwina Sari",2024,"Romansa",4.6,["#2f5d50","#e9a15c"],
    "Rangga, mahasiswa Kehutanan, mengagumi Andini dan berjuang mendekatinya selama bertahun-tahun, dengan pendakian Gunung Rinjani sebagai latar.",
    "Di balik kesabarannya, Rangga dan Andini harus menghadapi perbedaan latar belakang, luka masa lalu, dan restu orang tua. Perjalanan ke puncak Rinjani menjadi cermin perjalanan hati mereka."),
  R("dear-nathan","Dear Nathan","Erisca Febriani",2017,"Romansa",4.5,["#1b2a49","#e56b6f"],
    "Salma, siswi baru yang terlambat di hari pertama sekolah, dibantu menyelinap masuk oleh Nathan, cowok yang dikenal nakal.",
    "Salma perlahan melihat sisi lain Nathan di balik citra berandalannya. Kisah yang awalnya populer di Wattpad ini menyoroti cinta remaja, perubahan diri, dan konflik yang mengiringinya."),
  R("mariposa","Mariposa","Luluk HF",2018,"Romansa",4.4,["#6a2c70","#f08a5d"],
    "Acha berjuang meluluhkan hati Iqbal, cowok dingin yang kepribadiannya bertolak belakang dengannya.",
    "Dengan keceriaan dan kegigihannya, Acha terus mendekati Iqbal. Novel yang berawal dari Wattpad ini penuh momen manis, lucu, dan baper khas remaja."),
  R("da-vinci-code","The Da Vinci Code","Dan Brown",2003,"Thriller",4.2,["#141b2e","#b08a3c"],
    "Kurator Louvre ditemukan tewas dan meninggalkan kode aneh, menyeret Robert Langdon ke dalam perburuan rahasia kuno.",
    "Bersama Sophie Neveu, Langdon memecahkan teka-teki seni dan simbol di berbagai kota Eropa sambil dikejar pihak yang ingin rahasia itu tetap terkubur."),
  R("gone-girl","Gone Girl","Gillian Flynn",2012,"Thriller",4.3,["#1f2a2e","#d98c3f"],
    "Amy menghilang tepat di hari ulang tahun pernikahannya, dan suaminya, Nick, langsung menjadi tersangka utama.",
    "Cerita bergantian antara sudut pandang Nick dan buku harian Amy. Pelan-pelan terbongkar bahwa pernikahan mereka jauh lebih gelap dari yang terlihat."),
  R("the-martian","The Martian","Andy Weir",2011,"Fiksi Ilmiah",4.6,["#7a2e12","#e8873a"],
    "Astronot Mark Watney tertinggal sendirian di Mars setelah misinya dibatalkan mendadak karena badai.",
    "Dengan sains, akal, dan humor, Mark bertahan hidup menumbuhkan makanan dan mencari cara menghubungi Bumi, sementara NASA berusaha menjemputnya."),
  R("the-hobbit","The Hobbit","J.R.R. Tolkien",1937,"Fantasi",4.8,["#2e5a3a","#d9a441"],
    "Bilbo Baggins, hobbit yang suka hidup tenang, tiba-tiba diajak Gandalf dan sekelompok kurcaci merebut kembali harta mereka dari naga Smaug.",
    "Perjalanan ini membawa Bilbo melewati troll, goblin, dan teka-teki Gollum. Di sepanjang jalan, hobbit biasa itu menemukan keberanian yang tidak pernah ia duga."),
  R("pulang-leila","Pulang","Leila S. Chudori",2012,"Drama",4.7,["#3b2a4a","#c96b4a"],
    "Dimas Suryo, eksil politik di Paris, tidak bisa kembali ke tanah air setelah peristiwa 1965, dan kerinduannya diwariskan pada anaknya.",
    "Novel ini merangkai kisah pengasingan, persahabatan, dan masakan Indonesia di Paris, lalu mempertemukannya dengan gejolak Jakarta 1998 lewat putrinya, Lintang."),
  R("laut-bercerita","Laut Bercerita","Leila S. Chudori",2017,"Drama",4.8,["#14344a","#5fa8b8"],
    "Biru Laut, aktivis mahasiswa yang hilang di akhir masa Orde Baru, dan keluarga yang terus mencari kepastian tentang nasibnya.",
    "Novel ini dituturkan dari dua sisi: Laut yang menghilang dan adiknya, Asmara, yang bersama keluarga berjuang menghadapi kehilangan dan menuntut kebenaran."),
  R("critical-eleven","Critical Eleven","Ika Natassa",2015,"Romansa",4.5,["#1c3b5a","#e29578"],
    "Anya dan Ale bertemu di pesawat, menikah, lalu diuji oleh sebuah tragedi yang membuat pernikahan mereka goyah.",
    "Dari pertemuan yang manis, cerita bergerak ke masa sulit ketika keduanya harus belajar berduka dan berdamai agar bisa tetap saling menggenggam."),
  R("narnia-singa","The Lion, the Witch and the Wardrobe","C.S. Lewis",1950,"Fantasi",4.7,["#1d4e6b","#e8b04a"],
    "Empat bersaudara Pevensie masuk ke dunia Narnia lewat lemari tua dan terlibat perang melawan Penyihir Putih.",
    "Bersama singa agung Aslan, Peter, Susan, Edmund, dan Lucy berjuang membebaskan Narnia dari musim dingin abadi yang dibawa sang penyihir."),
  R("dune","Dune","Frank Herbert",1965,"Fiksi Ilmiah",4.6,["#7a4a1c","#e6b35a"],
    "Paul Atreides dan keluarganya dipindahkan ke planet gurun Arrakis, satu-satunya sumber rempah paling berharga di alam semesta.",
    "Pengkhianatan memaksa Paul hidup di antara suku Fremen. Di sana ia menemukan takdir besar yang berkaitan dengan politik, agama, dan masa depan galaksi."),
  R("hunger-games","The Hunger Games","Suzanne Collins",2008,"Fiksi Ilmiah",4.6,["#2a1a14","#d9822b"],
    "Katniss menggantikan adiknya dalam turnamen maut yang disiarkan televisi oleh pemerintah negara Panem.",
    "Di arena yang kejam, Katniss harus bertahan hidup sambil menyadari bahwa tindakannya bisa menjadi simbol perlawanan bagi rakyat yang tertindas."),
  R("dragon-tattoo","The Girl with the Dragon Tattoo","Stieg Larsson",2005,"Thriller",4.4,["#17212b","#9aa7b1"],
    "Jurnalis Mikael Blomkvist dan peretas Lisbeth Salander menyelidiki hilangnya seorang perempuan dari keluarga konglomerat puluhan tahun lalu.",
    "Penyelidikan keduanya membuka rahasia kelam keluarga tersebut, sementara Lisbeth juga harus menghadapi bahaya dari masa lalunya sendiri."),
  R("sang-pemimpi","Sang Pemimpi","Andrea Hirata",2006,"Drama",4.7,["#2b5d6e","#e3a84a"],
    "Ikal, Arai, dan Jimbron, tiga remaja Belitung, bersekolah dan bekerja keras demi mimpi melanjutkan kuliah sampai ke Eropa.",
    "Di tengah kemiskinan, ketiganya saling menguatkan dengan semangat Arai yang tak pernah padam. Perjuangan mereka membawa Ikal mengejar beasiswa ke luar negeri."),
  R("percy-jackson-1","Percy Jackson & The Lightning Thief","Rick Riordan",2005,"Fantasi",4.6,["#12456b","#4fc3d9"],
    "Percy, remaja yang sulit di sekolah, mengetahui bahwa ia anak dewa Yunani dan dituduh mencuri petir Zeus.",
    "Percy pergi ke Camp Half-Blood dan memulai perjalanan lintas Amerika bersama Annabeth dan Grover untuk membuktikan dirinya tidak bersalah."),
  R("hound-baskervilles","The Hound of the Baskervilles","Arthur Conan Doyle",1902,"Thriller",4.5,["#27312a","#b8a46a"],
    "Sherlock Holmes dan Dr. Watson menyelidiki legenda anjing hantu yang menghantui keluarga Baskerville di rawa-rawa Dartmoor.",
    "Setelah kematian misterius Sir Charles, Sir Henry sebagai pewaris baru terancam bahaya. Watson diutus ke Dartmoor sementara Holmes menyusun jebakan."),
  R("frankenstein","Frankenstein","Mary Shelley",1818,"Fiksi Ilmiah",4.3,["#1f2630","#7fb89a"],
    "Victor Frankenstein, ilmuwan muda, menghidupkan makhluk ciptaannya dan kemudian meninggalkannya karena ngeri.",
    "Makhluk itu hidup terasing dan penuh amarah, lalu menuntut pertanggungjawaban penciptanya. Konflik keduanya berujung pada tragedi.")
];

/* Isi bacaan novel nyata: ringkasan ditulis ulang (bukan salinan teks asli) */
const EXTRA = {
 "laskar-pelangi": [
  "Berlatar Belitung tahun 1970-an. Tokohnya Ikal, Lintang, Mahar, dan teman sekelas lain, dibimbing Bu Muslimah dan Pak Harfan.",
  "Pendidikan dan persahabatan bisa tumbuh di tengah keterbatasan. Semangat para guru dan mimpi anak-anak menjadi inti pesan novel ini."
 ],
 "bumi-manusia": [
  "Berlatar Hindia Belanda akhir abad ke-19, terutama Surabaya. Tokoh utamanya Minke, Annelies, dan ibunya, Nyai Ontosoroh.",
  "Novel ini mengkritik penjajahan dan ketidakadilan, sekaligus menekankan pentingnya pendidikan dan harga diri bangsa."
 ],
 "dilan-1990": [
  "Berlatar Bandung tahun 1990 di lingkungan SMA. Milea menjadi narator, sementara Dilan adalah cowok puitis yang aktif di geng motor.",
  "Cerita ini mengenang cinta remaja yang sederhana namun berkesan, dengan kejutan manis dari hal-hal kecil."
 ],
 "ayat-ayat-cinta": [
  "Berlatar Kairo, Mesir, dalam kehidupan mahasiswa Al-Azhar. Fahri menjadi tokoh utama yang dikelilingi beberapa perempuan.",
  "Novel ini mengangkat nilai iman, kesabaran, dan tanggung jawab dalam menghadapi cinta serta cobaan."
 ],
 "negeri-5-menara": [
  "Berlatar Pondok Madani di Jawa Timur. Alif dan lima sahabatnya dijuluki Sahibul Menara.",
  "Kesungguhan, persahabatan, dan keberanian bermimpi akan membawa seseorang jauh, itulah pesan utamanya."
 ],
 "perahu-kertas": [
  "Berlatar Bandung dan beberapa kota lain, dengan Kugy, Keenan, serta orang-orang yang mewarnai hidup mereka.",
  "Novel ini bicara tentang mengikuti passion, menerima diri, dan menemukan cinta yang tepat pada waktunya."
 ],
 "supernova-kpbj": [
  "Berlatar Jakarta modern dengan Dimas dan Reuben, serta tokoh rekaan mereka: Ferre, Rana, dan Diva.",
  "Novel memadukan sains, spiritualitas, dan cinta untuk mempertanyakan arti kenyataan dan pencarian makna hidup."
 ],
 "cantik-itu-luka": [
  "Berlatar kota fiktif Halimunda di pesisir Jawa, dengan Dewi Ayu dan keempat putrinya sebagai pusat cerita.",
  "Lewat realisme magis, novel ini membahas kekerasan, sejarah bangsa, dan kecantikan yang menjadi kutukan."
 ],
 "harry-potter-1": [
  "Berlatar Inggris, dari rumah keluarga Dursley hingga sekolah sihir Hogwarts. Tokohnya Harry, Ron, Hermione, Hagrid, dan Dumbledore.",
  "Cerita ini menekankan persahabatan, keberanian, dan cinta sebagai kekuatan yang melindungi."
 ],
 "and-then-there-were-none": [
  "Berlatar pulau terpencil di lepas pantai Inggris. Sepuluh tamu yang tidak saling kenal terjebak di sana.",
  "Novel ini mengangkat rasa bersalah dan keadilan, serta bagaimana kecurigaan menggerogoti manusia."
 ],
 "1984": [
  "Berlatar negara Oceania, dengan London di bawah pengawasan Partai dan Big Brother. Winston bekerja di Kementerian Kebenaran.",
  "Novel ini mengingatkan bahaya pengawasan total, propaganda, dan hilangnya kebebasan berpikir."
 ],
 "3726-mdpl": [
  "Berlatar dunia kampus Fakultas Kehutanan dan jalur pendakian Gunung Rinjani. Tokohnya Rangga, Andini, dan orang-orang di sekitar mereka.",
  "Novel ini menyampaikan arti kesabaran, perjuangan, dan keberanian menghadapi luka masa lalu."
 ],
 "dear-nathan": [
  "Berlatar lingkungan SMA, dengan Salma, Nathan, dan teman-teman sekolah mereka sebagai tokoh utama.",
  "Novel ini menyorot cinta remaja, keinginan berubah menjadi lebih baik, dan akibat dari pilihan yang diambil."
 ],
 "mariposa": [
  "Berlatar SMA, dengan Acha yang ceria dan Iqbal yang dingin serta pendiam sebagai tokoh utama.",
  "Novel ini bercerita tentang kegigihan, mengenal pribadi yang berbeda, dan belajar menghargai perasaan orang lain."
 ],
 "da-vinci-code": [
  "Berlatar Paris dan beberapa kota di Eropa. Tokohnya Robert Langdon, Sophie Neveu, dan Leigh Teabing.",
  "Novel ini memadukan seni, sejarah, dan simbol, sehingga memancing perdebatan tentang agama dan sejarah."
 ],
 "gone-girl": [
  "Berlatar kota kecil di Missouri, Amerika Serikat, dengan Nick dan Amy Dunne sebagai tokoh utama.",
  "Novel ini menyingkap topeng dalam pernikahan dan cara media membentuk opini publik."
 ],
 "the-martian": [
  "Berlatar Mars dan Bumi pada masa depan dekat, dengan Mark Watney dan tim NASA sebagai tokoh utama.",
  "Novel ini merayakan sains, kerja sama, dan semangat pantang menyerah yang dibalut humor."
 ],
 "the-hobbit": [
  "Berlatar Middle-earth, dari Shire sampai Gunung Sunyi. Tokohnya Bilbo, Gandalf, Thorin, dan naga Smaug.",
  "Novel ini menunjukkan bahwa keberanian dan kebaikan hati bisa lahir dari orang yang paling tak terduga."
 ],
 "pulang-leila": [
  "Berlatar Paris dan Jakarta, dengan peristiwa 1965 dan 1998. Tokohnya Dimas Suryo, sahabat-sahabatnya, dan putrinya, Lintang.",
  "Novel ini bicara tentang identitas, makna rumah, dan luka sejarah yang belum selesai."
 ],
 "laut-bercerita": [
  "Berlatar akhir 1990-an, dengan Laut dan kawan-kawannya sebagai aktivis, lalu keluarga yang ditinggalkan.",
  "Novel ini mengenang korban penghilangan paksa dan pentingnya merawat ingatan."
 ],
 "critical-eleven": [
  "Dimulai di pesawat, lalu berlanjut ke kehidupan rumah tangga Anya dan Ale sebagai pasangan muda.",
  "Novel ini menyoroti komunikasi, duka, dan kesediaan memaafkan dalam pernikahan."
 ],
 "narnia-singa": [
  "Berlatar Inggris masa perang dan dunia Narnia, dengan Peter, Susan, Edmund, Lucy, Aslan, dan Penyihir Putih.",
  "Cerita ini berbicara tentang keberanian, pengorbanan, dan penebusan kesalahan."
 ],
 "dune": [
  "Berlatar planet gurun Arrakis jauh di masa depan, dengan keluarga Atreides, Harkonnen, dan suku Fremen.",
  "Novel ini membahas kekuasaan, ekologi, dan bahaya mengagungkan seorang pemimpin."
 ],
 "hunger-games": [
  "Berlatar Panem, negara yang terbagi atas distrik-distrik dan Capitol. Tokohnya Katniss, Peeta, dan Gale.",
  "Novel ini mengkritik kekuasaan yang kejam dan tontonan kekerasan, sambil menyoroti kekuatan solidaritas."
 ],
 "dragon-tattoo": [
  "Berlatar Swedia, dengan Mikael Blomkvist, Lisbeth Salander, dan keluarga Vanger sebagai tokoh penting.",
  "Novel ini mengangkat kekerasan terhadap perempuan dan sisi gelap lembaga yang tampak terhormat."
 ],
 "sang-pemimpi": [
  "Berlatar Belitung dan kemudian Jawa, dengan Ikal, Arai si 'simpai keramat', dan Jimbron yang gemar kuda.",
  "Novel ini bicara tentang keberanian bermimpi, persahabatan, dan kerja keras melawan keterbatasan."
 ],
 "percy-jackson-1": [
  "Berlatar Amerika Serikat modern dan dunia dewa-dewi Yunani. Tokohnya Percy, Annabeth, Grover, dan Poseidon sebagai ayah Percy.",
  "Cerita ini menyampaikan pesan tentang menerima diri, kesetiaan pada teman, dan keluarga yang rumit."
 ],
 "hound-baskervilles": [
  "Berlatar Inggris akhir abad ke-19, dari London hingga rawa Dartmoor. Tokohnya Holmes, Watson, Sir Henry, dan keluarga Baskerville.",
  "Novel ini mengutamakan logika dan pengamatan untuk mengalahkan takhayul dan rasa takut."
 ],
 "frankenstein": [
  "Berlatar Eropa akhir abad ke-18, dari Jenewa hingga pegunungan Alpen. Tokohnya Victor, ciptaannya, Elizabeth, dan Henry.",
  "Novel ini mempertanyakan tanggung jawab ilmuwan, kesepian, dan akibat dari ambisi tanpa pertimbangan moral."
 ]
};
const BAB_PENUH = {
 "supernova-kpbj": [
  [
   "Tahap 1 · Dua Penulis",
   "Dimas dan Reuben berniat menulis sebuah novel yang memadukan sains dan spiritualitas. Mereka menciptakan tokoh-tokoh rekaan dengan latar ilmiah, dan secara perlahan cerita itu mulai terasa seperti dunia yang hidup."
  ],
  [
   "Tahap 2 · Ksatria",
   "Ferre adalah pengusaha sukses yang tampak sempurna di mata orang lain. Di balik kemapanannya, ia mencari sesuatu yang lebih bermakna dan akhirnya jatuh hati pada seorang perempuan yang tidak bisa ia miliki."
  ],
  [
   "Tahap 3 · Puteri",
   "Rana adalah jurnalis televisi yang sudah menikah dengan Arwin. Pertemuannya dengan Ferre mengguncang kehidupannya yang tertata, dan ia harus memilih antara kesetiaan dan perasaan yang tumbuh."
  ],
  [
   "Tahap 4 · Bintang Jatuh",
   "Diva adalah perempuan yang hidup di dunia gemerlap dengan banyak rahasia. Kisahnya menyentuh pertanyaan tentang kebebasan, jati diri, dan pencarian makna di balik kehidupan yang tampak memikat."
  ],
  [
   "Tahap 5 · Batas Fiksi dan Nyata",
   "Seiring cerita bergulir, garis antara tokoh rekaan dan kenyataan menjadi kabur. Novel ini mengajak pembaca merenungkan arti cinta, ilmu pengetahuan, dan kesadaran manusia."
  ]
 ],
 "cantik-itu-luka": [
  [
   "Tahap 1 · Bangkit dari Kubur",
   "Dewi Ayu, perempuan keturunan Belanda yang tinggal di kota Halimunda, bangkit dari kuburnya setelah dua puluh satu tahun. Ia kembali untuk melihat nasib anak-cucunya dan membuka kisah panjang keluarganya."
  ],
  [
   "Tahap 2 · Masa Penjajahan",
   "Pada masa pendudukan Jepang, Dewi Ayu dipaksa menjadi pelacur. Pengalaman itu membuat namanya dikenal di seluruh Halimunda dan membentuk jalan hidup keluarganya."
  ],
  [
   "Tahap 3 · Empat Putri",
   "Dewi Ayu memiliki empat putri yang berparas cantik, yaitu Alamanda, Adinda, dan Maya Dewi, serta anak bungsu bernama Cantik. Ia justru berharap anak terakhirnya lahir buruk rupa agar terhindar dari nasib yang sama."
  ],
  [
   "Tahap 4 · Cinta, Politik, dan Kekerasan",
   "Hidup anak-anaknya terseret perang kemerdekaan, kekuasaan militer, dan gejolak politik 1965. Cinta dan dendam saling bertaut, menciptakan lingkaran tragedi di keluarga itu."
  ],
  [
   "Tahap 5 · Makna Cerita",
   "Dengan gaya realisme magis, novel ini memperlihatkan bagaimana kecantikan, sejarah kekerasan, dan kutukan keluarga saling mengikat dalam satu nasib yang panjang."
  ]
 ],
 "da-vinci-code": [
  [
   "Tahap 1 · Pembunuhan di Louvre",
   "Kurator Museum Louvre, Jacques Saunière, ditemukan tewas dengan tubuh membentuk pola aneh. Robert Langdon, ahli simbol dari Harvard, dipanggil ke lokasi dan mendapati dirinya menjadi tersangka."
  ],
  [
   "Tahap 2 · Kode Saunière",
   "Sophie Neveu, ahli sandi sekaligus cucu korban, membantu Langdon kabur. Bersama, mereka memecahkan pesan rahasia yang ditinggalkan Saunière lewat karya seni dan teka-teki berlapis."
  ],
  [
   "Tahap 3 · Teabing dan Cawan Suci",
   "Mereka meminta bantuan Leigh Teabing, sejarawan penggemar misteri Cawan Suci. Dari penjelasan Teabing, mereka mengenal teori yang menghubungkan lukisan Leonardo da Vinci dengan rahasia sejarah."
  ],
  [
   "Tahap 4 · Dikejar Bahaya",
   "Polisi Prancis dan seorang biarawan bernama Silas mengejar mereka. Tiap petunjuk yang terpecahkan membawa mereka berpindah kota sambil menghindari ancaman dari pihak yang ingin menyembunyikan kebenaran."
  ],
  [
   "Tahap 5 · Rosslyn dan Kebenaran",
   "Perjalanan berakhir di sebuah kapel di Skotlandia. Di sana, rahasia besar terungkap bersama jawaban tentang keluarga Sophie, dan Langdon menutup petualangan dengan pandangan baru tentang sejarah dan iman."
  ]
 ],
 "gone-girl": [
  [
   "Tahap 1 · Ulang Tahun Pernikahan",
   "Pada hari ulang tahun pernikahan kelima, Nick Dunne pulang dan mendapati istrinya, Amy, menghilang. Rumah mereka berantakan, dan polisi mulai curiga ada sesuatu yang tidak beres."
  ],
  [
   "Tahap 2 · Petunjuk Perburuan",
   "Amy memiliki tradisi membuat teka-teki petunjuk setiap ulang tahun pernikahan. Nick mengikuti petunjuk itu satu per satu, tetapi setiap jawaban justru mengungkap hal-hal yang tidak ingin ia ceritakan."
  ],
  [
   "Tahap 3 · Nick Jadi Tersangka",
   "Media mulai menyoroti Nick. Kebohongan kecil, hubungan rahasia, dan sikap dinginnya di depan kamera membuat publik yakin ia terlibat, sementara ia berusaha membersihkan namanya."
  ],
  [
   "Tahap 4 · Dua Versi Cerita",
   "Cerita bergantian antara pandangan Nick dan catatan harian Amy yang menunjukkan pernikahan mereka perlahan retak. Pembaca mulai mempertanyakan siapa yang dapat dipercaya."
  ],
  [
   "Tahap 5 · Permainan Dua Orang",
   "Kebenaran perlahan terkuak dan memperlihatkan bahwa pernikahan mereka adalah permainan kekuasaan. Novel ini menyoroti topeng dalam hubungan dan kekuatan opini publik."
  ]
 ],
 "the-martian": [
  [
   "Tahap 1 · Badai di Mars",
   "Dalam misi Ares 3, badai debu memaksa kru meninggalkan Mars. Mark Watney terhantam puing dan dianggap tewas, sehingga ia ditinggalkan sendirian di planet itu."
  ],
  [
   "Tahap 2 · Bertahan Hidup",
   "Mark menemukan bahwa ia masih hidup dan harus bertahan dengan persediaan terbatas. Ia memakai ilmu botani dan teknik untuk menumbuhkan kentang dan menghasilkan air di dalam tempat tinggalnya."
  ],
  [
   "Tahap 3 · Menghubungi Bumi",
   "Dengan memperbaiki perangkat lama, Mark berhasil mengirim sinyal ke Bumi. NASA terkejut mengetahui ia masih hidup dan mulai memikirkan cara membawanya pulang."
  ],
  [
   "Tahap 4 · Rencana Penyelamatan",
   "Berbagai pihak bekerja sama mencari cara paling mungkin untuk menjemput Mark. Setiap rencana penuh risiko, dan Mark terus menghadapi masalah teknis dengan humor khasnya."
  ],
  [
   "Tahap 5 · Pulang",
   "Kru Ares 3 memutuskan mengambil risiko besar untuk kembali menjemput Mark. Ending novel menampilkan keberanian, kerja sama, dan semangat pantang menyerah manusia."
  ]
 ],
 "dragon-tattoo": [
  [
   "Tahap 1 · Tawaran Henrik Vanger",
   "Mikael Blomkvist, jurnalis yang baru kalah dalam kasus pencemaran nama baik, menerima tawaran Henrik Vanger. Ia diminta menyelidiki hilangnya Harriet Vanger, keponakan Henrik, empat puluh tahun lalu."
  ],
  [
   "Tahap 2 · Lisbeth Salander",
   "Lisbeth adalah peneliti dan peretas jenius yang hidup menyendiri dengan masa lalu kelam. Ia sebelumnya menyelidiki Mikael atas permintaan Vanger, dan kemampuannya sangat berguna dalam kasus ini."
  ],
  [
   "Tahap 3 · Rahasia Keluarga Vanger",
   "Mikael menggali sejarah keluarga Vanger yang kaya, berpengaruh, dan penuh rahasia. Setiap anggota keluarga menyimpan hubungan rumit dan kecurigaan terhadap satu sama lain."
  ],
  [
   "Tahap 4 · Bekerja Sama",
   "Mikael dan Lisbeth akhirnya bekerja bersama. Dengan menghubungkan foto, catatan lama, dan data digital, mereka mulai menyatukan teka-teki yang tidak pernah terpecahkan selama puluhan tahun."
  ],
  [
   "Tahap 5 · Kebenaran dan Akibatnya",
   "Penyelidikan mengungkap kebenaran yang mengerikan di balik keluarga yang tampak terhormat. Novel ini menyoroti kekerasan terhadap perempuan dan sisi gelap kekuasaan."
  ]
 ],
 "percy-jackson-1": [
  [
   "Tahap 1 · Kejutan di Sekolah",
   "Percy Jackson, remaja yang sulit di sekolah, diserang oleh gurunya yang ternyata monster. Sahabatnya, Grover, ternyata menjaganya dan membawanya ke tempat yang aman."
  ],
  [
   "Tahap 2 · Camp Half-Blood",
   "Percy tiba di perkemahan khusus bagi anak-anak dewa dan manusia. Di sana ia mengetahui bahwa dirinya adalah anak Poseidon, dan mulai berlatih bersama para demigod lain."
  ],
  [
   "Tahap 3 · Petir Zeus Hilang",
   "Zeus menuduh Percy mencuri petir miliknya. Dengan waktu yang terbatas, Percy, Annabeth, dan Grover berangkat untuk menemukan petir itu dan mencegah perang antar dewa."
  ],
  [
   "Tahap 4 · Perjalanan Berbahaya",
   "Perjalanan lintas Amerika mempertemukan mereka dengan monster, dewa, dan jebakan, termasuk Medusa dan perjalanan menuju dunia bawah tempat Hades berkuasa."
  ],
  [
   "Tahap 5 · Pengkhianat dan Kebenaran",
   "Percy akhirnya mengetahui siapa pelaku sebenarnya di balik pencurian itu. Ia mengembalikan petir ke Olympus dan menyadari bahwa persahabatan serta keberanian menjadi kekuatan terbesarnya."
  ]
 ],
 "frankenstein": [
  [
   "Tahap 1 · Surat dari Kutub Utara",
   "Kapten Robert Walton menulis surat kepada saudarinya tentang ekspedisinya ke Kutub Utara. Di tengah es, ia menyelamatkan seorang lelaki yang kelelahan, Victor Frankenstein, yang kemudian menceritakan kisah hidupnya."
  ],
  [
   "Tahap 2 · Masa Muda Victor",
   "Victor tumbuh di Jenewa dengan keluarga yang penuh kasih. Ia sangat haus ilmu pengetahuan, dan ketika kuliah di Ingolstadt, ambisinya mendorongnya meneliti rahasia kehidupan."
  ],
  [
   "Tahap 3 · Penciptaan Makhluk",
   "Victor berhasil menghidupkan makhluk dari bagian-bagian tubuh manusia. Namun ketika melihat hasilnya, ia ngeri dan meninggalkannya begitu saja, tanpa tanggung jawab sebagai pencipta."
  ],
  [
   "Tahap 4 · Kisah Sang Makhluk",
   "Makhluk itu hidup terasing dan ditolak oleh semua orang yang ditemuinya. Ia belajar bahasa dan perasaan manusia secara diam-diam, tetapi kesepian dan kemarahannya terus bertambah."
  ],
  [
   "Tahap 5 · Pembalasan dan Tragedi",
   "Sang makhluk menuntut Victor menciptakan pasangan untuknya. Ketika permintaan itu ditolak, serangkaian tragedi menimpa orang-orang yang Victor cintai, dan keduanya terlibat dalam pengejaran panjang."
  ],
  [
   "Tahap 6 · Akhir di Es",
   "Pengejaran berakhir di Kutub Utara. Novel ini mempertanyakan tanggung jawab ilmuwan atas ciptaannya serta akibat dari ambisi tanpa kepedulian moral."
  ]
 ],
 "and-then-there-were-none": [
  [
   "Tahap 1 · Undangan ke Pulau",
   "Sepuluh orang yang tidak saling kenal menerima undangan ke sebuah pulau terpencil di lepas pantai Inggris. Mereka diundang oleh tuan rumah bernama Mr. Owen, tetapi sesampainya di sana, ia tidak ada dan hanya pelayan yang menyambut mereka."
  ],
  [
   "Tahap 2 · Suara yang Menuduh",
   "Saat makan malam, sebuah rekaman suara menuduh setiap tamu pernah menyebabkan kematian orang lain tanpa dihukum. Semua orang panik dan menyangkal. Di meja, sepuluh patung kecil berdiri, dan sebuah sajak anak-anak tergantung di dinding."
  ],
  [
   "Tahap 3 · Satu per Satu",
   "Tak lama, satu tamu tewas, dan kematiannya sesuai dengan bait sajak itu. Setiap kali ada korban baru, jumlah patung di meja berkurang. Pulau itu terputus dari dunia luar, dan tidak ada yang bisa pergi."
  ],
  [
   "Tahap 4 · Saling Curiga",
   "Para tamu menggeledah pulau dan tidak menemukan siapa pun selain mereka. Mereka sadar pelakunya pasti salah satu dari mereka sendiri. Kepercayaan hancur, dan rasa takut membuat masing-masing menyimpan rahasia dan senjata."
  ],
  [
   "Tahap 5 · Kebenaran",
   "Satu per satu masa lalu mereka terbuka, dan teka-teki pulau itu perlahan terungkap. Rahasia sang pembunuh baru dijelaskan dalam sebuah pengakuan di bagian akhir, yang membuat pembaca menengok kembali seluruh petunjuk yang tersebar sejak awal."
  ]
 ],
 "1984": [
  [
   "Tahap 1 · Dunia Oceania",
   "Cerita berlatar Oceania, negara yang dikuasai Partai dan sosok pemimpin yang disebut Big Brother. Layar-layar pengawas ada di mana-mana, dan setiap warga selalu diawasi, bahkan ekspresi wajah pun bisa dianggap kejahatan."
  ],
  [
   "Tahap 2 · Winston dan Buku Harian",
   "Winston Smith bekerja di Kementerian Kebenaran dengan tugas mengubah catatan sejarah agar sesuai kehendak Partai. Diam-diam ia membeli buku harian dan mulai menuliskan pikiran-pikiran yang dilarang."
  ],
  [
   "Tahap 3 · Julia",
   "Winston bertemu Julia, rekan kerjanya, dan mereka menjalin hubungan terlarang. Dalam ruangan sewaan yang mereka kira aman, keduanya merasakan kebebasan kecil yang sangat bertentangan dengan aturan Partai."
  ],
  [
   "Tahap 4 · Mencari Perlawanan",
   "Winston dan Julia percaya ada kelompok perlawanan yang menentang Partai. Mereka berhubungan dengan seorang pejabat bernama O'Brien dan berharap dapat bergabung dalam gerakan itu."
  ],
  [
   "Tahap 5 · Ditangkap",
   "Aksi mereka akhirnya terbongkar dan keduanya ditangkap. Di Kementerian Cinta, Partai berupaya mematahkan keyakinan Winston. Novel ini menggambarkan bagaimana kekuasaan total dapat menguasai bukan hanya tindakan, tetapi juga pikiran manusia."
  ]
 ],
 "hunger-games": [
  [
   "Tahap 1 · Distrik 12",
   "Katniss Everdeen hidup miskin di Distrik 12 dan berburu diam-diam demi menghidupi ibu dan adiknya, Prim. Setiap tahun, negara Panem mengundi dua remaja dari tiap distrik untuk bertarung dalam Hunger Games."
  ],
  [
   "Tahap 2 · Pengganti Prim",
   "Saat nama Prim terpilih, Katniss maju secara sukarela menggantikannya. Bersama Peeta, remaja yang pernah menolongnya, ia dibawa ke Capitol dan dilatih oleh mentor mereka, Haymitch, serta didandani agar menarik perhatian penonton."
  ],
  [
   "Tahap 3 · Masuk Arena",
   "Di arena, dua puluh empat remaja harus saling bertarung sampai tinggal satu pemenang. Katniss mengandalkan kemampuan berburu dan kecerdikannya untuk bertahan, sambil menjalin ikatan dengan Rue, peserta termuda."
  ],
  [
   "Tahap 4 · Peeta dan Sandiwara",
   "Hubungan Katniss dan Peeta menjadi bahan tontonan yang menguntungkan mereka di mata Capitol. Namun di balik sandiwara itu, Katniss terus bertanya apa yang sebenarnya ia rasakan dan siapa yang bisa ia percaya."
  ],
  [
   "Tahap 5 · Akhir yang Mengejutkan",
   "Menjelang akhir pertandingan, Katniss dan Peeta melakukan tindakan yang membuat aturan Capitol goyah. Tindakan itu menyelamatkan mereka, tetapi juga menarik kemarahan penguasa dan menjadikan Katniss simbol perlawanan."
  ]
 ],
 "narnia-singa": [
  [
   "Tahap 1 · Rumah Profesor dan Lemari",
   "Empat bersaudara Pevensie, yaitu Peter, Susan, Edmund, dan Lucy, dikirim ke rumah seorang profesor di pedesaan saat perang. Saat bermain petak umpet, Lucy masuk ke dalam lemari besar dan menemukan dunia yang tertutup salju."
  ],
  [
   "Tahap 2 · Tumnus dan Penyihir Putih",
   "Di Narnia, Lucy berteman dengan faun bernama Tumnus. Ketika Edmund menyusul masuk, ia bertemu Penyihir Putih yang menggodanya dengan permen dan menjanjikan kejayaan jika ia membawa saudara-saudaranya."
  ],
  [
   "Tahap 3 · Aslan",
   "Para Pevensie bertemu keluarga Berang-berang yang menceritakan ramalan bahwa empat anak manusia akan mengakhiri kekuasaan sang penyihir. Mereka diberi tahu bahwa Aslan, sang singa agung, telah kembali ke Narnia."
  ],
  [
   "Tahap 4 · Pengkhianatan dan Pengorbanan",
   "Edmund mengkhianati saudara-saudaranya, tetapi Aslan menyelamatkannya dengan pengorbanan besar di Meja Batu. Peristiwa itu mengubah Edmund dan menjadi titik balik perlawanan terhadap penyihir."
  ],
  [
   "Tahap 5 · Pertempuran dan Kembali",
   "Pasukan Aslan menghadapi pasukan Penyihir Putih dalam sebuah pertempuran besar. Setelah menang, keempat anak menjadi raja dan ratu Narnia. Bertahun-tahun kemudian mereka kembali melewati lemari ke dunia asal mereka."
  ]
 ],
 "dune": [
  [
   "Tahap 1 · Pindah ke Arrakis",
   "Paul Atreides dan keluarganya diperintahkan memerintah Arrakis, planet gurun yang menjadi satu-satunya sumber rempah paling berharga di alam semesta. Mereka tahu tugas ini penuh bahaya, tetapi tak bisa menolak perintah Kaisar."
  ],
  [
   "Tahap 2 · Pengkhianatan",
   "Keluarga Harkonnen, musuh lama Atreides, menyerang dengan bantuan pasukan Kaisar dan seorang pengkhianat dari dalam. Dalam serangan itu, keluarga Atreides runtuh dan Paul harus melarikan diri bersama ibunya, Jessica."
  ],
  [
   "Tahap 3 · Ke Dalam Gurun",
   "Paul dan Jessica bertahan di tengah gurun yang keras, dengan cacing pasir raksasa dan badai berbahaya. Mereka belajar cara hidup dengan air yang sangat terbatas dan bersembunyi dari para pemburu."
  ],
  [
   "Tahap 4 · Bersama Suku Fremen",
   "Penduduk asli gurun, suku Fremen, akhirnya menerima mereka. Paul mendapat nama Muad'Dib, berlatih bersama mereka, dan menjalin hubungan dengan Chani. Ia mulai memiliki penglihatan tentang masa depan."
  ],
  [
   "Tahap 5 · Perlawanan",
   "Paul memimpin Fremen melawan Harkonnen dan Kaisar. Kemenangannya membawa kekuasaan besar, namun juga menimbulkan pertanyaan tentang harga yang harus dibayar ketika seorang pemimpin dipuja sebagai penyelamat."
  ]
 ],
 "sang-pemimpi": [
  [
   "Tahap 1 · Ikal, Arai, dan Jimbron",
   "Ikal, Arai, dan Jimbron adalah tiga remaja Belitung yang bersekolah di SMA Bukan Main. Arai, sepupu jauh Ikal yang yatim piatu, selalu optimis, sementara Jimbron sangat menyukai kuda. Mereka tinggal bersama dan saling menjaga."
  ],
  [
   "Tahap 2 · Bekerja demi Sekolah",
   "Sebelum fajar, ketiganya bekerja mengangkat ikan di pelabuhan demi biaya hidup dan sekolah. Di sekolah, mereka berhadapan dengan Pak Mustar yang disiplin dan keras, tetapi diam-diam peduli pada masa depan murid-muridnya."
  ],
  [
   "Tahap 3 · Bermimpi Sampai ke Prancis",
   "Pak Balia, kepala sekolah, mendorong murid-muridnya berani bermimpi tinggi. Terinspirasi darinya, Arai dan Ikal menaruh cita-cita melanjutkan kuliah ke Prancis, jauh melampaui keadaan hidup mereka di kampung."
  ],
  [
   "Tahap 4 · Nakal, Cinta, dan Hukuman",
   "Demi menonton film di bioskop, mereka nekat melanggar aturan sekolah. Di sisi lain, Arai menyimpan rasa pada seorang gadis. Petualangan remaja itu membawa tawa, tetapi juga hukuman dan pelajaran penting."
  ],
  [
   "Tahap 5 · Merantau",
   "Setelah lulus, Ikal dan Arai meninggalkan Belitung untuk mengadu nasib di perantauan. Mereka menghadapi kerasnya kehidupan kota sambil tetap memegang mimpi besar mereka."
  ],
  [
   "Tahap 6 · Pesan Cerita",
   "Novel ini mengajarkan bahwa mimpi harus diperjuangkan dengan kerja keras dan persahabatan. Kemiskinan tidak membatasi cita-cita seseorang yang bersungguh-sungguh."
  ]
 ],
 "pulang-leila": [
  [
   "Tahap 1 · Eksil di Paris",
   "Dimas Suryo, wartawan Indonesia, tidak bisa kembali ke tanah air setelah peristiwa 1965 karena dicap berhubungan dengan pihak yang dilarang. Ia dan beberapa temannya akhirnya menetap sebagai eksil di Paris."
  ],
  [
   "Tahap 2 · Restoran Tanah Air",
   "Bersama sahabatnya, Dimas mendirikan Restoran Tanah Air di Paris, tempat masakan Indonesia disajikan. Restoran itu menjadi pengobat rindu sekaligus tempat berkumpul para eksil yang terpisah dari negeri mereka."
  ],
  [
   "Tahap 3 · Dimas, Vivienne, dan Lintang",
   "Di Paris, Dimas menikah dengan Vivienne dan memiliki putri bernama Lintang Utara. Lintang tumbuh di antara dua budaya dan merasakan beban sejarah ayahnya yang tidak pernah benar-benar ia pahami."
  ],
  [
   "Tahap 4 · Lintang di Jakarta",
   "Untuk tugas akhir kuliahnya, Lintang datang ke Jakarta pada 1998 dan menyaksikan gejolak reformasi. Di sana ia bertemu orang-orang yang menyimpan cerita tentang masa lalu keluarga ayahnya."
  ],
  [
   "Tahap 5 · Arti Pulang",
   "Pencarian Lintang mempertemukan dua masa, 1965 dan 1998. Novel ini menunjukkan bahwa pulang bukan hanya soal tempat, tetapi juga tentang identitas, ingatan, dan luka sejarah yang masih menunggu untuk diselesaikan."
  ]
 ],
 "laut-bercerita": [
  [
   "Tahap 1 · Laut dan Kawan-Kawannya",
   "Biru Laut adalah mahasiswa yang bergabung dalam kelompok aktivis yang memperjuangkan keadilan di masa akhir Orde Baru. Mereka rutin berdiskusi, membaca buku terlarang, dan menyusun gerakan di tengah ancaman pengawasan."
  ],
  [
   "Tahap 2 · Dalam Pelarian",
   "Situasi makin berbahaya ketika aparat mulai menangkapi para aktivis. Laut dan kawan-kawannya bersembunyi, berpindah tempat, dan hidup dalam kecemasan karena tidak tahu siapa yang akan menjadi sasaran berikutnya."
  ],
  [
   "Tahap 3 · Penculikan",
   "Laut akhirnya ditangkap dan disekap bersama beberapa temannya. Dalam keadaan tertekan, mereka berusaha saling menguatkan sambil memegang keyakinan bahwa perjuangan mereka tidak sia-sia."
  ],
  [
   "Tahap 4 · Asmara dan Keluarga yang Menunggu",
   "Cerita berganti ke Asmara, adik Laut, dan keluarga yang menunggu kabar. Mereka terus berharap, mencari, dan menuntut kejelasan, sementara hidup mereka berubah setelah kehilangan yang tak pernah mendapat jawaban."
  ],
  [
   "Tahap 5 · Merawat Ingatan",
   "Novel ini menegaskan pentingnya merawat ingatan tentang mereka yang hilang. Dengan mengenang kisah Laut dan kawan-kawannya, pembaca diajak memahami harga sebuah kebebasan."
  ]
 ],
 "mariposa": [
  [
   "Tahap 1 · Acha dan Perasaannya",
   "Acha adalah siswi SMA yang ceria, cerewet, dan penuh semangat. Ia jatuh hati pada Iqbal, cowok pintar yang dikenal dingin dan jarang tersenyum. Tanpa ragu, Acha memutuskan untuk memperjuangkan perasaannya."
  ],
  [
   "Tahap 2 · Iqbal yang Dingin",
   "Iqbal bersikap acuh dan tidak mudah membuka diri. Penolakan demi penolakan tidak membuat Acha menyerah. Ia terus hadir dengan caranya sendiri yang lucu, polos, dan kadang membuat Iqbal kesal."
  ],
  [
   "Tahap 3 · Pelan-Pelan Mencair",
   "Sedikit demi sedikit, kegigihan Acha mengubah cara Iqbal memandangnya. Ia mulai memperhatikan hal-hal kecil tentang Acha, dan kehadiran gadis itu diam-diam menjadi bagian dari hari-harinya."
  ],
  [
   "Tahap 4 · Rintangan dan Salah Paham",
   "Hubungan keduanya tidak selalu mulus. Kesalahpahaman, perbedaan sifat, dan pengaruh lingkungan sekolah membuat mereka sering bertengkar. Acha harus memutuskan seberapa jauh ia mau bertahan."
  ],
  [
   "Tahap 5 · Pesan Cerita",
   "Novel ini menunjukkan kekuatan kegigihan, keberanian mengungkapkan perasaan, dan pentingnya saling memahami meski dua orang punya karakter yang sangat berbeda."
  ]
 ],
 "critical-eleven": [
  [
   "Tahap 1 · Pertemuan di Pesawat",
   "Anya dan Ale bertemu dalam penerbangan panjang. Dari obrolan itu muncul istilah critical eleven, yaitu sebelas menit paling menentukan di pesawat: tiga menit setelah lepas landas dan delapan menit sebelum mendarat, ketika kesan pertama terbentuk."
  ],
  [
   "Tahap 2 · Membangun Pernikahan",
   "Keduanya jatuh cinta dan menikah. Anya menekuni kariernya, sementara pekerjaan Ale menuntutnya sering berjauhan. Mereka belajar menyesuaikan diri dan saling mengisi dalam keseharian."
  ],
  [
   "Tahap 3 · Kehilangan",
   "Sebuah tragedi, yaitu kehilangan anak yang mereka nantikan, mengguncang rumah tangga mereka. Duka itu dirasakan dengan cara berbeda, dan keduanya sulit saling memahami."
  ],
  [
   "Tahap 4 · Jarak dan Saling Menyalahkan",
   "Setelah duka, komunikasi mereka merenggang. Kata-kata yang terucap dalam keadaan terluka meninggalkan bekas, dan jarak di antara mereka makin terasa meski masih tinggal dalam satu atap."
  ],
  [
   "Tahap 5 · Belajar Memaafkan",
   "Anya dan Ale akhirnya harus memutuskan apakah akan berpisah atau berdamai dengan luka. Mereka belajar bahwa cinta membutuhkan kejujuran, kesabaran, dan kesediaan memaafkan, baik orang lain maupun diri sendiri."
  ]
 ],
 "the-hobbit": [
  [
   "Tahap 1 · Undangan Tak Terduga",
   "Bilbo Baggins, hobbit yang suka hidup tenang di Bag End, kedatangan penyihir Gandalf dan tiga belas kurcaci pimpinan Thorin. Mereka ingin merebut kembali harta di Gunung Sunyi dari naga Smaug, dan memilih Bilbo sebagai pencuri mereka."
  ],
  [
   "Tahap 2 · Troll dan Rivendell",
   "Perjalanan dimulai. Tiga troll menangkap para kurcaci, tetapi Gandalf mengakali mereka hingga terkena sinar matahari dan menjadi batu. Di Rivendell, Elrond membaca tulisan tersembunyi pada peta yang mereka bawa."
  ],
  [
   "Tahap 3 · Goblin dan Gollum",
   "Di Pegunungan Berkabut, para kurcaci ditangkap goblin. Bilbo tersesat di kegelapan, menemukan sebuah cincin, dan beradu teka-teki dengan Gollum. Dengan cincin yang membuatnya tak terlihat, ia berhasil melarikan diri."
  ],
  [
   "Tahap 4 · Beorn dan Hutan Mirkwood",
   "Setelah diselamatkan elang, rombongan singgah di rumah Beorn si pengubah rupa. Di hutan Mirkwood, mereka diserang laba-laba raksasa dan ditawan elf. Bilbo memakai cincinnya untuk menyelamatkan teman-temannya lewat tong-tong di sungai."
  ],
  [
   "Tahap 5 · Smaug",
   "Mereka sampai di Kota Danau dan akhirnya Gunung Sunyi. Bilbo bertemu langsung dengan Smaug dan menemukan kelemahan di tubuhnya. Ketika Smaug mengamuk ke Kota Danau, Bard si pemanah berhasil menewaskannya."
  ],
  [
   "Tahap 6 · Pertempuran Lima Pasukan",
   "Perselisihan memperebutkan harta Smaug memecah para kurcaci, manusia, dan elf, hingga pasukan goblin menyerang. Pertempuran besar pecah, Thorin gugur, dan Bilbo pulang ke Shire membawa pengalaman, harta, dan cincin ajaibnya."
  ]
 ],
 "ayat-ayat-cinta": [
  [
   "Tahap 1 · Fahri di Kairo",
   "Fahri, mahasiswa Indonesia yang menempuh pendidikan di Universitas Al-Azhar, Kairo, menjalani hari-hari penuh kuliah, kajian, dan kesederhanaan. Ia dikenal santun dan taat, sehingga banyak orang di sekitarnya menaruh hormat padanya."
  ],
  [
   "Tahap 2 · Orang-Orang di Sekelilingnya",
   "Fahri bertetangga dengan keluarga Kristen Koptik, termasuk Maria yang diam-diam mengagumi kepribadiannya. Ada pula Nurul, mahasiswi Indonesia, dan Noura, tetangga yang hidupnya penuh tekanan. Mereka masing-masing menyimpan perasaan dan harapan pada Fahri."
  ],
  [
   "Tahap 3 · Pertemuan dengan Aisha",
   "Fahri akhirnya menikah dengan Aisha, perempuan cerdas dan kaya yang tulus mencintainya. Kehidupan rumah tangga mereka tampak bahagia, tetapi bayang-bayang masa lalu dan peristiwa yang melibatkan Noura belum selesai."
  ],
  [
   "Tahap 4 · Fitnah dan Penjara",
   "Sebuah tuduhan berat menimpa Fahri. Ia dijebloskan ke penjara dan menghadapi masa sulit yang menguji kesabaran dan keyakinannya. Di saat bersamaan, orang-orang yang mencintainya berjuang membuktikan bahwa ia tidak bersalah."
  ],
  [
   "Tahap 5 · Pengorbanan dan Pilihan Hati",
   "Perjalanan Fahri mempertemukannya dengan pilihan sulit yang menyentuh hati banyak orang. Cinta, kesetiaan, dan pengorbanan saling bertaut, dan setiap tokoh harus menentukan apa yang paling mereka hargai."
  ],
  [
   "Tahap 6 · Pesan Cerita",
   "Novel ini menekankan keimanan, kesabaran, dan tanggung jawab dalam mencintai. Ujian hidup dihadapi dengan tawakal, sementara cinta yang tulus ditunjukkan lewat pengorbanan, bukan sekadar perasaan."
  ]
 ],
 "perahu-kertas": [
  [
   "Tahap 1 · Dua Pemimpi",
   "Kugy gemar menulis dongeng dan percaya pada kekuatan imajinasi, sementara Keenan berbakat melukis dan sebenarnya ingin menekuni seni. Keduanya sama-sama memiliki mimpi yang tidak selalu sejalan dengan harapan orang-orang di sekitar mereka."
  ],
  [
   "Tahap 2 · Pertemuan di Bandung",
   "Kugy dan Keenan bertemu di Bandung lewat orang-orang terdekat mereka. Mereka cepat akrab karena sama-sama peka terhadap hal-hal kecil, dan perlahan tumbuh rasa yang sulit diabaikan meski keduanya terikat dengan orang lain."
  ],
  [
   "Tahap 3 · Jalan yang Berpisah",
   "Perasaan yang tidak tersampaikan membuat mereka mengambil jalan masing-masing. Kugy mencoba hidup di dunia kerja, sementara Keenan menjauh dan menemukan arah baru dalam melukis, jauh dari kehidupan yang dulu dikenalnya."
  ],
  [
   "Tahap 4 · Mengejar Mimpi Masing-Masing",
   "Setelah berpisah, keduanya berjuang menemukan jati diri. Mereka bertemu orang baru, menghadapi kegagalan, dan belajar bahwa mimpi membutuhkan keberanian serta kejujuran pada diri sendiri."
  ],
  [
   "Tahap 5 · Kembali Bertemu",
   "Takdir mempertemukan mereka kembali. Dengan hati yang lebih matang, Kugy dan Keenan mengakui perasaan mereka dan menyadari bahwa mimpi dan cinta bisa berjalan beriringan jika dijalani dengan tulus."
  ]
 ],
 "dear-nathan": [
  [
   "Tahap 1 · Hari Pertama yang Terlambat",
   "Salma, siswi baru, terlambat di hari pertama sekolahnya dan khawatir dihukum. Seorang cowok membantunya menyelinap lewat gerbang samping, lalu menghilang begitu saja. Salma kemudian tahu bahwa cowok itu bernama Nathan."
  ],
  [
   "Tahap 2 · Reputasi Nathan",
   "Nathan dikenal sebagai siswa nakal yang sering terlibat masalah, dan teman-teman Salma menyarankannya menjauh. Namun pertemuan-pertemuan berikutnya justru membuat Salma penasaran pada sisi lain dari Nathan."
  ],
  [
   "Tahap 3 · Sisi Lembut Nathan",
   "Salma melihat bahwa di balik sikap berandalannya, Nathan ternyata perhatian dan menghargai perempuan. Kedekatan mereka tumbuh, meski Salma sering bimbang antara perasaan dan kekhawatirannya."
  ],
  [
   "Tahap 4 · Konflik dan Permintaan Berubah",
   "Perilaku Nathan yang mudah terpancing masalah membuat Salma kecewa. Ia meminta Nathan berubah jika ingin hubungan mereka berlanjut, dan Nathan harus memutuskan apakah ia mau berusaha menjadi lebih baik."
  ],
  [
   "Tahap 5 · Belajar Berubah",
   "Cerita ini menyoroti bagaimana cinta remaja bisa mendorong seseorang memperbaiki diri, sekaligus menunjukkan bahwa setiap perubahan membutuhkan kesungguhan dan pengorbanan."
  ]
 ],
 "bumi-manusia": [
  [
   "Tahap 1 · Minke di Sekolah Belanda",
   "Minke adalah pribumi cerdas yang bersekolah di HBS Surabaya, sekolah yang sebagian besar diisi murid Belanda. Ia suka menulis dan mengagumi ilmu pengetahuan Eropa, tetapi sekaligus merasakan perbedaan perlakuan yang diterima pribumi di bawah pemerintahan kolonial."
  ],
  [
   "Tahap 2 · Bertemu Nyai Ontosoroh dan Annelies",
   "Seorang teman membawa Minke ke rumah keluarga Mellema di Wonokromo. Di sana ia bertemu Annelies yang cantik dan lembut, serta ibunya, Nyai Ontosoroh, perempuan pribumi yang cerdas dan mandiri mengelola perusahaan keluarga. Minke terkesan pada keduanya."
  ],
  [
   "Tahap 3 · Cinta dan Tulisan",
   "Minke jatuh cinta pada Annelies dan sering tinggal di rumah itu. Ia belajar banyak dari Nyai Ontosoroh, sementara tulisan-tulisannya mulai dimuat di surat kabar. Persahabatan dengan Jean Marais dan Kommer memperluas pandangannya tentang dunia."
  ],
  [
   "Tahap 4 · Keluarga yang Retak",
   "Di balik kemakmuran keluarga Mellema, ada banyak luka. Robert, kakak Annelies, membenci Minke, dan Tuan Mellema meninggal dalam keadaan yang memalukan. Peristiwa itu membuka masalah hukum soal kedudukan Nyai dan anak-anaknya."
  ],
  [
   "Tahap 5 · Gugatan Maurits",
   "Maurits Mellema, anak sah dari pernikahan Tuan Mellema di Belanda, menuntut warisan dan hak atas Annelies. Dalam hukum kolonial, pernikahan Nyai dan Minke dengan Annelies tidak diakui sepenuhnya, sehingga posisi mereka sangat lemah."
  ],
  [
   "Tahap 6 · Perlawanan di Pengadilan",
   "Nyai Ontosoroh, Minke, dan sahabat-sahabatnya melawan lewat tulisan dan pengadilan. Meski membela dengan segala cara, mereka berhadapan dengan sistem hukum yang jelas memihak orang Eropa."
  ],
  [
   "Tahap 7 · Annelies Dibawa Pergi",
   "Pengadilan memutuskan Annelies harus dibawa ke Belanda. Ia berpisah dengan ibu dan suaminya. Walau kalah, Minke dan Nyai Ontosoroh menyadari bahwa mereka telah melawan dengan terhormat, dan perjuangan itu menjadi awal kesadaran Minke sebagai bangsa."
  ]
 ],
 "negeri-5-menara": [
  [
   "Tahap 1 · Impian Alif",
   "Alif Fikri berasal dari Maninjau, Sumatra Barat. Ia ingin masuk SMA umum dan kuliah di ITB, tetapi Amak menginginkannya belajar di pesantren. Setelah bimbang, Alif pergi merantau ke Pondok Madani di Jawa Timur."
  ],
  [
   "Tahap 2 · Hari-Hari Pertama di Pondok",
   "Di pondok, Alif harus beradaptasi dengan disiplin ketat, bahasa Arab dan Inggris, serta kehidupan asrama. Ia merasa asing, tetapi mulai menyukai suasana belajar yang menantang dan pelajaran penting dari para ustaz."
  ],
  [
   "Tahap 3 · Sahibul Menara",
   "Alif bersahabat dengan Raja, Said, Atang, Dulmajid, dan Baso. Mereka sering duduk di bawah menara masjid sambil membicarakan mimpi dan membayangkan tinggal di negara-negara jauh, sehingga dijuluki Sahibul Menara."
  ],
  [
   "Tahap 4 · Man Jadda Wajada",
   "Para ustaz mengajarkan mantra pondok, man jadda wajada, siapa yang bersungguh-sungguh akan berhasil. Alif dan kawan-kawannya berlatih berpidato, menulis, dan mengikuti berbagai kegiatan demi mewujudkan cita-cita."
  ],
  [
   "Tahap 5 · Ujian Persahabatan",
   "Mereka menghadapi hukuman, kegagalan, dan perpisahan. Salah satu sahabat, Baso, harus pulang karena kewajiban keluarga. Peristiwa itu membuat mereka makin menghargai kebersamaan dan perjuangan."
  ],
  [
   "Tahap 6 · Mimpi yang Terwujud",
   "Bertahun-tahun kemudian, Alif dan sahabat-sahabatnya tersebar di berbagai benua. Mereka membuktikan bahwa mimpi yang dulu hanya dibayangkan di bawah menara bisa menjadi nyata bagi yang gigih berusaha."
  ]
 ],
 "harry-potter-1": [
  [
   "Tahap 1 · Anak yang Bertahan Hidup",
   "Penyihir jahat Voldemort membunuh orang tua Harry Potter, tetapi gagal membunuh Harry yang masih bayi. Harry ditinggalkan di depan rumah Dursley, kerabat Muggle-nya yang tidak menyukainya dan tidak menceritakan apa pun tentang dunia sihir."
  ],
  [
   "Tahap 2 · Surat dari Hogwarts",
   "Harry hidup tersisih di kamar bawah tangga. Menjelang ulang tahun ke-11, surat-surat dari Hogwarts membanjiri rumah. Hagrid datang mengantar kabar bahwa Harry adalah penyihir terkenal dan diterima di sekolah sihir."
  ],
  [
   "Tahap 3 · Lorong Diagon dan Peron 9¾",
   "Hagrid membawa Harry belanja ke Diagon Alley, tempat ia membeli tongkat sihir dan mendapat Hedwig. Di stasiun, Harry menemukan Peron 9¾, bertemu Ron dan Hermione, serta berselisih dengan Draco Malfoy."
  ],
  [
   "Tahap 4 · Hari-Hari di Hogwarts",
   "Topi Seleksi menempatkan Harry di asrama Gryffindor. Ia belajar sihir, bermain Quidditch sebagai Seeker, dan bersama Ron serta Hermione menghadapi troll gunung di Halloween yang membuat persahabatan mereka semakin erat."
  ],
  [
   "Tahap 5 · Rahasia di Lantai Tiga",
   "Harry menemukan anjing berkepala tiga yang menjaga sesuatu. Dari petunjuk Hagrid dan buku-buku, mereka menyimpulkan itu Batu Bertuah milik Nicolas Flamel. Mereka curiga Snape ingin mencurinya."
  ],
  [
   "Tahap 6 · Penjaga Batu Bertuah",
   "Harry, Ron, dan Hermione melewati jebakan yang menjaga batu itu. Harry menemukan bahwa pelakunya bukan Snape, melainkan Profesor Quirrell yang dikuasai Voldemort. Cinta ibu Harry melindunginya, dan Dumbledore menjelaskan kejadian itu setelahnya."
  ]
 ],
 "laskar-pelangi": [
  [
   "Tahap 1 · Sepuluh Murid Baru",
   "Di hari pertama SD Muhammadiyah di Belitung, sembilan anak duduk menunggu dengan cemas. Sekolah itu harus punya sepuluh murid agar tidak ditutup. Pak Harfan dan Bu Muslimah nyaris putus asa, sampai Harun, anak yang lebih tua dan polos, datang dan menggenapi jumlah murid."
  ],
  [
   "Tahap 2 · Sekolah yang Nyaris Roboh",
   "Bangunan sekolah miring dan hampir ambruk, tetapi Pak Harfan dan Bu Mus yang masih sangat muda mengajar dengan penuh kasih. Mereka menanamkan bahwa ilmu dan akhlak jauh lebih berharga daripada gedung yang megah. Sepuluh murid itu kemudian dijuluki Laskar Pelangi."
  ],
  [
   "Tahap 3 · Lintang dan Perjalanan Jauh",
   "Lintang tinggal di desa pesisir yang jauh dan harus mengayuh sepeda berjam-jam setiap hari, bahkan pernah terhalang buaya di jalan. Meski miskin, ia sangat cerdas dan cepat memahami pelajaran, sehingga teman-temannya sering terkagum-kagum."
  ],
  [
   "Tahap 4 · Mahar dan Karnaval",
   "Mahar adalah anak berjiwa seni dengan imajinasi liar. Menjelang karnaval 17 Agustus, ia mengajak teman-temannya menampilkan tarian suku primitif. Meski tampil sederhana, kreativitas mereka berhasil mengalahkan sekolah-sekolah yang lebih mapan."
  ],
  [
   "Tahap 5 · Cerdas Cermat",
   "Sekolah kecil itu mengikuti lomba cerdas cermat melawan sekolah elite milik perusahaan timah. Berkat kecerdasan Lintang yang luar biasa, Laskar Pelangi mampu bersaing dan membuktikan bahwa murid miskin pun dapat unggul."
  ],
  [
   "Tahap 6 · Cinta Pertama Ikal",
   "Ikal, sang narator, jatuh cinta untuk pertama kalinya pada A Ling, gadis keturunan Tionghoa yang ia temui di toko kelontong. Kisah cinta polos itu menjadi warna manis di tengah perjuangan hidup mereka."
  ],
  [
   "Tahap 7 · Lintang Berhenti Sekolah",
   "Ayah Lintang meninggal, dan sebagai anak tertua, Lintang harus berhenti sekolah demi menghidupi keluarganya. Bu Mus dan teman-temannya sangat terpukul karena anak paling cemerlang di kelas itu harus mengubur mimpinya."
  ],
  [
   "Tahap 8 · Setelah Bertahun-Tahun",
   "Bertahun-tahun kemudian, Ikal kembali ke Belitung dan menyaksikan kehidupan Lintang yang jauh dari bakatnya. Kenangan tentang masa kecil bersama Laskar Pelangi mengingatkan Ikal bahwa semangat dan persahabatan itulah yang membentuk mimpinya."
  ]
 ],
 "dilan-1990": [
  [
   "Tahap 1 · Pindah ke Bandung",
   "Milea, siswi SMA dari Jakarta, pindah ke Bandung pada tahun 1990. Ia masih berpacaran jarak jauh dengan Beni, tetapi hidupnya di sekolah baru mulai terasa berbeda ketika seorang cowok bernama Dilan mulai memperhatikannya."
  ],
  [
   "Tahap 2 · Ramalan Dilan",
   "Dilan mendekati Milea dengan cara yang aneh dan lucu, mulai dari ramalan bahwa mereka akan bertemu di kantin sampai kata-kata puitis yang tidak biasa. Milea awalnya heran, tetapi pelan-pelan ia mulai tersenyum karenanya."
  ],
  [
   "Tahap 3 · Hadiah dan Gombalan",
   "Dilan memberi hadiah tak terduga, seperti TTS yang sudah terisi dan bantuan Bi Asih, tukang pijat, ketika Milea sakit. Kejutan-kejutan kecil itu membuat Milea semakin nyaman dan terkesan oleh sosok Dilan yang unik."
  ],
  [
   "Tahap 4 · Mengakhiri Hubungan dengan Beni",
   "Milea menyadari perasaannya pada Dilan dan berusaha memutuskan hubungan dengan Beni. Beni tidak mudah menerima, dan situasi itu menimbulkan ketegangan yang melibatkan teman-teman Dilan di geng motor."
  ],
  [
   "Tahap 5 · Khawatir dan Bertahan",
   "Milea sering khawatir karena Dilan terlibat perkelahian demi membela teman-temannya. Ia meminta Dilan lebih menjaga diri. Dilan berjanji, dan keduanya terus menjalani hubungan yang manis namun tidak selalu mudah."
  ],
  [
   "Tahap 6 · Kenangan Manis",
   "Novel ini ditutup dengan kenangan Milea tentang masa SMA di Bandung. Ia menyadari bahwa kebersamaan dengan Dilan, dengan segala keunikannya, menjadi kenangan yang membekas seumur hidupnya."
  ]
 ],
 "3726-mdpl": [
  [
   "Tahap 1 · Mengagumi dari Jauh",
   "Rangga, mahasiswa Fakultas Kehutanan yang sibuk dengan skripsi dan tugasnya sebagai ketua panitia OSPEK, diam-diam mengagumi Andini. Ia belum tahu bagaimana mendekat tanpa membuat gadis itu merasa terganggu."
  ],
  [
   "Tahap 2 · Pelan-Pelan Mendekat",
   "Rangga memilih mendekati Andini dengan sabar, tanpa memaksa. Perhatian kecil dan konsistensinya perlahan menarik Andini, meski ia masih menjaga jarak karena ada hal dari masa lalunya yang belum selesai."
  ],
  [
   "Tahap 3 · Dunia Pendakian",
   "Persahabatan, kegiatan di alam, dan persiapan pendakian Gunung Rinjani mempertemukan mereka dalam banyak momen. Gunung menjadi ruang yang menguji ketangguhan sekaligus menunjukkan siapa diri mereka sebenarnya."
  ],
  [
   "Tahap 4 · Luka dan Penghalang",
   "Hubungan keduanya terhalang masa lalu Andini, perbedaan latar belakang, dan konflik dengan orang tua. Rangga harus memilih apakah akan tetap bertahan meski jalan di depannya tidak mudah."
  ],
  [
   "Tahap 5 · Menuju 3726 Mdpl",
   "Perjalanan ke puncak Rinjani menjadi simbol perjalanan hati mereka. Di jalur yang terjal, keduanya belajar berdamai dengan masa lalu, melepaskan beban, dan memahami arti sabar serta tulus."
  ]
 ],
 "hound-baskervilles": [
  [
   "Bab 1 · Mr. Sherlock Holmes",
   "Dr. Mortimer meninggalkan tongkat jalan di Baker Street. Holmes dan Watson menebak pemiliknya dari bekas gigitan dan ukiran di tongkat itu, dan tebakan Holmes ternyata hampir seluruhnya tepat. Tak lama, Mortimer kembali untuk mengambilnya dan membawa sebuah naskah kuno tentang keluarga Baskerville."
  ],
  [
   "Bab 2 · Kutukan Keluarga Baskerville",
   "Naskah itu menceritakan Sir Hugo Baskerville yang kejam pada abad ke-17. Ia menculik seorang gadis desa, tetapi gadis itu lolos ke rawa. Hugo mengejarnya dan ditemukan tewas, dengan seekor anjing raksasa di dekat jasadnya. Sejak itu legenda mengatakan anjing hantu menghantui keturunan Baskerville."
  ],
  [
   "Bab 3 · Masalahnya",
   "Mortimer lalu menceritakan kematian Sir Charles Baskerville, yang ditemukan tewas di Lorong Yew tanpa tanda kekerasan. Ia mengaku melihat jejak kaki besar seekor anjing di dekat jasad. Pewaris barunya, Sir Henry, sedang dalam perjalanan dari Kanada, dan Mortimer meminta saran Holmes agar ia aman."
  ],
  [
   "Bab 4 · Sir Henry Baskerville",
   "Keesokan paginya Sir Henry tiba dan bercerita bahwa ia menerima surat ancaman yang ditempel dari potongan koran. Sepatu botnya juga hilang dua kali di hotel. Holmes mulai melihat bahwa ada orang yang mengawasi Sir Henry, dan dari jendela mereka melihat seorang lelaki berjanggut membuntutinya dengan kereta."
  ],
  [
   "Bab 5 · Tiga Benang Terputus",
   "Holmes menelusuri beberapa petunjuk, tetapi semuanya buntu. Kusir kereta mengatakan penumpangnya memperkenalkan diri sebagai Sherlock Holmes, dan sumber surat tidak ditemukan. Karena sibuk dengan kasus lain, Holmes menugaskan Watson menemani Sir Henry ke Baskerville Hall dan melaporkan semuanya."
  ],
  [
   "Bab 6 · Baskerville Hall",
   "Watson, Sir Henry, dan Mortimer tiba di Dartmoor yang sunyi. Mereka mendengar kabar buronan berbahaya bernama Selden yang kabur dari penjara Princetown. Rumah Baskerville tampak muram, dan di malam pertama, Watson mendengar suara tangis perempuan dari dalam rumah."
  ],
  [
   "Bab 7 · Keluarga Stapleton",
   "Watson berkenalan dengan Stapleton, ahli alam yang gemar mengoleksi serangga, dan adik perempuannya, Beryl. Mereka mendengar lolongan aneh di rawa. Tiba-tiba Beryl salah mengira Watson sebagai Sir Henry dan memperingatkannya untuk segera pergi ke London, lalu buru-buru meralat ucapannya."
  ],
  [
   "Bab 8 · Laporan Pertama Dr. Watson",
   "Dalam suratnya kepada Holmes, Watson menulis tentang para penghuni rumah dan tetangga. Ia mulai curiga pada Barrymore, pelayan rumah itu, karena lelaki itu terlihat berdiri di jendela dan memberi isyarat dengan lilin pada tengah malam ke arah rawa."
  ],
  [
   "Bab 9 · Cahaya di Rawa",
   "Watson dan Sir Henry menghadapi Barrymore, yang mengaku memberi isyarat kepada Selden, adik iparnya yang bersembunyi di rawa. Mereka berdua memutuskan menangkap Selden, tetapi gagal. Dalam pengejaran itu, Watson melihat seorang lelaki lain berdiri tegak di atas bukit batu."
  ],
  [
   "Bab 10 · Kutipan dari Buku Harian Watson",
   "Dari catatan hariannya, Watson mengungkap bahwa Sir Charles pernah menerima surat dari seorang perempuan berinisial L.L. Watson mendatangi Laura Lyons, dan tetangga lain, Mr. Frankland, bercerita tentang seorang bocah yang rutin membawa makanan ke rawa."
  ],
  [
   "Bab 11 · Lelaki di Atas Bukit",
   "Watson menemukan sebuah pondok batu kuno yang tampaknya dihuni seseorang. Ia menunggu dengan pistol di tangan. Ketika lelaki misterius itu pulang dan berbicara, ternyata ia adalah Sherlock Holmes sendiri, yang diam-diam mengawasi dari dekat sejak awal."
  ],
  [
   "Bab 12 · Kematian di Rawa",
   "Holmes dan Watson mendengar jeritan mengerikan di malam hari. Mereka menemukan jasad yang dikira Sir Henry, tetapi ternyata Selden yang memakai pakaian lama Sir Henry. Stapleton muncul dan tampak terkejut, dan Holmes mulai yakin siapa dalang di balik semuanya."
  ],
  [
   "Bab 13 · Memasang Jaring",
   "Holmes menceritakan kecurigaannya kepada Watson, termasuk fakta bahwa wajah Stapleton mirip potret leluhur Baskerville. Mereka mengunjungi Laura Lyons, yang mengaku telah dimanfaatkan Stapleton. Holmes lalu menyusun rencana jebakan dengan menjadikan Sir Henry sebagai umpan."
  ],
  [
   "Bab 14 · Anjing Baskerville",
   "Malam itu Sir Henry pulang sendirian dari rumah Stapleton melintasi rawa berkabut. Seekor anjing raksasa dengan mulut menyala tiba-tiba menyerangnya. Holmes, Watson, dan Lestrade menembak dan menewaskannya, sementara Stapleton melarikan diri ke rawa berbahaya."
  ],
  [
   "Bab 15 · Kilas Balik",
   "Holmes menjelaskan semuanya: Stapleton adalah anak seorang Baskerville yang ingin merebut warisan. Ia memelihara anjing yang dilumuri fosfor untuk menakut-nakuti korban. Beryl ternyata istrinya yang dipaksa berbohong, dan Stapleton diduga tenggelam di rawa saat melarikan diri."
  ]
 ]
};
/* ------------------------------------------------------------------
   CERITA PRIBADI "Sebelum Kamu" — teks lengkap
   Bagian dipisah baris "⸻". Judul bagian: PERKENALAN TOKOH, PROLOG,
   BAB n, EPILOG, KUTIPAN PENUTUP. Ubah isi cerita di dalam tanda ` ` ini.
   ------------------------------------------------------------------ */
const SEBELUM_KAMU = String.raw`SEBELUM KAMU

Novel karya Nabillah Indah Fadillah

⸻

PERKENALAN TOKOH

1. Alzeana Indah (Nana)

Alzeana Indah, biasa dipanggil Nana, adalah seorang mahasiswi yang memiliki paras sangat cantik. Wajahnya manis, kulitnya terawat, rambut panjangnya selalu terlihat indah, dan senyumnya mampu menarik perhatian orang-orang di sekitarnya. Kecantikannya tidak membuatnya menjadi seseorang yang sombong. Ia justru dikenal ramah, ceria, dan sedikit manja kepada orang-orang terdekatnya.

Namun, di balik senyumnya, Nana menyimpan luka dari hubungan masa lalunya. Ia bukan perempuan yang mudah percaya lagi, terutama kepada seseorang yang datang membawa janji cinta.

2. Giviel Alfarizi (Fariz)

Giviel Alfarizi adalah seorang anggota TNI Angkatan Darat. Ia memiliki pembawaan tegas, tetapi bisa sangat lembut ketika bersama Nana. Fariz dikenal perhatian, romantis, royal, dan sangat menyayangi orang yang sudah menjadi bagian dari hidupnya.

Fariz juga memiliki sisi posesif dan mudah cemburu. Ia sangat takut kehilangan Nana. Terkadang rasa takut itu membuatnya terlalu khawatir, tetapi ia harus belajar bahwa cinta juga membutuhkan kepercayaan.

3. Arkan Zergio

Arkan adalah mantan kekasih Nana. Dahulu, ia merupakan laki-laki yang sangat manis dan perhatian. Ia pernah menjadi tempat Nana bercerita, tertawa, dan menggantungkan banyak harapan. Sayangnya, sikapnya berubah seiring berjalannya waktu hingga ia membuat Nana terluka.

Setelah kehilangan Nana, Arkan baru menyadari betapa berharganya perempuan itu.

4. Yola Virlya (Olla)

Yola, yang akrab dipanggil Olla, merupakan sahabat terbaik Nana sekaligus teman kuliahnya. Olla memiliki paras yang tidak kalah cantik dari Nana. Ia ceria, cerewet, lucu, dan selalu punya cara untuk membuat suasana menjadi ramai.

Olla adalah tempat Nana menceritakan banyak hal, termasuk kisah cintanya yang rumit.

5. Tomi Erlario

Tomi adalah anggota TNI Angkatan Laut dan kekasih Olla. Ia juga merupakan sahabat dekat Fariz. Sifatnya humoris, suka menggoda, dan sering menjadi orang pertama yang mengetahui rencana Fariz terhadap Nana.

⸻

PROLOG

Sebelum Semuanya Dimulai

Tidak semua kisah cinta dimulai dengan pertemuan yang indah.

Ada yang dimulai dari kebetulan, ada yang tumbuh dari pertemanan, dan ada pula yang berawal dari seseorang yang tidak pernah kita sangka akan menjadi begitu berarti.

Namaku Alzeana Indah. Sebagian orang memanggilku Alzeana, tetapi orang-orang terdekatku lebih suka memanggilku Nana.

Dulu, aku pernah percaya bahwa cinta adalah sesuatu yang akan selalu bertahan selama dua orang saling menginginkan. Aku pernah memberikan seluruh perhatian, waktu, dan perasaanku kepada seseorang yang kupikir akan menjadi tempat terakhirku pulang.

Namanya Arkan Zergio.

Namun, ternyata tidak semua yang kita perjuangkan akan memilih untuk tetap tinggal.

Aku pernah menangis karena seseorang yang dulu membuatku tertawa. Aku pernah mempertanyakan kekuranganku sendiri hanya karena seseorang berubah tanpa penjelasan.

Sejak saat itu, aku berjanji untuk lebih berhati-hati.

Aku tidak tahu bahwa setelah semua kejadian itu, akan ada seseorang bernama Giviel Alfarizi yang datang dengan caranya sendiri.

Seseorang yang akan membuatku tertawa lagi, kesal, cemburu, marah, bahkan menangis.

Seseorang yang mengajarkanku bahwa hubungan bukan hanya tentang perasaan, tetapi juga tentang kesediaan untuk saling memahami.

Dan inilah cerita tentang semuanya.

Tentang seseorang sebelum kamu, dan seseorang yang datang setelahnya.

⸻

BAB 1

Ketika Arkan Masih Menjadi Rumah

Dulu, Arkan adalah laki-laki yang paling sering membuat Nana tersenyum.

Setiap pagi, sebelum Nana memulai aktivitasnya, selalu ada pesan singkat dari Arkan.

“Selamat pagi, cantik. Jangan lupa sarapan.”

Kalimat sederhana itu selalu berhasil membuat Nana tersenyum sendiri.

Mereka sudah menjalin hubungan cukup lama. Awalnya, semuanya terasa begitu mudah. Arkan selalu menyempatkan diri untuk menghubungi Nana, bahkan ketika sedang sibuk.

Jika Nana mengeluh lelah karena tugas kuliah, Arkan akan menjadi pendengar yang baik.

Jika Nana sedang bad mood, Arkan akan berusaha menghiburnya.

“Sayang, jangan cemberut terus. Nanti cantiknya hilang,” goda Arkan suatu malam melalui panggilan telepon.

“Memangnya aku cantik?” tanya Nana pura-pura polos.

“Banget. Makanya aku nggak mau kamu sedih.”

Nana tertawa kecil.

Hubungan mereka dipenuhi hal-hal sederhana. Mengirim foto makanan, menceritakan kejadian lucu, saling mengingatkan makan, sampai tertidur ketika sedang menelepon.

Bagi Nana, Arkan bukan sekadar pacar. Ia adalah seseorang yang membuat hari-harinya terasa lebih lengkap.

Saat itu, Nana benar-benar percaya bahwa mereka akan bertahan lama.

Ia tidak pernah membayangkan bahwa suatu hari nanti, nama yang selalu ditunggu di layar ponselnya justru menjadi nama yang paling ingin ia hindari.

⸻

BAB 2

Semanis Itu, Sebelum Semuanya Berubah

Hari-hari berlalu. Hubungan Nana dan Arkan semakin dekat.

Arkan sering memberikan kejutan kecil. Kadang membelikan makanan kesukaan Nana, kadang mengirimkan pesan panjang sebelum tidur.

Suatu hari, Arkan datang menemui Nana.

“Nana!”

Nana yang sedang duduk bersama Olla langsung menoleh.

“Arkan?”

Laki-laki itu tersenyum sambil mengangkat kantong makanan.

“Aku bawain makanan kesukaan kamu.”

Olla langsung menggoda.

“Ya ampun, pacar siapa nih? Perhatian banget.”

Arkan tertawa. Nana hanya tersipu.

Pada masa itu, Nana merasa sangat dicintai. Ia tidak pernah ragu menunjukkan rasa sayangnya kepada Arkan.

Mereka punya banyak rencana. Ingin pergi bersama, ingin saling mengenalkan keluarga lebih dekat, bahkan sering membicarakan masa depan.

“Aku mau kita sama-sama sukses dulu,” kata Nana.

“Iya. Nanti kalau semuanya sudah siap, kita pikirkan langkah berikutnya,” jawab Arkan.

Nana mengangguk.

Ia menyimpan setiap perkataan itu dalam hati.

Sayangnya, janji yang terdengar begitu meyakinkan tidak selalu menjadi sesuatu yang benar-benar ditepati.

⸻

BAB 3

Saat Aku Mulai Menjadikanmu Prioritas

Nana selalu berusaha menyediakan waktu untuk Arkan.

Bahkan ketika jadwal kuliahnya padat, ia tetap berusaha membalas pesan dan mengangkat telepon.

Jika Arkan sedang mengalami masalah, Nana akan mendengarkan.

Jika Arkan sedang lelah, Nana akan mencoba menghibur.

Namun, perlahan Nana mulai menyadari bahwa usahanya tidak lagi seimbang.

Pesan yang dahulu dibalas dengan cepat mulai dibiarkan berjam-jam.

Telepon yang biasanya berlangsung lama kini hanya beberapa menit.

Awalnya Nana mencoba berpikir positif.

“Mungkin dia sibuk,” katanya kepada Olla.

Olla mengangguk, tetapi tetap memperhatikan sahabatnya.

“Kalau memang sibuk, seharusnya dia bisa kasih kabar, Na.”

“Iya, mungkin nanti.”

Nana selalu punya alasan untuk memaklumi Arkan.

Ia takut jika terlalu banyak menuntut, hubungan mereka justru akan semakin jauh.

Tanpa sadar, Nana mulai terbiasa menahan perasaannya sendiri.

⸻

BAB 4

Ada yang Berubah dari Kamu

Perubahan Arkan semakin terasa.

Ia tidak lagi bertanya apakah Nana sudah makan. Tidak lagi mengingatkan Nana untuk beristirahat. Bahkan, terkadang pesan Nana hanya dibaca tanpa balasan.

Suatu malam, Nana mencoba menghubunginya.

“Mas, kamu lagi apa?”

“Ini lagi sibuk.”

“Oh, ya sudah. Nanti kalau sudah selesai kabarin, ya.”

“Iya.”

Panggilan berakhir.

Nana menatap layar ponselnya cukup lama.

Dahulu, Arkan bisa bercerita panjang lebar tentang apa pun. Sekarang, menjawab pertanyaan sederhana saja terasa seperti beban.

Keesokan harinya, Nana kembali mencoba membicarakan perubahan itu.

“Kamu kenapa akhir-akhir ini beda?”

“Beda gimana?”

“Kamu jarang ngobrol sama aku.”

“Aku lagi banyak urusan, Nana. Jangan selalu berpikir yang aneh-aneh.”

Nana terdiam.

Ia tidak sedang mencari pertengkaran. Ia hanya ingin tahu mengapa seseorang yang dulu begitu dekat kini terasa semakin jauh.

⸻

BAB 5

Perempuan Lain di Antara Kita

Kecurigaan Nana mulai muncul ketika ia melihat kedekatan Arkan dengan perempuan lain.

Awalnya hanya interaksi di media sosial. Kemudian, Nana menemukan percakapan yang membuat hatinya terasa tidak nyaman.

Ia mencoba bertanya baik-baik.

“Mas, aku mau tanya sesuatu.”

“Apa?”

“Kamu dekat sama perempuan itu?”

Arkan terlihat tidak nyaman.

“Teman biasa.”

“Kalau memang teman biasa, kenapa cara kalian ngobrol seperti itu?”

“Nana, kamu terlalu membesar-besarkan masalah.”

Kalimat itu kembali membuat Nana terdiam.

Ia berharap Arkan menjelaskan, tetapi yang didapat justru pembelaan diri.

Beberapa hari kemudian, Nana mengetahui bahwa kedekatan itu bukan sekadar pertemanan biasa.

Ada perhatian yang seharusnya tidak diberikan kepada orang lain ketika seseorang sudah memiliki pasangan.

Nana menangis malam itu.

Bukan hanya karena Arkan dekat dengan perempuan lain, melainkan karena ia merasa semua usaha yang selama ini diberikan ternyata tidak dihargai.

⸻

BAB 6

Akhir dari Cerita Kita

Nana akhirnya meminta Arkan bertemu.

Mereka duduk berhadapan. Untuk pertama kalinya, Nana tidak tahu harus memulai pembicaraan dari mana.

“Aku capek, Kan.”

Arkan menunduk.

“Nana…”

“Aku sudah berusaha memahami kamu. Aku sudah mencoba mengerti kesibukan kamu. Tapi aku juga punya perasaan.”

“Aku bisa jelasin semuanya.”

Nana menggeleng.

“Aku sudah terlalu sering mendengar penjelasan. Tapi aku nggak melihat perubahan.”

Arkan terdiam.

“Aku nggak mau terus-terusan merasa kurang hanya karena kamu berubah.”

“Nana, jangan akhiri hubungan kita.”

Air mata Nana jatuh.

“Aku juga nggak pernah mau hubungan kita berakhir seperti ini.”

Hari itu, mereka berpisah.

Nana pulang dengan hati yang berat. Ia menangis dalam perjalanan, tetapi tidak lagi berusaha menghubungi Arkan.

Malam itu, Olla datang menemaninya.

Olla tidak banyak bertanya. Ia hanya memeluk Nana.

“Kalau mau nangis, nangis aja. Aku di sini.”

Dan Nana pun menangis sepuasnya.

⸻

BAB 7

Belajar Menjadi Baik-Baik Saja

Setelah berpisah dari Arkan, Nana mencoba menjalani hidup seperti biasa.

Ia tetap pergi kuliah, mengerjakan tugas, bertemu teman-teman, dan menghabiskan waktu bersama Olla.

Dari luar, Nana terlihat baik-baik saja.

Bahkan, banyak orang yang masih mengagumi kecantikannya. Nana dan Olla sering menjadi pusat perhatian ketika berjalan bersama di kampus.

Namun, hanya Olla yang tahu bahwa terkadang Nana masih memikirkan masa lalunya.

“Na, kamu nggak harus buru-buru punya pasangan lagi,” kata Olla.

“Aku juga belum kepikiran.”

“Bagus. Nikmati hidup dulu.”

Nana tertawa.

Mereka kemudian membicarakan banyak hal, mulai dari tugas kuliah sampai hal-hal tidak penting yang membuat keduanya tertawa.

Nana mulai memahami bahwa kebahagiaannya tidak harus bergantung pada seseorang.

Ia bisa bahagia dengan dirinya sendiri.

⸻

BAB 8

Pertemuan yang Tidak Direncanakan

Suatu hari, Nana dan Olla sedang duduk bersama di sebuah tempat makan.

Olla sedang sibuk membalas pesan dari Tomi, kekasihnya.

“Pacar kamu lagi?” tanya Nana.

“Iya. Katanya habis tugas mau telepon.”

Nana tertawa.

Tidak lama kemudian, Tomi menelepon Olla.

Dari percakapan itu, Nana akhirnya mengetahui bahwa Tomi memiliki teman dekat bernama Giviel Alfarizi.

“Na, Tomi punya teman. Namanya Fariz. Anak TNI AD juga.”

“Terus?”

“Ya nggak apa-apa. Aku cuma cerita.”

Nana tertawa kecil.

Ia tidak terlalu memikirkan hal tersebut.

Saat itu, Nana belum tahu bahwa nama Giviel Alfarizi akan menjadi salah satu nama yang paling sering muncul di ponselnya.

⸻

BAB 9

Giviel Alfarizi

Fariz pertama kali melihat Nana melalui media sosial.

Ia menemukan akun TikTok Nana dan mulai memperhatikan beberapa unggahannya.

Fariz tertarik bukan hanya karena Nana cantik, tetapi juga karena pembawaannya yang terlihat ceria.

Suatu malam, Nana sedang melakukan siaran langsung TikTok.

Olla sedang berada di dekatnya dan sesekali ikut berbicara.

“Guys, malam ini kita live santai aja,” kata Nana sambil tersenyum.

Beberapa penonton mulai bergabung.

Salah satu akun bernama Giviel Alfarizi masuk ke siaran tersebut.

Awalnya Nana tidak terlalu memperhatikan.

Namun, beberapa saat kemudian, akun itu mulai mengirimkan hadiah berkali-kali.

“Terima kasih banyak hadiahnya!” ucap Nana.

Olla melirik layar.

“Na, itu siapa? Royal banget.”

Nana tertawa.

“Mana aku tahu.”

Setelah siaran langsung selesai, sebuah pesan masuk ke akun TikTok Nana.

Giviel Alfarizi: Hai.

Nana: Hai.

Fariz: Baru selesai live?

Nana: Iya. Ada apa?

Fariz: Nggak ada. Mau kenalan aja.

Nana membalas singkat.

Nana: Oh, iya.

Fariz tersenyum membaca balasan itu.

Ia tahu pendekatannya tidak akan mudah.

⸻

BAB 10

Dari TikTok Menuju WhatsApp

Hari-hari berikutnya, Fariz mulai sering mengirim pesan.

Nana tetap membalas seperlunya.

Suatu malam, Fariz kembali mengirim pesan.

Fariz: Lagi apa?

Nana: Santai.

Fariz: Boleh minta nomor WhatsApp?

Nana: Mau apa?

Fariz tertawa sendiri membaca pertanyaan itu.

Fariz: Mau kenal kamu lebih dekat.

Nana: Di sini juga bisa ngobrol.

Fariz: Bisa. Tapi aku pengin komunikasi lebih gampang.

Nana sempat berpikir cukup lama.

Ia bukan tidak ingin mengenal orang baru, hanya saja ia belum terbiasa memberikan akses kepada seseorang yang baru dikenalnya.

Akhirnya, Nana memberikan nomor WhatsApp-nya.

Sejak saat itu, percakapan mereka semakin sering.

Fariz selalu berusaha memulai pembicaraan, sementara Nana perlahan mulai terbiasa dengan kehadirannya.

⸻

BAB 11

Perhatian yang Datang Tanpa Diminta

Fariz semakin menunjukkan perhatiannya.

Suatu siang, Nana sedang mengerjakan tugas kuliah dan belum sempat makan.

Tiba-tiba, ponselnya berbunyi.

Fariz: Sayang, kamu sudah makan?

Nana: Belum. Lagi banyak tugas.

Fariz: Tunggu sebentar.

Tidak lama kemudian, Fariz mengirimkan bukti pesanan GoFood.

Fariz: Aku pesenin makanan. Jangan lupa makan.

Nana: Mas, ngapain repot-repot?

Fariz: Nggak repot. Aku cuma mau kamu makan.

Di kesempatan lain, Fariz juga pernah mengirimkan sejumlah uang ketika Nana sedang membutuhkan bantuan.

Nana sempat menolak.

Nana: Aku bisa urus sendiri, Mas.

Fariz: Aku tahu kamu bisa. Aku cuma mau bantu. Kalau nggak nyaman, bilang sama aku.

Nana tersenyum kecil.

Ia mulai melihat bahwa Fariz memiliki cara sendiri untuk menunjukkan perhatian.

Namun, Nana juga ingin hubungan mereka tumbuh dengan saling menghargai, bukan karena pemberian materi.

⸻

BAB 12

Satu Hal yang Membuatku Kurang Nyaman

Suatu malam, Nana melihat daftar akun yang diikuti Fariz di media sosial.

Ia menemukan cukup banyak perempuan di sana.

Nana mencoba mengabaikannya, tetapi perasaan tidak nyaman muncul.

Pengalaman bersama Arkan membuatnya lebih sensitif terhadap hal-hal seperti itu.

Akhirnya, Nana memutuskan membicarakannya.

Nana: Mas, aku mau ngomong sesuatu.

Fariz: Apa, Sayang?

Nana: Aku kurang nyaman lihat following kamu banyak perempuan.

Fariz: Oh, yang itu?

Nana: Iya. Aku nggak mau mengatur kamu, tapi aku juga nggak bisa bohong kalau aku merasa nggak nyaman.

Fariz membaca pesan itu cukup lama.

Fariz: Aku ngerti. Aku bakal lihat lagi mana yang memang nggak perlu aku ikuti.

Nana: Aku nggak minta kamu melakukan sesuatu karena terpaksa.

Fariz: Aku tahu. Ini keputusan aku sendiri. Aku mau kamu merasa tenang.

Fariz kemudian merapikan daftar akun yang diikutinya.

Ia tidak melakukannya untuk membuktikan bahwa Nana memiliki dirinya, melainkan karena ia ingin menjaga hubungan mereka dengan lebih baik.

Bagi Nana, yang paling penting bukan jumlah akun yang diikuti Fariz, tetapi bagaimana Fariz menghargai perasaannya ketika ia menyampaikan sesuatu.

⸻

BAB 13

Rasa Takut Kehilangan

Fariz semakin dekat dengan Nana.

Namun, semakin besar rasa sayangnya, semakin besar pula rasa takut kehilangan yang ia rasakan.

Ketika Nana pergi bersama Olla, Fariz sering bertanya.

Fariz: Kamu di mana, Sayang?

Nana: Lagi sama Olla.

Fariz: Pulang jam berapa?

Nana: Belum tahu. Kenapa?

Fariz: Jangan terlalu malam, ya. Aku khawatir.

Kadang Fariz bahkan meminta Nana tidak pergi jika menurutnya keadaan kurang aman.

Nana memahami kekhawatirannya, tetapi ia juga mengingatkan bahwa dirinya tetap perlu memiliki waktu bersama teman-temannya.

Nana: Mas, aku ngerti kamu khawatir. Tapi aku juga perlu keluar sesekali.

Fariz: Aku cuma takut terjadi sesuatu sama kamu.

Nana: Kalau khawatir, bilang baik-baik. Jangan langsung melarang.

Fariz akhirnya mengerti bahwa menjaga Nana bukan berarti harus menentukan seluruh kegiatannya.

Meski begitu, sisi posesif Fariz masih sering muncul, terutama ketika ia merasa cemburu atau takut kehilangan perhatian Nana.

⸻

BAB 14

Satu Panggilan Video yang Tidak Biasa

Fariz sudah lama memikirkan cara untuk menyatakan perasaannya.

Ia ingin momen itu menjadi sesuatu yang akan selalu diingat Nana.

Suatu malam, Fariz mengajak Nana melakukan video call.

Nana mengira mereka hanya akan mengobrol seperti biasa.

Namun, ketika panggilan terhubung, beberapa wajah lain muncul di layar.

“Apa ini, Mas?” tanya Nana heran.

Fariz tertawa gugup.

Di layar terlihat Tomi dan beberapa teman Fariz lainnya.

“WOI, SUDAH SIAP BELUM?” seru Tomi.

“Tom, diam dulu!” Fariz menegur.

Semua orang tertawa.

Nana mulai curiga.

“Mas, ini sebenarnya mau ngapain?”

Fariz menarik napas panjang.

Ia duduk lebih tegak dan menatap kamera.

“Di tanggal 14 bulan Februari tahun 2026, tepat pada pukul 21.00 WIB, saya, Giviel Alfarizi, ingin menyatakan satu pertanyaan kepada Alzeana Indah.”

Tomi langsung menahan tawa.

Fariz melanjutkan.

“Apakah Alzeana Indah bersedia menjadi pasangan saya? Bersedia untuk menjalani hubungan ini bersama saya, saling mengenal lebih dalam, saling menjaga, dan sama-sama belajar menjadi lebih baik?”

Nana terdiam.

Wajahnya mulai memerah.

“Mas…”

“Jawabannya apa, Sayang?” tanya Fariz gugup.

Nana tersenyum.

“Iya. Nana bersedia.”

Seketika Tomi berteriak.

“WOIIII! DITERIMA!”

Teman-teman Fariz ikut bersorak.

Fariz tertawa lega.

“Terima kasih, Sayang.”

Malam itu, hubungan mereka resmi dimulai.

⸻

BAB 15

Pacaran dengan Pak Tentara

Setelah resmi menjadi pasangan, hari-hari Nana berubah.

Fariz semakin sering menghubunginya. Ketika memiliki waktu luang, ia akan menelepon Nana. Ketika sedang bertugas, ia tetap berusaha memberi kabar.

Ada hari-hari ketika Fariz sangat sibuk dan tidak bisa membalas pesan dalam waktu lama.

Nana belajar memahami pekerjaannya.

Namun, Fariz juga belajar bahwa kesibukan bukan alasan untuk menghilang tanpa kabar.

Sementara itu, Olla sering menggoda Nana.

“Bagaimana rasanya punya pacar tentara?”

Nana tertawa.

“Ya begini. Kadang sibuk, kadang manis, kadang bikin emosi.”

Olla tertawa keras.

“Mirip pacarku!”

Mereka saling tertawa.

Di sisi lain, Tomi dan Fariz sering membicarakan hubungan mereka.

Tomi kerap mengingatkan Fariz agar tidak terlalu keras kepala ketika menghadapi Nana.

“Zal, kalau perempuan sudah cerita, dengarkan dulu. Jangan semua mau kamu jawab.”

Fariz hanya mengangguk.

Ia tahu masih banyak hal yang harus dipelajari.

⸻

BAB 16

Arkan yang Belum Selesai

Ketika Nana mulai bahagia dengan Fariz, Arkan justru kembali muncul.

Pesan pertama datang pada suatu sore.

Arkan: Hai, Nana.

Nana membaca pesan itu tanpa ekspresi.

Nana: Ada apa?

Arkan: Apa kabar?

Nana: Baik.

Arkan: Kamu sekarang sudah punya pacar?

Nana tidak langsung membalas.

Beberapa menit kemudian, Arkan kembali mengirim pesan.

Arkan: Aku kangen kamu.

Nana menarik napas.

Nana: Kan, kita sudah selesai. Tolong hargai hubungan aku sekarang.

Arkan tidak menyerah begitu saja.

Ia terus mencoba menghubungi Nana, bahkan beberapa kali mengungkit kenangan lama mereka.

Namun, Nana tidak lagi memberikan ruang seperti dahulu.

Ia sudah belajar bahwa tidak semua orang yang kembali pantas mendapatkan kesempatan kedua.

⸻

BAB 17

Cemburu yang Tidak Selalu Mudah

Fariz mengetahui bahwa Arkan masih menghubungi Nana.

Awalnya, ia merasa tidak nyaman.

“Dia masih sering chat kamu?” tanya Fariz melalui telepon.

“Kadang, Mas. Tapi aku nggak menanggapi seperti dulu.”

“Kamu masih ada perasaan?”

Nana terdiam sebentar.

“Mas, aku sudah memilih kamu. Tapi aku juga nggak mau terus ditanya seolah-olah aku melakukan sesuatu yang salah.”

Fariz menghela napas.

“Maaf. Aku cuma cemburu.”

“Aku ngerti. Tapi kamu harus percaya sama aku.”

Fariz akhirnya meminta maaf.

Ia menyadari bahwa Nana tidak bisa terus-menerus diminta membuktikan kesetiaannya.

Kepercayaan harus dibangun oleh keduanya.

⸻

BAB 18

Hal yang Tidak Pernah Kamu Dengarkan

Suatu malam, Nana dan Fariz kembali mengalami masalah.

Nana sedang menceritakan sesuatu yang membuatnya tidak nyaman. Ia berharap Fariz mendengarkan dan mencoba memahami.

Namun, Fariz justru sibuk menjelaskan mengapa menurutnya hal tersebut bukan masalah besar.

“Mas, aku nggak suka kalau kamu melakukan itu.”

“Kan aku sudah jelasin, Sayang.”

“Tapi kamu nggak ngerti maksud aku.”

“Ya terus aku harus bagaimana?”

Nana terdiam.

Ia merasa percakapan itu tidak lagi berjalan ke arah yang baik.

“Aku cuma mau kamu dengerin aku dulu.”

“Aku juga punya penjelasan, Nana.”

“Iya, tapi dari tadi kamu cuma menjelaskan diri kamu sendiri. Kamu nggak pernah benar-benar mendengarkan apa yang aku rasakan.”

Fariz mulai kehilangan kesabaran.

Nana akhirnya berkata pelan.

“Sudahlah, Mas. Aku capek.”

Panggilan berakhir.

Fariz menatap layar ponselnya.

Ia baru menyadari bahwa pertengkaran mereka bukan semata-mata tentang siapa yang benar dan siapa yang salah.

Nana hanya ingin didengarkan.

⸻

BAB 19

Malam Tanpa Suaramu

Pukul 00.30 WIB.

Nana sudah berada di kamarnya. Ia tidak ingin melanjutkan pertengkaran malam itu.

Sementara Fariz masih terjaga.

Ia membuka percakapan WhatsApp mereka, membaca ulang pesan-pesan Nana, lalu menyadari bahwa beberapa kali ia memang tidak memberikan ruang bagi Nana untuk menyelesaikan ceritanya.

Fariz mencoba tidur.

Namun, setiap kali memejamkan mata, ia justru teringat wajah Nana.

Biasanya, sebelum tidur, mereka selalu melakukan video call. Kadang membicarakan hal penting, kadang hanya saling melihat wajah sambil bercerita tentang hari masing-masing.

Malam itu berbeda.

Fariz akhirnya mengambil ponsel dan menekan tombol panggilan video.

⸻

BAB 20

Tujuh Panggilan untuk Nana

Pukul 00.41 WIB — Panggilan pertama

Panggilan video masuk.

Tidak diangkat.

Fariz mengirim pesan.

Fariz: Sayang, angkat dulu.

Tidak ada balasan.

Pukul 00.44 WIB — Panggilan kedua

Panggilan video masuk.

Tidak diangkat.

Fariz: Nanaaa. Aku mau ngomong sebentar.

Pukul 00.48 WIB — Panggilan ketiga

Panggilan video masuk.

Tidak diangkat.

Fariz: Kamu masih marah banget sama aku?

Fariz: Aku tahu aku salah, Sayang.

Pukul 00.53 WIB — Panggilan keempat

Panggilan video masuk.

Tidak diangkat.

Fariz mulai mengacak rambutnya.

Fariz: Aku cuma mau dengar suara kamu.

Fariz: Aku nggak mau kita tidur dalam keadaan begini.

Pukul 00.59 WIB — Panggilan kelima

Panggilan video masuk.

Tidak diangkat.

Fariz mengirim pesan suara.

“Sayang, aku minta maaf, ya. Aku tahu kamu cerita bukan buat ngajak aku berdebat. Kamu cuma mau aku dengar apa yang bikin kamu nggak nyaman. Aku tadi terlalu sibuk membela diri. Kalau kamu belum mau ngobrol, nggak apa-apa. Aku cuma mau tahu kamu baik-baik saja.”

Pukul 01.06 WIB — Panggilan keenam

Panggilan video masuk.

Tidak diangkat.

Fariz: Nana, please.

Fariz: Sekali aja angkat VC aku.

Fariz: Aku kangen kamu.

Fariz menatap layar cukup lama sebelum mengetik pesan terakhir.

Pukul 01.12 WIB

Fariz: Aku tahu kamu masih marah. Aku nggak akan menyuruh kamu berhenti marah cuma karena aku nggak nyaman melihat kamu diam. Aku cuma mau minta maaf dengan benar. Aku kangen kamu, cantik.

Pukul 01.16 WIB — Panggilan ketujuh

Panggilan video masuk.

Kali ini Nana akhirnya mengangkatnya.

Wajah Fariz langsung muncul di layar.

“Ya Allah, akhirnya diangkat juga,” ucap Fariz lega.

“Apa sih, Mas? Dari tadi telepon terus.”

“Kangen.”

“Baru juga beberapa jam nggak ngobrol.”

“Buat aku lama.”

Nana memalingkan wajahnya.

“Kenapa tadi nggak mau dengerin aku?”

Fariz terdiam.

“Aku salah, Sayang.”

“Aku cerita karena aku nggak suka sama hal itu. Aku berharap kamu bisa ngerti. Tapi kamu malah sibuk menjelaskan kenapa kamu merasa nggak salah.”

Fariz mengusap wajahnya.

“Aku tadi terlalu sibuk membela diri sampai nggak sadar kalau kamu sebenarnya cuma mau didengarkan.”

“Aku capek harus mengulang hal yang sama terus, Mas.”

“Maafin aku, ya.”

Nana tidak langsung menjawab.

Fariz menatapnya dari layar.

“Sayang, aku mau belajar. Aku nggak mau cuma jadi orang yang selalu bilang sayang, tapi nggak bisa mendengarkan kamu.”

Nana akhirnya menatap kamera.

“Kamu belum tidur dari tadi?”

“Belum.”

“Kenapa?”

“Karena belum lihat kamu.”

Nana tersenyum tipis.

“Terus kalau aku nggak angkat sampai pagi?”

“Aku bakal khawatir, tapi aku juga harus menghargai kalau kamu butuh waktu sendiri. Aku nggak mau bikin kamu merasa harus selalu mengangkat telepon aku.”

Nana menggeleng kecil.

“Kamu tuh.”

Fariz tersenyum.

“Besok kalau kamu masih mau cerita, aku akan dengarkan sampai selesai. Aku nggak akan memotong pembicaraan kamu.”

Nana mengangguk.

Malam itu, mereka tetap melakukan video call sampai Nana tertidur.

Fariz masih memandang layar ponselnya.

Ia tahu satu panggilan video tidak akan langsung menyelesaikan masalah mereka. Namun, ia ingin belajar menjadi seseorang yang bukan hanya takut kehilangan Nana, tetapi juga mampu menjaga perasaannya.

⸻

BAB 21

Aku Hanya Ingin Didengarkan

Keesokan harinya, Fariz menghubungi Nana ketika memiliki waktu luang.

Ia tidak langsung membicarakan hal lain.

“Sayang, boleh kita bahas yang kemarin?”

Nana mengangguk.

Fariz memberikan kesempatan kepada Nana untuk bercerita sampai selesai.

Kali ini ia tidak menyela.

Nana menjelaskan apa yang membuatnya kecewa, mengapa hal tersebut penting baginya, dan bagaimana perasaannya ketika Fariz mengabaikan keluhannya.

Setelah Nana selesai, Fariz baru menjawab.

“Aku paham sekarang. Aku mungkin melihatnya sebagai hal kecil, tapi bukan berarti perasaan kamu juga kecil.”

Nana tersenyum.

“Itu yang aku mau, Mas.”

Fariz mengangguk.

“Aku akan berusaha lebih baik.”

Nana tahu bahwa perubahan tidak bisa dibuktikan hanya dengan satu percakapan.

Namun, setidaknya kali ini Fariz benar-benar mendengarkan.

⸻

BAB 22

Jangan Biasakan Aku Menangis Sendiri

Ada kalanya Nana kembali merasa kecewa.

Ada pula saat Fariz tidak bisa memahami sesuatu secepat yang Nana harapkan.

Namun, mereka mulai belajar membicarakan masalah tanpa saling menyerang.

Fariz juga mulai memahami bahwa rasa takut kehilangan tidak boleh membuatnya mengabaikan kebutuhan Nana.

Suatu malam, Nana berkata melalui telepon.

“Mas, kalau aku cerita sesuatu, jangan langsung menganggap aku sedang menyalahkan kamu.”

Fariz menjawab lembut.

“Iya, Sayang. Aku akan dengarkan dulu.”

“Kalau kamu nggak setuju, kita bisa bicarakan setelah aku selesai.”

“Deal.”

Nana tertawa kecil.

“Jangan lupa.”

“Nggak akan.”

Mereka tidak menjadi pasangan yang selalu sempurna.

Namun, keduanya mulai mengerti bahwa hubungan yang baik bukan hubungan tanpa pertengkaran, melainkan hubungan yang tidak berhenti berusaha memperbaiki keadaan.

⸻

BAB 23

Ketika Jarak Menguji Kesabaran

Pekerjaan Fariz terkadang membuatnya sulit dihubungi.

Ada hari-hari ketika Nana harus menunggu cukup lama untuk mendapatkan kabar.

Awalnya Nana merasa kesepian.

Namun, ia berusaha memahami tanggung jawab Fariz.

Suatu malam, Fariz baru bisa menghubungi Nana setelah menyelesaikan tugasnya.

“Maaf ya, Sayang. Hari ini benar-benar padat.”

“Nggak apa-apa, Mas. Kamu sudah makan?”

“Sudah. Kamu?”

“Sudah.”

Fariz tersenyum.

“Terima kasih sudah mengerti.”

Nana mengangguk.

“Tapi kalau ada waktu, kabarin aku. Aku nggak minta kamu selalu pegang HP.”

“Iya. Aku usahakan.”

Hubungan mereka mulai belajar menemukan keseimbangan antara kesibukan, perhatian, dan kebutuhan masing-masing.

⸻

BAB 24

Datang Membawa Niat Baik

Suatu hari, Fariz mengatakan ingin bertemu orang tua Nana.

Nana terkejut.

“Serius, Mas?”

“Iya. Aku ingin memperkenalkan diri dengan baik.”

Nana tersenyum malu.

Ia kemudian menceritakan rencana itu kepada Olla.

“WOI, Nana mau dikenalin ke keluarga!” seru Olla.

“Apaan sih!”

Olla tertawa.

Tomi juga mengetahui rencana tersebut dari Fariz.

“Jangan gugup, Zal. Tinggal datang, salam, ngobrol baik-baik.”

“Enak ngomong. Kamu juga dulu gugup waktu ketemu orang tua Olla.”

Tomi langsung tertawa.

Ketika hari pertemuan tiba, Fariz datang dengan pakaian rapi dan sikap sopan.

Ia menyapa orang tua Nana dengan hormat.

“Saya datang untuk memperkenalkan diri, Om, Tante. Saya juga ingin menunjukkan bahwa saya serius mengenal Nana.”

Orang tua Nana menyambutnya dengan baik.

Mereka berbicara tentang pekerjaan, keluarga, dan hubungan Fariz dengan Nana.

Fariz tidak memberikan janji yang berlebihan.

Ia hanya menyampaikan niat untuk menjalani hubungan dengan bertanggung jawab.

⸻

BAB 25

Tentang Masa Depan yang Kita Bicarakan

Setelah pertemuan itu, hubungan Nana dan Fariz terasa semakin serius.

Mereka mulai membicarakan masa depan, tetapi tidak terburu-buru menentukan tanggal atau membuat janji yang belum bisa mereka penuhi.

“Aku nggak mau kita hanya membicarakan masa depan tanpa mempersiapkannya,” kata Fariz.

Nana mengangguk.

“Aku juga mau kita sama-sama berkembang.”

Fariz tersenyum.

“Aku ingin suatu hari nanti bisa datang lagi dengan keadaan yang lebih siap.”

Nana menggenggam tangannya.

“Kita jalani pelan-pelan, ya.”

“Iya, Sayang.”

Sementara itu, Olla dan Tomi juga menjalani hubungan dengan tantangan masing-masing. Kesibukan tugas Tomi terkadang membuat mereka harus menunggu waktu yang tepat untuk bertemu.

Namun, mereka tetap berusaha menjaga komunikasi.

⸻

EPILOG

Sebelum Kamu, Aku Memilih Diriku

Waktu mengajarkan Nana banyak hal.

Ia pernah mencintai seseorang dengan begitu dalam, lalu harus belajar melepaskannya.

Ia pernah merasa dirinya tidak cukup baik hanya karena seseorang tidak mampu menghargai perasaannya.

Namun, perlahan ia mengerti bahwa kehilangan seseorang bukan berarti kehilangan seluruh kebahagiaan.

Ketika Fariz datang, Nana tidak langsung membuka seluruh pintu hatinya.

Ia belajar mengenal Fariz sedikit demi sedikit.

Mereka tertawa, bertengkar, saling merindukan, dan terkadang saling mengecewakan.

Fariz bukan laki-laki yang selalu benar. Nana pun bukan perempuan yang selalu mudah dimengerti.

Namun, mereka terus belajar.

Belajar mendengarkan sebelum membela diri.

Belajar mempercayai tanpa mengekang.

Belajar mencintai tanpa melupakan diri sendiri.

Suatu malam, Nana dan Fariz kembali melakukan video call.

“Sayang,” panggil Fariz.

“Hmm?”

“Kalau nanti kita menghadapi banyak masalah lagi, kamu masih mau berjuang sama aku?”

Nana tersenyum.

“Selama kita sama-sama mau memperbaiki diri, aku mau.”

Fariz mengangguk.

“Aku sayang kamu, Nana.”

“Aku juga sayang kamu, Fariz.”

Nana kemudian tersenyum menatap layar.

Ia tidak tahu bagaimana perjalanan mereka selanjutnya. Ia juga tidak bisa menjanjikan bahwa tidak akan ada air mata lagi.

Namun, kali ini ia tidak lagi mencintai seseorang dengan melupakan dirinya sendiri.

Sebab sebelum memilih seseorang untuk menetap, Nana telah belajar memilih dirinya sendiri.

⸻

KUTIPAN PENUTUP

“Pada akhirnya, kita tidak pernah benar-benar tahu siapa yang akan menetap dalam hidup kita. Ada yang datang untuk memberi kenangan, ada yang pergi untuk memberi pelajaran, dan ada yang hadir untuk mengajarkan bahwa hati yang pernah terluka tetap memiliki kesempatan untuk bahagia.

Sebab cinta bukan hanya tentang siapa yang datang lebih dulu atau siapa yang paling lama bertahan. Cinta adalah tentang dua orang yang bersedia saling mendengarkan, memahami, dan memperbaiki diri ketika keadaan tidak selalu mudah.

Dan jika suatu hari nanti kita kembali dihadapkan pada banyak hal yang sulit, semoga kita tidak lupa alasan mengapa dahulu memilih untuk saling menggenggam.

Karena sebelum kamu, aku pernah kehilangan arah. Tetapi setelah belajar mencintai diriku sendiri, aku akhirnya berani membuka hati untuk perjalanan yang baru.

Ini bukan akhir dari segalanya.

Ini adalah awal dari cerita yang masih ingin kita perjuangkan bersama.”

— Nabillah Indah Fadillah`;

function uraiSebelumKamu(teks) {
  const kenal = /^(PERKENALAN|PROLOG|BAB\s+\d+|EPILOG|KUTIPAN)/i;
  const bagian = [];
  teks.split(/^[ \t]*⸻[ \t]*$/m).forEach((blok) => {
    const par = blok.split(/\n\s*\n/).map((x) => x.replace(/\s*\n\s*/g, " ").trim()).filter(Boolean);
    if (!par.length || !kenal.test(par[0])) return; // lewati blok judul sampul
    const kepala = par.shift().toUpperCase();
    const m = kepala.match(/^BAB\s+(\d+)/);
    let tipe, judul;
    if (m) { tipe = "bab"; judul = par.shift(); }
    else if (kepala.startsWith("PROLOG")) { tipe = "depan"; judul = "Prolog · " + par.shift(); }
    else if (kepala.startsWith("EPILOG")) { tipe = "belakang"; judul = "Epilog · " + par.shift(); }
    else if (kepala.startsWith("PERKENALAN")) { tipe = "depan"; judul = "Perkenalan Tokoh"; }
    else { tipe = "belakang"; judul = "Kutipan Penutup"; }
    if (par.length) bagian.push({ tipe, no: m ? +m[1] : 0, judul, par });
  });
  const babList = bagian.filter((x) => x.tipe === "bab");
  const depan = bagian.filter((x) => x.tipe === "depan");
  const belakang = bagian.filter((x) => x.tipe === "belakang");
  // Tiap bab = satu halaman yang bisa di-scroll. Perkenalan & Prolog ikut di halaman Bab 1,
  // Epilog & Kutipan Penutup ikut di halaman Bab terakhir (diberi sub-judul).
  return babList.map((x, idx) => {
    const isi = [], sub = [];
    const subJudul = (t) => { sub.push(isi.length); isi.push(t); };
    let judul = x.judul;
    if (idx === 0 && depan.length) {
      depan.forEach((d) => { subJudul(d.judul); isi.push(...d.par); });
      subJudul("Bab " + x.no + " · " + x.judul);
      judul = "Perkenalan, Prolog & " + x.judul;
    }
    isi.push(...x.par);
    if (idx === babList.length - 1 && belakang.length) {
      belakang.forEach((d) => { subJudul(d.judul); isi.push(...d.par); });
      judul = x.judul + ", Epilog & Penutup";
    }
    return { judul, label: "Bab " + String(x.no).padStart(2, "0"), isi, sub };
  });
}
(function () {
  /* Isi bab memakai data NOVEL di atas (Prolog, Bab 01–34, dan Epilog dari naskah lengkap).
     Teks lama SEBELUM_KAMU tidak lagi dipakai untuk membentuk bab. */
  const cerita = NOVEL.find((n) => n.pribadi);
  if (!cerita) return;
  cerita.sinopsis =
    "Nana pernah menjadikan Arkan rumahnya, sampai ia sadar rumah itu tak lagi menunggunya pulang. Ia memilih pergi, lalu belajar baik-baik saja sendirian. Kemudian hadir Fariz, laki-laki yang perhatian dan royal, tetapi mudah cemburu dan takut kehilangan. Di antara luka lama dan rasa yang baru tumbuh, Nana harus memutuskan: sanggupkah ia percaya lagi tanpa kehilangan dirinya sendiri?";
})();

NOVEL.forEach((n) => {
  if (BAB_PENUH[n.id]) {
    n.bab = BAB_PENUH[n.id].map(([judul, isi]) => ({ judul, isi: [isi] }));
    n.bab_total = n.bab.length;
    return;
  }
  const x = EXTRA[n.id];
  if (n.pribadi || !x) return;
  const alur = n.bab[0].isi[0];
  n.bab = [
    { judul: "Tokoh & Latar", isi: [x[0]] },
    { judul: "Alur Cerita", isi: [alur] },
    { judul: "Makna Cerita", isi: [x[1]] }
  ];
  n.bab_total = 3;
});

/* Novel milik umum: teks penuh bisa dimuat dari isi/<id>.txt (lihat isi/CARA.txt) */
["frankenstein", "hound-baskervilles"].forEach((id) => { NOVEL.find((n) => n.id === id).teks = true; });

/* Tag & status novel bawaan, lalu muat karya buatan pengguna */
const TAG_GENRE = {
  "Romansa": ["#baper", "#cintaremaja", "#manis"], "Fantasi": ["#dunialain", "#petualangan", "#sihir"],
  "Thriller": ["#misteri", "#tegang", "#plottwist"], "Drama": ["#keluarga", "#perjuangan", "#haru"],
  "Fiksi Ilmiah": ["#masadepan", "#sains", "#distopia"], "Cerita Pribadi": ["#kisahnyata", "#moveon", "#healing"]
};
NOVEL.forEach((n) => { n.status = "Tamat"; n.tag = TAG_GENRE[n.genre] || []; });
try {
  (JSON.parse(localStorage.getItem("kisova-karya")) || []).forEach((k) => {
    if (k && k.id && Array.isArray(k.bab) && !NOVEL.some((n) => n.id === k.id)) { k.userMade = true; k.rating = k.rating || 0; k.bab_total = k.bab.length; NOVEL.push(k); }
  });
} catch (e) { /* abaikan */ }
/* Hasil edit penulis untuk "Sebelum Kamu" (disimpan di browser, menimpa naskah bawaan) */
try {
  const ed = JSON.parse(localStorage.getItem("kisova-edit-pribadi")), np = NOVEL.find((n) => n.pribadi);
  if (ed && np && Array.isArray(ed.bab) && ed.bab.length) {
    Object.assign(np, { judul: ed.judul || np.judul, sinopsis: ed.sinopsis || np.sinopsis, tag: ed.tag || np.tag, status: ed.status || np.status, warna: ed.warna || np.warna, bab: ed.bab, bab_total: ed.bab.length, diperbarui: ed.diperbarui, _diedit: true });
  }
} catch (e) { /* abaikan */ }

const GENRE = [
  { nama: "Cerita Pribadi", ikon: ik("pena", 28), ket: "Kisah nyata dari penulisnya" },
  { nama: "Romansa", ikon: ik("hati", 28), ket: "Hangat dan manis" },
  { nama: "Fantasi", ikon: ik("kompas", 28), ket: "Dunia yang belum ada di peta" },
  { nama: "Thriller", ikon: ik("lilin", 28), ket: "Bikin susah berhenti" },
  { nama: "Drama", ikon: ik("cangkir", 28), ket: "Cerita keluarga & hidup" },
  { nama: "Fiksi Ilmiah", ikon: ik("planet", 28), ket: "Masa depan dan semesta" }
];

/* ---------- util ---------- */
const $ = (s, el = document) => el.querySelector(s);
const el = (tag, cls, html) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  return e;
};
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const SESI = (() => { try { return JSON.parse(localStorage.getItem("kisova-sesi")) || null; } catch (e) { return null; } })();
const KUNCI_AKUN = /^(kisova-(pustaka|rating|dibaca|hari|baca|riwayat|profil|nama|ikuti|vote|daftar|notif|target|waktu|tanda|sorot|lapor|premium)|lembaran-progres)$/;
/* Akun penulis "Sebelum Kamu": username dikenali, tanpa menyimpan kata sandi di kode */
const PENULIS_UN = "bibulll";
/* Akun penulis dicari lewat username "bibulll", atau lewat nama tampilan "bibulll" bila username-nya beda */
const penulisUser = (() => {
  try {
    const a = JSON.parse(localStorage.getItem("kisova-akun")) || {};
    if (a[PENULIS_UN]) return PENULIS_UN;
    return Object.keys(a).find((k) => String((a[k] && a[k].nama) || "").trim().toLowerCase() === PENULIS_UN) || PENULIS_UN;
  } catch (e) { return PENULIS_UN; }
})();
const adalahPenulis = () => !!SESI && SESI.u === penulisUser;
{ const np = NOVEL.find((n) => n.pribadi); if (np) np.uname = penulisUser; }
const kunci = (k) => (SESI && KUNCI_AKUN.test(k) ? `u:${SESI.u}:${k}` : k);
const store = {
  get(k, d) { try { const v = localStorage.getItem(kunci(k)); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(kunci(k), JSON.stringify(v)); } catch (e) { /* abaikan */ } }
};
const byId = (id) => NOVEL.find((n) => n.id === id);

function coverEl(n) {
  const c = el("div", "cover");
  c.style.background = `linear-gradient(155deg, ${n.warna[0]}, ${n.warna[1]})`;
  c.innerHTML =
    `<span class="cover__tag">${esc(n.genre)}</span>` +
    `<span class="cover__title">${esc(n.judul)}</span>` +
    `<span class="cover__author">${esc(n.penulis)}</span>`;

  // sampul gambar: covers/<id>.jpg (hanya novel bawaan, bukan cerita buatan pengguna)
  if (!n.userMade) {
    const img = new Image();
    img.className = "cover__img";
    img.alt = "";
    img.loading = "lazy";
    img.onload = () => c.classList.add("cover--img");
    img.onerror = () => img.remove(); // file belum ada -> tetap pakai gradasi
    img.src = `covers/${n.cover || n.id}.jpg`; // n.cover = nama file khusus (tanpa .jpg)
    c.prepend(img);
  }
  return c;
}
function ratingmu(id) {
  const r = store.get("kisova-rating", {})[id];
  return r && r.s ? ` · kamu ${r.s} ${ikBintang(11)}` : "";
}
function cardEl(n) {
  const b = el("button", "card");
  b.type = "button";
  b.setAttribute("aria-label", `${n.judul} oleh ${n.penulis}, lihat detail`);
  b.append(coverEl(n));
  b.append(el("span", "card__t", esc(n.judul)));
  b.append(el("span", "card__a", esc(n.penulis)));
  b.dataset.id = n.id;
  const meta = el("div", "card__meta");
  meta.append(el("span", "rate", `${ikBintang(13)} ${rt(n)}` + ratingmu(n.id)));
  meta.append(el("span", "eye", eyeHtml() + " " + fmtRb(pembaca(n.id))));
  meta.append(el("span", "vote", ikHati(13) + " " + fmtRb(voteNovel(n.id))));
  if (n.status === "Berlanjut") meta.append(el("span", "badge", "Berlanjut"));
  if (barukah(n)) meta.append(el("span", "badge badge--baru", "Baru"));
  b.append(meta);
  b.addEventListener("click", () => bukaDetail(n.id));
  return b;
}

/* ---------- tema situs ---------- */
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  store.set("lembaran-theme", t);
}
(function initTheme() {
  const saved = store.get("lembaran-theme", null);
  const prefer = window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  document.documentElement.dataset.theme = saved || prefer;
  $("#themeToggle").addEventListener("click", () => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  });
})();

/* ---------- BERANDA ---------- */
const FEATURED = byId("menunggu-yang-mengusahakan");

const SLIDES = [FEATURED, ...[...NOVEL].filter((n) => !n.pribadi).sort((a, b) => b.rating - a.rating).slice(0, 4)];
let heroI = 0, heroCur = FEATURED, heroTimer = null;
function isiSlide(i) {
  heroI = i;
  heroCur = SLIDES[i];
  const n = heroCur;
  $("#heroSinopsis").textContent = n.sinopsis;
  $("#heroMeta").innerHTML =
    `<span class="pill">${esc(n.judul)}</span><span class="pill">${esc(n.genre)}</span><span class="pill">${ikBintang(13)} ${rt(n)}</span><span class="pill">${eyeHtml()} ${fmtRb(pembaca(n.id))}</span>`;
  $("#heroCover").innerHTML = "";
  $("#heroCover").append(coverEl(n));
  document.querySelectorAll("#heroDots button").forEach((d, j) => d.setAttribute("aria-current", String(j === i)));
}
function tampilSlide(i, arah) {
  const h = $("#beranda");
  h.dataset.arah = (arah === undefined ? (i < heroI ? -1 : 1) : arah) > 0 ? "next" : "prev";
  h.classList.add("swap");
  setTimeout(() => { isiSlide(i); h.classList.remove("swap"); }, 300);
}
function geser(d) {
  tampilSlide((heroI + d + SLIDES.length) % SLIDES.length, d);
  mulaiSlide();
}
function mulaiSlide() {
  clearInterval(heroTimer);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  heroTimer = setInterval(() => tampilSlide((heroI + 1) % SLIDES.length), 6500);
}
function renderHero() {
  SLIDES.forEach((n, i) => {
    const d = el("button", "");
    d.type = "button";
    d.setAttribute("aria-label", "Tampilkan " + n.judul);
    d.addEventListener("click", () => { tampilSlide(i); mulaiSlide(); });
    $("#heroDots").append(d);
  });
  isiSlide(0);
  $("#heroBaca").addEventListener("click", () => bukaBaca(heroCur.id, progresTersimpan(heroCur.id).bab));
  $("#heroDetail").addEventListener("click", () => bukaDetail(heroCur.id));
  $("#beranda").addEventListener("mouseenter", () => clearInterval(heroTimer));
  $("#beranda").addEventListener("mouseleave", mulaiSlide);
  $("#heroPrev").addEventListener("click", () => geser(-1));
  $("#heroNext").addEventListener("click", () => geser(1));
  let sx = null;
  const hb = $("#beranda");
  hb.addEventListener("pointerdown", (e) => { sx = e.target.closest("button,a") ? null : e.clientX; });
  hb.addEventListener("pointerup", (e) => {
    if (sx === null) return;
    const dx = e.clientX - sx;
    sx = null;
    if (Math.abs(dx) > 50) geser(dx < 0 ? 1 : -1);
  });
  hb.addEventListener("pointercancel", () => { sx = null; });
  mulaiSlide();
  renderLanjut();
}
function progresTersimpan(id) {
  const all = store.get("lembaran-progres", {});
  return all[id] || { bab: 0, pct: 0 };
}
function simpanProgres(id, bab, pct) {
  const all = store.get("lembaran-progres", {});
  all[id] = { bab, pct };
  all._terakhir = id;
  store.set("lembaran-progres", all);
}
function renderLanjut() {
  const all = store.get("lembaran-progres", {});
  const n = all._terakhir && byId(all._terakhir);
  const box = $("#lanjutBox");
  if (!n) { box.hidden = true; return; }
  const p = all[n.id];
  box.hidden = false;
  box.innerHTML = `<span>Lanjutkan: <b>${esc(n.judul)}</b> · Bab ${p.bab + 1}</span>`;
  const b = el("button", "", "Lanjut baca →");
  b.type = "button";
  b.addEventListener("click", () => bukaBaca(n.id, p.bab));
  box.append(b);
}

function renderKategori() {
  const wrap = $("#kategoriChips");
  GENRE.forEach((g) => {
    const jml = NOVEL.filter((n) => n.genre === g.nama).length;
    const b = el("button", "chip", `<i aria-hidden="true">${g.ikon}</i><b>${esc(g.nama)}</b><span>${jml} novel</span>`);
    b.type = "button";
    b.addEventListener("click", () => {
      setGenre(g.nama);
      pindahHalaman("genre");
    });
    wrap.append(b);
  });
}

function renderRekomendasi() {
  const rail = $("#rail");
  // Paling banyak dibaca: urut dari jumlah pembaca terbanyak (rating jadi pembeda jika sama)
  [...NOVEL].sort((a, b) => (pembaca(b.id) - pembaca(a.id)) || (b.rating - a.rating)).forEach((n) => rail.append(cardEl(n)));
}

function renderSpot() {
  const n = FEATURED;
  $("#spotCover").append(coverEl(n));
  $("#spotSinopsis").textContent = n.sinopsis;
  $("#spotBtn").addEventListener("click", () => bukaDetail(n.id));
  if (adalahPenulis()) {
    $("#pribadi .eyebrow").textContent = "Karyamu · Kisah nyata dari hati";
    $("#spotBtn").textContent = "Buka halaman novelmu";
    const eb = $("#spotEdit");
    eb.hidden = false;
    eb.addEventListener("click", () => bukaTulis(n.id));
    const sp = $("#spotPenulis");
    sp.hidden = false;
    sp.textContent = `${fmtRb(pembaca(n.id))} pembaca · rating ${rt(n)} · ${n.bab_total || (n.bab && n.bab.length) || 0} bab`;
  }
  renderSerupa();
}
function renderSerupa() {
  const box = $("#serupa");
  box.innerHTML = "";
  NOVEL.filter((n) => !n.pribadi && (n.genre === "Romansa" || n.genre === "Drama"))
    .sort((a, b) => (b.rating - a.rating) || (pembaca(b.id) - pembaca(a.id)))
    .slice(0, 6).forEach((n) => box.append(cardEl(n)));
}
function renderSaranPustaka() {
  const box = $("#saranPustaka");
  box.innerHTML = "";
  const ada = new Set(idsDaftar());
  NOVEL.filter((n) => !ada.has(n.id))
    .sort((a, b) => (b.rating - a.rating) || (pembaca(b.id) - pembaca(a.id)))
    .slice(0, 6).forEach((n) => box.append(cardEl(n)));
}

/* ---------- EKSPLORASI GENRE ---------- */
let genreAktif = "Semua";
function renderTabs() {
  const wrap = $("#genreTabs");
  wrap.innerHTML = "";
  ["Semua", ...GENRE.map((g) => g.nama)].forEach((nama) => {
    const t = el("button", "tab", esc(nama));
    t.type = "button";
    t.setAttribute("role", "tab");
    t.setAttribute("aria-selected", String(nama === genreAktif));
    t.addEventListener("click", () => setGenre(nama));
    wrap.append(t);
  });
}
function setGenre(nama) {
  genreAktif = nama;
  renderTabs();
  renderGrid();
}
const INDO = new Set(["menunggu-yang-mengusahakan","laskar-pelangi","sang-pemimpi","bumi-manusia","dilan-1990","ayat-ayat-cinta","negeri-5-menara","perahu-kertas","supernova-kpbj","cantik-itu-luka","3726-mdpl","dear-nathan","mariposa","pulang-leila","laut-bercerita","critical-eleven"]);
const ASAL = ["Semua asal", "Indonesia", "Dunia", "Klasik", "Terbaru", "Tamat", "Berlanjut"];
let asalAktif = "Semua asal";
const asalCocok = (n) => ({ "Semua asal": true, Indonesia: INDO.has(n.id) || !!n.userMade, Dunia: !INDO.has(n.id) && !n.userMade, Klasik: n.tahun < 1990, Terbaru: n.tahun >= 2015, Tamat: (n.status || "Tamat") === "Tamat", Berlanjut: n.status === "Berlanjut" }[asalAktif]);
const URUT = {
  rating: (a, b) => b.rating - a.rating,
  az: (a, b) => a.judul.localeCompare(b.judul, "id"),
  baru: (a, b) => b.tahun - a.tahun,
  lama: (a, b) => a.tahun - b.tahun,
  bab: (a, b) => b.bab.length - a.bab.length
};
function renderAsal() {
  const w = $("#asalTabs");
  w.innerHTML = "";
  ASAL.forEach((nama) => {
    const t = el("button", "tab", esc(nama));
    t.type = "button";
    t.setAttribute("aria-pressed", String(nama === asalAktif));
    t.addEventListener("click", () => { asalAktif = nama; renderAsal(); renderGrid(); });
    w.append(t);
  });
}
function renderGrid() {
  const q = $("#cari").value.trim().toLowerCase();
  const hasil = NOVEL.filter(
    (n) =>
      (genreAktif === "Semua" || n.genre === genreAktif) &&
      asalCocok(n) &&
      (!q || n.judul.toLowerCase().includes(q) || n.penulis.toLowerCase().includes(q) || (n.tag || []).some((t) => t.includes(q)))
  );
  const u = URUT[$("#urut").value];
  if (u) hasil.sort(u);
  const g = $("#grid");
  g.innerHTML = "";
  hasil.forEach((n) => g.append(cardEl(n)));
  $("#kosong").hidden = hasil.length > 0;
  $("#hitung").textContent = `${hasil.length} novel ditemukan` + (genreAktif !== "Semua" ? ` di genre ${genreAktif}` : "") + (asalAktif !== "Semua asal" ? ` · ${asalAktif}` : "");
}
$("#cari").addEventListener("input", renderGrid);
$("#urut").addEventListener("change", renderGrid);

/* ---------- DETAIL ---------- */
const dlg = $("#detail");
let detailId = null;
function bukaDetail(id) {
  const pd = $("#penulis");
  if (pd && pd.open) pd.close();
  const n = byId(id);
  detailId = id;
  $("#dCover").innerHTML = "";
  $("#dCover").append(coverEl(n));
  $("#dGenre").textContent = n.genre + (n.pribadi && adalahPenulis() ? " · Karyamu" : "");
  $("#dJudul").textContent = n.judul;
  $("#dPenulis").innerHTML = `Oleh <button type="button" class="linkpen" data-k="${esc(kPenulis(n))}">${esc(n.penulis)}</button>`;
  $("#dFakta").innerHTML =
    `<span class="fact">${ikBintang(13)} ${rt(n)}</span>` +
    `<span class="fact">${esc(n.genre)}</span>` +
    `<span class="fact">${n.bab_total} bagian</span>` +
    (waktuNovel(n) ? `<span class="fact">${ik("jam", 14)} ± ${waktuNovel(n)} baca</span>` : "") +
    `<span class="fact">Terbit ${n.tahun}</span>` +
    `<span class="fact">${esc(n.status || "Tamat")}</span>` +
    `<span class="fact">${ikHati(14)} ${fmtRb(voteNovel(id))} vote</span>` +
    `<span class="fact">${eyeHtml()} ${fmtRb(pembaca(id))} pembaca</span>`;
  $("#dSinopsis").textContent = n.sinopsis;
  perbaruiTombolPustaka();
  isiDaftarSelect();
  isiTagDetail(n);
  renderBintang();
  renderKomentarNovel();
  const p = progresTersimpan(id);
  $("#dBaca").textContent = p.pct > 0 || p.bab > 0 ? "Lanjut Membaca" : "Mulai Membaca";
  if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
  document.body.classList.add("lock");
}
function tutupDetail() {
  if (dlg.open) dlg.close();
  document.body.classList.remove("lock");
}
$("#dTutup").addEventListener("click", tutupDetail);
dlg.addEventListener("click", (e) => { if (e.target === dlg) tutupDetail(); });
dlg.addEventListener("close", () => { if ($("#reader").hidden) document.body.classList.remove("lock"); });
$("#dBaca").addEventListener("click", () => {
  const id = detailId;
  tutupDetail();
  bukaBaca(id, progresTersimpan(id).bab);
});

/* ---------- RUANG BACA ---------- */
const rd = $("#reader");
const FONTS = {
  "Crimson Pro": '"Crimson Pro", Georgia, serif',
  "Cormorant Garamond": '"Cormorant Garamond", Georgia, serif',
  "EB Garamond": '"EB Garamond", Georgia, serif',
  "Libre Baskerville": '"Libre Baskerville", Georgia, serif',
  Quicksand: '"Quicksand", system-ui, sans-serif',
  "DM Sans": '"DM Sans", system-ui, sans-serif',
  Lora: '"Lora", Georgia, serif',
  Merriweather: '"Merriweather", Georgia, serif',
  "Playfair Display": '"Playfair Display", Georgia, serif',
  Literata: '"Literata", Georgia, serif'
};
const rs = { id: null, bab: 0, fs: store.get("lembaran-fs", 19), mode: store.get("lembaran-mode", "terang"), font: store.get("lembaran-font", "Crimson Pro") };

/* ---------- Premium (simulasi, tersimpan per akun di browser ini) ---------- */
const FONT_PREMIUM = ["Lora", "Merriweather", "Playfair Display", "Literata"];
const MODE_PREMIUM = ["senja", "hutan", "samudra"];
const BATAS_GRATIS = { daftar: 3, tanda: 5 };
const HARGA_PREMIUM = 49000;
const BIAYA_LAYANAN = 3500;
const TOTAL_BAYAR = HARGA_PREMIUM + BIAYA_LAYANAN;
const LINK_PEMBAYARAN = ""; // opsional: isi dengan link pembayaran asli (mis. Payment Link Midtrans/Xendit). Kosong = checkout simulasi
const rupiah = (n) => "Rp " + n.toLocaleString("id-ID");
function adaPremium() { return !!SESI && !!store.get("kisova-premium", {}).aktif; }
function premiumUser(u) { try { return !!JSON.parse(localStorage.getItem("u:" + u + ":kisova-premium")).aktif; } catch (e) { return false; } }
function lencanaHtml() { return '<span class="lencana" title="Anggota Premium"><svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor" aria-hidden="true"><path d="M3 7l4.5 4L12 4l4.5 7L21 7l-2 11H5L3 7zm2.5 13h13v2h-13z"/></svg>Premium</span>'; }
const AKSES_AWAL = { "menunggu-yang-mengusahakan": { jumlah: 2, rilis: "2026-12-18" } }; // bab terakhir terbuka untuk umum pada tanggal rilis
function infoAkses(id, i) {
  const k = AKSES_AWAL[id], n = id && byId(id);
  if (!k || !n || i < n.bab.length - k.jumlah) return null;
  const t = new Date(k.rilis + "T00:00:00");
  return Date.now() >= t.getTime() ? null : { rilis: t, hari: Math.max(1, Math.ceil((t - Date.now()) / 864e5)) };
}
function babTerkunci(id, i) { return !!infoAkses(id, i) && !adaPremium(); }
function tglRilis(t) { return t.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }); }
function kunciPremium(fitur) { toast("Fitur Premium: " + fitur); bukaPaket(); return false; }

function terapkanBaca() {
  const modePakai = MODE_PREMIUM.includes(rs.mode) && !adaPremium() ? "terang" : rs.mode;
  const fontPakai = FONT_PREMIUM.includes(rs.font) && !adaPremium() ? "Crimson Pro" : rs.font;
  rd.dataset.mode = modePakai;
  rd.style.setProperty("--lh", rs.lh);
  rd.style.setProperty("--lebar", rs.w + "px");
  $("#rJarak").value = rs.lh;
  $("#rLebar").value = rs.w;
  rd.style.setProperty("--fs", rs.fs + "px");
  rd.style.setProperty("--rf", FONTS[fontPakai] || FONTS["Crimson Pro"]);
  $("#rFont").value = FONTS[fontPakai] ? fontPakai : "Crimson Pro";
  document.querySelectorAll(".m").forEach((m) => m.setAttribute("aria-pressed", String(m.dataset.mode === modePakai)));
}
async function muatTeks(n) {
  if (!n.teks || n._dimuat) return;
  try {
    const r = await fetch(`isi/${n.id}.txt`);
    if (!r.ok) return;
    const t = await r.text();
    const bagian = t.split(/\n(?=\s*(?:CHAPTER|Chapter|LETTER|Letter|BAB|Bab)\s+[^\n]+\n)/);
    const bab = bagian.map((p) => {
      const L = p.trim().split("\n");
      const judul = L.shift().trim();
      const isi = L.join("\n").split(/\n\s*\n/).map((x) => x.replace(/\s*\n\s*/g, " ").trim()).filter(Boolean);
      return { judul, isi };
    }).filter((b) => b.isi.length);
    if (bab.length > 1) { n.bab = bab; n.bab_total = bab.length; n._dimuat = true; }
  } catch (e) { /* pakai ringkasan */ }
}
async function bukaBaca(id, bab = 0) {
  if (!byId(id).bab.length) { toast("Cerita ini belum punya bab."); return; }
  await muatTeks(byId(id));
  rs.id = id;
  rs.bab = Math.min(bab, byId(id).bab.length - 1);
  rd.hidden = false;
  document.body.classList.add("lock");
  catatBaca(id);
  catatHari();
  aktifTerakhir = Date.now();
  terapkanBaca();
  tampilBab(true);
  $("#rTutup").focus();
}
function tampilBab(pulihkanScroll) {
  dengarBerhenti(true);
  const n = byId(rs.id);
  const b = n.bab[rs.bab];
  $("#rJudul").textContent = n.judul;
  $("#rBab").textContent = `Bab ${rs.bab + 1} dari ${n.bab.length}`;
  $("#rIsi").innerHTML =
    `<p class="bab">${b.label || "Bab " + String(rs.bab + 1).padStart(2, "0")} · ${ik("jam", 13)} ± ${teksMenit(kataBab(b.isi))} baca</p><h2>${esc(b.judul)}</h2>` +
    b.isi.map((p, i) => (b.sub && b.sub.includes(i)) ? `<p class="sub" data-p="${i}">${esc(p)}</p>` : `<p>${sorotHtml(p, i)}${bubHtml(i)}</p>`).join("") +
    (n.pribadi || n._dimuat || n.userMade ? "" : `<p class="catatan">Ringkasan ini ditulis ulang oleh Kisova. Baca versi lengkapnya di novel aslinya.</p>`);
  $("#rPos").textContent = `Bab ${rs.bab + 1} / ${n.bab.length}`;
  $("#rPrev").disabled = rs.bab === 0;
  $("#rNext").innerHTML = rs.bab === n.bab.length - 1 ? "Selesai " + ik("cek", 16) : "Bab berikutnya →";
  const awal = infoAkses(rs.id, rs.bab);
  if (awal && !adaPremium()) {
    $("#rIsi").innerHTML = `<div class="kunciawal"><div class="kunciawal__ik"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg></div><p class="bab">${esc(b.label || "Bab " + (rs.bab + 1))} · Akses awal Premium</p><h2>${esc(b.judul)}</h2><p>Bab ini dirilis lebih dulu untuk anggota Premium. Pembaca umum bisa membukanya pada ${tglRilis(awal.rilis)} (${awal.hari} hari lagi).</p><button class="btn btn--maroon" type="button" data-awal="paket">Lihat paket Premium</button></div>`;
    $("#rKomentar").innerHTML = "";
    $("#rPos").textContent = `Bab ${rs.bab + 1} / ${n.bab.length}`;
    rd.scrollTop = 0;
    $("#rProgres").style.width = ((rs.bab / n.bab.length) * 100).toFixed(1) + "%";
    return;
  }
  if (awal) $("#rIsi").insertAdjacentHTML("afterbegin", `<div class="akses-awal">${lencanaHtml().replace("Premium</span>", "Akses awal</span>")} rilis untuk umum ${tglRilis(awal.rilis)}</div>`);
  const p = progresTersimpan(rs.id);
  const isi = $("#rIsi");
  isi.classList.remove("anim");
  void isi.offsetWidth;
  isi.classList.add("anim");
  rd.scrollTop = 0;
  if (pulihkanScroll && p.bab === rs.bab && p.pct > 0) {
    requestAnimationFrame(() => {
      rd.scrollTop = (rd.scrollHeight - rd.clientHeight) * p.pct;
      hitungProgres();
    });
  }
  renderKomentar();
  pasangExtras();
  segarTombolTanda();
  catatRiwayat(rs.id, rs.bab);
  hitungProgres();
}
function hitungProgres() {
  if (rs.id && babTerkunci(rs.id, rs.bab)) return;
  const max = rd.scrollHeight - rd.clientHeight;
  const pct = max > 0 ? Math.min(1, rd.scrollTop / max) : 1;
  const n = byId(rs.id);
  const total = ((rs.bab + pct) / n.bab.length) * 100;
  $("#rProgres").style.width = total.toFixed(1) + "%";
  if (rs.id && pct >= 0.9) tandaiBaca(rs.id + ":" + rs.bab);
  if (rs.id) simpanProgres(rs.id, rs.bab, pct);
}
rd.addEventListener("scroll", hitungProgres, { passive: true });
function tutupBaca() {
  dengarBerhenti(true);
  { const r = $("#rail"), x = r.scrollLeft; r.innerHTML = ""; renderRekomendasi(); r.scrollLeft = x; } // urutan ikut jumlah pembaca terbaru
  $("#dgPanel").hidden = true;
  rd.hidden = true;
  document.body.classList.remove("lock");
  renderLanjut();
  renderStats();
  renderPustaka();
}
$("#rTutup").addEventListener("click", tutupBaca);
$("#rPrev").addEventListener("click", () => { if (rs.bab > 0) { rs.bab--; tampilBab(false); } });
$("#rNext").addEventListener("click", () => {
  const n = byId(rs.id);
  if (rs.bab < n.bab.length - 1) { rs.bab++; tampilBab(false); }
  else { simpanProgres(rs.id, rs.bab, 1); tutupBaca(); }
});
$("#rKecil").addEventListener("click", () => { rs.fs = Math.max(14, rs.fs - 1); store.set("lembaran-fs", rs.fs); terapkanBaca(); });
$("#rBesar").addEventListener("click", () => { rs.fs = Math.min(30, rs.fs + 1); store.set("lembaran-fs", rs.fs); terapkanBaca(); });
document.querySelectorAll(".m").forEach((m) =>
  m.addEventListener("click", () => { if (MODE_PREMIUM.includes(m.dataset.mode) && !adaPremium()) { kunciPremium("tema baca eksklusif"); return; } rs.mode = m.dataset.mode; store.set("lembaran-mode", rs.mode); terapkanBaca(); })
);
document.addEventListener("keydown", (e) => {
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
  if (rd.hidden) return;
  if (e.key === "Escape") tutupBaca();
  if (e.key === "ArrowRight") $("#rNext").click();
  if (e.key === "ArrowLeft") $("#rPrev").click();
});

$("#rFont").addEventListener("change", (e) => { if (FONT_PREMIUM.includes(e.target.value) && !adaPremium()) { kunciPremium("huruf eksklusif"); terapkanBaca(); return; } rs.font = e.target.value; store.set("lembaran-font", rs.font); terapkanBaca(); });

/* ---------- Perpustakaan, offline, komentar ---------- */
const PUSTAKA = "kisova-pustaka";
const KOM = "kisova-komentar";
function renderPustaka() {
  const ids = idsDaftar().filter((id) => byId(id));
  const rail = $("#pustaka");
  rail.innerHTML = "";
  ids.forEach((id) => {
    const n = byId(id), el = cardEl(n), p = progresTersimpan(id);
    if (p.pct > 0 || p.bab > 0) {
      const s = document.createElement("span");
      s.className = "rate";
      s.textContent = "Lanjut bab " + (p.bab + 1);
      el.append(s);
    }
    rail.append(el);
  });
  rail.hidden = !ids.length;
  $("#pustakaKosong").hidden = ids.length > 0;
  renderSaranPustaka();
}
function perbaruiTombolPustaka() {
  const ada = store.get(PUSTAKA, []).includes(detailId);
  const b = $("#dPustaka");
  b.innerHTML = ada ? ik("cek", 16) + " Di Perpustakaan" : ik("tambah", 16) + " Perpustakaan";
  b.classList.toggle("on", ada);
}
$("#dPustaka").addEventListener("click", () => {
  if (!wajibMasuk("menyimpan ke perpustakaan")) return;
  const l = store.get(PUSTAKA, []);
  const i = l.indexOf(detailId);
  if (i >= 0) l.splice(i, 1); else l.unshift(detailId);
  store.set(PUSTAKA, l);
  perbaruiTombolPustaka();
  renderPustaka();
  toast(i >= 0 ? "Dihapus dari perpustakaan" : "Ditambahkan ke perpustakaan");
});
$("#rTutup").addEventListener("click", renderPustaka);
$("#pustakaSub").textContent = "Koleksi tersimpan di perangkat ini.";
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js")
    .then(() => navigator.serviceWorker.ready)
    .then(() => { $("#pustakaSub").textContent = "Koleksi tersimpan di perangkat ini. Situs sudah siap dibaca tanpa internet."; })
    .catch(() => {});
}
/* Wajib login untuk berinteraksi (komentar, rating, ulasan, perpustakaan) */
function wajibMasuk(aksi) {
  if (SESI) return true;
  toast("Masuk dulu untuk " + aksi);
  bukaProfil();
  return false;
}
function renderKomentar() {
  const box = $("#rKomentar");
  const key = rs.id + ":" + rs.bab;
  const all = store.get(KOM, {});
  const list = all[key] || [];
  const tgl = (w) => new Date(w).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
  box.innerHTML =
    `<h3>Komentar <span>${list.length}</span></h3>` +
    (SESI
      ? `<form class="kform" id="kForm"><textarea id="kTeks" maxlength="500" rows="3" placeholder="Tulis komentar sebagai ${esc(profilData().nama)}…" required></textarea>` +
        `<button class="btn btn--maroon" type="submit">Kirim</button></form>`
      : `<div class="kform kform--kunci"><p>Masuk ke akunmu untuk menulis komentar atau menyukai komentar.</p><button class="btn btn--maroon" type="button" id="kMasuk">Masuk / Daftar</button></div>`) +
    `<ul class="klist">` +
    (list.length
      ? list.map((c, i) => `<li class="kitem" data-i="${i}"><div class="khead"><b>${esc(c.n)}${premiumUser(c.u) ? lencanaHtml() : ""}</b><time>${tgl(c.w)}</time></div><p>${esc(c.t)}</p><div class="kact"><button type="button" data-a="suka" class="${c.lk ? "on" : ""}">${ik("hati", 14, c.lk)} ${c.l || 0}</button>${SESI && c.u === SESI.u ? `<button type="button" data-a="hapus">Hapus</button>` : ""}</div></li>`).join("")
      : `<li class="kkosong">Belum ada komentar. Jadilah yang pertama!</li>`) +
    `</ul><p class="kcatatan">Komentar tersimpan di perangkat ini.</p>`;
  hiasKomentar(box, key);
  if ($("#kMasuk")) $("#kMasuk").onclick = () => bukaProfil();
  if ($("#kForm")) $("#kForm").onsubmit = (e) => {
    e.preventDefault();
    if (!wajibMasuk("berkomentar")) return;
    const n = profilData().nama, t = $("#kTeks").value.trim();
    if (!t) return;
    const a = store.get(KOM, {});
    (a[key] = a[key] || []).unshift({ n, t, w: Date.now(), l: 0, lk: false, u: SESI.u, sp: spoilerCentang(e.target) });
    store.set(KOM, a);
    notifKomentarBab();
    renderKomentar();
  };
  box.onclick = (e) => {
    const btn = e.target.closest("button[data-a]");
    if (!btn) return;
    if (!wajibMasuk("berinteraksi dengan komentar")) return;
    const i = +btn.closest(".kitem").dataset.i;
    const a = store.get(KOM, {});
    const c = a[key][i];
    if (btn.dataset.a === "hapus") { if (c.u && c.u !== SESI.u) return; a[key].splice(i, 1); }
    else {
      c.lk = !c.lk; c.l = Math.max(0, (c.l || 0) + (c.lk ? 1 : -1));
      if (c.lk && c.u) kirimNotif(c.u, `${profilData().nama} menyukai komentarmu di "${byId(rs.id).judul}"`, rs.id);
    }
    store.set(KOM, a);
    renderKomentar();
  };
}

/* ---------- Komentar pembaca di halaman detail novel ---------- */
/* CATATAN: komentar bertanda "Contoh" adalah data contoh untuk tampilan,
   sama seperti angka pembaca. Komentar yang ditulis pengguna tersimpan di perangkat. */
const KOM_CONTOH = {
  "Cerita Pribadi": [
    ["Salsa", "Bab pertamanya bikin aku diam lama. Jujur banget, rasanya seperti dengar teman curhat.", 48],
    ["Rafi", "Kalimat “aku baik-baik saja” sambil tersenyum itu relate parah. Terima kasih sudah berani menulis ini.", 36],
    ["Dinda", "Ceritanya rapi dan hangat, nggak menggurui sama sekali. Aku baca sampai tamat dalam sekali duduk.", 29],
    ["Kak Mira", "Pilihan untuk menunggu orang yang mau mengusahakan itu dewasa banget. Semoga makin banyak yang berani begitu.", 21],
    ["Bagas", "Bagian orang barunya pas, hangat tapi bikin gemas karena tak pernah ada arah. Semangat terus nulisnya!", 14]
  ],
  Romansa: [
    ["Nadira", "Manisnya pas, nggak lebay. Aku senyum-senyum sendiri di bab tengah.", 31],
    ["Fikri", "Chemistry kedua tokohnya terasa hidup. Dialognya enak dibaca.", 22],
    ["Ayu", "Bikin baper tapi tetap realistis. Layak dibaca ulang.", 17],
    ["Tegar", "Endingnya hangat, cocok buat dibaca malam hari.", 9]
  ],
  Fantasi: [
    ["Raka", "Dunianya luas dan detailnya bikin betah. Peta di kepalaku sampai penuh.", 34],
    ["Lintang", "Tokoh-tokohnya punya karakter kuat, bukan sekadar pelengkap petualangan.", 25],
    ["Jonas", "Dari bab pertama sudah ketarik. Susah berhenti sebelum tahu kelanjutannya.", 18],
    ["Mei", "Cocok untuk yang suka cerita perjalanan dan persahabatan.", 11]
  ],
  Thriller: [
    ["Arman", "Tegang dari awal sampai akhir. Aku sempat curiga ke orang yang salah.", 40],
    ["Citra", "Petunjuknya tersebar rapi, pas selesai langsung ingin baca ulang dari awal.", 27],
    ["Dimas", "Jangan dibaca sendirian malam-malam. Serius.", 19],
    ["Yuna", "Plot twist-nya masuk akal, bukan sekadar mengejutkan.", 12]
  ],
  Drama: [
    ["Wulan", "Ceritanya dekat dengan kehidupan sehari-hari dan bikin mata berkaca-kaca.", 33],
    ["Hendra", "Pesan tentang keluarga dan perjuangannya sampai banget ke hati.", 24],
    ["Sekar", "Pelan tapi dalam. Setiap bab punya momen yang terasa.", 16],
    ["Ilham", "Layak masuk daftar bacaan wajib, apalagi buat yang sedang butuh semangat.", 10]
  ],
  "Fiksi Ilmiah": [
    ["Kevin", "Idenya besar tapi tetap mudah diikuti. Bikin mikir soal masa depan.", 35],
    ["Nirmala", "Latar dan sainsnya menarik, tokohnya tetap terasa manusiawi.", 23],
    ["Obi", "Cocok buat yang suka cerita luar angkasa dan teka-teki teknologi.", 15],
    ["Rani", "Beberapa bagian bikin terdiam lama. Bagus untuk didiskusikan.", 8]
  ],
  _umum: [
    ["Putri", "Ceritanya enak diikuti dan bikin penasaran sampai akhir.", 20],
    ["Andre", "Gaya bahasanya nyaman dibaca. Aku rekomendasikan.", 13],
    ["Sinta", "Layak dicoba, apalagi buat yang baru mulai membaca novel.", 7]
  ]
};
function komContoh(n) {
  const pool = KOM_CONTOH[n.genre] || KOM_CONTOH._umum;
  const h = hashId(n.id);
  const jml = n.pribadi ? pool.length : Math.min(3, pool.length);
  const mulai = h % pool.length;
  const hasil = [];
  for (let i = 0; i < jml; i++) hasil.push(pool[(mulai + i) % pool.length]);
  return hasil;
}
function renderKomentarNovel() {
  const box = $("#dKomentar");
  if (!box || !detailId) return;
  const n = byId(detailId);
  if (!n) return;
  const key = detailId + ":novel";
  const list = store.get(KOM, {})[key] || [];
  const contoh = komContoh(n);
  const tgl = (w) => new Date(w).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
  box.innerHTML =
    `<h3>Komentar pembaca <span>${list.length + contoh.length}</span></h3>` +
    (SESI
      ? `<form class="kform" id="dkForm"><textarea id="dkTeks" maxlength="500" rows="3" placeholder="Tulis komentar tentang “${esc(n.judul)}” sebagai ${esc(profilData().nama)}…" required></textarea>` +
        `<button class="btn btn--maroon" type="submit">Kirim</button></form>`
      : `<div class="kform kform--kunci"><p>Masuk ke akunmu untuk menulis komentar.</p><button class="btn btn--maroon" type="button" id="dkMasuk">Masuk / Daftar</button></div>`) +
    `<ul class="klist">` +
    list.map((c, i) => `<li class="kitem" data-i="${i}"><div class="khead"><b>${esc(c.n)}${premiumUser(c.u) ? lencanaHtml() : ""}</b><time>${tgl(c.w)}</time></div><p>${esc(c.t)}</p><div class="kact"><button type="button" data-a="suka" class="${c.lk ? "on" : ""}">${ik("hati", 14, c.lk)} ${c.l || 0}</button>${SESI && c.u === SESI.u ? `<button type="button" data-a="hapus">Hapus</button>` : ""}</div></li>`).join("") +
    contoh.map(([nama, teks, suka]) => `<li class="kitem kitem--contoh"><div class="khead"><b>${esc(nama)}</b><span class="kbadge">Contoh</span></div><p>${esc(teks)}</p><div class="kact"><span class="klike">${ik("hati", 14, true)} ${suka}</span></div></li>`).join("") +
    `</ul><p class="kcatatan">Komentar bertanda “Contoh” adalah data contoh untuk tampilan. Komentarmu tersimpan di perangkat ini.</p>`;
  hiasKomentar(box, key);
  if ($("#dkMasuk")) $("#dkMasuk").onclick = () => bukaProfil();
  if ($("#dkForm")) $("#dkForm").onsubmit = (e) => {
    e.preventDefault();
    if (!wajibMasuk("berkomentar")) return;
    const t = $("#dkTeks").value.trim();
    if (!t) return;
    const a = store.get(KOM, {});
    (a[key] = a[key] || []).unshift({ n: profilData().nama, t, w: Date.now(), l: 0, lk: false, u: SESI.u, sp: spoilerCentang(e.target) });
    store.set(KOM, a);
    renderKomentarNovel();
    renderStats();
  };
  box.onclick = (e) => {
    const btn = e.target.closest("button[data-a]");
    if (!btn) return;
    if (!wajibMasuk("berinteraksi dengan komentar")) return;
    const li = btn.closest(".kitem");
    if (!li || li.dataset.i == null) return;
    const i = +li.dataset.i;
    const a = store.get(KOM, {});
    const c = (a[key] || [])[i];
    if (!c) return;
    if (btn.dataset.a === "hapus") { if (c.u && c.u !== SESI.u) return; a[key].splice(i, 1); }
    else { c.lk = !c.lk; c.l = Math.max(0, (c.l || 0) + (c.lk ? 1 : -1)); }
    store.set(KOM, a);
    renderKomentarNovel();
    renderStats();
  };
}

renderPustaka();

/* ---------- Daftar bab, pengaturan baca, Top 10, navigasi bawah ---------- */
rs.lh = store.get("lembaran-lh", 1.85);
rs.w = store.get("lembaran-w", 680);
const panelBaca = $("#rPanel"), tocBaca = $("#rToc");
$("#rJarak").addEventListener("input", (e) => { rs.lh = +e.target.value; store.set("lembaran-lh", rs.lh); terapkanBaca(); });
$("#rLebar").addEventListener("input", (e) => { rs.w = +e.target.value; store.set("lembaran-w", rs.w); terapkanBaca(); });
$("#rAtur").addEventListener("click", () => {
  panelBaca.hidden = !panelBaca.hidden;
  tocBaca.hidden = true;
  $("#rAtur").setAttribute("aria-expanded", String(!panelBaca.hidden));
});
function renderToc() {
  const n = byId(rs.id);
  $("#rTocList").innerHTML = n.bab.map((b, i) =>
    `<li><button type="button" data-i="${i}" class="${i === rs.bab ? "on" : ""}"><span>${i + 1}</span>${esc(b.judul)}${infoAkses(rs.id, i) ? `<small class="tocawal">${adaPremium() ? "Akses awal" : "Terkunci"}</small>` : ""}</button></li>`).join("");
}
$("#rDaftar").addEventListener("click", () => { renderToc(); tocBaca.hidden = false; panelBaca.hidden = true; });
$("#rTocTutup").addEventListener("click", () => { tocBaca.hidden = true; });
$("#rTocList").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-i]");
  if (!b) return;
  rs.bab = +b.dataset.i;
  tampilBab(false);
  tocBaca.hidden = true;
});
rd.addEventListener("click", (e) => {
  if (!e.target.closest("#rPanel,#rAtur,#rToc,#rDaftar")) { panelBaca.hidden = true; tocBaca.hidden = true; }
});
$("#rTutup").addEventListener("click", () => { panelBaca.hidden = true; tocBaca.hidden = true; });
function renderTop10() {
  const ol = $("#top10List");
  [...NOVEL].sort((a, b) => (b.rating - a.rating) || (pembaca(b.id) - pembaca(a.id))).slice(0, 10).forEach((n, i) => {
    const li = document.createElement("li");
    li.innerHTML = `<span class="top__n" aria-hidden="true">${i + 1}</span>`;
    li.append(cardEl(n));
    ol.append(li);
  });
}
/* ---------- Navigasi halaman: tiap menu atas membuka halamannya sendiri ---------- */
const HALAMAN = ["beranda", "rekomendasi", "perpustakaan", "genre", "pribadi"];
let halAktif = null;
function pindahHalaman(nama, pushRiwayat = true) {
  if (!HALAMAN.includes(nama)) nama = "beranda";
  if (nama !== halAktif) {
    document.querySelectorAll("main [data-page]").forEach((s) => s.classList.toggle("aktif", s.dataset.page === nama));
    halAktif = nama;
    // slide otomatis hanya jalan saat beranda terlihat
    if (nama === "beranda") mulaiSlide(); else clearInterval(heroTimer);
    document.querySelectorAll(".nav a, .bottomnav a").forEach((x) => x.removeAttribute("aria-current"));
    document.querySelectorAll(`.nav a[href="#${nama}"]`).forEach((x) => x.setAttribute("aria-current", "page"));
    const bn = document.querySelector(`.bottomnav a[href="#${nama}"]`);
    if (bn) bn.setAttribute("aria-current", "page");
  }
  if (pushRiwayat && location.hash !== "#" + nama) history.pushState(null, "", "#" + nama);
  window.scrollTo({ top: 0, behavior: "instant" });
}
document.addEventListener("click", (e) => {
  const a = e.target.closest && e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute("href").slice(1);
  if (!HALAMAN.includes(id)) return;
  e.preventDefault();
  pindahHalaman(id);
});
window.addEventListener("popstate", () => {
  const id = location.hash.slice(1);
  if (HALAMAN.includes(id)) pindahHalaman(id, false);
});

/* ---------- Rating, ulasan, bagikan, toast ---------- */
let toastT = null;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  try { if (!t.matches(":popover-open")) t.showPopover(); } catch (e) {}
  clearTimeout(toastT);
  toastT = setTimeout(() => { try { t.hidePopover(); } catch (e) {} }, 2200);
}

/* ---------- Dialog konfirmasi & input (pengganti confirm / prompt bawaan browser) ---------- */
const IK_DLG = {
  bahaya: '<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v5M14 11v5"/>',
  awas: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>',
  tanya: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  tulis: '<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>'
};
function dialogKisova(o) {
  return new Promise((selesai) => {
    const adaInput = !!o.input, bahaya = !!o.bahaya;
    if (typeof HTMLDialogElement === "undefined" || typeof HTMLDialogElement.prototype.showModal !== "function") {
      selesai(adaInput ? prompt(o.pesan || o.judul, (o.input && o.input.nilai) || "") : confirm(o.pesan || o.judul));
      return;
    }
    const d = el("dialog", "kdlg");
    d.setAttribute("aria-labelledby", "kdlgJudul");
    d.setAttribute("aria-describedby", "kdlgIsi");
    const box = el("form", "kdlg__box" + (bahaya ? " kdlg__box--bahaya" : ""));
    box.noValidate = true;
    box.innerHTML = `<div class="kdlg__ikon" aria-hidden="true"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IK_DLG[o.ikon || (bahaya ? "bahaya" : "tanya")]}</svg></div><h2 id="kdlgJudul"></h2><div class="kdlg__isi" id="kdlgIsi"></div>`;
    box.querySelector("h2").textContent = o.judul || "";
    const isi = box.querySelector("#kdlgIsi");
    String(o.pesan || "").split("\n\n").forEach((t) => { const p = el("p"); p.textContent = t; isi.append(p); });

    let inp = null;
    if (adaInput) {
      inp = el("input", "kdlg__inp");
      inp.type = "text";
      inp.autocomplete = "off";
      inp.placeholder = o.input.placeholder || "";
      if (o.input.maks) inp.maxLength = o.input.maks;
      inp.value = o.input.nilai || "";
      inp.readOnly = !!o.input.baca;
      inp.setAttribute("aria-label", o.judul || "Isian");
      box.append(inp);
    }

    let hasil = adaInput ? null : false;
    const tutup = (v) => { hasil = v; d.close(); };
    const aksi = el("div", "kdlg__aksi");
    if (!o.tanpaBatal) {
      const b = el("button", "btn btn--ghost-d");
      b.type = "button";
      b.textContent = o.batal || "Batal";
      b.addEventListener("click", () => tutup(adaInput ? null : false));
      aksi.append(b);
    }
    const ya = el("button", "btn " + (bahaya ? "btn--bahaya" : "btn--maroon"));
    ya.type = "submit";
    ya.textContent = o.ya || "Oke";
    aksi.append(ya);
    box.append(aksi);
    box.addEventListener("submit", (e) => { e.preventDefault(); tutup(adaInput && !o.input.baca ? inp.value : true); });

    d.append(box);
    d.addEventListener("mousedown", (e) => { if (e.target === d) tutup(adaInput ? null : false); });
    d.addEventListener("keydown", (e) => e.stopPropagation());
    d.addEventListener("close", () => { d.remove(); selesai(hasil); });
    document.body.append(d);
    d.showModal();
    if (inp) { inp.focus(); if (inp.readOnly) inp.select(); }
    else if (!bahaya) ya.focus();
  });
}
const konfirmasi = (o) => dialogKisova(o);
const tanyaTeks = (o) => dialogKisova(o);
function renderBintang() {
  const r = store.get("kisova-rating", {})[detailId] || { s: 0, t: "" };
  $("#dBintang").innerHTML = [1, 2, 3, 4, 5].map((i) =>
    `<button type="button" role="radio" aria-checked="${r.s === i}" aria-label="${i} bintang" data-s="${i}" class="${i <= r.s ? "on" : ""}">${ikBintang(28)}</button>`).join("");
  $("#dUlasan").value = r.t || "";
  $("#dUlasanInfo").textContent = r.s ? `Ratingmu: ${r.s} dari 5` : "Belum ada ratingmu";
  // Tamu: rating & ulasan terkunci sampai masuk
  const tamu = !SESI;
  $("#dUlasan").readOnly = tamu;
  $("#dUlasan").placeholder = tamu ? "Masuk untuk menulis ulasan…" : "Tulis ulasan singkat (opsional)…";
  $("#dBintang").classList.toggle("terkunci", tamu);
  $("#dUlasanSimpan").classList.toggle("terkunci", tamu);
  if (tamu) $("#dUlasanInfo").textContent = "Masuk untuk memberi rating & ulasan";
}
$("#dUlasan").addEventListener("click", () => { if (!SESI) wajibMasuk("menulis ulasan"); });
function simpanRating(patch) {
  const a = store.get("kisova-rating", {});
  a[detailId] = Object.assign({ s: 0, t: "" }, a[detailId], patch);
  store.set("kisova-rating", a);
  renderBintang();
  const n = byId(detailId);
  document.querySelectorAll(`.card[data-id="${detailId}"]`).forEach((c) => {
    const r = c.querySelector(".rate");
    if (r) r.innerHTML = `${ikBintang(13)} ${rt(n)}` + ratingmu(detailId);
  });
}
$("#dBintang").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-s]");
  if (!b) return;
  if (!wajibMasuk("memberi rating")) return;
  const cur = (store.get("kisova-rating", {})[detailId] || {}).s || 0;
  simpanRating({ s: +b.dataset.s === cur ? 0 : +b.dataset.s });
});
$("#dUlasanSimpan").addEventListener("click", () => {
  if (!wajibMasuk("menulis ulasan")) return;
  simpanRating({ t: $("#dUlasan").value.trim() });
  toast("Ulasan tersimpan");
});
$("#dBagikan").addEventListener("click", async () => {
  const n = byId(detailId);
  const url = location.href.split("#")[0] + "#" + n.id;
  try {
    if (navigator.share) await navigator.share({ title: n.judul, text: `${n.judul} oleh ${n.penulis}, baca di Kisova`, url });
    else { await navigator.clipboard.writeText(url); toast("Tautan disalin"); }
  } catch (e) { /* dibatalkan */ }
});

/* ---------- Statistik baca & layar pembuka ---------- */
let dibacaCache = null;
function tandaiBaca(k) {
  if (!dibacaCache) dibacaCache = new Set(Object.keys(store.get("kisova-dibaca", {})));
  if (dibacaCache.has(k)) return;
  dibacaCache.add(k);
  const a = store.get("kisova-dibaca", {});
  a[k] = 1;
  store.set("kisova-dibaca", a);
}
const hariStr = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
function catatHari() {
  const l = store.get("kisova-hari", []);
  const t = hariStr(new Date());
  if (!l.includes(t)) { l.push(t); store.set("kisova-hari", l.slice(-120)); }
}
function hitungStreak() {
  const set = new Set(store.get("kisova-hari", []));
  const d = new Date();
  if (!set.has(hariStr(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (set.has(hariStr(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
/* ---------- Target baca harian ---------- */
const TARGET_OPSI = [5, 10, 15, 20, 30, 60];
let aktifTerakhir = Date.now();
function targetMenit() { const t = +store.get("kisova-target", 10); return TARGET_OPSI.includes(t) ? t : 10; }
function detikHari() { return +(store.get("kisova-waktu", {})[hariStr(new Date())] || 0); }
function tambahDetik(d) {
  const w = store.get("kisova-waktu", {}), k = hariStr(new Date());
  const sebelum = w[k] || 0;
  w[k] = sebelum + d;
  const urut = Object.keys(w).sort();
  urut.slice(0, Math.max(0, urut.length - 60)).forEach((x) => delete w[x]);
  store.set("kisova-waktu", w);
  if (sebelum < targetMenit() * 60 && w[k] >= targetMenit() * 60) toast("Target baca hari ini tercapai!");
}
function kartuTargetHtml() {
  const tg = targetMenit(), det = detikHari(), mnt = Math.floor(det / 60);
  const pct = Math.min(100, Math.round((det / (tg * 60)) * 100));
  return `<button type="button" class="stat stat--target" data-target aria-label="Target baca harian: ${mnt} dari ${tg} menit. Tekan untuk mengubah target">` +
    `<svg class="ring" viewBox="0 0 36 36" width="52" height="52" aria-hidden="true"><circle cx="18" cy="18" r="15.9" fill="none" stroke="currentColor" stroke-opacity=".15" stroke-width="3.2"/>` +
    `<circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--gold)" stroke-width="3.2" stroke-linecap="round" pathLength="100" stroke-dasharray="${pct} 100" transform="rotate(-90 18 18)"/></svg>` +
    `<span class="stat__t"><b>${mnt}<small> / ${tg} menit</small></b><span>${pct >= 100 ? "Target hari ini tercapai " + ik("cek", 14) : "Target baca hari ini · ketuk untuk ubah"}</span></span></button>`;
}
function segarStatsTarget() {
  $("#stats").innerHTML = statsHtml(false);
  $("#pStats").innerHTML = statsHtml(true);
}
document.addEventListener("click", (e) => {
  if (!e.target.closest("[data-target]")) return;
  if (!wajibMasuk("mengatur target baca")) return;
  store.set("kisova-target", TARGET_OPSI[(TARGET_OPSI.indexOf(targetMenit()) + 1) % TARGET_OPSI.length]);
  segarStatsTarget();
  toast("Target baca: " + targetMenit() + " menit per hari");
});
["scroll", "pointerdown", "keydown", "touchstart"].forEach((ev) =>
  rd.addEventListener(ev, () => { aktifTerakhir = Date.now(); }, { passive: true, capture: true }));
setInterval(() => {
  if (rd.hidden || document.hidden) return;
  if (Date.now() - aktifTerakhir > 60000) return; // diam lebih dari 1 menit tidak dihitung
  tambahDetik(5);
}, 5000);
function statsHtml(penuh) {
  const dibaca = Object.keys(store.get("kisova-dibaca", {})).length;
  const prog = store.get("lembaran-progres", {});
  const mulai = Object.keys(prog).filter((k) => k !== "_terakhir" && (prog[k].bab > 0 || prog[k].pct > 0)).length;
  const kom = Object.values(store.get(KOM, {})).reduce((a, l) => a + l.length, 0);
  const d = [[ik("buku", 22), dibaca, "Bab dibaca"], [ik("api", 22), hitungStreak(), "Hari beruntun"], [ik("kilau", 22), mulai, "Novel dimulai"], [ik("komen", 22), kom, "Komentar"]];
  if (penuh) {
    d.push([ik("mata", 22), Object.values(store.get("kisova-baca", {})).reduce((a, b) => a + b, 0), "Kali membuka"]);
    d.push([ik("bintang", 22), Object.values(store.get("kisova-rating", {})).filter((r) => r.s > 0).length, "Rating diberikan"]);
  }
  return kartuTargetHtml() + d.map(([i, v, l]) => `<div class="stat"><span class="stat__i" aria-hidden="true">${i}</span><b>${v}</b><span>${l}</span></div>`).join("");
}
function renderStats() { $("#stats").innerHTML = statsHtml(false); }
function tutupSplash() {
  const s = $("#splash");
  if (!s) return;
  s.classList.add("hide");
  try { sessionStorage.setItem("ks", "1"); } catch (e) {}
  setTimeout(() => s.remove(), 600);
}
window.addEventListener("load", () => setTimeout(tutupSplash, 700));
setTimeout(tutupSplash, 3000);

/* ---------- Profil & riwayat baca ---------- */
const GRAD = [["#ff3d9a", "#8b5cff"], ["#8b5cff", "#22d3ee"], ["#e3b567", "#ff3d9a"], ["#22d3ee", "#2f5d50"], ["#5e1a3b", "#d9718f"]];
const gradCss = (i) => `linear-gradient(135deg,${GRAD[i % GRAD.length][0]},${GRAD[i % GRAD.length][1]})`;
const tglJam = (w) => new Date(w).toLocaleString("id-ID", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
(function () { const p = store.get("kisova-profil", {}); if (!p.sejak) { p.sejak = Date.now(); store.set("kisova-profil", p); } })();
function profilData() {
  const p = store.get("kisova-profil", {});
  return { nama: p.nama || store.get("kisova-nama", "") || "Pembaca Kisova", bio: p.bio || "", warna: p.warna || 0, sejak: p.sejak || Date.now() };
}
function simpanProfil(patch) {
  store.set("kisova-profil", Object.assign(store.get("kisova-profil", {}), patch));
  if (patch.nama) store.set("kisova-nama", patch.nama);
  renderProfil();
}
function catatBaca(id) {
  const a = store.get("kisova-baca", {});
  if (!a[id]) { const v = store.get("kisova-views", {}); v[id] = (v[id] || 0) + 1; store.set("kisova-views", v); }
  a[id] = (a[id] || 0) + 1;
  store.set("kisova-baca", a);
}
function catatRiwayat(id, bab) {
  const l = store.get("kisova-riwayat", []).filter((r) => r.id !== id);
  l.unshift({ id, bab, w: Date.now() });
  store.set("kisova-riwayat", l.slice(0, 40));
}
function renderProfil() {
  const p = profilData();
  const ini = (p.nama.trim()[0] || "K").toUpperCase();
  [$("#pAvatar"), $("#avatarMini")].forEach((a) => { a.textContent = ini; a.style.background = gradCss(p.warna); });
  $("#pNama").innerHTML = esc(p.nama) + (adaPremium() ? lencanaHtml() : "");
  $("#pPaket").textContent = adaPremium() ? "Kelola Premium" : "Coba Premium";
  $("#profilBtn").classList.toggle("premium", adaPremium());
  $("#pBio").textContent = p.bio || "Belum ada bio. Buka “Ubah profil” untuk menulis.";
  if (!SESI) $("#avatarMini").innerHTML = ik("pengguna", 18);
  $("#pSejak").textContent = (SESI ? "@" + SESI.u + " · " : "") + "Bergabung sejak " + new Date(p.sejak).toLocaleDateString("id-ID", { month: "long", year: "numeric" }) + (adalahPenulis() ? " · Penulis “Sebelum Kamu”" : "");
  $("#pStats").innerHTML = statsHtml(true);
}
let pTab = "riwayat";
function itemRiwayat(n, baris, klik) {
  const b = el("button", "rw");
  b.type = "button";
  const c = el("div", "rw__c");
  c.append(coverEl(n));
  const t = el("div", "rw__t", baris);
  b.append(c, t);
  b.addEventListener("click", klik);
  return b;
}
function renderPTab() {
  document.querySelectorAll("#profil .ptabs .tab").forEach((t) => t.setAttribute("aria-selected", String(t.dataset.t === pTab)));
  const box = $("#pIsi");
  box.innerHTML = "";
  if (pTab === "notif") { renderTabNotif(box); return; }
  if (pTab === "ikuti") { renderTabIkuti(box); return; }
  if (pTab === "tanda") { renderTabTanda(box); return; }
  if (pTab === "cadangan") { renderTabCadangan(box); return; }
  if (pTab === "riwayat") {
    const l = store.get("kisova-riwayat", []).filter((r) => byId(r.id));
    if (!l.length) { box.append(el("p", "empty", "Belum ada riwayat baca. Mulai membaca novel mana pun, nanti muncul di sini.")); return; }
    l.forEach((r) => {
      const n = byId(r.id), p = progresTersimpan(r.id);
      const pers = Math.round(Math.min(1, (p.bab + p.pct) / n.bab.length) * 100);
      box.append(itemRiwayat(n,
        `<b>${esc(n.judul)}</b><span>Bab ${r.bab + 1} dari ${n.bab.length} · ${tglJam(r.w)}</span><div class="rw__bar"><i style="width:${pers}%"></i></div>`,
        () => { $("#profil").close(); bukaBaca(r.id, r.bab); }));
    });
    const h = el("button", "btn btn--ghost-d", "Hapus riwayat");
    h.type = "button";
    h.addEventListener("click", () => { store.set("kisova-riwayat", []); renderPTab(); toast("Riwayat dihapus"); });
    box.append(h);
  } else if (pTab === "ulasan") {
    const r = store.get("kisova-rating", {});
    const ids = Object.keys(r).filter((id) => byId(id) && (r[id].s > 0 || r[id].t));
    if (!ids.length) { box.append(el("p", "empty", "Kamu belum memberi rating atau ulasan. Buka detail novel untuk menulisnya.")); return; }
    ids.forEach((id) => {
      const n = byId(id), x = r[id];
      box.append(itemRiwayat(n,
        `<b>${esc(n.judul)}</b><span class="stars-s">${ikBintang(13).repeat(x.s)}${ik("bintang", 13).repeat(5 - x.s)}</span>${x.t ? `<span>${esc(x.t)}</span>` : ""}`,
        () => { $("#profil").close(); bukaDetail(id); }));
    });
  } else {
    const p = profilData();
    let wp = p.warna;
    const f = el("div", "pform", `<label>Nama<input id="pfNama" maxlength="24" value="${esc(p.nama)}"></label>
      <label>Bio<textarea id="pfBio" rows="3" maxlength="160" placeholder="Ceritakan sedikit tentang dirimu…">${esc(p.bio)}</textarea></label>
      <div>Warna avatar<div class="swatches" id="pfWarna"></div></div>
      <button class="btn btn--maroon" id="pfSimpan" type="button">Simpan profil</button>`);
    box.append(f);
    const gambar = () => { $("#pfWarna").innerHTML = GRAD.map((g, i) => `<button type="button" data-i="${i}" aria-label="Warna ${i + 1}" aria-pressed="${i === wp}" style="background:${gradCss(i)}"></button>`).join(""); };
    gambar();
    $("#pfWarna").addEventListener("click", (e) => { const b = e.target.closest("button[data-i]"); if (b) { wp = +b.dataset.i; gambar(); } });
    $("#pfSimpan").addEventListener("click", () => {
      simpanProfil({ nama: $("#pfNama").value.trim() || "Pembaca Kisova", bio: $("#pfBio").value.trim(), warna: wp });
      toast("Profil disimpan");
      pTab = "riwayat";
      renderPTab();
    });
  }
}
function bukaProfil(tab) {
  pTab = tab || "riwayat";
  $("#pAuth").hidden = !!SESI;
  $("#pAkun").hidden = !SESI;
  if (SESI) { renderProfil(); renderPTab(); } else renderAuth();
  const d = $("#profil");
  if (typeof d.showModal === "function") d.showModal(); else d.setAttribute("open", "");
  document.body.classList.add("lock");
}
$("#pTutup").addEventListener("click", () => $("#profil").close());
$("#profil").addEventListener("click", (e) => { if (e.target === $("#profil")) $("#profil").close(); });
$("#profil").addEventListener("close", () => { if ($("#reader").hidden) document.body.classList.remove("lock"); });
$("#profilBtn").addEventListener("click", () => bukaProfil());
$("#navProfil").addEventListener("click", (e) => { e.preventDefault(); bukaProfil(); });
document.querySelectorAll("#profil .ptabs .tab").forEach((t) => t.addEventListener("click", () => { pTab = t.dataset.t; renderPTab(); }));

/* ---------- Halaman paket: Tamu, Gratis, Premium ---------- */
function renderPaket() {
  const prem = adaPremium(), masuk = !!SESI;
  const li = (t, x) => `<li${x ? ' class="x"' : ""}>${t}</li>`;
  const tamu = `<article class="pkt${!masuk ? " pkt--aktif" : ""}"><h3 class="pkt__h">Tamu</h3><p class="pkt__harga">Rp 0 <small>tanpa akun</small></p><ul>` +
    li("Membaca semua cerita") + li("Mengatur huruf, ukuran, dan tema dasar") +
    li("Komentar, rating, dan ulasan", 1) + li("Perpustakaan, vote, dan ikuti penulis", 1) + li("Menulis cerita", 1) + `</ul>` +
    (masuk ? `<button class="btn btn--ghost-d" type="button" disabled>Paket dasar</button>` : `<button class="btn btn--ghost-d" type="button" data-aksi="masuk" disabled>Paketmu sekarang</button>`) + `</article>`;
  const gratis = `<article class="pkt${masuk && !prem ? " pkt--aktif" : ""}"><h3 class="pkt__h">Akun Gratis</h3><p class="pkt__harga">Rp 0 <small>selamanya</small></p><ul>` +
    li("Komentar, rating, ulasan, vote, dan ikuti penulis") + li("Menulis cerita dan membuat daftar bacaan") +
    li("Maksimal " + BATAS_GRATIS.daftar + " daftar bacaan", 1) + li("Maksimal " + BATAS_GRATIS.tanda + " penanda", 1) + li("3 tema dan 6 huruf dasar", 1) + li("Bab terbaru menunggu rilis untuk umum", 1) + li("Mode dengarkan dasar", 1) + `</ul>` +
    (!masuk ? `<button class="btn btn--maroon" type="button" data-aksi="daftar">Daftar gratis</button>` : `<button class="btn btn--ghost-d" type="button" disabled>${prem ? "Paket dasar akun" : "Paketmu sekarang"}</button>`) + `</article>`;
  const pm = `<article class="pkt pkt--pm${prem ? " pkt--aktif" : ""}"><span class="pkt__tag">${prem ? "Paketmu sekarang" : "Terlengkap"}</span><h3 class="pkt__h">Premium</h3><p class="pkt__harga">${rupiah(HARGA_PREMIUM)} <small>/ bulan</small></p><ul>` +
    li("Semua fitur akun gratis") + li("Daftar bacaan tanpa batas") + li("Penanda tanpa batas") + li("Akses awal bab baru sebelum dirilis untuk umum") + li("Mode dengarkan lengkap: pilih suara, kecepatan 0,75–2×, timer tidur, lanjut otomatis") +
    li("3 tema baca eksklusif (Senja, Hutan, Samudra)") + li("4 huruf eksklusif (Lora, Merriweather, Playfair Display, Literata)") + li("Lencana Premium di profil dan komentar") + `</ul>` +
    (prem ? `<button class="btn btn--ghost-d" type="button" data-aksi="henti">Berhenti Premium</button>` : `<button class="btn btn--maroon" type="button" data-aksi="aktif">Aktifkan Premium</button>`) + `</article>`;
  $("#paketIsi").innerHTML = tamu + gratis + pm;
}
function bukaPaket() {
  renderPaket();
  const d = $("#paket");
  if (typeof d.showModal === "function") { if (!d.open) d.showModal(); } else d.setAttribute("open", "");
  document.body.classList.add("lock");
}
function segarPremium() {
  renderPaket();
  $("#profilBtn").classList.toggle("premium", adaPremium());
  if (SESI) renderProfil();
  terapkanBaca();
  if (!$("#dgPanel").hidden) renderDgPanel();
  if (!$("#reader").hidden) tampilBab(false);
}
$("#paketIsi").addEventListener("click", async (e) => {
  const b = e.target.closest("[data-aksi]");
  if (!b || b.disabled) return;
  const a = b.dataset.aksi;
  if (a === "daftar" || a === "masuk") { aMode = a === "daftar" ? "daftar" : "masuk"; $("#paket").close(); bukaProfil(); return; }
  if (a === "aktif") {
    if (!SESI) { $("#paket").close(); toast("Masuk dulu untuk mengaktifkan Premium"); aMode = "masuk"; bukaProfil(); return; }
    $("#paket").close();
    bukaBayar();
  } else if (a === "henti") {
    if (!(await konfirmasi({ judul: "Berhenti dari Premium?", pesan: "Tema dan huruf eksklusif akan terkunci lagi.\n\nDaftar bacaan atau penanda yang melebihi batas tetap tersimpan, tetapi kamu tidak bisa menambah yang baru.", ya: "Ya, berhenti", batal: "Tetap Premium", bahaya: true, ikon: "awas" }))) return;
    store.set("kisova-premium", { aktif: false, sejak: Date.now() });
    toast("Premium dihentikan");
    segarPremium();
  }
});
document.addEventListener("click", (e) => { if (e.target.closest("[data-awal]")) bukaPaket(); });
$("#paketTutup").addEventListener("click", () => $("#paket").close());
$("#paket").addEventListener("click", (e) => { if (e.target === $("#paket")) $("#paket").close(); });
$("#paket").addEventListener("close", kunciBody);

/* ---------- Checkout Premium (simulasi: tidak ada uang sungguhan) ---------- */
const METODE_BAYAR = [
  { id: "qris", nama: "QRIS", ket: "Semua e-wallet dan m-banking", jenis: "qr" },
  { id: "bca", nama: "BCA Virtual Account", ket: "Transfer lewat ATM, m-banking, atau internet banking", jenis: "va", pre: "39358" },
  { id: "bni", nama: "BNI Virtual Account", ket: "Transfer lewat ATM, m-banking, atau internet banking", jenis: "va", pre: "8808" },
  { id: "mandiri", nama: "Mandiri Virtual Account", ket: "Transfer lewat ATM, Livin', atau internet banking", jenis: "va", pre: "88908" },
  { id: "bri", nama: "BRI Virtual Account", ket: "Transfer lewat ATM, BRImo, atau internet banking", jenis: "va", pre: "26215" },
  { id: "gopay", nama: "GoPay", ket: "Setujui pembayaran di aplikasi", jenis: "ew" },
  { id: "dana", nama: "DANA", ket: "Setujui pembayaran di aplikasi", jenis: "ew" },
  { id: "ovo", nama: "OVO", ket: "Setujui pembayaran di aplikasi", jenis: "ew" }
];
const by = { metode: "", tahap: "pilih", va: "", akhir: 0, iv: null, pr: null };
function hentiBayar() { clearInterval(by.iv); clearTimeout(by.pr); by.iv = null; by.pr = null; }
function qrPalsu(seed) {
  const N = 25, g = Array.from({ length: N }, () => Array(N).fill(0));
  let x = hashId(seed) || 1;
  const rnd = () => (x = (x * 1664525 + 1013904223) >>> 0) / 4294967296;
  for (let r = 0; r < N; r++) for (let q = 0; q < N; q++) g[r][q] = rnd() > 0.5 ? 1 : 0;
  const finder = (r0, c0) => {
    for (let r = -1; r <= 7; r++) for (let q = -1; q <= 7; q++) {
      const rr = r0 + r, cc = c0 + q;
      if (rr < 0 || cc < 0 || rr >= N || cc >= N) continue;
      const hitam = r >= 0 && r <= 6 && q >= 0 && q <= 6 && (r === 0 || r === 6 || q === 0 || q === 6 || (r >= 2 && r <= 4 && q >= 2 && q <= 4));
      g[rr][cc] = hitam ? 1 : 0;
    }
  };
  finder(0, 0); finder(0, N - 7); finder(N - 7, 0);
  let d = "";
  for (let r = 0; r < N; r++) for (let q = 0; q < N; q++) if (g[r][q]) d += `<rect x="${q}" y="${r}" width="1" height="1"/>`;
  return `<svg class="bayar__qr" viewBox="-1 -1 ${N + 2} ${N + 2}" role="img" aria-label="Kode QR pembayaran" shape-rendering="crispEdges" fill="#111">${d}</svg>`;
}
function bukaBayar() {
  hentiBayar();
  by.metode = ""; by.tahap = "pilih";
  renderBayar();
  const d = $("#bayar");
  if (typeof d.showModal === "function") { if (!d.open) d.showModal(); } else d.setAttribute("open", "");
  document.body.classList.add("lock");
}
function ringkasBayar() {
  return `<div class="bayar__ringkas"><div class="bayar__baris"><span>Kisova Premium · 1 bulan</span><span>${rupiah(HARGA_PREMIUM)}</span></div><div class="bayar__baris"><span>Biaya layanan</span><span>${rupiah(BIAYA_LAYANAN)}</span></div><div class="bayar__baris bayar__total"><span>Total bayar</span><span>${rupiah(TOTAL_BAYAR)}</span></div></div>`;
}
function tickBayar() {
  const sisa = Math.max(0, by.akhir - Date.now());
  if (sisa <= 0) { hentiBayar(); by.tahap = "habis"; renderBayar(); return; }
  const m = Math.floor(sisa / 60000), dt = Math.floor((sisa % 60000) / 1000);
  const e = $("#bayarSisa"); if (e) e.textContent = String(m).padStart(2, "0") + ":" + String(dt).padStart(2, "0");
}
function renderBayar() {
  const box = $("#bayarIsi"), m = METODE_BAYAR.find((x) => x.id === by.metode);
  const catatan = "";
  if (by.tahap === "pilih") {
    box.innerHTML = ringkasBayar() + `<h3 class="bayar__h">Pilih metode pembayaran</h3><div class="bayar__list">` +
      METODE_BAYAR.map((x) => `<button type="button" class="bm" data-bm="${x.id}" aria-pressed="${x.id === by.metode}"><span><b>${esc(x.nama)}</b><small>${esc(x.ket)}</small></span></button>`).join("") + `</div>` +
      `<div class="bayar__act"><button class="btn btn--maroon" type="button" data-by="lanjut"${by.metode ? "" : " disabled"}>Bayar ${rupiah(TOTAL_BAYAR)}</button><button class="btn btn--ghost-d" type="button" data-by="batal">Batalkan</button></div>` + catatan;
  } else if (by.tahap === "tunggu") {
    const instr = m.jenis === "qr"
      ? `<p>Buka aplikasi e-wallet atau m-banking, lalu pindai kode QR ini.</p>${qrPalsu("qris-" + by.akhir)}`
      : m.jenis === "va"
        ? `<p>Transfer tepat <b>${rupiah(TOTAL_BAYAR)}</b> ke nomor Virtual Account ${esc(m.nama.split(" ")[0])}:</p><p class="bayar__va">${by.va}</p>`
        : `<p>Permintaan pembayaran dikirim ke aplikasi <b>${esc(m.nama)}</b>. Buka aplikasinya dan setujui pembayaran sebesar <b>${rupiah(TOTAL_BAYAR)}</b>.</p>`;
    box.innerHTML = `<h3 class="bayar__h">Selesaikan pembayaran · ${esc(m.nama)}</h3>${instr}` +
      `<p class="bayar__timer">Bayar sebelum <span class="bayar__sisa" id="bayarSisa">15:00</span></p>` +
      (LINK_PEMBAYARAN ? `<p><a class="btn btn--ghost-d" href="${esc(LINK_PEMBAYARAN)}" target="_blank" rel="noopener">Buka halaman pembayaran</a></p>` : "") +
      `<div class="bayar__act"><button class="btn btn--maroon" type="button" data-by="sudah">Saya sudah bayar</button><button class="btn btn--ghost-d" type="button" data-by="ganti">Ganti metode</button></div>` + catatan;
    tickBayar();
  } else if (by.tahap === "proses") {
    box.innerHTML = `<div class="bayar__ok"><div class="bayar__spin" aria-hidden="true"></div><h3 class="bayar__h">Memeriksa pembayaran…</h3><p>Mohon tunggu sebentar.</p></div>`;
  } else if (by.tahap === "sukses") {
    box.innerHTML = `<div class="bayar__ok"><div class="bayar__cek" aria-hidden="true">✓</div><h3 class="bayar__h">Pembayaran berhasil</h3><p>Kisova Premium aktif. Akses awal bab, mode dengarkan lengkap, tema eksklusif, dan lencana sudah terbuka.</p><div class="bayar__act"><button class="btn btn--maroon" type="button" data-by="selesai">Mulai menikmati</button></div></div>`;
  } else {
    box.innerHTML = `<div class="bayar__ok"><h3 class="bayar__h">Waktu pembayaran habis</h3><p>Pembayaran belum diterima dalam 15 menit. Buat pembayaran baru untuk melanjutkan.</p><div class="bayar__act"><button class="btn btn--maroon" type="button" data-by="baru">Buat pembayaran baru</button><button class="btn btn--ghost-d" type="button" data-by="batal">Tutup</button></div></div>`;
  }
}
$("#bayarIsi").addEventListener("click", (e) => {
  const pm = e.target.closest("[data-bm]");
  if (pm) { by.metode = pm.dataset.bm; renderBayar(); return; }
  const b = e.target.closest("[data-by]");
  if (!b || b.disabled) return;
  const a = b.dataset.by, m = METODE_BAYAR.find((x) => x.id === by.metode);
  if (a === "lanjut" && m) {
    by.va = m.jenis === "va" ? (m.pre + String(Math.floor(Math.random() * 1e11)).padStart(11, "0")).replace(/(\d{4})(?=\d)/g, "$1 ") : "";
    by.akhir = Date.now() + 15 * 60 * 1000;
    by.tahap = "tunggu"; renderBayar();
    by.iv = setInterval(tickBayar, 1000);
  } else if (a === "ganti" || a === "baru") { hentiBayar(); by.tahap = "pilih"; renderBayar(); }
  else if (a === "sudah") {
    hentiBayar(); by.tahap = "proses"; renderBayar();
    by.pr = setTimeout(() => {
      if (!SESI) return;
      store.set("kisova-premium", { aktif: true, sejak: Date.now(), metode: m ? m.nama : "", nominal: TOTAL_BAYAR });
      by.tahap = "sukses"; renderBayar();
      segarPremium();
      toast("Pembayaran berhasil. Premium aktif!");
    }, 1800);
  } else if (a === "selesai" || a === "batal") $("#bayar").close();
});
$("#bayarTutup").addEventListener("click", () => $("#bayar").close());
$("#bayar").addEventListener("click", (e) => { if (e.target === $("#bayar")) $("#bayar").close(); });
$("#bayar").addEventListener("close", () => { hentiBayar(); kunciBody(); });
$("#premiumBtn").addEventListener("click", bukaPaket);
$("#pPaket").addEventListener("click", () => { $("#profil").close(); bukaPaket(); });
$("#profilBtn").classList.toggle("premium", adaPremium());

/* ---------- Pembaca (angka contoh) & akun ---------- */
/* CATATAN: angka pembaca awal adalah DATA CONTOH untuk tampilan.
   Pembaca sungguhan baru bisa dihitung jika situs memakai server/database. */
function hashId(s) { return [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7); }
function pembaca(id) {
  const n = byId(id);
  const base = n.userMade ? 0 : n.pribadi ? 128400 : 8000 + ((hashId(id) * 37) % 90000);
  return base + (store.get("kisova-views", {})[id] || 0);
}
function fmtRb(v) {
  const f = (x, t) => (Math.round(x * 10) / 10).toString().replace(".", ",") + t;
  return v >= 1e6 ? f(v / 1e6, " jt") : v >= 1000 ? f(v / 1000, " rb") : String(v);
}
function eyeHtml() {
  return '<svg class="eye__i" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
}
async function sha(t) {
  try {
    const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t));
    return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
  } catch (e) { return btoa(unescape(encodeURIComponent(t))); }
}
let aMode = "masuk";
function renderAuth() {
  document.querySelectorAll("#pAuth .atabs .tab").forEach((t) => t.setAttribute("aria-selected", String(t.dataset.m === aMode)));
  $("#pAuth .auth__h").textContent = aMode === "masuk" ? "Masuk ke Kisova" : "Buat akun Kisova";
  $("#authForm").innerHTML =
    (aMode === "daftar" ? `<label>Nama tampilan<input id="afNama" maxlength="24" autocomplete="name"></label>` : "") +
    `<label>Username<input id="afUser" maxlength="20" autocomplete="username" placeholder="huruf kecil, angka, _"></label>` +
    `<label>Kata sandi<input id="afPass" type="password" autocomplete="${aMode === "masuk" ? "current-password" : "new-password"}" placeholder="minimal 6 karakter"></label>` +
    `<p class="auth__err" id="authErr" role="alert"></p>` +
    `<button class="btn btn--maroon" id="afKirim" type="button">${aMode === "masuk" ? "Masuk" : "Daftar"}</button>` +
    `<button class="btn btn--ghost-d" id="afTamu" type="button">Lanjut sebagai tamu</button>` +
    `<p class="auth__batas"><b>Batasan mode tamu</b>Sebagai tamu kamu tetap bisa membaca semua cerita, tetapi tidak bisa berkomentar, memberi rating atau ulasan, menyimpan ke perpustakaan, mengikuti penulis, memberi vote, menulis cerita, membuat daftar bacaan, memasang penanda dan sorotan, melaporkan komentar, maupun mengatur target baca. Masuk atau daftar untuk membuka semuanya.</p>` +
    `<p class="auth__cat">Akun ini hanya tersimpan di perangkat ini (demo tanpa server). Data sebagai tamu tidak dipindahkan ke akun.</p>`;
  $("#afKirim").addEventListener("click", kirimAuth);
  $("#afTamu").addEventListener("click", () => $("#profil").close());
  $("#authForm").addEventListener("keydown", (e) => { if (e.key === "Enter") kirimAuth(); });
}
async function kirimAuth() {
  const err = $("#authErr");
  const u = $("#afUser").value.trim().toLowerCase(), p = $("#afPass").value;
  if (!/^[a-z0-9_]{3,20}$/.test(u)) { err.textContent = "Username 3–20 karakter: huruf kecil, angka, atau garis bawah."; return; }
  if (p.length < 6) { err.textContent = "Kata sandi minimal 6 karakter."; return; }
  const akun = store.get("kisova-akun", {});
  const hash = await sha(u + ":" + p);
  if (aMode === "daftar") {
    if (akun[u]) { err.textContent = "Username sudah dipakai."; return; }
    const nama = $("#afNama").value.trim() || u;
    akun[u] = { nama, hash, dibuat: Date.now() };
    store.set("kisova-akun", akun);
    localStorage.setItem(`u:${u}:kisova-profil`, JSON.stringify({ nama, sejak: Date.now() }));
    localStorage.setItem(`u:${u}:kisova-nama`, JSON.stringify(nama));
    localStorage.setItem(`u:${u}:kisova-notif`, JSON.stringify([{ t: "Selamat datang di Kisova! Mulai menulis ceritamu atau ikuti penulis favorit.", w: Date.now(), b: 0, n: "" }]));
  } else if (!akun[u] || akun[u].hash !== hash) {
    err.textContent = "Username atau kata sandi salah.";
    return;
  }
  localStorage.setItem("kisova-sesi", JSON.stringify({ u }));
  location.reload();
}
document.querySelectorAll("#pAuth .atabs .tab").forEach((t) => t.addEventListener("click", () => { aMode = t.dataset.m; renderAuth(); }));
$("#pKeluar").addEventListener("click", () => { localStorage.removeItem("kisova-sesi"); location.reload(); });

/* =====================================================================
   FITUR ALA WATTPAD (data tersimpan di browser / localStorage)
   1 Tulis cerita · 2 Ikuti penulis · 3 Vote bab · 4 Komentar paragraf
   5 Tag & status · 6 Notifikasi · 7 Tema baca · 8 Daftar bacaan
   ===================================================================== */
var aktifDaftar = "Semua";
const PALET = [["#5e1a3b", "#d9718f"], ["#1f6f5c", "#e0a84a"], ["#27408b", "#e8c36a"], ["#241553", "#7a5cff"], ["#12456b", "#4fc3d9"], ["#7a2e12", "#e8873a"]];
function kPenulis(n) { return n.uname ? "@" + n.uname : n.penulis; }
/* Estimasi waktu baca (±200 kata per menit) */
function kataBab(isi) { return isi.reduce((a, p) => a + (p.trim() ? p.trim().split(/\s+/).length : 0), 0); }
function teksMenit(kata) {
  const m = Math.max(1, Math.round(kata / 200));
  if (m < 60) return m + " menit";
  const j = Math.floor(m / 60), sisa = m % 60;
  return j + " jam" + (sisa ? " " + sisa + " menit" : "");
}
function waktuNovel(n) {
  if (!n.bab || !n.bab.length || (n.teks && !n._dimuat)) return "";
  return teksMenit(n.bab.reduce((a, b) => a + kataBab(b.isi), 0));
}
function rt(n) { return n.rating ? n.rating.toFixed(1) : "Baru"; }
function tglPendek(w) { return new Date(w).toLocaleDateString("id-ID", { day: "numeric", month: "short" }); }
function kunciBody() { if (!document.querySelector("dialog[open]") && $("#reader").hidden) document.body.classList.remove("lock"); }

/* ---------- Karya pengguna (disimpan di NOVEL, ditandai userMade) ---------- */
function simpanSemuaKarya() {
  try { localStorage.setItem("kisova-karya", JSON.stringify(NOVEL.filter((n) => n.userMade))); } catch (e) { /* abaikan */ }
  const np = NOVEL.find((n) => n.pribadi);
  if (np && np._diedit) {
    try { localStorage.setItem("kisova-edit-pribadi", JSON.stringify({ judul: np.judul, sinopsis: np.sinopsis, tag: np.tag, status: np.status, warna: np.warna, bab: np.bab, diperbarui: np.diperbarui })); }
    catch (e) { toast("Penyimpanan browser penuh, perubahan belum tersimpan"); }
  }
}
function segarkan() {
  $("#rail").innerHTML = ""; renderRekomendasi();
  $("#top10List").innerHTML = ""; renderTop10();
  $("#kategoriChips").innerHTML = ""; renderKategori();
  renderGrid(); renderPustaka(); renderStats(); renderSerupa();
  if (FEATURED) $("#spotSinopsis").textContent = FEATURED.sinopsis;
}
function barukah(n) { return n.userMade && n.diperbarui && Date.now() - n.diperbarui < 7 * 864e5; }

/* ---------- Notifikasi ---------- */
function kirimNotif(u, teks, novelId) {
  if (!u || (SESI && u === SESI.u)) return;
  try {
    const k = `u:${u}:kisova-notif`;
    const l = JSON.parse(localStorage.getItem(k)) || [];
    l.unshift({ t: teks, w: Date.now(), b: 0, n: novelId || "" });
    localStorage.setItem(k, JSON.stringify(l.slice(0, 50)));
  } catch (e) { /* abaikan */ }
}
function notifBelum() { return SESI ? store.get("kisova-notif", []).filter((x) => !x.b).length : 0; }
function badgeNotif() {
  const b = $("#notifBadge");
  if (!b) return;
  const n = notifBelum();
  b.hidden = !n;
  b.textContent = n > 9 ? "9+" : String(n);
}
function pengikutDari(kp) {
  const r = [];
  for (let i = 0; i < localStorage.length; i++) {
    const m = /^u:(.+):kisova-ikuti$/.exec(localStorage.key(i) || "");
    if (!m) continue;
    try { if ((JSON.parse(localStorage.getItem(localStorage.key(i))) || []).includes(kp)) r.push(m[1]); } catch (e) { /* abaikan */ }
  }
  return r;
}
function renderTabNotif(box) {
  const l = store.get("kisova-notif", []);
  if (!l.length) { box.append(el("p", "empty", "Belum ada notifikasi. Nanti muncul di sini saat ada komentar, vote, pengikut, atau bab baru.")); return; }
  l.forEach((x) => {
    const b = el("button", "nitem" + (x.b ? "" : " baru"), `<span>${esc(x.t)}</span><time>${tglJam(x.w)}</time>`);
    b.type = "button";
    b.addEventListener("click", () => { if (x.n && byId(x.n)) { $("#profil").close(); bukaDetail(x.n); } });
    box.append(b);
  });
  l.forEach((x) => { x.b = 1; });
  store.set("kisova-notif", l);
  badgeNotif();
}
$("#notifBtn").addEventListener("click", () => bukaProfil("notif"));

/* ---------- Ikuti penulis & halaman penulis ---------- */
function ikutiList() { return store.get("kisova-ikuti", []); }
function jmlPengikut(kp) { return (kp[0] === "@" ? 0 : 300 + ((hashId(kp) * 7) % 9000)) + pengikutDari(kp).length; }
function karyaPenulis(kp) { return NOVEL.filter((n) => kPenulis(n) === kp); }
let penulisKini = null;
function bukaPenulis(kp) {
  const l = karyaPenulis(kp);
  if (!l.length) return;
  penulisKini = kp;
  tutupDetail();
  const d = $("#penulis");
  renderPenulis();
  if (!d.open) { if (typeof d.showModal === "function") d.showModal(); else d.setAttribute("open", ""); }
  document.body.classList.add("lock");
}
function renderPenulis() {
  const kp = penulisKini, l = karyaPenulis(kp);
  const nama = l[0].penulis;
  const av = $("#peAvatar");
  av.textContent = (nama.trim()[0] || "K").toUpperCase();
  av.style.background = gradCss(hashId(kp));
  $("#peNama").textContent = nama;
  $("#peInfo").textContent = `${l.length} karya · ${fmtRb(jmlPengikut(kp))} pengikut`;
  const b = $("#peIkuti");
  const sendiri = SESI && kp === "@" + SESI.u;
  b.hidden = !!sendiri;
  const ikut = ikutiList().includes(kp);
  b.innerHTML = ikut ? ik("cek", 16) + " Diikuti" : ik("tambah", 16) + " Ikuti";
  b.classList.toggle("on", ikut);
  const g = $("#peKarya");
  g.innerHTML = "";
  l.forEach((n) => g.append(cardEl(n)));
}
$("#peIkuti").addEventListener("click", () => {
  if (!wajibMasuk("mengikuti penulis")) return;
  const l = ikutiList(), i = l.indexOf(penulisKini);
  if (i >= 0) l.splice(i, 1);
  else {
    l.push(penulisKini);
    if (penulisKini[0] === "@") kirimNotif(penulisKini.slice(1), `${profilData().nama} mulai mengikutimu`, "");
  }
  store.set("kisova-ikuti", l);
  renderPenulis();
  toast(i >= 0 ? "Berhenti mengikuti" : "Kamu mengikuti penulis ini");
});
$("#peTutup").addEventListener("click", () => $("#penulis").close());
$("#penulis").addEventListener("click", (e) => { if (e.target === $("#penulis")) $("#penulis").close(); });
$("#penulis").addEventListener("close", kunciBody);
$("#dPenulis").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-k]");
  if (b) bukaPenulis(b.dataset.k);
});
function renderTabIkuti(box) {
  const l = ikutiList().filter((kp) => karyaPenulis(kp).length);
  if (!l.length) { box.append(el("p", "empty", "Kamu belum mengikuti siapa pun. Buka detail novel lalu ketuk nama penulisnya.")); return; }
  l.forEach((kp) => {
    const k = karyaPenulis(kp);
    const b = el("button", "rw", `<div class="avatar avatar--s" style="background:${gradCss(hashId(kp))}">${esc((k[0].penulis.trim()[0] || "K").toUpperCase())}</div><div class="rw__t"><b>${esc(k[0].penulis)}</b><span>${k.length} karya · ${fmtRb(jmlPengikut(kp))} pengikut</span></div>`);
    b.type = "button";
    b.addEventListener("click", () => { $("#profil").close(); bukaPenulis(kp); });
    box.append(b);
  });
}

/* ---------- Vote per bab ---------- */
function vcGet() { try { return JSON.parse(localStorage.getItem("kisova-vc")) || {}; } catch (e) { return {}; } }
function voteBase(id, b) { const n = byId(id); return n && n.userMade ? 0 : 40 + ((hashId(id + ":" + b) * 13) % 900); }
function voteBab(id, b) { return voteBase(id, b) + (vcGet()[id + ":" + b] || 0); }
function voteNovel(id) {
  const n = byId(id);
  if (!n) return 0;
  let t = 0;
  for (let i = 0; i < n.bab.length; i++) t += voteBab(id, i);
  return t;
}
function sudahVote(id, b) { return !!store.get("kisova-vote", {})[id + ":" + b]; }
function toggleVote(id, b) {
  const k = id + ":" + b, mine = store.get("kisova-vote", {}), vc = vcGet();
  const on = !mine[k];
  if (on) mine[k] = 1; else delete mine[k];
  vc[k] = Math.max(0, (vc[k] || 0) + (on ? 1 : -1));
  store.set("kisova-vote", mine);
  try { localStorage.setItem("kisova-vc", JSON.stringify(vc)); } catch (e) { /* abaikan */ }
  const n = byId(id);
  if (on && n && (n.userMade || n.pribadi)) kirimNotif(n.uname, `${profilData().nama} memberi vote pada "${n.judul}" bab ${b + 1}`, id);
}

/* ---------- Komentar per paragraf ---------- */
let paraI = -1;
function keyPara(i) { return `${rs.id}:${rs.bab}:p${i}`; }
function jmlKomPara(i) { return (store.get(KOM, {})[keyPara(i)] || []).length; }
function bubHtml(i) {
  const n = jmlKomPara(i);
  return `<button type="button" class="pbub${n ? " ada" : ""}" data-p="${i}" aria-label="Komentar paragraf ${i + 1}">${ik("komen", 13)}${n ? " " + n : ""}</button>`;
}
function pasangExtras() {
  $("#rPara").hidden = true;
  const art = $("#rIsi");
  const bar = el("div", "votebar");
  const btn = el("button", "votebtn");
  btn.type = "button";
  const set = (pop) => {
    const on = sudahVote(rs.id, rs.bab);
    btn.classList.toggle("on", on);
    btn.setAttribute("aria-pressed", String(on));
    btn.innerHTML = `<span class="heart${pop ? " pop" : ""}" aria-hidden="true">${ik("hati", 20, on)}</span> Vote <b>${fmtRb(voteBab(rs.id, rs.bab))}</b>`;
  };
  set(false);
  btn.addEventListener("click", () => {
    if (!wajibMasuk("memberi vote")) return;
    toggleVote(rs.id, rs.bab);
    set(true);
  });
  bar.append(btn);
  art.append(bar);
  art.querySelectorAll(".pbub").forEach((b) => b.addEventListener("click", () => bukaPara(+b.dataset.p)));
}
function bukaPara(i) {
  paraI = i;
  $("#rParaKutip").textContent = byId(rs.id).bab[rs.bab].isi[i];
  renderPara();
  $("#rPara").hidden = false;
}
function renderPara() {
  const key = keyPara(paraI), list = store.get(KOM, {})[key] || [];
  const box = $("#rParaIsi");
  box.innerHTML =
    (SESI
      ? `<form class="kform" id="pForm"><textarea id="pTeks" maxlength="300" rows="2" placeholder="Komentari paragraf ini sebagai ${esc(profilData().nama)}…" required></textarea><button class="btn btn--maroon" type="submit">Kirim</button></form>`
      : `<div class="kform kform--kunci"><p>Masuk untuk berkomentar di paragraf ini.</p><button class="btn btn--maroon" type="button" id="pMasuk">Masuk / Daftar</button></div>`) +
    `<ul class="klist">` +
    (list.length
      ? list.map((c, i) => `<li class="kitem" data-i="${i}"><div class="khead"><b>${esc(c.n)}${premiumUser(c.u) ? lencanaHtml() : ""}</b><time>${tglPendek(c.w)}</time></div><p>${esc(c.t)}</p><div class="kact"><button type="button" data-a="suka" class="${c.lk ? "on" : ""}">${ik("hati", 14, c.lk)} ${c.l || 0}</button>${SESI && c.u === SESI.u ? `<button type="button" data-a="hapus">Hapus</button>` : ""}</div></li>`).join("")
      : `<li class="kkosong">Belum ada komentar di paragraf ini.</li>`) +
    `</ul>`;
  hiasKomentar(box, key);
  const segarBub = () => {
    const b = document.querySelector(`.pbub[data-p="${paraI}"]`);
    if (b) { const n = jmlKomPara(paraI); b.className = "pbub" + (n ? " ada" : ""); b.innerHTML = ik("komen", 13) + (n ? " " + n : ""); }
  };
  if ($("#pMasuk")) $("#pMasuk").onclick = () => bukaProfil();
  if ($("#pForm")) $("#pForm").onsubmit = (e) => {
    e.preventDefault();
    if (!wajibMasuk("berkomentar")) return;
    const t = $("#pTeks").value.trim();
    if (!t) return;
    const a = store.get(KOM, {});
    (a[key] = a[key] || []).unshift({ n: profilData().nama, t, w: Date.now(), l: 0, lk: false, u: SESI.u, sp: spoilerCentang(e.target) });
    store.set(KOM, a);
    notifKomentarBab();
    renderPara(); segarBub(); renderStats();
  };
  box.onclick = (e) => {
    const btn = e.target.closest("button[data-a]");
    if (!btn) return;
    if (!wajibMasuk("berinteraksi dengan komentar")) return;
    const i = +btn.closest(".kitem").dataset.i, a = store.get(KOM, {}), c = a[key][i];
    if (btn.dataset.a === "hapus") { if (c.u !== SESI.u) return; a[key].splice(i, 1); }
    else {
      c.lk = !c.lk; c.l = Math.max(0, (c.l || 0) + (c.lk ? 1 : -1));
      if (c.lk && c.u) kirimNotif(c.u, `${profilData().nama} menyukai komentarmu di "${byId(rs.id).judul}"`, rs.id);
    }
    store.set(KOM, a);
    renderPara(); segarBub();
  };
}
$("#rParaTutup").addEventListener("click", () => { $("#rPara").hidden = true; });
function notifKomentarBab() {
  const n = byId(rs.id);
  if (n && (n.userMade || n.pribadi)) kirimNotif(n.uname, `${profilData().nama} mengomentari "${n.judul}" bab ${rs.bab + 1}`, n.id);
}

/* ---------- Tag & status ---------- */
function isiTagDetail(n) {
  $("#dTag").innerHTML = (n.tag || []).map((t) => `<button type="button" class="tagchip" data-t="${esc(t)}">${esc(t)}</button>`).join("");
}
$("#dTag").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-t]");
  if (!b) return;
  tutupDetail();
  genreAktif = "Semua"; asalAktif = "Semua asal";
  renderTabs(); renderAsal();
  $("#cari").value = b.dataset.t;
  renderGrid();
  pindahHalaman("genre");
});
function parseTag(s) {
  return [...new Set(String(s).toLowerCase().split(/[\s,]+/).map((x) => x.replace(/^#+/, "").replace(/[^a-z0-9_]/g, "")).filter(Boolean))].slice(0, 6).map((x) => "#" + x);
}

/* ---------- Daftar bacaan ---------- */
function daftarAll() { return store.get("kisova-daftar", {}); }
function idsDaftar() {
  return aktifDaftar && aktifDaftar !== "Semua" ? daftarAll()[aktifDaftar] || [] : store.get(PUSTAKA, []);
}
function renderDaftarTabs() {
  const w = $("#daftarTabs");
  if (!w) return;
  const d = daftarAll();
  if (aktifDaftar !== "Semua" && !d[aktifDaftar]) aktifDaftar = "Semua";
  w.innerHTML = "";
  ["Semua", ...Object.keys(d)].forEach((nama) => {
    const t = el("button", "tab", esc(nama));
    t.type = "button";
    t.setAttribute("aria-pressed", String(nama === aktifDaftar));
    t.addEventListener("click", () => { aktifDaftar = nama; renderDaftarTabs(); renderPustaka(); });
    w.append(t);
  });
  const tambah = el("button", "tab tab--plus", "+ Daftar baru");
  tambah.type = "button";
  tambah.addEventListener("click", async () => {
    if (!wajibMasuk("membuat daftar bacaan")) return;
    if (await buatDaftar()) { renderDaftarTabs(); renderPustaka(); }
  });
  w.append(tambah);
  w.append(tombolBagikanDaftar());
  if (aktifDaftar !== "Semua") {
    const h = el("button", "tab tab--del", "Hapus daftar ini");
    h.type = "button";
    h.addEventListener("click", async () => {
      if (!(await konfirmasi({ judul: "Hapus daftar bacaan?", pesan: `Daftar “${aktifDaftar}” akan dihapus. Novelnya tidak ikut terhapus.`, ya: "Hapus", bahaya: true }))) return;
      const x = daftarAll(); delete x[aktifDaftar]; store.set("kisova-daftar", x);
      aktifDaftar = "Semua"; renderDaftarTabs(); renderPustaka();
    });
    w.append(h);
  }
}
async function buatDaftar(idNovel) {
  if (!adaPremium() && Object.keys(daftarAll()).length >= BATAS_GRATIS.daftar) { kunciPremium("daftar bacaan lebih dari " + BATAS_GRATIS.daftar); return null; }
  const nama = ((await tanyaTeks({ judul: "Daftar bacaan baru", pesan: "Beri nama untuk daftar bacaanmu.", input: { placeholder: "Mis. Buat malam hujan", maks: 30 }, ya: "Buat daftar", ikon: "tulis" })) || "").trim().slice(0, 30);
  if (!nama || nama === "Semua") return null;
  const d = daftarAll();
  if (!d[nama]) d[nama] = [];
  if (idNovel && !d[nama].includes(idNovel)) d[nama].unshift(idNovel);
  store.set("kisova-daftar", d);
  return nama;
}
function isiDaftarSelect() {
  const s = $("#dDaftar"), d = daftarAll();
  s.innerHTML = `<option value="">Tambah ke daftar bacaan…</option>` +
    Object.keys(d).map((k) => `<option value="${esc(k)}">${esc(k)}${d[k].includes(detailId) ? " (sudah ada)" : ""}</option>`).join("") +
    `<option value="__baru">+ Daftar baru…</option>`;
  s.value = "";
}
$("#dDaftar").addEventListener("change", async (e) => {
  const v = e.target.value;
  if (!v) return;
  if (!wajibMasuk("membuat daftar bacaan")) { e.target.value = ""; return; }
  if (v === "__baru") {
    const nama = await buatDaftar(detailId);
    if (nama) toast(`Ditambahkan ke "${nama}"`);
  } else {
    const d = daftarAll(), l = d[v] || [], i = l.indexOf(detailId);
    if (i >= 0) l.splice(i, 1); else l.unshift(detailId);
    d[v] = l;
    store.set("kisova-daftar", d);
    toast(i >= 0 ? `Dihapus dari "${v}"` : `Ditambahkan ke "${v}"`);
  }
  isiDaftarSelect(); renderDaftarTabs(); renderPustaka();
});

/* ---------- 1. Ruang menulis ---------- */
let tEditId = null, tBabI = -2, tWarna = 0;
function bukaTulis(idEdit) {
  if (!wajibMasuk("menulis cerita")) return;
  tEditId = typeof idEdit === "string" ? idEdit : null; tBabI = -2;
  renderTulis();
  const d = $("#tulis");
  if (!d.open) { if (typeof d.showModal === "function") d.showModal(); else d.setAttribute("open", ""); }
  document.body.classList.add("lock");
}
const milikku = () => NOVEL.filter((n) => (n.userMade || n.pribadi) && SESI && n.uname === SESI.u);
function renderTulis() {
  const box = $("#tIsi");
  if (tBabI > -2) return renderFormBab(box);
  if (tEditId !== null) return renderFormNovel(box);
  const l = milikku();
  box.innerHTML = `<h2 class="t__h">Karyaku</h2><p class="t__sub">Tulis ceritamu sendiri, bab demi bab. Pembaca bisa vote dan berkomentar di setiap paragraf.</p>` +
    `<button class="btn btn--maroon" type="button" id="tBaru">+ Cerita baru</button><div class="tlist" id="tList"></div>`;
  const ls = $("#tList");
  if (!l.length) ls.append(el("p", "empty", "Belum ada cerita. Tekan “+ Cerita baru” untuk mulai."));
  l.forEach((n) => {
    const row = el("div", "rw rw--t");
    const c = el("div", "rw__c"); c.append(coverEl(n));
    const t = el("div", "rw__t", `<b>${esc(n.judul)}</b><span>${n.bab.length} bab · ${esc(n.status)} · ${ikHati(12)} ${fmtRb(voteNovel(n.id))}</span>`);
    const act = el("div", "t__act");
    const mk = (txt, fn, cls) => { const b = el("button", "btn btn--ghost-d btn--s " + (cls || ""), txt); b.type = "button"; b.addEventListener("click", fn); act.append(b); };
    mk("Edit", () => { tEditId = n.id; renderTulis(); });
    mk("Lihat", () => { $("#tulis").close(); bukaDetail(n.id); });
    if (n.userMade) mk("Hapus", async () => {
      if (!(await konfirmasi({ judul: "Hapus cerita?", pesan: `“${n.judul}” beserta semua babnya akan dihapus.\n\nTindakan ini tidak bisa dibatalkan.`, ya: "Hapus", bahaya: true }))) return;
      NOVEL.splice(NOVEL.indexOf(n), 1);
      simpanSemuaKarya(); segarkan(); renderTulis(); toast("Cerita dihapus");
    }, "danger");
    row.append(c, t, act);
    ls.append(row);
  });
  $("#tBaru").addEventListener("click", () => { tEditId = ""; tWarna = 0; renderTulis(); });
}
function renderFormNovel(box) {
  const n = tEditId ? byId(tEditId) : null;
  if (n && n.warna) { const i = PALET.findIndex((p) => p[0] === n.warna[0]); tWarna = i >= 0 ? i : tWarna; }
  box.innerHTML = `<h2 class="t__h">${n ? "Edit cerita" : "Cerita baru"}</h2><div class="pform tform">` +
    `<label>Judul<input id="tfJudul" maxlength="60" value="${esc(n ? n.judul : "")}" placeholder="Judul ceritamu"></label>` +
    `<label>Genre<select id="tfGenre"${n && n.pribadi ? " disabled" : ""}>${GENRE.map((g) => `<option${(n ? n.genre : "Romansa") === g.nama ? " selected" : ""}>${esc(g.nama)}</option>`).join("")}</select></label>` +
    `<label>Status<select id="tfStatus"><option${n && n.status === "Berlanjut" ? " selected" : ""}>Berlanjut</option><option${n && n.status === "Tamat" ? " selected" : ""}>Tamat</option></select></label>` +
    `<label>Tag <small>(pisahkan dengan koma, maks 6)</small><input id="tfTag" maxlength="80" value="${esc(n ? (n.tag || []).join(", ") : "")}" placeholder="baper, slowburn, healing"></label>` +
    `<label>Sinopsis<textarea id="tfSinopsis" rows="4" maxlength="500" placeholder="Ceritakan singkat tentang ceritamu…">${esc(n && n.sinopsis !== "Belum ada sinopsis." ? n.sinopsis : "")}</textarea></label>` +
    `<div>Warna sampul<div class="swatches" id="tfWarna"></div></div>` +
    `<p class="auth__err" id="tfErr" role="alert"></p>` +
    `<div class="t__row"><button class="btn btn--maroon" id="tfSimpan" type="button">Simpan</button><button class="btn btn--ghost-d" id="tfKembali" type="button">Kembali</button></div></div>`;
  const gambar = () => { $("#tfWarna").innerHTML = PALET.map((g, i) => `<button type="button" data-i="${i}" aria-label="Warna ${i + 1}" aria-pressed="${i === tWarna}" style="background:linear-gradient(135deg,${g[0]},${g[1]})"></button>`).join(""); };
  gambar();
  $("#tfWarna").addEventListener("click", (e) => { const b = e.target.closest("button[data-i]"); if (b) { tWarna = +b.dataset.i; gambar(); } });
  $("#tfKembali").addEventListener("click", () => { tEditId = null; renderTulis(); });
  $("#tfSimpan").addEventListener("click", () => {
    const judul = $("#tfJudul").value.trim();
    if (!judul) { $("#tfErr").textContent = "Judul wajib diisi."; return; }
    const data = { judul, genre: $("#tfGenre").value, status: $("#tfStatus").value, sinopsis: $("#tfSinopsis").value.trim() || "Belum ada sinopsis.", tag: parseTag($("#tfTag").value), warna: PALET[tWarna], diperbarui: Date.now() };
    if (n) { Object.assign(n, data); if (n.pribadi) n._diedit = true; }
    else {
      const baru = Object.assign({ id: "k-" + Date.now().toString(36), penulis: profilData().nama, uname: SESI.u, tahun: new Date().getFullYear(), rating: 0, bab: [], bab_total: 0, userMade: true, dibuat: Date.now() }, data);
      NOVEL.push(baru);
      tEditId = baru.id;
    }
    simpanSemuaKarya(); segarkan(); toast("Cerita disimpan"); renderTulis();
  });
  if (n) {
    const sec = el("div", "tbab");
    sec.innerHTML = `<h3>Bab (${n.bab.length})</h3>`;
    n.bab.forEach((b, i) => {
      const r = el("div", "tbab__row", `<span><b>${i + 1}.</b> ${esc(b.judul)}</span>`);
      const e1 = el("button", "btn btn--ghost-d btn--s", "Edit"); e1.type = "button"; e1.addEventListener("click", () => { tBabI = i; renderTulis(); });
      const e2 = el("button", "btn btn--ghost-d btn--s danger", "Hapus"); e2.type = "button";
      e2.addEventListener("click", async () => {
        if (!(await konfirmasi({ judul: "Hapus bab?", pesan: `Bab “${b.judul}” akan dihapus.`, ya: "Hapus", bahaya: true }))) return;
        n.bab.splice(i, 1); n.bab_total = n.bab.length; n.diperbarui = Date.now();
        if (n.pribadi) n._diedit = true;
        simpanSemuaKarya(); segarkan(); renderTulis();
      });
      r.append(e1, e2); sec.append(r);
    });
    const tb = el("button", "btn btn--gold btn--s", "+ Tambah bab"); tb.type = "button";
    tb.addEventListener("click", () => { tBabI = -1; renderTulis(); });
    sec.append(tb);
    box.append(sec);
    if (n.pribadi && n._diedit) {
      const rb = el("button", "btn btn--ghost-d btn--s danger", "Kembalikan ke naskah asli"); rb.type = "button";
      rb.addEventListener("click", async () => {
        if (!(await konfirmasi({ judul: "Kembalikan naskah?", pesan: "Semua perubahan yang kamu buat di “" + n.judul + "” akan dibuang, dan naskah kembali seperti di file.", ya: "Kembalikan", bahaya: true }))) return;
        try { localStorage.removeItem("kisova-edit-pribadi"); } catch (e) { /* abaikan */ }
        location.reload();
      });
      box.append(rb);
    }
  }
}
function renderFormBab(box) {
  const n = byId(tEditId), b = tBabI >= 0 ? n.bab[tBabI] : null;
  box.innerHTML = `<h2 class="t__h">${b ? "Edit bab" : "Bab baru"} · ${esc(n.judul)}</h2><div class="pform tform">` +
    `<label>Judul bab<input id="tbJudul" maxlength="80" value="${esc(b ? b.judul : "")}" placeholder="Bab ${n.bab.length + 1}"></label>` +
    `<label>Isi bab <small>(satu baris = satu paragraf, pembaca bisa komentar per paragraf)</small><textarea id="tbIsi" rows="14" placeholder="Mulai menulis di sini…">${esc(b ? b.isi.join("\n") : "")}</textarea></label>` +
    `<p class="auth__err" id="tbErr" role="alert"></p>` +
    `<div class="t__row"><button class="btn btn--maroon" id="tbSimpan" type="button">Terbitkan bab</button><button class="btn btn--ghost-d" id="tbBatal" type="button">Batal</button></div></div>`;
  $("#tbBatal").addEventListener("click", () => { tBabI = -2; renderTulis(); });
  $("#tbSimpan").addEventListener("click", () => {
    const isi = $("#tbIsi").value.split(/\n+/).map((x) => x.trim()).filter(Boolean);
    if (!isi.length) { $("#tbErr").textContent = "Isi bab belum ditulis."; return; }
    const judul = $("#tbJudul").value.trim() || "Bab " + (tBabI >= 0 ? tBabI + 1 : n.bab.length + 1);
    if (tBabI >= 0) n.bab[tBabI] = Object.assign({}, n.bab[tBabI], { judul, isi });
    else {
      n.bab.push({ judul, isi });
      pengikutDari("@" + SESI.u).forEach((u) => kirimNotif(u, `${n.penulis} merilis bab baru di "${n.judul}": ${judul}`, n.id));
    }
    n.bab_total = n.bab.length; n.diperbarui = Date.now();
    if (n.pribadi) n._diedit = true;
    simpanSemuaKarya(); segarkan();
    tBabI = -2; renderTulis(); toast("Bab diterbitkan");
  });
}
$("#tulisBtn").addEventListener("click", bukaTulis);
$("#tTutup").addEventListener("click", () => $("#tulis").close());
$("#tulis").addEventListener("click", (e) => { if (e.target === $("#tulis")) $("#tulis").close(); });
$("#tulis").addEventListener("close", kunciBody);

/* ---------- Bagikan daftar bacaan lewat link ---------- */
function tombolBagikanDaftar() {
  const b = el("button", "tab tab--share", ik("tautan", 15) + " Bagikan daftar");
  b.type = "button";
  b.addEventListener("click", bagikanDaftar);
  return b;
}
async function bagikanDaftar() {
  const ids = idsDaftar().filter((id) => byId(id) && !byId(id).userMade).slice(0, 50);
  if (!ids.length) { toast("Daftar ini kosong, atau hanya berisi cerita buatanmu yang tidak bisa dibagikan"); return; }
  const nama = aktifDaftar === "Semua" ? "Perpustakaan" : aktifDaftar;
  const q = new URLSearchParams({ n: nama, o: SESI ? profilData().nama : "", i: ids.join(",") });
  const url = location.href.split("#")[0] + "#daftar=" + q.toString();
  const judul = `Daftar bacaan “${nama}” di Kisova`;
  try {
    if (navigator.share) { await navigator.share({ title: judul, text: `${ids.length} novel pilihan untukmu`, url }); return; }
  } catch (e) { if (e && e.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(url); toast("Link daftar disalin"); }
  catch (e) { await tanyaTeks({ judul: "Salin link daftar bacaan", pesan: "Salin link di bawah ini, lalu bagikan ke temanmu.", input: { nilai: url, baca: true }, ya: "Selesai", tanpaBatal: true, ikon: "info" }); }
}
function tutupDaftarBagi() {
  const d = $("#daftarBagi");
  if (d && d.open) d.close();
  if (location.hash.startsWith("#daftar=")) history.replaceState(null, "", location.pathname + location.search);
}
function bukaDaftarBagi() {
  if (!location.hash.startsWith("#daftar=")) return;
  const q = new URLSearchParams(location.hash.slice(8));
  const nama = (q.get("n") || "Daftar bacaan").slice(0, 30), pemilik = (q.get("o") || "").slice(0, 24);
  const ids = (q.get("i") || "").split(",").filter((id) => /^[a-z0-9-]{1,60}$/.test(id) && byId(id) && !byId(id).userMade).slice(0, 50);
  if (!ids.length) { toast("Link daftar ini tidak berisi novel yang dikenal"); tutupDaftarBagi(); return; }
  let d = $("#daftarBagi");
  if (!d) {
    d = el("dialog");
    d.id = "daftarBagi";
    d.setAttribute("aria-labelledby", "bagiJudul");
    d.innerHTML = `<div class="profil__box"><button class="close" type="button" id="bagiTutup" aria-label="Tutup">${ik("tutup", 18)}</button><h2 id="bagiJudul"></h2><p class="bagi__sub" id="bagiSub"></p><div id="bagiIsi"></div><button class="btn btn--maroon" type="button" id="bagiSimpan">+ Simpan ke perpustakaanku</button></div>`;
    document.body.append(d);
    $("#bagiTutup", d).addEventListener("click", tutupDaftarBagi);
    d.addEventListener("click", (e) => { if (e.target === d) tutupDaftarBagi(); });
    d.addEventListener("close", kunciBody);
  }
  $("#bagiJudul", d).textContent = nama;
  $("#bagiSub", d).textContent = (pemilik ? `Dibagikan oleh ${pemilik} · ` : "") + `${ids.length} novel`;
  const isi = $("#bagiIsi", d);
  isi.innerHTML = "";
  ids.forEach((id) => {
    const n = byId(id);
    isi.append(itemRiwayat(n, `<b>${esc(n.judul)}</b><span>${esc(n.penulis)} · ${esc(n.genre)} · ${ikBintang(12)} ${rt(n)}</span>`, () => bukaDetail(id)));
  });
  $("#bagiSimpan", d).onclick = () => {
    if (!wajibMasuk("menyimpan daftar bacaan")) return;
    const semua = daftarAll();
    let nm = nama, k = 2;
    while (semua[nm]) nm = `${nama} (${k++})`;
    semua[nm] = ids.slice();
    store.set("kisova-daftar", semua);
    aktifDaftar = nm;
    renderDaftarTabs(); renderPustaka();
    tutupDaftarBagi();
    pindahHalaman("perpustakaan");
    toast(`Daftar “${nm}” disimpan ke perpustakaanmu`);
  };
  if (!d.open) { if (typeof d.showModal === "function") d.showModal(); else d.setAttribute("open", ""); }
  document.body.classList.add("lock");
}
window.addEventListener("hashchange", bukaDaftarBagi);
setTimeout(bukaDaftarBagi, 1000);

/* ---------- Ekspor & impor data (cadangan) ---------- */
const POLA_KUNCI = /^(kisova|lembaran)-[\w-]+$/;
const KUNCI_TERLARANG = /^kisova-(akun|sesi)$/;
function kumpulData() {
  const data = {}, awal = SESI ? `u:${SESI.u}:` : null;
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    let base = k;
    if (k.startsWith("u:")) {
      if (!awal || !k.startsWith(awal)) continue;
      base = k.slice(awal.length);
    } else if (SESI && KUNCI_AKUN.test(k)) continue; // data tamu bukan milik akun ini
    if (!POLA_KUNCI.test(base) || KUNCI_TERLARANG.test(base)) continue;
    let v = localStorage.getItem(k);
    try {
      if (SESI && base === "kisova-karya") v = JSON.stringify(JSON.parse(v).filter((x) => x && x.uname === SESI.u));
      if (SESI && base === "kisova-komentar") {
        const o = JSON.parse(v), saya = {};
        Object.keys(o).forEach((key) => { const l = o[key].filter((c) => c.u === SESI.u); if (l.length) saya[key] = l; });
        v = JSON.stringify(saya);
      }
    } catch (e) { continue; }
    data[base] = v;
  }
  return data;
}
function eksporData() {
  const data = kumpulData();
  const isi = JSON.stringify({ app: "kisova", versi: 1, dibuat: new Date().toISOString(), pengguna: SESI ? SESI.u : null, data }, null, 1);
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([isi], { type: "application/json" }));
  a.download = `kisova-cadangan-${hariStr(new Date())}.json`;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  toast(`${Object.keys(data).length} data diekspor`);
}
function jsonValid(v) { try { JSON.parse(v); return true; } catch (e) { return false; } }
function gabungData(base, lama, baru) {
  try {
    const a = JSON.parse(lama), b = JSON.parse(baru);
    if (base === "kisova-karya" && Array.isArray(a) && Array.isArray(b)) {
      const ada = new Set(a.map((x) => x && x.id));
      return JSON.stringify([...a, ...b.filter((x) => x && !ada.has(x.id))]);
    }
    if (base === "kisova-komentar") {
      Object.keys(b).filter((k) => k !== "__proto__").forEach((k) => {
        const l = (a[k] = a[k] || []);
        b[k].forEach((c) => { if (!l.some((x) => x.w === c.w && x.u === c.u)) l.push(c); });
        l.sort((x, y) => y.w - x.w);
      });
      return JSON.stringify(a);
    }
    if (base === "kisova-vc" || base === "kisova-views") {
      Object.keys(b).filter((k) => k !== "__proto__").forEach((k) => { a[k] = Math.max(a[k] || 0, b[k] || 0); });
      return JSON.stringify(a);
    }
  } catch (e) { /* gagal digabung: timpa saja */ }
  return baru;
}
async function imporData(file) {
  if (!file) return;
  if (file.size > 5e6) { toast("File terlalu besar untuk diimpor"); return; }
  let o;
  try { o = JSON.parse(await file.text()); } catch (e) { toast("File ini bukan cadangan Kisova yang valid"); return; }
  if (!o || o.app !== "kisova" || !o.data || typeof o.data !== "object") { toast("File ini bukan cadangan Kisova yang valid"); return; }
  const item = Object.entries(o.data).filter(([k, v]) => POLA_KUNCI.test(k) && !KUNCI_TERLARANG.test(k) && typeof v === "string" && v.length < 2e6 && jsonValid(v));
  if (!item.length) { toast("Tidak ada data yang bisa diimpor dari file ini"); return; }
  const tgl = o.dibuat && !isNaN(Date.parse(o.dibuat)) ? ` (dibuat ${tglPendek(Date.parse(o.dibuat))})` : "";
  if (!(await konfirmasi({ judul: "Impor cadangan?", pesan: `${item.length} data dari cadangan${tgl} akan diimpor.\n\nData dengan nama yang sama di akun ini akan ditimpa. Komentar, cerita, dan vote digabung, tidak ditimpa.`, ya: "Impor", ikon: "info" }))) return;
  item.forEach(([k, v]) => {
    const tujuan = kunci(k), lama = localStorage.getItem(tujuan);
    try { localStorage.setItem(tujuan, lama != null ? gabungData(k, lama, v) : v); } catch (e) { /* penyimpanan penuh */ }
  });
  toast(`${item.length} data dipulihkan. Memuat ulang…`);
  setTimeout(() => location.reload(), 900);
}
function renderTabCadangan(box) {
  const jml = Object.keys(kumpulData()).length;
  box.innerHTML = `<div class="cadangan"><h3 class="ptab__h">Cadangkan data bacaanmu</h3>` +
    `<p>Perpustakaan, daftar bacaan, progres, rating, sorotan, penanda, target baca, dan ceritamu tersimpan di browser ini (${jml} data). Unduh cadangan supaya tidak hilang saat data browser dibersihkan atau saat pindah perangkat.</p>` +
    `<div class="cadangan__aksi"><button class="btn btn--maroon" id="cdEkspor" type="button">${ik("unduh", 15)} Ekspor data (.json)</button>` +
    `<button class="btn btn--ghost-d" id="cdPilih" type="button">${ik("unggah", 15)} Impor data</button><input type="file" id="cdImpor" accept="application/json,.json" hidden></div>` +
    `<p class="cadangan__cat">Kata sandi dan sesi login tidak ikut diekspor. Untuk memulihkan di perangkat lain: daftar atau masuk dulu, lalu impor file ini.</p></div>`;
  $("#cdEkspor").addEventListener("click", eksporData);
  $("#cdPilih").addEventListener("click", () => $("#cdImpor").click());
  $("#cdImpor").addEventListener("change", (e) => { imporData(e.target.files[0]); e.target.value = ""; });
}

/* ---------- Spoiler & laporkan komentar ---------- */
function spoilerCentang(form) { const c = form && form.querySelector(".ksp input"); return !!(c && c.checked); }
function laporAll() { return store.get("kisova-lapor", []); }
const idLapor = (key, c) => key + "|" + c.w;
function hiasKomentar(box, key) {
  const list = store.get(KOM, {})[key] || [], lapor = new Set(laporAll());
  const form = box.querySelector("form.kform");
  if (form && !form.querySelector(".ksp")) {
    form.insertBefore(el("label", "ksp", `<input type="checkbox"> Mengandung spoiler`), form.querySelector('button[type="submit"]'));
  }
  box.querySelectorAll(".kitem").forEach((li) => {
    const c = list[+li.dataset.i];
    if (!c) return;
    const milik = !!(SESI && c.u === SESI.u), p = li.querySelector("p"), akt = li.querySelector(".kact");
    const sudahLapor = lapor.has(idLapor(key, c));
    if (c.sp) li.querySelector(".khead b").insertAdjacentHTML("beforeend", ' <span class="kbadge">Spoiler</span>');
    if (sudahLapor && !milik) {
      p.hidden = true;
      p.insertAdjacentHTML("beforebegin", `<p class="klapor">Kamu sudah melaporkan komentar ini, jadi disembunyikan. <button type="button" data-x="buka-lapor">Tampilkan</button></p>`);
    } else if (c.sp && !milik) {
      p.classList.add("kspoiler");
      p.insertAdjacentHTML("afterend", `<button type="button" class="kspbtn" data-x="buka-spoiler">${ik("awas", 14)} Tampilkan spoiler</button>`);
    }
    if (!milik && akt && !sudahLapor) akt.insertAdjacentHTML("beforeend", `<button type="button" data-x="lapor" aria-label="Laporkan komentar">${ik("bendera", 13)} Laporkan</button>`);
  });
  box.dataset.kunci = key;
  if (box._hias) return;
  box._hias = true;
  box.addEventListener("click", async (e) => {
    const b = e.target.closest("button[data-x]");
    if (!b) return;
    const li = b.closest(".kitem"), k = box.dataset.kunci;
    if (b.dataset.x === "buka-spoiler") { li.querySelector("p.kspoiler").classList.remove("kspoiler"); b.remove(); return; }
    if (b.dataset.x === "buka-lapor") { li.querySelector("p[hidden]").hidden = false; li.querySelector(".klapor").remove(); return; }
    const c = (store.get(KOM, {})[k] || [])[+li.dataset.i];
    if (!c) return;
    if (!wajibMasuk("melaporkan komentar")) return;
    if (!(await konfirmasi({ judul: "Laporkan komentar?", pesan: "Komentar ini akan disembunyikan darimu.", ya: "Laporkan", ikon: "awas" }))) return;
    const l = laporAll();
    l.push(idLapor(k, c));
    store.set("kisova-lapor", l.slice(-300));
    toast("Komentar dilaporkan dan disembunyikan");
    if (box.id === "rKomentar") renderKomentar(); else renderPara();
  });
}

/* ---------- Mode dengarkan (suara bawaan perangkat) ---------- */
const TTS = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
const LAJU = [1, 1.25, 1.5, 0.85];
const LAJU_PM = [0.75, 0.85, 1, 1.15, 1.25, 1.5, 1.75, 2];
const dg = { on: false, i: 0, laju: 1, tok: 0, id: null, bab: -1, u: null, peringatan: false, suara: "", lanjut: false, timer: null, timerMenit: 0 };
function paragrafEl(i) { const b = $("#rIsi").querySelector(`.pbub[data-p="${i}"], p.sub[data-p="${i}"]`); return b ? b.closest("p") : null; }
function tandaDengar(i) {
  document.querySelectorAll("#rIsi p.dengar").forEach((p) => p.classList.remove("dengar"));
  const p = i >= 0 ? paragrafEl(i) : null;
  if (!p) return;
  p.classList.add("dengar");
  p.scrollIntoView({ block: "center", behavior: window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}
function pecahKalimat(t) {
  const k = t.match(/[^.!?…]+[.!?…]+["”’)]*\s*|[^.!?…]+$/g) || [t];
  const gabung = []; let cur = "";
  k.forEach((s) => { if ((cur + s).length > 220 && cur) { gabung.push(cur.trim()); cur = s; } else cur += s; });
  if (cur.trim()) gabung.push(cur.trim());
  return gabung.flatMap((s) => {
    if (s.length <= 260) return [s];
    const r = []; let x = "";
    s.split(" ").forEach((w) => { if ((x + " " + w).length > 240 && x) { r.push(x); x = w; } else x = x ? x + " " + w : w; });
    if (x) r.push(x);
    return r;
  });
}
function segarTombolDengar() {
  const b = $("#rDengar"), l = $("#rLaju");
  if (!b || !l) return;
  b.hidden = !TTS;
  $("#rDengarOpsi").hidden = !TTS;
  b.setAttribute("aria-pressed", String(dg.on));
  b.setAttribute("aria-label", dg.on ? "Hentikan mode dengarkan" : "Dengarkan bab ini");
  b.title = dg.on ? "Hentikan" : "Dengarkan bab ini";
  b.innerHTML = dg.on ? ik("jeda", 20) : ik("headphone", 20);
  l.hidden = !dg.on;
  l.textContent = dg.laju + "×";
}
function dengarBerhenti(reset) {
  if (!TTS) return;
  dg.on = false; dg.tok++;
  speechSynthesis.cancel();
  tandaDengar(-1);
  if (reset) { dg.i = 0; dg.id = null; dg.bab = -1; }
  segarTombolDengar();
}
function dengarMulai() {
  if (!TTS) return;
  if (babTerkunci(rs.id, rs.bab)) { toast("Bab ini akses awal Premium"); return; }
  if (!adaPremium() && !LAJU.includes(dg.laju)) dg.laju = 1;
  const b = byId(rs.id).bab[rs.bab];
  if (dg.id !== rs.id || dg.bab !== rs.bab) { dg.i = 0; dg.id = rs.id; dg.bab = rs.bab; }
  speechSynthesis.cancel();
  dg.on = true;
  const tok = ++dg.tok;
  segarTombolDengar();
  const pilih = adaPremium() && dg.suara ? speechSynthesis.getVoices().find((v) => v.name === dg.suara) : null;
  const suara = pilih || speechSynthesis.getVoices().find((v) => /^id([-_]|$)/i.test(v.lang));
  if (!suara && !dg.peringatan) { dg.peringatan = true; toast("Suara bahasa Indonesia tidak ditemukan, memakai suara bawaan perangkat"); }
  const selesai = () => { dg.on = false; dg.i = 0; tandaDengar(-1); segarTombolDengar(); };
  const baca = (i) => {
    if (!dg.on || tok !== dg.tok) return;
    if (i >= b.isi.length) {
      const n = byId(rs.id);
      if (dg.lanjut && adaPremium() && rs.bab < n.bab.length - 1 && !babTerkunci(rs.id, rs.bab + 1)) {
        toast("Lanjut ke bab berikutnya");
        rs.bab++; tampilBab(false);
        setTimeout(() => dengarMulai(), 400);
        return;
      }
      selesai(); toast("Selesai membacakan bab ini"); return;
    }
    dg.i = i;
    tandaDengar(i);
    const bagian = pecahKalimat(b.isi[i]);
    const putar = (j) => {
      if (!dg.on || tok !== dg.tok) return;
      if (j >= bagian.length) { baca(i + 1); return; }
      const u = new SpeechSynthesisUtterance(bagian[j]);
      u.lang = "id-ID"; u.rate = dg.laju;
      if (suara) u.voice = suara;
      u.onend = () => putar(j + 1);
      u.onerror = (ev) => {
        if (ev && (ev.error === "canceled" || ev.error === "interrupted")) return;
        if (tok === dg.tok) { selesai(); toast("Mode dengarkan terhenti"); }
      };
      dg.u = u; // simpan referensi agar tidak dibuang browser sebelum selesai
      speechSynthesis.speak(u);
    };
    putar(0);
  };
  setTimeout(() => baca(dg.i), 60);
}
$("#rDengar").addEventListener("click", () => { if (dg.on) dengarBerhenti(false); else dengarMulai(); });
$("#rLaju").addEventListener("click", () => {
  const daftarLaju = adaPremium() ? LAJU_PM : LAJU;
  dg.laju = daftarLaju[(daftarLaju.indexOf(dg.laju) + 1) % daftarLaju.length];
  if (dg.on) dengarMulai(); else segarTombolDengar();
});
segarTombolDengar();

/* ---------- Opsi dengarkan lengkap (Premium) ---------- */
function renderDgPanel() {
  const p = adaPremium(), box = $("#dgPanel");
  const suaraAda = TTS ? speechSynthesis.getVoices().slice().sort((a, b) => (/^id/i.test(b.lang) ? 1 : 0) - (/^id/i.test(a.lang) ? 1 : 0) || a.name.localeCompare(b.name)) : [];
  const pm = p ? "" : " data-pm";
  const tag = p ? "" : ' <span class="pmtag">Premium</span>';
  const fmt = (x) => String(x).replace(".", ",") + "×";
  box.innerHTML =
    `<div class="rrow"><strong>Mode dengarkan</strong>${p ? lencanaHtml() : ""}</div>` +
    `<div class="dgrow"${pm}><label for="dgSuara">Suara${tag}</label><select class="fontsel" id="dgSuara"><option value="">Otomatis (bahasa Indonesia)</option>` +
      suaraAda.map((v) => `<option value="${esc(v.name)}"${dg.suara === v.name ? " selected" : ""}>${esc(v.name)} · ${esc(v.lang)}</option>`).join("") + `</select></div>` +
    `<div class="dgrow"${pm}><span>Kecepatan${tag}</span><div class="chips">` +
      LAJU_PM.map((x) => `<button type="button" class="chip" data-laju="${x}" aria-pressed="${dg.laju === x}">${fmt(x)}</button>`).join("") + `</div></div>` +
    `<div class="dgrow"${pm}><span>Timer tidur${tag}</span><div class="chips">` +
      [0, 15, 30, 45, 60].map((m) => `<button type="button" class="chip" data-timer="${m}" aria-pressed="${dg.timerMenit === m}">${m ? m + " mnt" : "Mati"}</button>`).join("") + `</div></div>` +
    `<div class="dgrow"${pm}><label class="dgcek"><input type="checkbox" id="dgLanjut"${dg.lanjut && p ? " checked" : ""}> Lanjut otomatis ke bab berikutnya${tag}</label></div>` +
    `<div class="dgrow"${pm}><span>Lompat paragraf${tag}</span><div class="chips"><button type="button" class="chip" data-lompat="-1">⏮ Sebelumnya</button><button type="button" class="chip" data-lompat="1">Berikutnya ⏭</button></div></div>`;
}
function setTimerTidur(m) {
  clearTimeout(dg.timer); dg.timer = null; dg.timerMenit = m;
  if (m) dg.timer = setTimeout(() => { dg.timer = null; dg.timerMenit = 0; if (dg.on) { dengarBerhenti(false); toast("Timer tidur selesai, bacaan dihentikan"); } if (!$("#dgPanel").hidden) renderDgPanel(); }, m * 60000);
  toast(m ? "Timer tidur: " + m + " menit" : "Timer tidur dimatikan");
}
function lompatDengar(arah) {
  if (babTerkunci(rs.id, rs.bab)) return;
  const b = byId(rs.id).bab[rs.bab];
  if (dg.id !== rs.id || dg.bab !== rs.bab) { dg.i = 0; dg.id = rs.id; dg.bab = rs.bab; }
  dg.i = Math.max(0, Math.min(b.isi.length - 1, dg.i + arah));
  dengarMulai();
}
$("#rDengarOpsi").addEventListener("click", () => {
  const buka = $("#dgPanel").hidden;
  if (buka) renderDgPanel();
  $("#dgPanel").hidden = !buka;
  $("#rDengarOpsi").setAttribute("aria-expanded", String(buka));
  if (buka) { panelBaca.hidden = true; tocBaca.hidden = true; }
});
$("#dgPanel").addEventListener("click", (e) => {
  if (!adaPremium()) {
    if (e.target.closest("[data-pm]")) { $("#dgPanel").hidden = true; kunciPremium("mode dengarkan lengkap"); }
    return;
  }
  const l = e.target.closest("[data-laju]"), t = e.target.closest("[data-timer]"), j = e.target.closest("[data-lompat]");
  if (l) { dg.laju = +l.dataset.laju; if (dg.on) dengarMulai(); else segarTombolDengar(); renderDgPanel(); }
  else if (t) { setTimerTidur(+t.dataset.timer); renderDgPanel(); }
  else if (j) lompatDengar(+j.dataset.lompat);
});
$("#dgPanel").addEventListener("change", (e) => {
  if (!adaPremium()) return;
  if (e.target.id === "dgSuara") { dg.suara = e.target.value; if (dg.on) dengarMulai(); }
  if (e.target.id === "dgLanjut") dg.lanjut = e.target.checked;
});
document.addEventListener("click", (e) => { if (!e.target.closest("#dgPanel,#rDengarOpsi")) $("#dgPanel").hidden = true; });
if (TTS) speechSynthesis.onvoiceschanged = () => { if (!$("#dgPanel").hidden) renderDgPanel(); };

/* ---------- Penanda halaman & sorotan teks ---------- */
function tandaAll() { return store.get("kisova-tanda", {}); }
function sorotAll() { return store.get("kisova-sorot", {}); }
function sorotBab(id, bab) { return sorotAll()[id + ":" + bab] || []; }
function sorotHtml(teks, i) {
  let h = esc(teks);
  sorotBab(rs.id, rs.bab).filter((x) => x.p === i).forEach((x) => {
    const e = esc(x.t), at = h.indexOf(e);
    if (e.length > 2 && at >= 0) h = h.slice(0, at) + `<mark class="sorot" data-w="${x.w}">${e}</mark>` + h.slice(at + e.length);
  });
  return h;
}
function segarSorot() {
  const isi = byId(rs.id).bab[rs.bab].isi;
  document.querySelectorAll("#rIsi .pbub").forEach((b) => {
    const i = +b.dataset.p, p = b.closest("p");
    p.innerHTML = sorotHtml(isi[i], i) + bubHtml(i);
    p.querySelector(".pbub").addEventListener("click", () => bukaPara(i));
  });
}
function segarTombolTanda() {
  const b = $("#rTanda");
  if (!b || !rs.id) return;
  const on = !!tandaAll()[rs.id + ":" + rs.bab];
  b.setAttribute("aria-pressed", String(on));
  b.title = on ? "Hapus penanda bab ini" : "Pasang penanda di bab ini";
}
$("#rTanda").addEventListener("click", () => {
  if (!wajibMasuk("memasang penanda")) return;
  const a = tandaAll(), k = rs.id + ":" + rs.bab;
  if (a[k]) { delete a[k]; toast("Penanda dihapus"); }
  else {
    if (!adaPremium() && Object.keys(a).length >= BATAS_GRATIS.tanda) { kunciPremium("penanda lebih dari " + BATAS_GRATIS.tanda); return; }
    const max = rd.scrollHeight - rd.clientHeight;
    a[k] = { id: rs.id, bab: rs.bab, pct: max > 0 ? Math.min(1, rd.scrollTop / max) : 0, w: Date.now() };
    toast("Penanda dipasang di bab " + (rs.bab + 1));
  }
  store.set("kisova-tanda", a);
  segarTombolTanda();
});

/* bilah kecil yang muncul saat teks dipilih */
const sbar = el("div", "sbar", `<button type="button" data-a="sorot">${ik("sorot", 14)} Sorot</button><button type="button" data-a="kartu">${ik("kutip", 14)} Kartu</button><button type="button" data-a="salin">${ik("salin", 14)} Salin</button>`);
sbar.hidden = true;
rd.append(sbar);
let pilih = null, sbT = null;
function bacaPilihan() {
  const sel = window.getSelection();
  if (rd.hidden || !sel || sel.isCollapsed || !sel.rangeCount) return null;
  const r = sel.getRangeAt(0), isi = $("#rIsi");
  if (!isi.contains(r.startContainer) || !isi.contains(r.endContainer)) return null;
  const tmp = document.createElement("div"); tmp.append(r.cloneContents()); tmp.querySelectorAll(".pbub").forEach((x) => x.remove());
  const t = tmp.textContent.replace(/\s+/g, " ").trim();
  if (t.length < 3) return null;
  const para = (n) => (n.nodeType === 1 ? n : n.parentElement).closest("p");
  const p1 = para(r.startContainer), p2 = para(r.endContainer);
  let idx = -1;
  if (p1 && p1 === p2) { const b = p1.querySelector(".pbub"); if (b) idx = +b.dataset.p; }
  return { t, p: idx, rect: r.getBoundingClientRect() };
}
document.addEventListener("selectionchange", () => {
  clearTimeout(sbT);
  sbT = setTimeout(() => {
    pilih = bacaPilihan();
    if (!pilih) { sbar.hidden = true; return; }
    sbar.hidden = false;
    const w = sbar.offsetWidth || 200, r = pilih.rect;
    const kasar = window.matchMedia && matchMedia("(pointer: coarse)").matches;
    const x = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), innerWidth - w - 8);
    let y = kasar ? r.bottom + 36 : r.top - 52;
    if (y < 64) y = r.bottom + 12;
    y = Math.min(y, innerHeight - 64);
    sbar.style.left = x + "px";
    sbar.style.top = y + "px";
  }, 180);
});
sbar.addEventListener("mousedown", (e) => e.preventDefault());
sbar.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-a]");
  if (!b || !pilih) return;
  const p = pilih;
  if (b.dataset.a === "sorot") simpanSorot(p);
  else if (b.dataset.a === "kartu") kartuKutipan(p.t);
  else salinKutipan(p.t);
  window.getSelection().removeAllRanges();
  sbar.hidden = true;
});
function simpanSorot(p) {
  if (!wajibMasuk("menyimpan sorotan")) return;
  if (p.p < 0) { toast("Pilih teks di dalam satu paragraf untuk menyorot"); return; }
  const asli = byId(rs.id).bab[rs.bab].isi[p.p], t = p.t.slice(0, 400);
  if (!asli.includes(t)) { toast("Bagian ini tidak bisa disorot, coba pilih teks yang lebih pendek"); return; }
  const a = sorotAll(), k = rs.id + ":" + rs.bab, l = (a[k] = a[k] || []);
  if (l.some((x) => x.p === p.p && x.t === t)) { toast("Bagian ini sudah disorot"); return; }
  l.push({ p: p.p, t, w: Date.now() });
  store.set("kisova-sorot", a);
  segarSorot();
  toast("Sorotan tersimpan");
}
function hapusSorot(id, bab, w) {
  const a = sorotAll(), k = id + ":" + bab;
  a[k] = (a[k] || []).filter((x) => x.w !== w);
  if (!a[k].length) delete a[k];
  store.set("kisova-sorot", a);
}
async function salinKutipan(t) {
  const n = byId(rs.id);
  try { await navigator.clipboard.writeText(`“${t}” — ${n.penulis}, ${n.judul}`); toast("Kutipan disalin"); }
  catch (e) { toast("Tidak bisa menyalin di perangkat ini"); }
}
$("#rIsi").addEventListener("click", async (e) => {
  const m = e.target.closest("mark.sorot");
  if (!m || String(window.getSelection())) return;
  const w = +m.dataset.w;
  if (!(await konfirmasi({ judul: "Hapus sorotan?", pesan: "Sorotan pada teks ini akan dihapus.", ya: "Hapus", bahaya: true }))) return;
  hapusSorot(rs.id, rs.bab, w);
  segarSorot();
});
/* Kartu kutipan: teks pilihan jadi gambar bergaya sampul novel */
async function gambarKartu(n, teks) {
  const W = 1080, H = 1350, M = 100, c = document.createElement("canvas");
  c.width = W; c.height = H;
  const g = c.getContext("2d");
  const serif = 'Fraunces, "Crimson Pro", Georgia, serif', sans = '"DM Sans", system-ui, sans-serif';
  try { await document.fonts.load("italic 400 48px Fraunces"); await document.fonts.load("700 40px 'DM Sans'"); } catch (e) { /* pakai font cadangan */ }
  const gr = g.createLinearGradient(0, 0, W, H);
  gr.addColorStop(0, n.warna[0]); gr.addColorStop(1, n.warna[1]);
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.fillStyle = "rgba(0,0,0,.3)"; g.fillRect(0, 0, W, H);
  g.textBaseline = "alphabetic";
  g.fillStyle = "rgba(255,255,255,.16)"; g.font = `700 360px ${serif}`; g.fillText("“", 70, 380);
  const t = teks.length > 360 ? teks.slice(0, 357).trimEnd() + "…" : teks;
  const bungkus = (sz) => {
    g.font = `italic 400 ${sz}px ${serif}`;
    const out = []; let cur = "";
    t.split(" ").forEach((k) => {
      const u = cur ? cur + " " + k : k;
      if (g.measureText(u).width > W - 2 * M && cur) { out.push(cur); cur = k; } else cur = u;
    });
    if (cur) out.push(cur);
    return out;
  };
  let fs = t.length > 220 ? 48 : t.length > 120 ? 58 : 70, baris = bungkus(fs);
  while (baris.length * fs * 1.4 > 700 && fs > 28) { fs -= 2; baris = bungkus(fs); }
  g.fillStyle = "#fff"; g.font = `italic 400 ${fs}px ${serif}`;
  let y = 400 + (700 - baris.length * fs * 1.4) / 2 + fs;
  baris.forEach((b) => { g.fillText(b, M, y); y += fs * 1.4; });
  const muat = (str, bobot, sz, fam) => { let k = sz; g.font = `${bobot} ${k}px ${fam}`; while (g.measureText(str).width > W - 2 * M && k > 22) { k -= 2; g.font = `${bobot} ${k}px ${fam}`; } };
  g.fillStyle = "#e3b567"; g.fillRect(M, 1120, 90, 6);
  g.fillStyle = "#fff"; muat(n.judul, 700, 46, sans); g.fillText(n.judul, M, 1190);
  g.fillStyle = "rgba(255,255,255,.82)"; muat(n.penulis, 500, 34, sans); g.fillText(n.penulis, M, 1240);
  g.textAlign = "right"; g.fillStyle = "rgba(255,255,255,.7)"; g.font = `700 36px ${serif}`; g.fillText("Kisova", W - M, 1290);
  g.textAlign = "left";
  return c;
}
async function kartuKutipan(teks, id) {
  const n = byId(id || rs.id);
  if (!n) return;
  toast("Membuat kartu kutipan…");
  const c = await gambarKartu(n, teks);
  c.toBlob(async (blob) => {
    if (!blob) { toast("Kartu gagal dibuat"); return; }
    const file = new File([blob], `kutipan-${n.id}.png`, { type: "image/png" });
    try {
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: n.judul }); return; }
    } catch (e) { if (e && e.name === "AbortError") return; }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = file.name;
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    toast("Kartu kutipan diunduh");
  }, "image/png");
}
async function bukaTanda(x) {
  await bukaBaca(x.id, x.bab);
  setTimeout(() => { rd.scrollTop = Math.max(0, (rd.scrollHeight - rd.clientHeight) * x.pct); }, 80);
}
async function bukaSorot(x) {
  await bukaBaca(x.id, x.bab);
  setTimeout(() => { const m = document.querySelector(`#rIsi mark[data-w="${x.w}"]`); if (m) m.scrollIntoView({ block: "center" }); }, 80);
}
function renderTabTanda(box) {
  const t = Object.values(tandaAll()).filter((x) => byId(x.id)).sort((a, b) => b.w - a.w);
  const s = [];
  Object.entries(sorotAll()).forEach(([k, l]) => {
    const i = k.lastIndexOf(":"), id = k.slice(0, i), bab = +k.slice(i + 1);
    if (byId(id)) l.forEach((x) => s.push({ id, bab, p: x.p, t: x.t, w: x.w }));
  });
  s.sort((a, b) => b.w - a.w);
  if (!t.length && !s.length) {
    box.append(el("p", "empty", "Belum ada penanda atau sorotan. Di ruang baca, tekan ikon penanda untuk menandai bab, atau pilih teks lalu tekan “Sorot”."));
    return;
  }
  if (t.length) {
    box.append(el("h3", "ptab__h", "Penanda halaman"));
    t.forEach((x) => {
      const n = byId(x.id), row = el("div", "tandarow");
      const item = itemRiwayat(n, `<b>${esc(n.judul)}</b><span>Bab ${x.bab + 1} · ${Math.round(x.pct * 100)}% · ${tglJam(x.w)}</span>`, () => { $("#profil").close(); bukaTanda(x); });
      const h = el("button", "btn btn--ghost-d btn--mini", "Hapus");
      h.type = "button";
      h.setAttribute("aria-label", `Hapus penanda ${n.judul} bab ${x.bab + 1}`);
      h.addEventListener("click", () => { const a = tandaAll(); delete a[x.id + ":" + x.bab]; store.set("kisova-tanda", a); renderPTab(); });
      row.append(item, h);
      box.append(row);
    });
  }
  if (s.length) {
    box.append(el("h3", "ptab__h", "Sorotan"));
    s.forEach((x) => {
      const n = byId(x.id), c = el("div", "sorotkartu", `<blockquote>“${esc(x.t)}”</blockquote><span>${esc(n.judul)} · Bab ${x.bab + 1}</span>`);
      const aks = el("div", "sorotkartu__aks");
      const baca = el("button", "btn btn--ghost-d btn--mini", "Baca");
      baca.type = "button";
      baca.addEventListener("click", () => { $("#profil").close(); bukaSorot(x); });
      const hapus = el("button", "btn btn--ghost-d btn--mini", "Hapus");
      hapus.type = "button";
      hapus.addEventListener("click", () => { hapusSorot(x.id, x.bab, x.w); renderPTab(); });
      const kartu = el("button", "btn btn--ghost-d btn--mini", ik("kutip", 14) + " Kartu");
      kartu.type = "button";
      kartu.addEventListener("click", () => kartuKutipan(x.t, x.id));
      aks.append(baca, kartu, hapus);
      c.append(aks);
      box.append(c);
    });
  }
}

/* ---------- mulai ---------- */
renderHero();
renderKategori();
renderTop10();
renderRekomendasi();
renderSpot();
renderStats();
renderProfil();
renderTabs();
renderAsal();
renderGrid();
badgeNotif();
renderDaftarTabs();
pindahHalaman(HALAMAN.includes(location.hash.slice(1)) ? location.hash.slice(1) : "beranda", false);
const hash0 = decodeURIComponent(location.hash.slice(1));
if (byId(hash0)) bukaDetail(hash0);

/* ---------- Kursor aesthetic: aura gradien + ekor bintang + pegas ---------- */
(function kursorAesthetic() {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const wrap = el("div", "kur");
  wrap.setAttribute("popover", "manual");
  wrap.setAttribute("aria-hidden", "true");
  const aura = el("div", "kur__aura"), dot = el("div", "kur__dot");
  const N = 9, tail = [];
  for (let i = 0; i < N; i++) { const t = el("i", "kur__tail"); const z = 9 - i * 0.8; t.style.width = t.style.height = z + "px"; t.style.opacity = (0.5 - i * 0.05).toFixed(2); wrap.append(t); tail.push({ e: t, x: 0, y: 0, vx: 0, vy: 0 }); }
  wrap.append(aura, dot);
  document.body.append(wrap);
  const naik = () => { try { wrap.hidePopover(); wrap.showPopover(); } catch (x) {} };
  naik();
  new MutationObserver(naik).observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"] });
  const root = document.documentElement;
  root.classList.add("kursor-on");

  const m = { x: -100, y: -100 };
  const a = { x: -100, y: -100, vx: 0, vy: 0, s: 1, vs: 0, rot: 0 };
  const d = { x: -100, y: -100, vx: 0, vy: 0 };
  let ts = 1, tampil = false, bar = false;

  addEventListener("pointermove", (e) => {
    m.x = e.clientX; m.y = e.clientY;
    if (!tampil) { tampil = true; [a, d, ...tail].forEach((o) => { o.x = m.x; o.y = m.y; }); root.classList.add("kursor-tampil"); }
    const t = e.target.closest && e.target.closest("input,textarea,select,.card,.chip,a,button,label,[role=button],[role=radio]");
    let s = 1;
    bar = false;
    if (t) {
      if (/^(INPUT|TEXTAREA)$/.test(t.tagName)) { bar = true; s = 0.5; }
      else if (t.classList.contains("card")) s = 2.3;
      else if (t.classList.contains("chip")) s = 2.1;
      else s = 1.6;
    }
    ts = s;
    root.classList.toggle("kursor-bar", bar);
  }, { passive: true });
  addEventListener("pointerdown", () => { ts = 0.7; });
  addEventListener("pointerup", (e) => { ts = 1; burst(e.clientX, e.clientY); });
  document.addEventListener("mouseleave", () => root.classList.remove("kursor-tampil"));
  document.addEventListener("mouseenter", () => { if (tampil) root.classList.add("kursor-tampil"); });

  const WARNA = ["#ff3d9a", "#8b5cff", "#22d3ee", "#e3b567"];
  function burst(x, y) {
    for (let i = 0; i < 8; i++) {
      const p = el("i", "kur__spark");
      p.style.background = WARNA[i % WARNA.length];
      wrap.append(p);
      const ang = (i / 8) * Math.PI * 2 + Math.random() * 0.6, dist = 26 + Math.random() * 22;
      p.animate([
        { transform: `translate(${x}px,${y}px) translate(-50%,-50%) scale(1)`, opacity: 1 },
        { transform: `translate(${x + Math.cos(ang) * dist}px,${y + Math.sin(ang) * dist}px) translate(-50%,-50%) scale(0)`, opacity: 0 }
      ], { duration: 650 + Math.random() * 200, easing: "cubic-bezier(.2,.9,.3,1.3)" }).onfinish = () => p.remove();
    }
  }
  const pegas = (o, tx, ty, k, dm) => { o.vx = (o.vx + (tx - o.x) * k) * dm; o.x += o.vx; o.vy = (o.vy + (ty - o.y) * k) * dm; o.y += o.vy; };

  (function loop() {
    pegas(d, m.x, m.y, 0.38, 0.48);       // titik: cepat, kaku
    pegas(a, m.x, m.y, 0.10, 0.66);       // aura: longgar, pantulan kecil (naikkan 0.66 ke 0.78 utk lebih bergetar)
    a.vs = (a.vs + (ts - a.s) * 0.16) * 0.58; a.s += a.vs; // skala berpegas
    a.rot += 0.8;
    let px = d.x, py = d.y;
    tail.forEach((t, i) => { pegas(t, px, py, 0.30 - i * 0.015, 0.5); px = t.x; py = t.y; t.e.style.transform = `translate(${t.x}px,${t.y}px) translate(-50%,-50%)`; });
    aura.style.transform = `translate(${a.x}px,${a.y}px) translate(-50%,-50%) rotate(${a.rot}deg) scale(${Math.max(0, a.s).toFixed(3)})`;
    dot.style.transform = `translate(${d.x}px,${d.y}px) translate(-50%,-50%)`;
    requestAnimationFrame(loop);
  })();
})();
