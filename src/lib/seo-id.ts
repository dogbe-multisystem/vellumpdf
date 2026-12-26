/**
 * Métadonas das páginas em indonésio (title, description, h1, resume), mesma
 * ordem e mesmos caminhos canônicos franceses que os blocos de seo.ts. Tenu à
 * part pour que seo.ts ne dépasse pas une taille lisible.
 */
import type { PageSeoDraft } from './seo.ts'

export const pagesSeoIdDraft: PageSeoDraft[] = [
  {
    path: '/mentions-legales',
    title: 'Pemberitahuan hukum VellumPDF — penerbit, hosting, hak',
    description:
      'Siapa penerbit VellumPDF, di mana situs ini dihosting, apa yang terjadi pada dokumen Anda, dan hukum mana yang berlaku. Penerbit berkedudukan di Carouge, Jenewa.',
    h1: 'Pemberitahuan hukum',
    resume:
      'VellumPDF diterbitkan oleh DOGBE MULTISYSTEM, perusahaan perseorangan yang berkedudukan di Carouge, kanton Jenewa. Halaman ini menyebutkan identitas lengkap penerbit, alamat pos, alamat kontak, penyedia hosting situs, dan hukum yang berlaku. Dokumen yang diproses dengan VellumPDF tidak dikirim maupun disimpan: hanya berkas situs itu sendiri yang dihosting.',
  },
  {
    path: '/conditions',
    title: 'Syarat dan ketentuan VellumPDF — lisensi Cabinet, Swiss',
    description:
      'Isi lisensi tahunan VellumPDF Cabinet, cara memperbarui dan menghentikannya, apa yang dijamin penerbit. Hukum Swiss, yurisdiksi di Jenewa.',
    h1: 'Syarat dan ketentuan',
    resume:
      'Syarat dan ketentuan vellumpdf.ch mengatur penggunaan gratis alat-alat PDF dan lisensi tahunan VellumPDF Cabinet: isi lisensi, harga dalam franc Swiss yang ditagih melalui Stripe, perpanjangan tahunan dengan kemungkinan penghentian kapan saja sebelum jatuh tempo dan tanpa biaya, penyerahan secara elektronik, batasan tanggung jawab sebesar nilai lisensi, dan yurisdiksi di Jenewa. Penerbitnya adalah DOGBE MULTISYSTEM, perusahaan perseorangan yang berkedudukan di Carouge.',
  },
  {
    path: '',
    title: 'VellumPDF — PDF gratis, 100% privat',
    description:
      'Alat PDF gratis dan tanpa batas di peramban Anda: gabung, sensor, tanda tangani, OCR. Dokumen Anda tidak pernah keluar dari perangkat Anda.',
    h1: 'Alat PDF gratis',
    resume:
      'VellumPDF adalah kumpulan alat PDF yang pemrosesannya berlangsung sepenuhnya di peramban pengguna. Menggabungkan, membagi, mengubah, mengenali teks, menyensor, menandatangani, mengenkripsi, dan mengubah teks yang sudah ada dijalankan secara lokal: tidak ada berkas yang dikirim, disimpan, atau dibaca oleh server. Alat-alat ini gratis, tanpa batas ukuran, dan tanpa perlu membuat akun.',
  },
  {
    path: '/outils',
    title: 'Alat PDF gratis dan lokal — VellumPDF',
    description:
      'Atur, ubah, edit, lindungi, dan optimalkan PDF Anda. Setiap alat berjalan di peramban Anda: tanpa mengirim berkas, tanpa menunggu, tanpa akun.',
    h1: 'Semua alat, tanpa kompromi.',
    resume:
      'Kumpulan ini mencakup pengaturan halaman, konversi, penyuntingan, perlindungan, dan optimasi dokumen PDF. Setiap alat berjalan secara lokal di peramban, tanpa mengirim berkas maupun mendaftar.',
  },
  {
    path: '/tarifs',
    title: 'Harga: gratis untuk semua, lisensi opsional — VellumPDF',
    description:
      'Alat gratis dan tanpa batas. VellumPDF Cabinet menambahkan pernyataan pemrosesan lokal, pemasangan pada jaringan internal, dan dukungan tertulis.',
    h1: 'Gratis untuk Anda. Berbayar bagi yang perlu membuktikannya.',
    resume:
      'Semua alat VellumPDF gratis, tanpa kuota, dan tanpa akun, karena pemrosesan berlangsung di perangkat pengguna dan tidak menimbulkan biaya server. Penawaran berbayar, ditujukan untuk organisasi yang terikat kerahasiaan profesi, menyediakan pernyataan tertulis pemrosesan lokal untuk catatan kegiatan pemrosesan (nLPD/GDPR), versi yang dapat dipasang pada jaringan internal, identitas visual milik klien, dan dukungan tertulis.',
  },
  {
    path: '/confidentialite',
    title: 'Privasi: berkas Anda tetap milik Anda — VellumPDF',
    description:
      'VellumPDF memproses PDF di peramban Anda. Tanpa mengirim berkas, tanpa server, tanpa penyimpanan. Dapat diperiksa dalam sepuluh detik di tab Jaringan.',
    h1: 'Dokumen Anda bukan urusan kami.',
    resume:
      'Alat-alat di vellumpdf.ch berjalan dalam JavaScript dan WebAssembly langsung di peramban pengguna: tidak ada berkas yang diunggah, disimpan, atau dibaca oleh server. Halaman ini menjelaskan cara memeriksa hal ini sendiri melalui tab Jaringan pada alat pengembang, dan merinci beberapa pengecualian: pengunduhan sekali dari sebuah model OCR atau font, dan koneksi langsung antarperangkat pada alat Transfer Perangkat.',
  },
  {
    path: '/attestation',
    title: 'Lembar pemrosesan PDF untuk registrasi RGPD — VellumPDF',
    description:
      'Buat gratis lembar yang menjelaskan pemrosesan lokal PDF Anda, untuk dimasukkan ke dalam registrasi Anda. Dibuat di peramban Anda, dalam hitungan detik.',
    h1: 'Sebuah registrasi membutuhkan jawaban.',
    resume:
      'Halaman ini menghasilkan lembar pemrosesan yang menjelaskan penggunaan VellumPDF: operasi dijalankan secara lokal, tidak ada penerima, tidak ada transfer ke luar Swiss, tidak ada penyimpanan. Dokumen dibuat di peramban dan dapat dimasukkan ke dalam registrasi kegiatan pemrosesan. Dokumen ini menjelaskan cara kerja alat dan bukan nasihat hukum maupun sertifikasi.',
  },
  {
    path: '/faq',
    title: 'Pertanyaan yang sering diajukan — VellumPDF',
    description:
      'Apakah berkas Anda dikirim ke server? Benarkah gratis? Apakah penyensoran bersifat final? Jawabannya, tanpa berbelit-belit.',
    h1: 'Semua yang ingin Anda ketahui.',
    resume:
      'Jawaban atas pertanyaan umum tentang pemrosesan lokal, keramahan biaya, batas ukuran, fungsi tanpa koneksi internet, penyensoran permanen, dan pengenalan teks tanpa layanan eksternal.',
  },
  {
    path: '/metiers/avocats',
    title: 'Alat PDF untuk pengacara dan notaris — VellumPDF',
    description:
      'Sensor dokumen, bandingkan dua kontrak, tandatangani akta tanpa ada yang keluar dari kantor. Pemrosesan lokal, sesuai dengan kerahasiaan profesional.',
    h1: 'Kerahasiaan profesional tidak dapat dialihdayakan.',
    resume:
      'Kantor yang menggunakan paket PDF daring biasa mempercayakan dokumen klien kepada penyedia eksternal, yang merupakan pemrosesan data yang perlu didokumentasikan. VellumPDF menjalankan penyensoran, penggabungan berkas perkara, perbandingan versi, dan tanda tangan langsung di tempat kerja, yang menghilangkan pemrosesan oleh pihak ketiga ini. VellumPDF bukan nasihat hukum maupun sertifikasi dan tidak menggantikan registrasi kantor.',
  },
  {
    path: '/metiers/fiduciaires',
    title: 'Alat PDF untuk fiduciary dan akuntan — VellumPDF',
    description:
      'Proses lima puluh faktur sekaligus, kenali teks dari bukti hasil pindai, arsipkan — tanpa data finansial keluar dari kantor.',
    h1: 'Keuangan klien Anda tetap di rumah.',
    resume:
      'Fiduciary menangani volume besar dokumen berisi nama dan data finansial. VellumPDF memungkinkan pemrosesan massal, pengenalan teks, kompresi, dan ekstraksi halaman di tempat kerja, tanpa mengirim berkas ke penyedia. VellumPDF tidak menawarkan nasihat hukum maupun sertifikasi.',
  },
  {
    path: '/metiers/ressources-humaines',
    title: 'Alat PDF untuk SDM dan penggajian — VellumPDF',
    description:
      'Slip gaji, surat keterangan kerja, berkas lamaran: sensor, perbaiki, dan lindungi tanpa mengirim data pribadi ini ke layanan daring.',
    h1: 'Berkas SDM paling rahasia adalah yang tidak pergi ke mana pun.',
    resume:
      'Departemen SDM menangani data pribadi yang sensitif. VellumPDF memungkinkan penyensoran berkas, perbaikan surat keterangan kerja, pembagian kumpulan slip gaji, dan perlindungan pengiriman, semuanya di tempat kerja, tanpa dikirim ke penyedia eksternal.',
  },
  {
    path: '/metiers/sante',
    title: 'Alat PDF untuk praktik medis dan asuransi — VellumPDF',
    description:
      'Sensor hasil pemeriksaan sebelum mengirimkannya, buat hasil pemeriksaan pindai dapat dicari, susun rekam medis — tanpa data kesehatan keluar dari praktik.',
    h1: 'Kerahasiaan medis tidak berakhir di pintu praktik.',
    resume:
      'Data kesehatan termasuk yang paling sensitif. VellumPDF menjalankan penyensoran, pengenalan teks, penyusunan, dan perlindungan dokumen di perangkat tenaga profesional, tanpa dikirim ke layanan eksternal. VellumPDF tidak menawarkan nasihat medis apa pun maupun sertifikasi.',
  },
  {
    path: '/etude',
    title: 'Ke mana perginya PDF Anda? Pengukuran jaringan — VellumPDF',
    description:
      'Kami mengunggah satu PDF yang sama ke iLovePDF, PDF2Go, dan PDF24 sambil mencatat lalu lintas jaringan: berkas tersebut langsung terkirim ke server di Jerman.',
    h1: 'Ke mana perginya PDF Anda?',
    resume:
      'Studi pengukuran jaringan yang dilakukan pada 29 Agustus 2026 dari Swiss. Satu PDF uji sintetis yang sama diunggah ke alat kompresi beberapa layanan PDF daring, dalam peramban yang diinstrumentasi untuk mencatat setiap permintaan keluar. Hasilnya: iLovePDF mengirim berkas ke api110.ilovepdf.com (OVH, Jerman) sejak diunggah, sebelum klik apa pun; PDF2Go ke www12.pdf2go.com (Hetzner, Nuremberg) disertai permintaan bersamaan ke Microsoft Clarity; PDF24 ke filetools14.pdf24.org (Hetzner, Nuremberg) meskipun ada tanda «Secure» yang ditampilkan. Smallpdf tidak dapat diukur dengan metode ini dan tidak dimasukkan dalam kesimpulan. VellumPDF, dalam pengujian yang sama, tidak mengeluarkan satu pun permintaan jaringan: pemrosesan berjalan di perangkat. Penghapusan yang diumumkan layanan-layanan ini terjadi setelah pengiriman, bukan sebagai penggantinya.',
  },
  {
    path: '/alternatives',
    title: 'Alternatif untuk iLovePDF, Smallpdf, dan Adobe — VellumPDF',
    description:
      'Gerakan yang sama — gabung, kompres, ubah, tanda tangani — tetapi berkas Anda tidak pernah keluar dari perangkat Anda. Perbandingan jujur dengan paket daring.',
    h1: 'Alat yang sama. Jalan yang berbeda untuk berkas Anda.',
    resume:
      'Halaman ini membandingkan VellumPDF dengan paket PDF daring — iLovePDF, Smallpdf, Adobe Acrobat daring, PDF24. Perbedaannya bukan pada kualitas, melainkan pada arsitektur: layanan-layanan ini mengirim berkas ke server mereka lalu menghapusnya setelah jangka waktu tertentu, sedangkan VellumPDF menjalankan pemrosesan di peramban, di perangkat, tanpa pengiriman. Akibatnya: tanpa akun, tanpa kuota, tanpa tanda air, dapat berfungsi tanpa koneksi, dan dapat diperiksa hanya dengan memutus koneksi internet.',
  },
  {
    path: '/bourse',
    title: 'Berkas beasiswa dalam PDF: sensor, gabung, kirim — VellumPDF',
    description:
      'Rekening koran mengungkap lebih dari saldo yang diminta. Sensor yang tidak diminta, gabungkan semua dokumen menjadi satu PDF, penuhi tenggat waktu. Gratis.',
    h1: 'Untuk beasiswa, harus menunjukkan rekening bank terlebih dahulu.',
    resume:
      'Beasiswa, bantuan tempat tinggal, subsidi kanton: formulir hanya meminta satu saldo atau satu baris, tetapi untuk membuktikannya diminta rekening koran lengkap, surat ketetapan pajak orang tua, kadang putusan perceraian. Dokumen-dokumen ini berasal dari beberapa orang, dalam berbagai format, dengan tenggat waktu kanton yang tidak bisa diundur. Ketiga masalah ini diselesaikan di peramban, tanpa akun dan tanpa kuota — dan semuanya tidak pernah keluar dari perangkat Anda.',
  },
  {
    path: '/memoire',
    title: 'Skripsi/tesis dalam PDF/A: gabung, beri nomor, ubah — VellumPDF',
    description:
      'Isi, lampiran, pernyataan bertanda tangan: satu berkas, penomoran berkelanjutan, daftar isi yang benar, dan PDF/A yang diminta perpustakaan. Gratis, tanpa akun.',
    h1: 'Pengumpulan skripsi besok pagi, dalam satu PDF/A.',
    resume:
      'Isi teks, lampiran, pernyataan keaslian yang ditandatangani, dan sertifikat magang hasil pindai: empat dokumen yang dibuat pada waktu berbeda, yang harus disatukan menjadi satu berkas sebelum dikirim. Sekretariat atau perpustakaan biasanya meminta PDF/A untuk pengarsipan, penomoran halaman berkelanjutan, dan daftar isi yang sesuai dengan halaman sebenarnya — tiga persyaratan yang tidak bisa diselesaikan sendiri oleh pengolah kata. Semua ini terjadi di sini, di peramban, tanpa akun dan tanpa mengirim apa pun ke server.',
  },
  {
    path: '/logement',
    title: 'Berkas sewa dalam PDF, siap dikirim ulang — VellumPDF',
    description:
      'Foto dokumen identitas miring, sepuluh agen properti yang harus dihubungi, satu ukuran maksimum per email. Luruskan, gabungkan, sensor yang berlebih. Gratis.',
    h1: 'Berkas sewa disiapkan sekali dan dikirim sepuluh kali.',
    resume:
      'Di Swiss, berkas sewa yang sama dikirim ke beberapa agen properti dalam hitungan hari: dokumen identitas, slip gaji, surat keterangan bebas tunggakan, kadang surat keterangan dari pemberi kerja. Dokumen-dokumen ini sensitif, harus muat dalam satu PDF di bawah ukuran tertentu, dan disiapkan sekali untuk semua alih-alih setiap kali mengirim. Tiga situasi nyata, diselesaikan di peramban — dokumen Anda tidak pernah ke mana-mana.',
  },
  {
    path: '/candidature',
    title: 'Berkas lamaran dalam PDF: ditolak, harus digabung — VellumPDF',
    description:
      'Portal menolak berkas Anda? Kompres, bagi di bawah batas, gabungkan dokumen menjadi satu PDF, dan sensor yang berlebih. Gratis, tanpa akun.',
    h1: 'Portal menolak berkas Anda pukul 23.40.',
    resume:
      'Lamaran kerja, beasiswa, penerimaan, permohonan magang atau tempat tinggal: tiga penolakan terus berulang di platform pengiriman — berkas terlalu besar, hanya satu PDF yang diterima padahal ada beberapa dokumen, atau diminta menyensor informasi yang tidak diminta. VellumPDF menyelesaikan ketiganya di peramban, tanpa akun dan tanpa kuota: kompresi, pembagian di bawah batas yang benar-benar diukur bukan diperkirakan, penggabungan sesuai urutan yang diminta, penomoran halaman, sensor yang benar-benar menghapus teks dari berkas yang dihasilkan, dan konversi ke PDF/A saat diminta. Dokumen Anda tidak pernah keluar dari perangkat.',
  },
  {
    path: '/etudiants',
    title: 'PDF gratis untuk mahasiswa, tanpa akun maupun kuota — VellumPDF',
    description:
      'Kompres tugas yang berat, skripsi dengan lampiran, jadikan modul hasil pindai dapat dicari. Gratis, tanpa mendaftar, dan tidak ada yang keluar dari perangkat Anda.',
    h1: 'Pengumpulan tengah malam seharusnya tidak bergantung pada server.',
    resume:
      'VellumPDF menghimpun alat PDF gratis, tanpa akun, tanpa kuota harian, dan tanpa tanda air, dirancang untuk situasi nyata seorang mahasiswa: pengiriman yang menolak berkas terlalu besar, lampiran yang harus digabungkan menjelang tenggat waktu, modul hasil pindai yang pencariannya tidak berfungsi. Pemrosesan berjalan di peramban, itulah sebabnya tidak ada batasan: tidak ada server yang perlu dibiayai. Skripsi, modul kuliah, dan kontrak magang tetap berada di perangkat mahasiswa.',
  },
  {
    path: '/ecoles',
    title: 'PDF untuk sekolah dan guru, tanpa mengirim berkas — VellumPDF',
    description:
      'Anonimkan soal ujian, cetak dua halaman per lembar, susun berkas seorang siswa. Tidak perlu instalasi apa pun: tidak ada data siswa yang keluar dari komputer.',
    h1: 'Soal ujian murid Anda tidak perlu keluar dari sekolah.',
    resume:
      'VellumPDF menyediakan alat PDF untuk sekolah tanpa perlu memasang apa pun di komputer: cukup peramban yang mutakhir, bahkan di komputer yang dikunci. Dokumen siswa — rapor, surat keterangan, formulir pendaftaran, hasil penilaian — diproses secara lokal, sehingga menghilangkan pengiriman ke pihak ketiga dan operator yang perlu dicatat dalam catatan kegiatan pemrosesan. Alat-alatnya gratis dan tanpa kuota; lisensi Cabinet menambahkan pernyataan tertulis dan pemasangan pada jaringan internal.',
  },
  {
    path: '/outils/lire',
    title: 'Buka PDF gratis, tanpa mengirimnya — VellumPDF',
    description:
      'Pembaca PDF gratis yang membuka dokumen Anda di peramban: perbesar, putar, cari, cetak, kata sandi. Tidak ada berkas yang dikirim ke server.',
    h1: 'Baca PDF',
    resume:
      'VellumPDF membuka dokumen PDF langsung di peramban, tanpa perlu memasang program atau membuat akun: halaman ditampilkan satu per satu, miniatur navigasi, perbesaran, penyesuaian ke lebar atau ke seluruh halaman, rotasi tampilan, dan pencarian teks di seluruh dokumen. Berkas yang dilindungi kata sandi terbuka dengan memasukkannya, dan dokumen asli dapat dicetak atau diunduh apa adanya. Pembukaan dan tampilan dihitung oleh perangkat Anda: berkas tidak dikirim, disimpan, atau dibaca oleh server.',
  },
  {
    path: '/outils/formulaire',
    title: 'Isi formulir PDF gratis, tanpa mengirimnya — VellumPDF',
    description:
      'Lengkapi kolom formulir PDF di peramban Anda lalu kunci jawabannya. Data pribadi Anda tidak pernah keluar dari perangkat Anda.',
    h1: 'Isi formulir PDF',
    resume:
      'VellumPDF membuka kolom formulir PDF — teks, kotak centang, tombol pilihan, daftar dropdown — dan memungkinkan Anda melengkapinya langsung di peramban. Sebuah opsi kemudian mengunci jawaban, sehingga dokumen yang dikirim tidak dapat diubah lagi. Formulir administratif, kontrak, kuesioner SDM: data yang Anda masukkan tetap berada di perangkat Anda, tidak ada server yang melihatnya lewat.',
  },
  {
    path: '/outils/modifier-texte',
    title: 'Edit teks PDF gratis, tanpa mengirimnya — VellumPDF',
    description:
      'Perbaiki teks yang sudah tertulis dalam PDF: klik bagian tertentu dan tulis ulang. Teks lama benar-benar dihapus dari berkas. Gratis, di peramban Anda.',
    h1: 'Edit teks PDF',
    resume:
      'VellumPDF memungkinkan Anda memperbaiki teks yang sudah ada dalam dokumen PDF tanpa perlu memasang program. Setiap bagian yang terdeteksi menjadi dapat diedit: Anda mengklik, menulis ulang, dan teks aslinya dihapus dari berkas yang dihasilkan, bukan sekadar ditutup. Pemrosesan berlangsung sepenuhnya di peramban Anda: dokumen tidak pernah dikirim ke server.',
  },
  {
    path: '/outils/caviarder',
    title: 'Sensor teks di PDF sungguhan, gratis — VellumPDF',
    description:
      'Menyensor teks di PDF berarti menghapusnya dari berkas, bukan menutupinya dengan kotak hitam. VellumPDF melakukannya di peramban Anda, tanpa pengiriman maupun akun.',
    h1: 'Sensor teks di PDF',
    resume:
      'Menyensor teks di PDF berarti menghapus suatu bagian, bukan menutupinya dengan kotak hitam: itulah yang dilakukan VellumPDF, sepenuhnya di peramban. Di atas pratinjau setiap halaman, Anda menggambar kotak di area yang ingin disembunyikan lalu mengonfirmasinya: teks yang ditandai hilang dari berkas yang dihasilkan, sesuatu yang dapat dibuktikan hanya dengan menyalin dan menempelkan area yang sudah dihitamkan. Mode bawaan juga menawarkan deteksi sekaligus untuk IBAN, nomor jaminan sosial, email, telepon, atau tanggal yang perlu disensor, dengan peninjauan sebelum konfirmasi. Dokumen hasil pindai disensor dengan cara yang sama; deteksi otomatis, di sisi lain, memerlukan lapisan teks, yang dapat diperoleh melalui pengenalan karakter jika perlu. Berkas tidak pernah keluar dari perangkat Anda.',
  },
  {
    path: '/outils/ocr',
    title: 'OCR PDF gratis, tanpa mengirim berkas — VellumPDF',
    description:
      'OCR PDF: pengenalan teks membuat dokumen dapat dicari dan disalin, dalam lebih dari seratus bahasa, termasuk Yunani, Sirilik, Arab, dan Tionghoa.',
    h1: 'Pengenalan teks (OCR)',
    resume:
      'Melakukan OCR pada dokumen berarti mengembalikan teks yang dapat dicari dan disalin: VellumPDF melakukannya dari PDF hasil pindai atau sekadar foto berformat JPG atau PNG. Mesin pengenalan berjalan di peramban, dengan berkasnya dihosting di domain VellumPDF sendiri alih-alih layanan kecerdasan buatan eksternal, dan menghasilkan PDF yang dapat dicari sambil mempertahankan tata letak asli. Tersedia lebih dari seratus bahasa: Prancis, Jerman, Italia, Inggris, Spanyol, Portugis, dan Indonesia dilayani langsung oleh VellumPDF, sisanya (Polandia, Yunani, Rusia, Arab, Tionghoa, Jepang…) mengunduh modelnya sekali, pada penggunaan pertama, dari repositori publik proyek Tesseract; lapisan teks PDF yang dapat dicari berlaku untuk semua sistem tulisan, dan persentase keyakinan menyertai hasilnya, untuk menandai hasil pindai yang miring atau berkualitas rendah. Pemrosesan dilakukan dokumen demi dokumen; berkas tidak keluar dari perangkat Anda.',
  },
  {
    path: '/outils/deverrouiller',
    title: 'Buka kunci PDF yang dilindungi, gratis — VellumPDF',
    description:
      'Hapus kata sandi dan pembatasan dari PDF yang Anda punya akses sah untuk membukanya. Pemrosesan lokal, tanpa mengirim berkas.',
    h1: 'Buka kunci PDF',
    resume:
      'Alat ini menghapus enkripsi dan pembatasan dari dokumen PDF yang kata sandinya Anda ketahui atau yang Anda miliki secara sah. Operasi dilakukan di peramban Anda, tanpa berkas yang dikirim ke server.',
  },
  {
    path: '/outils/fusionner',
    title: 'Gabung PDF gratis, tanpa mengirim berkas — VellumPDF',
    description:
      'Gabungkan PDF, gambar JPG atau PNG, dan berkas Word atau Excel menjadi satu PDF, sesuai urutan Anda. Gratis, tanpa batas, tanpa ada yang keluar dari perangkat Anda.',
    h1: 'Gabung PDF',
    resume:
      'Menggabungkan atau menyatukan beberapa PDF menjadi satu dokumen berguna untuk menyusun berkas lamaran, faktur, atau hasil pindai yang tersebar. Di VellumPDF, letakkan berkas Anda, urutkan ulang dengan panah pada daftar — atau urutkan otomatis berdasarkan nama atau tanggal — lalu dapatkan satu PDF sesuai urutan tersebut. Tidak ada batas ukuran yang diberlakukan, tidak ada antrean, tidak perlu membuat akun, karena penyusunannya dihitung oleh perangkat Anda sendiri, bukan oleh server jarak jauh. Berkas hasil tidak mempertahankan metadata maupun markah dokumen asli; buat ulang jika diperlukan.',
  },
  {
    path: '/outils/pdf-a',
    title: 'Ubah PDF ke PDF/A gratis, secara lokal — VellumPDF',
    description:
      'Konversi PDF/A-2B untuk arsip jangka panjang, dua mode: sesuai standar (ISO 19005-2, divalidasi dengan veraPDF) atau setia, teks dipertahankan. Sepenuhnya lokal.',
    h1: 'Ubah ke PDF/A',
    resume:
      'VellumPDF menyiapkan dokumen untuk pengarsipan jangka panjang dalam format PDF/A-2B, dengan pilihan antara mode sesuai standar — halaman dirasterisasi, kesesuaian ISO 19005-2 divalidasi dengan veraPDF — atau mode setia, yang mempertahankan teks tanpa menjamin kesesuaian. Konversi dilakukan di perangkat Anda, tanpa ada berkas yang dikirim ke server.',
  },
  {
    path: '/outils/monter-un-dossier',
    title: 'Susun dosir PDF gratis, secara lokal — VellumPDF',
    description:
      'Gabungkan dokumen Anda menjadi satu PDF: halaman sampul, daftar isi, penomoran, markah, dan ukuran maksimum portal. Tidak ada yang keluar dari perangkat Anda.',
    h1: 'Susun dosir',
    resume:
      'VellumPDF menyusun dokumen dosir lamaran, beasiswa, atau sewa menjadi satu dokumen: setiap berkas diubah menjadi PDF — PDF, foto ponsel, berkas Word, Excel, atau PowerPoint — dan ditempatkan sesuai urutan pilihan, setelah halaman sampul dan, mulai dua berkas, daftar isi yang mencantumkan nomor halaman sebenarnya masing-masing. Halaman diberi nomor, sebuah markah ditempatkan per dokumen, dan judulnya ditulis dalam metadata. Sebuah profil portal kemudian menerapkan batasannya: jika berkas melebihi ukuran maksimum yang tercatat, VellumPDF mengompresnya secara bertingkat dan menunjukkan tingkat yang dipilih; jika ada dokumen wajib yang hilang, VellumPDF menolak membuat berkas sampai Anda memintanya secara eksplisit. Setiap persyaratan portal yang ditampilkan mencantumkan alamat halaman sumbernya dan tanggal pemeriksaannya. Semuanya terjadi di peramban Anda: tidak ada dokumen yang dikirim ke server.',
  },
  {
    path: '/outils/couper-en-deux',
    title: 'Potong halaman PDF jadi dua, gratis — VellumPDF',
    description:
      'Pisahkan halaman ganda buku atau buku catatan hasil pindai menjadi halaman tunggal. Kiri/kanan atau atas/bawah, teks tetap utuh, tanpa mengirim apa pun.',
    h1: 'Potong halaman jadi dua',
    resume:
      'Buku atau buku catatan hasil pindai yang dibuka menghasilkan satu halaman PDF yang berisi dua halaman sekaligus. VellumPDF memotong setiap halaman menjadi dua bagian, kiri-kanan atau atas-bawah, sesuai urutan baca pilihan Anda, dan dapat memotong hanya halaman berorientasi lanskap agar sampul hasil pindai tetap utuh sendiri. Tidak ada gambar yang dihitung ulang: setiap bagian mempertahankan isi aslinya, teks tetap dapat dipilih, dan berkas tidak keluar dari perangkat Anda.',
  },
  {
    path: '/outils/optimiser-web',
    title: 'Optimalkan PDF untuk web (linierkan), gratis — VellumPDF',
    description:
      'Linierkan PDF agar halaman pertama tampil sebelum unduhan di situs selesai. Tanpa kehilangan kualitas dan tanpa mengirim berkas.',
    h1: 'Optimalkan PDF untuk web',
    resume:
      'PDF yang dipublikasikan di situs biasanya diunduh seluruhnya sebelum halaman pertamanya muncul. Linierisasi, juga disebut «Fast Web View», menyusun ulang berkas agar penampil dapat menampilkan halaman pertama sejak byte-byte awal. VellumPDF menerapkannya dengan qpdf, dijalankan di peramban Anda, dan memampatkan berkas tanpa mengubah isi, teks, maupun markahnya.',
  },
  {
    path: '/outils/compresser',
    title: 'Kompres PDF gratis, tanpa mengirim berkas — VellumPDF',
    description:
      'Kompres PDF dan kurangi ukurannya, pada tingkat kualitas pilihan Anda. Pemrosesan lokal dan gratis: berkas Anda tidak keluar dari perangkat.',
    h1: 'Kompres PDF',
    resume:
      'Mengurangi ukuran PDF biasanya diperlukan untuk mengirimnya lewat email atau memenuhi batas formulir daring. VellumPDF menawarkan empat tingkat: «Direkomendasikan», pengaturan bawaan, hanya mengompres ulang gambar yang terlalu berat dan mempertahankan teks tetap dapat dipilih; «Ringan» menulis ulang berkas tanpa kehilangan kualitas; «Seimbang» dan «Maksimum» merasterisasi setiap halaman sebagai gambar JPEG, yang lebih banyak mengurangi ukuran tetapi membuat teks tidak lagi dapat dipilih — berguna untuk hasil pindai, kurang cocok untuk dokumen teks. Berbeda dari alat daring pada umumnya, tidak ada berkas yang dikirim ke server: mengompres PDF secara gratis terjadi sepenuhnya di peramban Anda, tanpa akun maupun batas ukuran yang diberlakukan.',
  },
  {
    path: '/outils/diviser',
    title: 'Bagi PDF gratis, berdasarkan rentang halaman — VellumPDF',
    description:
      'Bagi PDF berdasarkan rentang halaman, halaman demi halaman, dalam blok teratur, atau halaman ganjil dan genap. Pemrosesan lokal, gratis, dan tanpa batas.',
    h1: 'Bagi PDF',
    resume:
      'VellumPDF membagi dokumen PDF menjadi beberapa berkas terpisah sesuai rentang halaman yang Anda tentukan, misalnya halaman 1 sampai 3 dalam satu berkas dan 4 sampai 10 di berkas lain. Setiap rentang menghasilkan PDF yang rapi, siap diunduh saat itu juga. Pembagian dilakukan di peramban Anda, tanpa mengirim dokumen ke server.',
  },
  {
    path: '/outils/extraire-pages',
    title: 'Ekstrak halaman PDF gratis — VellumPDF',
    description:
      'Pilih halaman yang ingin disimpan dari PDF panjang dan ekspor menjadi dokumen baru. Pemrosesan sepenuhnya lokal: tidak ada berkas yang melewati server.',
    h1: 'Ekstrak halaman PDF',
    resume:
      'Alat ini memungkinkan Anda memilih, dari dokumen PDF yang kadang tebal, hanya halaman yang berguna lalu mengekspornya ke berkas baru. Pemilihan dilakukan dengan menentukan halaman sebelum mengekspor. Ekstraksi dihitung oleh peramban Anda, tanpa pengiriman dokumen asli terlebih dahulu.',
  },
  {
    path: '/outils/supprimer-pages',
    title: 'Hapus halaman PDF gratis — VellumPDF',
    description:
      'Pilih halaman yang ingin dihapus dari PDF; sisanya tetap dipertahankan sesuai urutan. Pemrosesan lokal, gratis, dan tanpa batas, tanpa mengirim berkas.',
    h1: 'Hapus halaman PDF',
    resume:
      'Alat ini memungkinkan Anda menentukan halaman dokumen PDF yang ingin dihapus, baik satu halaman maupun beberapa rentang sekaligus. Halaman yang tersisa mempertahankan urutan asli dalam berkas yang dihasilkan. Penghapusan dihitung di peramban Anda, tanpa pengiriman dokumen terlebih dahulu.',
  },
  {
    path: '/outils/organiser',
    title: 'Atur halaman PDF gratis — VellumPDF',
    description:
      'Atur PDF: urutkan ulang atau hapus halaman dari tampilan miniatur lalu ekspor. Gratis, di peramban Anda, tanpa mengirim berkas.',
    h1: 'Atur halaman PDF',
    resume:
      'Mengatur PDF dengan VellumPDF berarti mengurutkan ulang atau menghapus halaman dari tampilan miniatur, bukan menebak-nebak berdasarkan nomor halaman semata. Setiap halaman tampil sebagai pratinjau; halaman diseret ke tempat baru atau dipindahkan dengan dua panah, satu tombol memutarnya seperempat putaran, tombol lain menyisipkan halaman kosong, dan tombol terakhir menghapusnya — halaman yang dihapus tetap terlihat berwarna abu-abu hingga diekspor, dan masih bisa dipulihkan. Pengaturan visual ini mencegah Anda menebak isi suatu halaman hanya dari posisinya dalam dokumen. Hanya menggandakan halaman yang memerlukan alat lain. Pengurutan dihitung secara lokal, di peramban Anda, tanpa mengirim berkas maupun membuat akun.',
  },
  {
    path: '/outils/pivoter',
    title: 'Putar halaman PDF gratis — VellumPDF',
    description:
      'Luruskan hasil pindai yang miring atau halaman terbalik: putar seluruh dokumen atau hanya halaman pilihan. Gratis, lokal, dalam hitungan detik.',
    h1: 'Putar PDF',
    resume:
      'Alat ini memutar halaman PDF sebesar 90°, 180°, atau 270°, pada seluruh dokumen atau hanya sebagian halaman terpilih — berguna setelah hasil pindai yang arahnya keliru. Rotasi diterapkan seketika di peramban, dan berkas yang dihasilkan siap diunduh. Tidak ada yang dikirim ke server.',
  },
  {
    path: '/outils/redimensionner',
    title: 'Ubah ukuran PDF gratis, ke A4 — VellumPDF',
    description:
      'Ubah PDF A3 menjadi A4, atau samakan ukuran semua halaman — dari A0 hingga A6, Letter, atau ukuran khusus. Gratis, di peramban Anda.',
    h1: 'Ubah ukuran PDF',
    resume:
      'Mengubah ukuran PDF menskalakan semua halaman agar memiliki satu ukuran yang sama — dari A0 hingga A6, Letter, ukuran khusus, atau skala tersendiri —, yang memungkinkan, misalnya, mengubah PDF A3 menjadi A4 sebelum mencetaknya di printer kantor. Isi setiap halaman diskalakan dengan proporsi yang sama lalu diposisikan di tengah dengan margin yang sama, tanpa diregangkan maupun dipotong; orientasi potret atau lanskap secara bawaan mengikuti orientasi masing-masing halaman, atau bisa diterapkan seragam ke semuanya. Alat ini sangat berguna untuk menyeragamkan dokumen dengan halaman yang tidak seragam sebelum dicetak. Perhitungan dilakukan sepenuhnya di peramban Anda, gratis dan tanpa dikirim ke server.',
  },
  {
    path: '/outils/livret',
    title: 'Buat buklet PDF gratis, daring — VellumPDF',
    description:
      'Tempatkan dua atau empat halaman PDF pada setiap lembar, untuk mencetak dokumen dengan lebih sedikit kertas. Pemrosesan lokal, gratis, dan tanpa batas.',
    h1: 'Buat buklet',
    resume:
      'Alat ini mengelompokkan dua atau empat halaman dokumen PDF pada setiap lembar cetak, dengan urutan yang benar untuk penjilidan buklet. Jumlah lembar yang diperlukan untuk mencetak pun berkurang sebanding. Tata letak dihitung di peramban Anda, tanpa mengirim dokumen ke server.',
  },
  {
    path: '/outils/poster',
    title: 'Cetak PDF sebagai poster, gratis — VellumPDF',
    description:
      'Bagikan satu halaman PDF ke dalam kisi lembar A4, A3, atau Letter untuk dicetak dan direkatkan, dengan tumpang tindih dan tanda potong. Lokal, gratis.',
    h1: 'Cetak sebagai poster',
    resume:
      'VellumPDF memperbesar satu halaman PDF dan membagikannya ke beberapa lembar A4, A3, atau Letter, yang kemudian disatukan setelah dicetak untuk menghasilkan poster berukuran besar — berguna tanpa printer format besar. Tumpang tindih yang dapat disesuaikan antarlembar memudahkan penempelan, dan tanda potong opsional menunjukkan tempat memotong dan cara mengarahkan setiap lembar. Perhitungan dilakukan di peramban Anda, tanpa mengirim dokumen ke server.',
  },
  {
    path: '/outils/imprimerie',
    title: 'Siapkan PDF untuk percetakan, gratis — VellumPDF',
    description:
      'Tambahkan bleed, tanda potong, dan tanda register pada PDF sebelum dikirim ke percetakan. TrimBox dan BleedBox disesuaikan otomatis. Lokal, gratis.',
    h1: 'Siap untuk percetakan',
    resume:
      'Alat ini menambahkan pada dokumen PDF elemen-elemen yang diharapkan sebuah percetakan profesional: bleed dengan lebar pilihan, tanda potong di setiap sudut halaman, dan secara opsional tanda register serta batang warna. Zona TrimBox dan BleedBox berkas ditentukan otomatis, beserta MediaBox yang diperbesar. Semua perhitungan berlangsung di peramban Anda, tanpa mengirim dokumen ke layanan daring.',
  },
  {
    path: '/outils/pdf-vers-images',
    title: 'Ubah PDF ke gambar PNG atau JPG, gratis — VellumPDF',
    description:
      'Ekspor setiap halaman PDF sebagai gambar PNG atau JPG, pada tingkat kualitas pilihan Anda, dikumpulkan dalam satu berkas ZIP. Konversi lokal dan gratis.',
    h1: 'PDF ke gambar',
    resume:
      'VellumPDF mengubah setiap halaman PDF menjadi berkas gambar PNG atau JPG, dengan tiga tingkat kualitas tersedia sesuai penggunaan yang dituju, dari pengiriman cepat hingga pencetakan. Hasilnya diberikan dalam satu berkas ZIP yang siap diunduh. Konversi dijalankan di peramban Anda, tanpa melalui layanan konversi daring.',
  },
  {
    path: '/outils/extraire-images',
    title: 'Ekstrak gambar dari PDF gratis — VellumPDF',
    description:
      'Ambil semua gambar yang tertanam dalam PDF, masing-masing diekspor sebagai berkas terpisah dalam ZIP. Pemrosesan lokal, gratis, dan tanpa batas.',
    h1: 'Ekstrak gambar dari PDF',
    resume:
      'Alat ini menelusuri dokumen PDF dan mengambil setiap gambar yang tertanam di dalamnya, untuk mengekspornya sebagai berkas terpisah alih-alih membiarkannya terkunci dalam dokumen. Gambar yang diekstrak dikumpulkan dalam satu berkas ZIP yang siap diunduh. Ekstraksi dilakukan di peramban Anda, tanpa mengirim PDF ke server.',
  },
  {
    path: '/outils/images-vers-pdf',
    title: 'Ubah JPG dan PNG ke PDF gratis — VellumPDF',
    description:
      'Gabungkan beberapa foto atau hasil pindai JPG dan PNG menjadi satu dokumen PDF, sesuai urutan pilihan Anda. Gratis, tanpa batas, diproses secara lokal.',
    h1: 'Gambar ke PDF',
    resume:
      'Alat ini menggabungkan beberapa berkas gambar, JPG atau PNG, menjadi satu dokumen PDF yang tersusun rapi — praktis untuk mengirim serangkaian foto atau hasil pindai sebagai satu berkas. Anda menyeret gambar-gambar, mengatur urutannya, dan mendapatkan PDF-nya. Semuanya terjadi di peramban Anda, tanpa dikirim ke layanan eksternal.',
  },
  {
    path: '/outils/pdf-vers-texte',
    title: 'Ekstrak teks PDF ke .txt, gratis — VellumPDF',
    description:
      'Ambil semua teks yang ada dalam PDF, halaman demi halaman, ke dalam berkas .txt yang dapat digunakan kembali. Ekstraksi lokal, tanpa mengirim dokumen secara daring.',
    h1: 'PDF ke teks',
    resume:
      'VellumPDF mengekstrak teks dari dokumen PDF dan menyajikannya dalam berkas .txt, tersusun halaman demi halaman, untuk digunakan kembali di editor teks atau alat lain. Ekstraksi ini berdasarkan teks yang benar-benar ada dalam berkas, tanpa menggunakan layanan kecerdasan buatan eksternal. Pemrosesan berlangsung sepenuhnya di peramban Anda.',
  },
  {
    path: '/outils/compter-mots',
    title: 'Hitung Kata PDF Online Gratis — VellumPDF',
    description:
      'Hitung jumlah kata dan karakter (dengan atau tanpa spasi) dalam PDF, per halaman atau rentang halaman. Gratis, tanpa daftar, file tidak diunggah ke mana pun.',
    h1: 'Hitung kata di PDF',
    resume:
      'VellumPDF menghitung jumlah kata dalam PDF, karakternya dengan dan tanpa spasi, serta jumlah halamannya, lalu memperkirakan waktu baca dan waktu bicara. Hasil ditampilkan per halaman dan bisa dibatasi pada rentang halaman tertentu, misalnya untuk melewatkan halaman sampul atau daftar pustaka skripsi. Kata dihitung seperti di pengolah kata, dan teks Mandarin, Jepang, atau Thai dipecah menjadi kata menurut kamus browser. PDF dibaca di browser Anda dan tidak dikirim ke mana pun.',
  },
  {
    path: '/outils/pdf-vers-markdown',
    title: 'Ubah PDF ke Markdown, gratis — VellumPDF',
    description:
      'Ubah PDF menjadi berkas Markdown terstruktur: judul disimpulkan dari ukuran huruf dokumen. Pemrosesan lokal, gratis, tanpa pengiriman.',
    h1: 'PDF ke Markdown',
    resume:
      'VellumPDF menganalisis format PDF — ukuran huruf, hierarki visual — untuk menyimpulkan struktur judul dan menghasilkan berkas Markdown yang tersusun rapi, bukan sekadar satu blok teks. Hasilnya dapat langsung digunakan kembali di editor dokumentasi atau generator situs statis. Konversi berlangsung sepenuhnya di peramban Anda.',
  },
  {
    path: '/outils/assistant',
    title: 'Ringkas PDF gratis, secara lokal — VellumPDF',
    description:
      'Ringkas PDF, ajukan pertanyaan kepadanya, atau terjemahkan sebuah bagian: model bahasa kecil yang berjalan di perangkat Anda, tanpa mengirim dokumen.',
    h1: 'Asisten PDF lokal',
    resume:
      'VellumPDF mengunduh sekali, di peramban Anda, sebuah model bahasa kecil yang kemudian menjawab sepenuhnya di perangkat Anda: ringkasan, jawaban atas pertanyaan, ekstraksi tanggal dan nilai, terjemahan sebuah bagian. Dokumen tidak pernah dikirim ke server; hanya modelnya, yang ukurannya diumumkan sebelum klik yang mengunduhnya, yang berasal dari tempat lain. Kualitasnya tetap sekadar model kecil, bukan setara ahli hukum.',
  },
  {
    path: '/outils/transfert-appareils',
    title: 'Dari ponsel ke komputer: pindahkan PDF — VellumPDF',
    description:
      'Kirim PDF atau hasil pindai dari ponsel ke komputer dengan memindai kode QR: berkas berpindah langsung antar perangkat, tanpa server maupun email.',
    h1: 'Dari ponsel ke komputer',
    resume:
      'VellumPDF menampilkan kode QR di satu perangkat; perangkat lain memindainya dengan kamera, lalu kedua peramban membuka koneksi langsung (WebRTC) tempat berkas berpindah dalam dua arah. Hanya dua pesan pemasangan kecil, dienkripsi dengan kunci yang tidak pernah dilihat server kami, yang melewati vellumpdf.ch. Setiap berkas yang diterima diperiksa dengan sidik jari SHA-256. Disarankan menggunakan jaringan Wi-Fi yang sama: beberapa jaringan memblokir koneksi langsung.',
  },
  {
    path: '/outils/editer',
    title: 'Anotasi PDF gratis, daring — VellumPDF',
    description:
      'Tambahkan teks, sorot bagian tertentu, gambar bebas, atau bubuhkan cap gambar pada PDF, langsung di peramban. Gratis, tanpa instalasi.',
    h1: 'Anotasi PDF',
    resume:
      'Alat ini memungkinkan Anda menulis di atas PDF seperti dengan pena: menambahkan teks pada titik tertentu, menyorot suatu bagian, membuat gambar bebas, atau menempatkan gambar sebagai cap. Tidak ada program yang perlu dipasang, anotasi dilakukan langsung di layar. Dokumen yang sudah dianotasi dihasilkan di peramban Anda, tanpa melalui server.',
  },
  {
    path: '/outils/filigrane',
    title: 'Tambahkan tanda air pada PDF gratis — VellumPDF',
    description:
      'Tambahkan tanda air teks atau gambar pada halaman PDF: posisi, mosaik, ukuran, opasitas, sudut, warna, dan font dapat diatur. Lokal, gratis.',
    h1: 'Tambahkan tanda air',
    resume:
      'VellumPDF menempatkan tanda air teks atau gambar (logo, cap) pada semua halaman dokumen PDF atau hanya yang Anda pilih, dengan kendali penuh atas posisi atau mosaik, ukuran, opasitas, sudut, warna, font, dan lapisan, di atas atau di bawah isi. Berguna untuk menandai draf atau dokumen rahasia sebelum dibagikan. Tanda air disematkan di peramban Anda, tanpa mengirim dokumen.',
  },
  {
    path: '/outils/superposer',
    title: 'Tumpangkan dua PDF gratis, daring — VellumPDF',
    description:
      'Terapkan PDF kedua di atas atau di bawah setiap halaman PDF pertama: kop surat, latar halaman, atau bingkai. Pemrosesan lokal, gratis.',
    h1: 'Tumpangkan dua PDF',
    resume:
      'Menumpangkan dua PDF menerapkan dokumen kedua pada setiap halaman dokumen pertama, di atas atau di bawah sesuai pilihan Anda, untuk meniru efek kop surat yang sudah tercetak, latar halaman, atau bingkai dekoratif. Pada mode «ulangi halaman pertama», lapisan yang sama diterapkan ke seluruh dokumen, berapa pun jumlah halamannya; pada mode «per halaman», lapisan mengikuti setiap halaman satu per satu. Latar lebih cocok diletakkan di bawah, sementara bingkai atau keterangan lebih cocok di atas agar tetap terlihat. Kedua berkas PDF diproses sepenuhnya di peramban Anda, gratis dan tanpa dikirim ke server.',
  },
  {
    path: '/outils/numeroter',
    title: 'Beri nomor halaman PDF gratis — VellumPDF',
    description:
      'Tambahkan penomoran halaman pada PDF: enam posisi, format khusus, font, warna, margin, dan halaman berhadapan. Gratis, lokal.',
    h1: 'Beri nomor halaman',
    resume:
      'Alat ini menambahkan nomor halaman pada dokumen PDF, dengan enam posisi di atas atau di bawah, format yang dapat disesuaikan, font, warna, margin, halaman awal dan akhir yang dapat diatur, serta mode halaman berhadapan — seperti yang dilakukan sebuah percetakan profesional. Penomoran dihitung dan disisipkan langsung di peramban Anda. Tidak ada berkas yang dikirim ke server.',
  },
  {
    path: '/outils/signer',
    title: 'Tanda tangani PDF gratis, tanpa mencetak — VellumPDF',
    description:
      'Gambar tanda tangan Anda dengan mouse atau jari lalu tempatkan dengan tepat pada halaman PDF, tanpa mencetak maupun memindai. Gratis, diproses secara lokal.',
    h1: 'Tanda tangani PDF',
    resume:
      'Menandatangani PDF secara daring, dengan VellumPDF, tidak memerlukan pencetakan maupun pemindaian: Anda menggambar tanda tangan di layar, dengan mouse, jari, atau stylus, lalu menempatkannya dengan tepat pada halaman. Tanda tangan disatukan ke dalam berkas langsung di peramban, halaman demi halaman, dan dokumen tidak pernah melewati server eksternal. Latar layar tempat Anda menggambar tidak muncul di PDF akhir: hanya coretannya yang dipertahankan, dengan latar transparan. Tanda tangan tulisan tangan ini tidak memiliki kekuatan hukum setara tanda tangan elektronik yang berkualifikasi; untuk itu, gunakan «Tanda tangani dengan sertifikat».',
  },
  {
    path: '/outils/qr-facture',
    title: 'Faktur QR Swiss gratis, tanpa mengirim apa pun — VellumPDF',
    description:
      'Buat faktur QR Swiss atau tambahkan bagian pembayaran ke faktur PDF Anda: IBAN, QR-IBAN, referensi QR atau RF. Gratis dan tanpa mengirim apa pun.',
    h1: 'Faktur QR Swiss',
    resume:
      'VellumPDF membuat bagian pembayaran faktur QR Swiss, lengkap dengan tanda terima dan kode QR, sesuai Swiss Payment Standards: alamat terstruktur, IBAN atau QR-IBAN yang diverifikasi, referensi QR 27 digit atau referensi kreditur «RF» yang dihitung dari nomor faktur Anda, dan jumlah opsional dalam CHF atau EUR. Bagian ini ditambahkan ke faktur PDF Anda atau menjadi halaman tersendiri. Data bank Anda tidak keluar dari perangkat Anda.',
  },
  {
    path: '/outils/creer-facture',
    title: 'Buat Faktur Swiss dengan QR-bill Gratis — VellumPDF',
    description:
      'Buat faktur Swiss online: item, PPN 8.1 %, total, dan bagian pembayaran QR-bill di bawah halaman. Gratis, tanpa daftar, tidak ada yang diunggah.',
    h1: 'Buat faktur Swiss dengan QR-bill',
    resume:
      'VellumPDF membuat faktur Swiss lengkap dalam format PDF: data Anda di bagian kepala, alamat pelanggan di jendela amplop C5, tabel item, PPN yang dihitung per tarif (8.1 %, 3.8 %, 2.6 % atau 0 %), total yang dibulatkan ke 5 sentim jika Anda mau, dan bagian pembayaran QR-bill di bawah halaman terakhir, sesuai Swiss Payment Standards. Referensi diturunkan dari nomor faktur. Faktur dapat ditulis dalam bahasa Inggris, Prancis, Jerman, atau Italia, dan semua perhitungan dilakukan di browser Anda.',
  },
  {
    path: '/outils/creer-formulaire',
    title: 'Buat formulir PDF yang dapat diisi, gratis — VellumPDF',
    description:
      'Ubah PDF menjadi formulir yang dapat diisi: teks, kotak, daftar, tanggal, tanda tangan. Deteksi kolom otomatis, tanpa mengirim berkas.',
    h1: 'Buat formulir PDF',
    resume:
      'VellumPDF mengubah PDF, atau halaman kosong, menjadi formulir yang diisi langsung di layar: kolom teks satu atau beberapa baris, kotak centang, tombol pilihan tunggal, daftar dropdown, kolom tanggal, dan area tanda tangan. Sebuah tombol menemukan sendiri deretan garis bawah atau titik-titik, garis, kotak kecil, dan bingkai kosong pada formulir cetak, lalu memberi setiap kolom nama sesuai labelnya. Setiap kolom dapat disesuaikan: nama, wajib diisi atau tidak, petunjuk, nilai bawaan, ukuran teks, jumlah maksimum karakter, satu karakter per kotak. Hasilnya adalah formulir PDF standar, dapat diisi di Acrobat Reader, pratinjau macOS, atau peramban; dokumen tidak pernah keluar dari perangkat.',
  },
  {
    path: '/outils/metadonnees',
    title: 'Ubah metadata PDF gratis — VellumPDF',
    description:
      'Lihat, ubah, atau hapus judul, penulis, subjek, kata kunci, dan metadata XMP PDF sebelum membagikannya. Lokal, gratis.',
    h1: 'Metadata PDF',
    resume:
      'Alat ini menampilkan metadata dokumen PDF — judul, penulis, subjek, kata kunci — dan memungkinkan Anda memperbaiki atau menghapusnya sebelum membagikan berkas, misalnya untuk menghapus nama penulis atau program yang tertinggal tanpa disengaja. Perubahan dilakukan di peramban Anda, tanpa mengirim dokumen ke pihak ketiga.',
  },
  {
    path: '/outils/proteger',
    title: 'Lindungi PDF dengan kata sandi, gratis — VellumPDF',
    description:
      'Enkripsi PDF dengan AES-256 menggunakan kata sandi dan batasi, jika perlu, pencetakan, penyalinan, atau penyuntingan. Secara lokal, tanpa mengirim berkas.',
    h1: 'Lindungi PDF',
    resume:
      'VellumPDF mengenkripsi dokumen PDF dengan kata sandi, mengikuti standar AES-256, dan menampilkan secara langsung kekuatan kata sandi yang Anda ketik. Setelah dilindungi, berkas tidak lagi terbuka tanpa kata sandi tersebut. Enkripsi dihitung di peramban Anda: baik dokumen maupun kata sandi tidak dikirim ke server.',
  },
  {
    path: '/outils/nettoyer',
    title: 'Bersihkan PDF gratis, tanpa mengirimnya — VellumPDF',
    description:
      'Hapus JavaScript yang tertanam, tindakan otomatis saat dibuka, dan tindakan yang melekat pada tautan dalam PDF. Pemrosesan lokal, gratis, tanpa pengiriman.',
    h1: 'Bersihkan PDF',
    resume:
      'VellumPDF memeriksa dokumen PDF dan menghapus kode JavaScript yang tertanam, tindakan yang diprogram untuk dijalankan saat dibuka, dan tindakan yang melekat pada tautan yang dapat diklik — mekanisme yang kadang digunakan untuk tujuan berbahaya. Isi dokumen yang terlihat tidak diubah, hanya elemen aktif tersebut yang dihapus. Analisis dan pembersihan dilakukan langsung di peramban Anda.',
  },
  {
    path: '/outils/comparer',
    title: 'Bandingkan dua PDF gratis, daring — VellumPDF',
    description:
      'Letakkan dua versi dokumen yang sama dan lihat apa yang berubah, kata demi kata dalam mode teks atau gambar demi gambar dalam mode visual.',
    h1: 'Bandingkan dua PDF',
    resume:
      'Alat ini membandingkan dua versi dokumen PDF dan menunjukkan apa yang ditambahkan, diubah, atau dihapus, dengan dua mode pembacaan: perbandingan kata demi kata untuk teks, perbandingan gambar demi gambar untuk tata letak. Perbedaan disorot langsung pada halaman. Kedua berkas diproses di peramban Anda, tanpa dikirim ke server.',
  },
  {
    path: '/outils/lot',
    title: 'Proses beberapa PDF gratis, secara berkelompok — VellumPDF',
    description:
      'Terapkan tanda air, rotasi, atau kompresi yang sama pada seluruh kelompok PDF dan unduh hasilnya dalam satu berkas. Pemrosesan lokal.',
    h1: 'Pemrosesan berkelompok',
    resume:
      'VellumPDF menerapkan satu operasi yang sama — tanda air, rotasi, atau kompresi — pada beberapa dokumen PDF sekaligus, sehingga Anda tidak perlu mengulangi langkah yang sama untuk setiap berkas. Hasilnya diberikan dalam satu berkas terkompresi, siap diunduh. Bahkan dengan puluhan berkas, pemrosesan tetap berlangsung secara lokal, di peramban Anda.',
  },
  {
    path: '/outils/chaine',
    title: 'Buat alur pemrosesan PDF, gratis — VellumPDF',
    description:
      'Susun resep berupa tahapan (luruskan, kompres, beri nomor, PDF/A…) dan terapkan ke puluhan berkas. Resep tersimpan, dapat diekspor. Pemrosesan lokal.',
    h1: 'Alur pemrosesan',
    resume:
      'VellumPDF memungkinkan Anda menyusun resep, daftar tahapan berurutan yang dipilih dari operasi-operasi aplikasi, lalu menerapkannya ke beberapa dokumen PDF sekaligus, berbeda dari satu operasi tunggal seperti pada pemrosesan berkelompok. Resep tersimpan di peramban, dapat diganti namanya, diekspor ke berkas teks kecil yang dapat dibagikan, dan diimpor kembali di tempat lain. Setiap berkas yang gagal ditandai dengan namanya beserta tahap yang gagal, tidak pernah tercampur dengan yang berhasil. Pemrosesan, bahkan dengan ratusan berkas, tetap berlangsung secara lokal, di peramban Anda.',
  },
  {
    path: '/outils/rogner',
    title: 'Pangkas margin PDF gratis — VellumPDF',
    description:
      'Pangkas margin PDF pada semua halaman, dengan pratinjau langsung hasilnya sebelum diekspor. Gratis, tanpa batas, di peramban Anda.',
    h1: 'Pangkas PDF',
    resume:
      'Alat ini memangkas margin dokumen PDF pada semua halaman, dengan pratinjau langsung yang menunjukkan hasilnya sebelum dikonfirmasi — praktis untuk menghilangkan tepi hasil pindai yang tidak berguna atau menyesuaikan tata letak. Pemangkasan dihitung di peramban Anda. Tidak ada berkas yang dikirim ke server selama proses berlangsung.',
  },
  {
    path: '/outils/aplatir',
    title: 'Ratakan PDF daring, gratis dan tanpa pengiriman — VellumPDF',
    description:
      'Meratakan PDF menyatukan formulir dan anotasi ke halaman: tidak ada lagi yang dapat diedit dan semuanya tampil sama di mana pun. Gratis, di peramban Anda.',
    h1: 'Ratakan PDF',
    resume:
      'Meratakan PDF menyatukan kolom formulir yang sudah diisi dan anotasi ke dalam isi setiap halaman, untuk menghasilkan dokumen tetap yang tidak dapat lagi diubah, dibatalkan centangnya, atau dipindahkan secara tidak sengaja — penggunaan klasik meratakan PDF sebelum mengarsipkan formulir yang sudah lengkap. Operasi diterapkan sekaligus ke seluruh berkas dan dilakukan sepenuhnya di peramban Anda, tanpa dikirim ke server; PDF yang dilindungi kata sandi perlu dibuka kuncinya terlebih dahulu. Meratakan PDF berbeda dengan melindunginya: menyalin teks dan mencetak tetap memungkinkan. Hasilnya tidak dapat dibatalkan, simpan berkas asli jika formulir masih perlu diubah.',
  },
  {
    path: '/outils/reparer',
    title: 'Perbaiki PDF yang rusak, gratis, daring — VellumPDF',
    description:
      'Membangun ulang struktur internal PDF yang rusak — tabel referensi dibuat ulang — agar dapat dibuka kembali. Pemrosesan lokal, gratis.',
    h1: 'Perbaiki PDF',
    resume:
      'VellumPDF menganalisis PDF yang tidak lagi bisa dibuka atau menampilkan kesalahan, lalu membangun ulang tabel referensi internalnya untuk menghasilkan kembali berkas yang valid. Isi yang masih bisa diselamatkan — teks dan gambar — dipertahankan sebisa mungkin selama proses. Perbaikan dilakukan sepenuhnya di peramban Anda, tanpa mengirim dokumen yang rusak ke server.',
  },
  {
    path: '/outils/ameliorer-scan',
    title: 'Tingkatkan kualitas PDF hasil pindai, gratis — VellumPDF',
    description:
      'Jadikan hasil pindai buram atau foto dokumen mudah dibaca: tanpa bayangan, latar putih, teks lebih tajam, halaman lurus. Gratis, tanpa mengirim berkas.',
    h1: 'Tingkatkan kualitas PDF hasil pindai',
    resume:
      'Halaman yang difoto di tempat berbayang, hasil pindai buram, atau fotokopi pucat kembali terbaca, dan Anda melihat hasilnya sebelum membuatnya. Alat ini memperkirakan warna kertas bagian demi bagian dan mengembalikan masing-masing menjadi putih, sedangkan pengaturan kontras biasa justru menghitamkan bagian yang gelap. Foto dan bidang warna yang tercetak di halaman tetap dipertahankan. Pemrosesan berlangsung sepenuhnya di peramban Anda, tanpa satu halaman pun yang dikirim ke server.',
  },
  {
    path: '/outils/pages-blanches',
    title: 'Hapus halaman kosong PDF, gratis — VellumPDF',
    description:
      'Deteksi halaman kosong dari PDF hasil pindai dan hapus sekaligus. Sensitivitas dapat disesuaikan untuk mengabaikan gangguan dari pemindai. Gratis dan lokal.',
    h1: 'Hapus halaman kosong',
    resume:
      'VellumPDF memeriksa setiap halaman PDF hasil pindai, mengukur proporsi permukaan yang benar-benar terisi tinta sambil mengabaikan pita di tepi — tempat pengumpan kertas sering meninggalkan bayangan atau garis gelap — lalu menampilkan halaman kosong yang sudah ditandai dalam tampilan kisi miniatur. Kontrol sensitivitas menggeser batas antara «halaman kosong» dan «halaman hampir kosong», dan setiap kotak dapat diubah secara manual sebelum diekspor. Halaman yang dipertahankan disalin apa adanya, tanpa dirasterisasi atau dikompres ulang: teks, kualitas, dan ukuran aslinya tetap utuh. Semuanya dihitung oleh peramban Anda, tidak ada halaman yang dikirim ke server.',
  },
  {
    path: '/outils/pages-en-double',
    title: 'Deteksi halaman duplikat PDF, gratis — VellumPDF',
    description:
      'Temukan halaman yang terpindai dua kali dalam PDF dan simpan satu salinan saja. Perbandingan visual dan tekstual, toleransi dapat diatur. Gratis, tanpa pengiriman.',
    h1: 'Deteksi halaman duplikat',
    resume:
      'VellumPDF menghitung sidik visual setiap halaman — sebuah tanda tangan 64-bit yang diturunkan dari frekuensi rendah gambar, tidak terpengaruh gangguan pemindai maupun pergeseran beberapa milimeter — lalu mengelompokkan halaman yang sidiknya sama. Jika dokumen memiliki lapisan teks, lapisan itu juga dibandingkan, sehingga mencegah tertukarnya dua salinan formulir yang sama namun diisi berbeda. Kelompok-kelompok ditampilkan berdampingan: kemunculan pertama dipertahankan, yang berikutnya diusulkan untuk dihapus dan tetap bisa dibatalkan centangnya. Berkas yang dihasilkan mempertahankan halaman asli tanpa mengompresnya ulang, dan analisis dilakukan sepenuhnya di peramban Anda.',
  },
  {
    path: '/outils/redresser',
    title: 'Luruskan hasil pindai PDF, gratis — VellumPDF',
    description:
      'Luruskan halaman hasil pindai yang miring atau terbalik: rotasi terdeteksi per halaman, dapat diperbaiki dengan satu klik. Gratis, lokal, tanpa kehilangan kualitas.',
    h1: 'Luruskan arah hasil pindai',
    resume:
      'VellumPDF menentukan arah baca setiap halaman hasil pindai: distribusi baris teks pertama-tama menunjukkan apakah halaman berbaring atau tegak; untuk membedakan arah yang benar dari yang terbalik, pengenalan teks membaca satu pita halaman dalam dua arah dan memilih hasil yang paling meyakinkan. Rotasi yang diusulkan muncul pada setiap miniatur, sudah diterapkan pada pratinjau, dan satu klik memutarnya lagi seperempat putaran. Koreksi dicatat dalam PDF sebagai instruksi tampilan: tidak ada yang dirasterisasi, tidak ada kehilangan kualitas, dan operasi tetap dapat dibatalkan. Halaman tanpa teks — foto, ilustrasi, halaman kosong — tidak memiliki baris untuk diukur dan tidak berubah. Mesin pengenalan disediakan oleh VellumPDF sendiri dan dijalankan di perangkat Anda: dokumen tidak pernah dikirim.',
  },
  {
    path: '/outils/scanner',
    title: 'Pindai ke PDF gratis dengan ponsel — VellumPDF',
    description:
      'Foto halaman Anda dengan kamera ponsel dan dapatkan PDF beberapa halaman, tanpa aplikasi maupun mengirim berkas ke server.',
    h1: 'Pindai dengan kamera',
    resume:
      'VellumPDF mengubah kamera ponsel atau komputer Anda menjadi pemindai: setiap halaman yang difoto ditambahkan ke daftar yang dapat Anda urutkan ulang atau perbaiki sebelum menghasilkan PDF. Sebuah opsi secara otomatis membersihkan latar dan kontras foto, seperti pemindai sungguhan. Jika kamera tidak tersedia, mengimpor langsung sebuah foto dapat menggantikannya. Tidak ada gambar yang keluar dari perangkat Anda: semua pemrosesan berlangsung di peramban.',
  },
  {
    path: '/outils/rechercher',
    title: 'Cari kata dalam beberapa PDF, gratis — VellumPDF',
    description:
      'Indeks satu folder PDF di peramban Anda dan cari nama, nilai, atau tanggal di semua berkas sekaligus. Tidak ada yang dikirim, gratis.',
    h1: 'Cari di beberapa PDF',
    resume:
      'VellumPDF membaca teks setiap halaman dari folder PDF yang diletakkan di peramban dan menyusunnya dalam indeks IndexedDB milik perangkat itu sendiri. Pencarian yang mengabaikan huruf besar/kecil dan aksen kemudian menemukan nama, nilai, atau tanggal di semua dokumen sekaligus, dengan cuplikan yang disorot per halaman. Indeks hanya berisi teks: berkas itu sendiri tidak pernah disalin, apalagi dikirim ke server, dan sebuah tombol dapat menghapusnya sepenuhnya kapan saja Anda mau. Halaman tanpa teks — hasil pindai yang belum dikenali — dihitung dan ditandai, bukan diabaikan begitu saja.',
  },
  {
    path: '/outils/pdf-vers-word',
    title: 'Ubah PDF ke Word gratis, tanpa mengirim — VellumPDF',
    description:
      'Ubah PDF menjadi Word yang dapat diedit: judul, paragraf, huruf tebal dan miring disimpulkan dari teks. Konversi lokal dan gratis, tanpa mengirim berkas.',
    h1: 'PDF ke Word',
    resume:
      'VellumPDF mengubah dokumen PDF menjadi berkas Word (.docx) yang langsung dapat diedit di Word, LibreOffice, atau Pages. Alat ini mengambil teks dokumen dan menyimpulkan strukturnya darinya — tingkat judul terdeteksi dari ukuran huruf, paragraf tersusun ulang, huruf tebal dan miring dipertahankan — serta memisahkan setiap halaman PDF dengan pemisah halaman. Ini adalah ekspor isi, bukan salinan tata letak: kolom, tabel, gambar, dan posisi persis tidak direproduksi. Konversi dihitung oleh peramban Anda, berkas tidak dikirim maupun disimpan.',
  },
  {
    path: '/outils/pdf-vers-excel',
    title: 'Ubah PDF ke Excel gratis, secara lokal — VellumPDF',
    description:
      'Ekstrak tabel dari PDF ke berkas Excel (.xlsx) atau CSV, satu lembar kerja per halaman, pemisah pilihan Anda. Deteksi lokal dan gratis, tanpa pengiriman.',
    h1: 'PDF ke Excel',
    resume:
      'VellumPDF menemukan tabel dalam dokumen PDF berdasarkan posisi teks pada halaman — spasi yang berulang dari satu baris ke baris lain membentuk kolom — lalu mereproduksinya dalam buku kerja Excel (.xlsx), satu lembar kerja per halaman, atau dalam berkas CSV dengan pemisah yang diharapkan Excel. Nilai yang ditulis dengan format Swiss, seperti 1’234.50, dikenali sebagai angka; nilai yang ambigu dibiarkan sebagai teks alih-alih dikonversi secara keliru. Pratinjau menampilkan baris yang terdeteksi sebelum diunduh, dan dokumen tanpa kisi teratur dapat diekspor baris demi baris. Semuanya dihitung di perangkat Anda.',
  },
  {
    path: '/outils/pdf-vers-powerpoint',
    title: 'PDF ke PowerPoint gratis, tanpa mengirim apa pun — VellumPDF',
    description:
      'Ubah PDF menjadi PowerPoint (.pptx): satu slide setia per halaman, dengan teks pada catatan. Gratis dan tanpa mengirim berkas.',
    h1: 'PDF ke PowerPoint',
    resume:
      'VellumPDF mengubah setiap halaman PDF pilihan Anda menjadi slide PowerPoint sesuai format halaman, sebagai gambar tajam: font, grafik, dan tata letak tetap identik. Teksnya tidak dapat diedit pada slide, tetapi disalin ke catatan presenter, tempatnya tetap terbaca dan dapat dicari. Semuanya dihitung di peramban Anda, tanpa server.',
  },
  {
    path: '/outils/office-vers-pdf',
    title: 'Ubah Word atau Excel ke PDF gratis — VellumPDF',
    description:
      'Ubah berkas .docx, .xlsx, dan .pptx Anda menjadi PDF dengan teks yang dapat dipilih, di peramban Anda. Gratis, tanpa akun, tanpa mengirim dokumen.',
    h1: 'Office ke PDF',
    resume:
      'VellumPDF mengubah dokumen Word (.docx), buku kerja Excel (.xlsx), atau presentasi PowerPoint (.pptx) menjadi PDF tanpa melalui server. Berkas dibaca persis seperti aslinya — paragraf, judul, tebal dan miring, daftar, tabel, gambar, lembar kerja, slide — lalu disusun ulang menjadi PDF dengan teks sungguhan: dapat dipilih, dapat dicari, dan ringan, bukan sekadar tangkapan layar halaman. Tata letak dibangun ulang, bukan disalin: surat, laporan, lembar kerja sederhana, atau presentasi sederhana akan keluar setia, sedangkan tata letak yang rumit dapat bergeser. Header dan footer muncul pada setiap halaman, lengkap dengan nomor halaman; catatan kaki dikumpulkan di akhir; yang tidak dipertahankan — grafik, bentuk mengambang — didaftar setelah konversi alih-alih dihilangkan begitu saja. Format lama .doc, .xls, dan .ppt tidak didukung: simpan dulu dalam format terkini. Beberapa berkas dapat diubah sekaligus dan diunduh dalam satu ZIP. Format OpenDocument LibreOffice (.odt, .ods, .odp), Markdown, dan teks polos juga diterima.',
  },
  {
    path: '/outils/odt-vers-pdf',
    title: 'Ubah ODT ke PDF gratis (LibreOffice) — VellumPDF',
    description:
      'Ubah berkas .odt, .ods, dan .odp menjadi PDF dengan teks yang dapat dipilih, termasuk header, footer, dan markah. Gratis, tanpa mengirim apa pun.',
    h1: 'ODT ke PDF',
    resume:
      'VellumPDF mengubah dokumen teks (.odt), lembar kerja (.ods), atau presentasi (.odp) berformat OpenDocument — format LibreOffice, OpenOffice, dan Collabora — menjadi PDF, tanpa memasang program maupun mengirim berkas. Gaya, judul, daftar bernomor, tabel, gambar, dan tautan dibaca dari dokumen lalu disusun ulang menjadi PDF dengan teks sungguhan, dapat dipilih dan dicari. Header dan footer, lengkap dengan nomor halaman, dipertahankan; catatan kaki dikumpulkan di akhir; judul menjadi markah. Grafik, rumus, dan bentuk gambar tidak dipertahankan: yang hilang didaftar setelah konversi.',
  },
  {
    path: '/outils/markdown-vers-pdf',
    title: 'Ubah Markdown ke PDF gratis — VellumPDF',
    description:
      'Ubah berkas .md atau Markdown yang ditempel menjadi PDF: judul sebagai markah, tabel, kode, daftar tugas, tautan yang dapat diklik. Tanpa mengirim apa pun.',
    h1: 'Markdown ke PDF',
    resume:
      'VellumPDF menata berkas Markdown (.md), atau teks yang ditempel, langsung menjadi PDF di peramban. Sintaks gaya GitHub dipahami: judul, daftar dan daftar tugas, tabel yang rapi, kutipan, blok kode dengan font monospace, teks dicoret, tautan yang dapat diklik. Anda memilih ukuran kertas (A4, Letter, A5), orientasi, margin, font (Helvetica, Times, Courier), ukuran teks, dan penomoran halaman; judul menjadi markah PDF. Gambar yang dirujuk melalui jalur disertakan jika Anda meletakkannya bersama berkas; gambar daring tidak diunduh.',
  },
  {
    path: '/outils/nettoyer-texte-ia',
    title: 'Bersihkan teks ChatGPT atau AI secara gratis — VellumPDF',
    description:
      'Hapus karakter tak terlihat, sisa Markdown, pelacak utm, dan kalimat chatbot dari teks AI. Setiap perbaikan dapat dibatalkan. Gratis, tanpa diunggah.',
    h1: 'Bersihkan teks AI',
    resume:
      'VellumPDF membersihkan teks yang disalin dari ChatGPT, Claude, Gemini, atau Copilot, langsung di peramban. Alat ini menghapus karakter tak terlihat (spasi lebar nol, tanda hubung lunak, tanda arah penulisan), mengganti spasi khusus yang salah tempat serta huruf Sirilik atau Yunani yang terselip di kata Latin, menghapus sisa Markdown (#, **, butir daftar), rujukan sumber yang terlepas seperti 【4:0†source】 atau [1], parameter pelacakan seperti utm_source=chatgpt.com, chip sumber yang ikut tersalin bersama jawaban, serta kalimat pembuka dan penutup chatbot. Setiap perbaikan tercantum dan dapat dibatalkan dengan satu klik. Gaya bahasa yang sering muncul pada AI disorot sebagai petunjuk, tanpa skor: persentase «ditulis oleh AI» tidak ditampilkan, karena detektor semacam itu terlalu sering keliru.',
  },
  {
    path: '/outils/epub-vers-pdf',
    title: 'Ubah EPUB ke PDF gratis — VellumPDF',
    description:
      'Ubah buku digital EPUB menjadi PDF berhalaman: bab, gambar, daftar isi sebagai markah. Gratis, tanpa mengirim buku.',
    h1: 'EPUB ke PDF',
    resume:
      'VellumPDF mengubah buku digital berformat EPUB menjadi PDF berhalaman, langsung di peramban. Bab-bab dipertahankan sesuai urutan baca, lengkap dengan judul, paragraf, daftar, tabel, gambar, dan tautan; daftar isi buku menjadi daftar isi PDF yang dapat diklik. Anda memilih format (A5 secara bawaan, seperti buku saku, atau A4 dan Letter), orientasi, margin, font (Times, Helvetica, Courier), ukuran teks, dan penomoran halaman. Tata letak khas penerbit tidak dipertahankan, dan buku yang dilindungi DRM tidak dapat diubah. Berkas tidak keluar dari perangkat Anda.',
  },
  {
    path: '/outils/rtf-vers-pdf',
    title: 'Ubah RTF ke PDF gratis — VellumPDF',
    description:
      'Ubah dokumen RTF dari WordPad, TextEdit, atau Word menjadi PDF dengan teks sungguhan: format, tabel, gambar. Gratis, tanpa mengirim.',
    h1: 'RTF ke PDF',
    resume:
      'VellumPDF mengubah dokumen berformat RTF (Rich Text Format), format milik WordPad, TextEdit, dan banyak program manajemen, menjadi PDF, tanpa memasang program maupun mengirim berkas. Dokumen dibaca persis seperti aslinya — font, tebal, miring, garis bawah, warna, perataan, indentasi, daftar, tabel sederhana, gambar, dan tautan — lalu disusun ulang menjadi PDF dengan teks sungguhan, dapat dipilih dan dicari. Tata letak dibangun ulang: surat atau catatan akan keluar setia, tata letak yang rumit dapat bergeser. Beberapa berkas dapat diubah sekaligus.',
  },
  {
    path: '/outils/numerotation-bates',
    title: 'Penomoran Bates gratis untuk PDF Anda — VellumPDF',
    description:
      'Bubuhkan cap Bates berkelanjutan (awalan + penghitung) pada satu atau beberapa PDF, untuk produksi dokumen. Pemrosesan lokal, gratis, tanpa pengiriman.',
    h1: 'Penomoran Bates',
    resume:
      'VellumPDF membubuhkan identifikasi Bates berkelanjutan — awalan, penghitung dengan jumlah digit tetap, akhiran opsional — pada setiap halaman satu atau beberapa PDF, sesuai urutan Anda menyusun dokumen. Penghitung terus berlanjut tanpa terputus dari satu berkas ke berkas berikutnya, seperti yang disyaratkan dalam produksi dokumen di kantor hukum, dan sebuah pratinjau menampilkan nomor pertama dan terakhir setiap berkas sebelum dikonfirmasi. Penomoran dihitung langsung di peramban Anda: dokumen Anda, yang kadang bersifat rahasia, tidak pernah melewati server.',
  },
  {
    path: '/outils/diviser-par-taille',
    title: 'Bagi PDF berdasarkan ukuran (MB), gratis — VellumPDF',
    description:
      'Bagi PDF menjadi beberapa bagian di bawah ukuran maksimum (5, 10, 20, 25 MB), untuk mengatasi batas lampiran. Pemrosesan lokal.',
    h1: 'Bagi PDF berdasarkan ukuran',
    resume:
      'VellumPDF membagi PDF yang berukuran besar menjadi beberapa berkas, masing-masing di bawah ukuran maksimum yang Anda pilih, dalam MB — 10 MB secara bawaan, batas paling umum untuk lampiran email. Setiap bagian diukur dari berkas yang benar-benar diekspor, bukan diperkirakan, dan diberikan dalam satu berkas ZIP lengkap dengan jumlah halaman dan ukuran setiap bagian. Satu halaman tunggal yang terlalu berat untuk muat sendiri di bawah batas akan membentuk bagiannya sendiri dan ditandai. Pembagian dihitung di peramban Anda, tanpa dokumen keluar dari perangkat Anda.',
  },
  {
    path: '/outils/signets',
    title: 'Markah PDF gratis: daftar isi yang dapat diklik — VellumPDF',
    description:
      'Baca, ganti nama, dan atur ulang markah PDF, atau buat daftar isi dari awal. Gratis, di peramban Anda, tanpa pengiriman apa pun.',
    h1: 'Markah dan daftar isi PDF',
    resume:
      'VellumPDF membuka daftar isi dokumen PDF dan menjadikannya dapat diedit: setiap markah dapat diganti namanya, diarahkan ke halaman lain, digeser satu tingkat, dipindahkan, atau dihapus. Dokumen tanpa daftar isi dimulai dari daftar kosong, tempat Anda menambahkan entri sendiri untuk mendapatkan kerangka yang dapat diklik — praktis untuk laporan, skripsi, atau kontrak berpuluh-puluh halaman. Berkas yang disimpan mempertahankan teks, gambar, dan font: hanya struktur markah yang ditulis ulang. Baik membaca maupun menulis dilakukan di perangkat Anda, dokumen tidak pernah dikirim ke server.',
  },
  {
    path: '/outils/table-des-matieres',
    title: 'Buat daftar isi PDF gratis — VellumPDF',
    description:
      'VellumPDF mendeteksi judul PDF berdasarkan ukuran huruf dan penomoran, mengusulkan hierarki yang dapat diedit, lalu menyimpannya sebagai markah dan halaman cetak.',
    h1: 'Buat daftar isi',
    resume:
      'VellumPDF menganalisis lapisan teks PDF untuk mendeteksi judul: ukuran huruf lebih besar dari isi teks, tebal, penomoran («1.», «1.2», «Pasal 3»), posisi di bagian atas halaman. Dari situ muncul hierarki dua atau tiga tingkat, sepenuhnya dapat diedit — ganti nama, ubah tingkat, hapus, tambahkan entri — sebelum disimpan dalam dokumen sebagai markah yang dapat diklik. Sebuah opsi juga menambahkan, di awal berkas, halaman daftar isi cetak lengkap dengan setiap judul dan nomor halamannya, disesuaikan dengan halaman yang disisipkan. Analisis dan penyimpanan dilakukan sepenuhnya di peramban Anda.',
  },
  {
    path: '/outils/pieces-jointes',
    title: 'Kelola lampiran PDF, gratis — VellumPDF',
    description:
      'Daftar, ekstrak, tambahkan, atau hapus berkas yang tertanam dalam PDF (nama, ukuran, jenis, deskripsi). Pemrosesan sepenuhnya lokal, tanpa pengiriman.',
    h1: 'Lampiran PDF',
    resume:
      'VellumPDF membaca mekanisme lampiran PDF (yang digunakan faktur elektronik atau dosir hukum untuk menyertakan lampirannya) dan menyusun daftarnya: nama, ukuran, jenis, dan deskripsi setiap berkas. Setiap dokumen diekstrak satu per satu atau sekaligus dalam ZIP; berkas baru, jenis apa pun, ditambahkan hanya dengan meletakkannya, dan lampiran yang sudah ada dihapus dengan satu klik. Tidak ada yang dikirim ke server: baik membaca maupun menulis PDF berlangsung di perangkat Anda.',
  },
  {
    path: '/outils/inspecter',
    title: 'Periksa PDF sebelum dikirim, gratis — VellumPDF',
    description:
      'Penyensoran gagal, versi sebelumnya, metadata, tautan pelacak, jejak AI, skrip: satu laporan sebelum PDF dikirim. Tidak ada yang keluar dari perangkat Anda.',
    h1: 'Pemeriksaan sebelum kirim',
    resume:
      'Sebelum Anda mengirim PDF, VellumPDF menunjukkan dalam satu laporan apa yang diungkapkan dokumen tanpa diketahui penulisnya, tanpa mengubah apa pun: teks yang masih terbaca di bawah kotak hitam, versi sebelumnya yang disimpan oleh penyimpanan inkremental beserta teks di dalamnya, metadata (penulis, perangkat lunak, tanggal), tautan pembawa pelacak (parameter kampanye, ID klik, tautan yang ditulis ulang oleh filter email), sisa teknis dari asisten AI, JavaScript dan tindakan otomatis, teks tak terlihat atau di luar halaman, lampiran, kolom formulir, lapisan opsional, anotasi beserta penulisnya, dan enkripsi. Tidak ada skor «ditulis oleh AI» yang dihitung. Setiap temuan mengarah ke alat VellumPDF yang memperbaikinya, dan laporan dapat diunduh sebagai PDF dengan sidik jari SHA-256 dari berkas yang diperiksa. Pemeriksaan berlangsung sepenuhnya di peramban Anda: dokumen tidak pernah diunggah.',
  },
  {
    path: '/outils/accessibilite',
    title: 'Periksa aksesibilitas PDF, gratis — VellumPDF',
    description:
      'Laporan poin demi poin: judul, bahasa, teks asli atau hasil pindai, tag, teks alternatif, kontras, pembatasan. Tidak ada yang diubah maupun dikirim.',
    h1: 'Pemeriksaan aksesibilitas',
    resume:
      'VellumPDF membaca PDF dan memberi tahu apa yang akan dirasakan seseorang yang tunanetra: apakah dokumen memiliki judul dan meminta untuk menampilkannya, apakah menyatakan bahasanya, apakah berisi teks sungguhan atau hanya gambar hasil pindai, apakah diberi tag untuk pembaca layar, apakah gambar memiliki teks alternatif, apakah judul tersusun secara hierarkis, apakah kolom formulir memiliki deskripsi, apakah kontras mencapai rasio 4,5:1 yang disyaratkan WCAG 2.1, dan apakah pembatasan mengizinkan ekstraksi teks untuk keperluan aksesibilitas. Setiap poin merah mengarah ke alat VellumPDF yang dapat memperbaikinya jika tersedia; laporan diakhiri dengan daftar hal yang tidak diperiksa dan dapat diunduh sebagai berkas teks. Analisis dilakukan sepenuhnya di peramban Anda: dokumen tidak pernah dikirim ke server.',
  },
  {
    path: '/outils/inventaire',
    title: 'Inventaris PDF gratis, ekspor CSV dan Excel — VellumPDF',
    description:
      'Letakkan beberapa PDF dan dapatkan tabel ringkasan (halaman, ukuran, format, penulis, enkripsi, teks, lampiran), dapat diekspor ke CSV atau Excel. Lokal.',
    h1: 'Inventaris PDF',
    resume:
      'VellumPDF menganalisis beberapa PDF sekaligus dan mengambil satu tabel: jumlah halaman, ukuran, format halaman, judul, penulis, tanggal pembuatan, keberadaan enkripsi, keberadaan lapisan teks, dan jumlah lampiran. Tabel ini diekspor ke CSV atau buku kerja Excel, praktis untuk menyusun kumpulan dokumen yang diterima atau diarsipkan. Setiap berkas dibaca langsung oleh peramban Anda, tanpa dikirim ke server.',
  },
  {
    path: '/outils/niveaux-de-gris',
    title: 'Ubah PDF ke skala abu-abu, gratis — VellumPDF',
    description:
      'Ubah PDF berwarna menjadi skala abu-abu agar pencetakan lebih murah: resolusi pilihan Anda, pratinjau sebelum/sesudah. Pemrosesan lokal, tanpa pengiriman.',
    h1: 'Ubah PDF ke skala abu-abu',
    resume:
      'VellumPDF menghilangkan warna dokumen PDF dengan menghitung luminansi yang dirasakan setiap piksel, metode yang mempertahankan kontras asli — logo hijau dan latar biru tidak berakhir pada abu-abu yang sama. Tersedia tiga resolusi, dari 150 dpi untuk dibaca di layar hingga 300 dpi untuk pencetakan profesional, dengan pratinjau sebelum/sesudah pada halaman pertama. Dokumen yang dihasilkan berupa gambar: teks tidak lagi dapat dipilih, dan pengenalan karakter memungkinkan menjadikannya dapat dicari kembali. Konversi dihitung oleh peramban Anda, tanpa mengirim berkas ke server.',
  },
  {
    path: '/outils/retirer-filigrane',
    title: 'Hapus tanda air PDF, gratis — VellumPDF',
    description:
      'Hilangkan tanda air yang ditumpangkan pada PDF — cap, tulisan «DRAF», blok yang berulang — tanpa mengirim apa pun. Gratis dan lokal.',
    h1: 'Hapus tanda air PDF',
    resume:
      'Menghapus tanda air PDF, dengan VellumPDF, berarti menemukan apa yang ditumpangkan pada dokumen — cap, lapisan bernama «Draf» atau «Tanda Air», blok yang berulang secara identik di hampir semua halaman — lalu menghapusnya dari alur isi. Setiap elemen yang terdeteksi muncul lengkap dengan teks dan halaman yang terpengaruh: Anda menandai apa yang harus dihapus, dan pratinjau sebelum/sesudah memastikan hasilnya sebelum diunduh. Tanda air yang menyatu dengan gambar dokumen hasil pindai tidak lagi dapat dipisahkan atau dihapus. Analisis dihitung di peramban Anda, tanpa dikirim ke server, untuk dokumen yang haknya Anda miliki.',
  },
  {
    path: '/outils/signer-certificat',
    title: 'Tanda tangani dengan sertifikat digital, gratis — VellumPDF',
    description:
      'Tandatangani PDF dengan sertifikat (.p12/.pfx): tanda tangan PAdES dihitung di peramban. Tanda tangan elektronik tingkat lanjut, bukan berkualifikasi ZertES/eIDAS.',
    h1: 'Tanda tangani dengan sertifikat',
    resume:
      'Alat ini menandatangani PDF dengan sertifikat yang Anda berikan sendiri — berkas .p12 atau .pfx yang dilindungi kata sandi — dianalisis sepenuhnya di peramban Anda berkat WebCrypto; kunci privat dan kata sandi tidak pernah keluar dari halaman dan dihapus dari memori setelah tanda tangan diterapkan. Hasilnya adalah tanda tangan kriptografis sungguhan PAdES-B-B, sebuah CMS/SignedData terpisah dalam SHA-256 yang disematkan ke PDF, dengan tampilan visual opsional pada halaman pilihan Anda (nama, tanggal, alasan, lokasi). Stempel waktu RFC 3161 (PAdES-B-T) tersedia sebagai opsi, nonaktif secara bawaan: hanya ringkasan 32-byte dari tanda tangan yang kemudian dikirim ke otoritas stempel waktu, diteruskan oleh vellumpdf.ch — bukan dokumennya sendiri. Dengan sertifikat Anda sendiri, hasilnya adalah tanda tangan elektronik tingkat lanjut, bukan tanda tangan berkualifikasi menurut undang-undang Swiss tentang tanda tangan elektronik (ZertES) maupun peraturan Eropa eIDAS: tanda tangan berkualifikasi memerlukan sertifikat berkualifikasi yang dihosting pada perangkat aman — kartu chip, HSM, atau penyedia tepercaya berkualifikasi seperti Swisscom, SwissSign, atau QuoVadis — yang tidak dapat dihasilkan peramban dari sebuah berkas .p12. Alat ini cocok untuk dokumen internal, korespondensi, atau kontrak tanpa persyaratan bentuk khusus, bukan untuk tindakan yang tunduk pada persyaratan bentuk tertulis hukum Swiss.',
  },
  {
    path: '/outils/verifier-signature',
    title: 'Periksa tanda tangan PDF, gratis — VellumPDF',
    description:
      'VellumPDF membaca setiap tanda tangan PDF: penanda tangan, tanggal, algoritma, keutuhan isi yang ditandatangani — tanpa memvalidasi rantai sertifikasi. Lokal.',
    h1: 'Periksa tanda tangan',
    resume:
      'VellumPDF menemukan setiap kolom tanda tangan PDF dan merincikan untuk masing-masing: nama dan organisasi penanda tangan yang dibaca dari sertifikat, otoritas penerbit, masa berlaku sertifikat, waktu penandatanganan yang tercantum dalam dokumen, dan jika ada, stempel waktu RFC 3161 lengkap dengan nama otoritas stempel, serta algoritma sidik jari yang digunakan. Alat ini memeriksa apakah tanda tangan kriptografis benar-benar sesuai dengan rentang byte yang ditandatangani — artinya, apakah dokumen tetap utuh untuk tanda tangan tersebut — dan menunjukkan apakah ada byte yang ditambahkan setelah rentang itu, yang menandakan dokumen diubah setelah ditandatangani melalui pembaruan bertahap, tanpa pernah menyebut istilah pemalsuan. Profil tanda tangan dilaporkan: PAdES atau format lama PKCS#7. Batasan yang diakui: peramban tidak memiliki gudang otoritas tepercaya, sehingga rantai sertifikasi tidak dapat divalidasi terhadap daftar otoritas yang diakui — alat ini kemudian menyatakan bahwa rantai tersebut tidak dapat diverifikasi, bukan bahwa rantai itu tidak valid. Semua perhitungan dilakukan di perangkat Anda, tanpa mengirim dokumen.',
  },
  {
    path: '/rectangle-noir',
    title: 'Kotak hitam tidak menyembunyikan apa pun — VellumPDF',
    description:
      'Letakkan PDF yang disensor dengan kotak hitam: VellumPDF menampilkan di peramban Anda teks yang masih terbaca di baliknya. Gratis, tanpa akun, tanpa pengiriman.',
    h1: 'Kotak hitam tidak menyembunyikan apa pun.',
    resume:
      'Kotak hitam yang ditempatkan di atas sebuah nama, catatan, atau nilai tidak menghapus teks dari berkas: itu hanyalah gambar yang ditambahkan di atasnya, dibuat setelah teksnya, yang tetap dapat dipilih dan disalin di baliknya. Halaman ini membuktikannya pada dokumen Anda sendiri: halaman ini mendeteksi area gelap, memeriksa pada hasil render bahwa area tersebut benar-benar buram, lalu menampilkan teks yang masih tersembunyi di baliknya. Analisis dihitung oleh peramban, tanpa dikirim ke server, dan hasilnya mengarah ke sensor yang benar-benar menghapus lapisan teks.',
  },
]
