/**
 * SAMB Main Entry Point
 */
(function () {
  'use strict';

  var ARTICLES = {
    'kapasiti-loji-merlimau': {
      category: 'Operasi & Loji',
      date: '12 Mac 2025',
      title: 'SAMB Tingkat Kapasiti Loji Rawatan Air Merlimau Bagi Menampung Permintaan Pengguna',
      image: '../assets/images/news-featured.jpg',
      alt: 'Juruteknik utiliti air SAMB menjalankan kerja penyelenggaraan paip utama di loji rawatan air',
      lead: 'Syarikat Air Melaka Berhad (SAMB) terus memperkukuh kapasiti bekalan air terawat di kawasan selatan Melaka melalui kerja naik taraf sistem rawatan dan pengepaman di Loji Rawatan Air Merlimau.',
      paragraphs: [
        'Langkah strategik ini merupakan sebahagian daripada pelan jangka sederhana SAMB bagi memastikan margin simpanan air kekal stabil seiring pertambahan kawasan perumahan dan perindustrian baharu di daerah Jasin dan Merlimau.',
        'Kerja teknikal merangkumi pemeriksaan injap utama, penentukuran pam bertekanan tinggi, serta pemantauan kualiti air secara berterusan di makmal tapak mengikut piawaian Kementerian Kesihatan Malaysia (KKM).',
        'Kandungan penuh siaran media rasmi akan dikemas kini apabila maklumat lanjut dibekalkan oleh Bahagian Komunikasi Korporat SAMB.'
      ]
    },
    'gangguan-ayer-keroh': {
      category: 'Notis Gangguan',
      date: '10 Mac 2025',
      title: 'Notis Gangguan Bekalan Air Berjadual di Sekitar Ayer Keroh & Bukit Katil',
      image: '../assets/images/news-disruption.svg',
      alt: 'Ilustrasi notis gangguan bekalan air berjadual dan penghantaran lori tangki SAMB',
      lead: 'Pengguna di beberapa kawasan sekitar Ayer Keroh dan Bukit Katil dinasihatkan menyimpan bekalan air secukupnya berikutan kerja penyelenggaraan injap agihan berjadual.',
      paragraphs: [
        'Kerja penyelenggaraan berjadual ini dilaksanakan bagi menggantikan komponen injap lama serta memastikan kestabilan tekanan air ke kawasan taman perumahan dan zon komersial berhampiran.',
        'Lori tangki air bergerak akan ditempatkan di lokasi kritikal termasuk hospital, klinik kesihatan, dan pusat komuniti sepanjang tempoh gangguan. Pengguna boleh merujuk halaman Info Gangguan Air untuk senarai kawasan terperinci.',
        'Sebarang pertanyaan segera boleh disalurkan ke Talian Hotline 24 Jam 15800 atau WhatsApp rasmi 013-7515800.'
      ]
    },
    'waktu-operasi-kaunter': {
      category: 'Pengumuman',
      date: '06 Mac 2025',
      title: 'Waktu Operasi Kaunter Perkhidmatan Pelanggan SAMB Sepanjang Cuti Umum',
      image: '../assets/images/news-counter.jpg',
      alt: 'Kaunter perkhidmatan pelanggan SAMB yang cerah dan moden dengan petugas membantu pelanggan',
      lead: 'Orang ramai dimaklumkan mengenai penyelarasan waktu operasi Kaunter Perkhidmatan Pelanggan SAMB di Wisma Air dan pusat khidmat daerah sepanjang cuti umum yang akan datang.',
      paragraphs: [
        'Sepanjang penutupan kaunter fizikal pada hari kelepasan am, semua urusan semakan dan pembayaran bil air tetap beroperasi 24 jam sehari melalui portal SAMB e-Billing, JomPAY, serta aplikasi perbankan dalam talian.',
        'Talian Hotline 24 Jam (15800) dan pasukan teknikal kecemasan kekal bertugas seperti biasa bagi menangani sebarang kes paip pecah atau gangguan bekalan tidak berjadual.',
        'Kaunter perkhidmatan akan beroperasi semula mengikut waktu pejabat rasmi pada hari bekerja berikutnya.'
      ]
    },
    'pemuliharaan-durian-tunggal': {
      category: 'Kelestarian',
      date: '28 Februari 2025',
      title: 'Program Pemuliharaan Kawasan Tadahan Empangan Durian Tunggal',
      image: '../assets/images/news-plant.jpg',
      alt: 'Kemudahan penapisan dan pemantauan kualiti air moden bersama juruteknik bertugas',
      lead: 'SAMB mempergiat kerjasama pemantauan dan pemuliharaan alam sekitar di kawasan tadahan Empangan Durian Tunggal bagi menjamin kelestarian sumber air mentah Negeri Melaka.',
      paragraphs: [
        'Program bersepadu ini melibatkan pemantauan berkala parameter kualiti air mentah, pengawalan hakisan tebing sungai, dan sesi kesedaran bersama komuniti setempat.',
        'Pemeliharaan kawasan tadahan yang bersih membantu mengoptimumkan proses rawatan air di loji serta mengekalkan pematuhan ketat terhadap piawaian kualiti air minum kebangsaan.',
        'Inisiatif ini sejajar dengan komitmen SAMB dalam memastikan bekalan air bersih dan masa depan lestari untuk seluruh rakyat Melaka.'
      ]
    }
  };

  function initArticleView() {
    var container = document.getElementById('articleDetailContainer');
    if (!container) return;

    var params = new URLSearchParams(window.location.search);
    var slug = params.get('artikel') || 'kapasiti-loji-merlimau';
    var data = ARTICLES[slug] || ARTICLES['kapasiti-loji-merlimau'];

    var titleEl = document.getElementById('articleBannerTitle');
    var crumbEl = document.getElementById('articleBreadcrumbTitle');
    var catEl = document.getElementById('articleMeta');
    var imgEl = document.getElementById('articleImage');
    var leadEl = document.getElementById('articleLead');
    var bodyEl = document.getElementById('articleBody');

    if (titleEl) titleEl.textContent = data.title;
    if (crumbEl) crumbEl.textContent = data.title;
    if (catEl) catEl.textContent = data.category + ' · ' + data.date + ' · Kandungan Contoh';
    if (imgEl) {
      imgEl.src = data.image;
      imgEl.alt = data.alt;
    }
    if (leadEl) leadEl.textContent = data.lead;
    if (bodyEl) {
      bodyEl.innerHTML = data.paragraphs.map(function (p) {
        return '<p>' + p + '</p>';
      }).join('');
    }
    document.title = data.title + ' — SAMB';
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (window.SAMBNavigation) window.SAMBNavigation.init();
    if (window.SAMBComponents) window.SAMBComponents.init();
    initArticleView();
  });
})();
