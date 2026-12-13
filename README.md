# Portal Rasmi Syarikat Air Melaka Berhad (SAMB)

Laman web korporat berbilang halaman (*multi-page static website*) untuk **Syarikat Air Melaka Berhad (SAMB)** yang dibina menggunakan **HTML5, CSS3, dan Vanilla JavaScript (ES6+)** tanpa sebarang rangka kerja (*framework*) atau proses *build* wajib, sedia untuk dilancarkan terus di **GitHub Pages**.

## Struktur Projek

```text
samb-website/
├── index.html
├── pages/               # 36 halaman HTML berasingan mengikut peta laman rasmi
├── css/
│   ├── style.css        # Sistem reka bentuk global, fon tempatan Satoshi & halaman utama
│   ├── pages.css        # Susun atur halaman dalaman
│   └── responsive.css   # Susun atur responsif desktop, tablet & telefon pintar
├── js/
│   ├── navigation.js    # Menu dropdown berbilang aras, status aktif & menu mudah alih
│   ├── components.js    # Akordion FAQ, carian laman, kebolehcapaian, penukar bahasa, lightbox & borang
│   └── main.js          # Pemula utama & paparan artikel berita boleh guna semula
├── assets/
│   ├── images/          # Gambar fotografi dan grafik editorial
│   ├── logos/           # Logo SAMB & agensi/institusi rakan
│   ├── fonts/           # Fail fon tempatan Satoshi (woff2)
│   └── documents/       # Templat dokumen borang boleh cetak
└── README.md
```

## Pemetaan Aset (Asset Mapping)

| Aset | Fail | Kegunaan |
|---|---|---|
| Logo SAMB | `assets/logos/logo-samb-color.png` | Pengepala & menu mudah alih |
| Gambar Hero | `assets/images/hero-water.jpg` | Sepanduk utama halaman utama |
| Gambar Empangan | `assets/images/about-dam.jpg` | Seksyen Tentang SAMB & Galeri |
| Gambar Makmal | `assets/images/about-lab.jpg` | Seksyen Tentang SAMB & Galeri |
| Gambar Berita Utama | `assets/images/news-featured.jpg` | Berita utama & artikel |
| Grafik Gangguan Air | `assets/images/news-disruption.svg` | Berita sekunder #1 |
| Gambar Kaunter | `assets/images/news-counter.jpg` | Berita sekunder #2 & Galeri |
| Gambar Loji | `assets/images/news-plant.jpg` | Berita sekunder #3 & Galeri |
| Logo Agensi | `assets/logos/related-agency-1.png` – `related-agency-4.png` | Seksyen logo rakan institusi |
| Fon Utama | `assets/fonts/Satoshi-*.woff2` | Tipografi tempatan melalui `@font-face` |

> **Nota Aset:** Gambar fotografi rasmi SAMB boleh menggantikan fail dalam `assets/images/` menggunakan nama fail yang sama tanpa mengubah kod HTML/CSS.

## Ciri yang Memerlukan Integrasi Backend

1. **Semakan Bil (`pages/semakan-bil.html`)**: Memerlukan sambungan API ke sistem bil SAMB e-Billing untuk baki bil masa nyata.
2. **Aduan Awam (`pages/aduan-awam.html`) & Borang Hubungi Kami (`pages/hubungi-kami.html`)**: Memerlukan titik akhir pelayan / sistem tiket untuk penghantaran dan penjejakan nombor rujukan aduan.
3. **Aduan Integriti & Whistleblowing (`pages/aduan-integriti.html`)**: Memerlukan pelayan penghantaran disulitkan milik Unit Integriti SAMB.
4. **Portal Warga SAMB (`pages/warga-samb.html`)**: Memerlukan pengesahan Active Directory / SSO dalaman SAMB.
5. **Statistik Pelawat (Footer)**: Nilai semasa ialah pemegang tempat contoh sehingga disambungkan ke analitik pelayan.

## Pelancaran di GitHub Pages

1. Muat naik semua fail (`index.html`, `pages/`, `css/`, `js/`, `assets/`) ke repositori GitHub anda.
2. Buka **Settings > Pages** pada repositori GitHub.
3. Di bawah **Build and deployment**, pilih **Deploy from a branch** dan tetapkan cabang `main` serta folder `/ (root)`.
4. Simpan tetapan. Semua laluan relatif direka agar berfungsi terus sama ada di domain akar mahupun subdirektori repositori GitHub Pages.
