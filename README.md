<p align="center">
  <img src="public/logo.png" alt="Jakarta Bersih Logo" width="120" height="120" style="border-radius: 20px;" />
</p>

<h1 align="center">🌿 Jakarta Bersih</h1>

<p align="center">
  <strong>Sistem Manajemen Sampah Terintegrasi untuk Jakarta yang Lebih Bersih & Berkelanjutan</strong>
</p>

<p align="center">
  <a href="#fitur">Fitur</a> •
  <a href="#tech-stack">Tech Stack</a> •
  <a href="#instalasi">Instalasi</a> •
  <a href="#penggunaan">Penggunaan</a> •
  <a href="#struktur-proyek">Struktur Proyek</a> •
  <a href="#kontribusi">Kontribusi</a> •
  <a href="#lisensi">Lisensi</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15.5-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
</p>

---

## 📖 Tentang

**Jakarta Bersih** adalah platform teknologi berbasis web yang dirancang untuk mengelola dan memonitor sistem persampahan di seluruh DKI Jakarta secara terintegrasi. Platform ini merupakan pilot project menuju pengelolaan sampah nasional yang berkelanjutan dengan pendekatan **zero waste**.

Platform ini menghubungkan pemerintah, armada pengangkut sampah, dan masyarakat dalam satu ekosistem digital untuk menciptakan Jakarta yang lebih bersih dan ramah lingkungan.

---

## ✨ Fitur

### 📊 Dashboard Utama
Pusat kontrol yang menampilkan statistik real-time pengelolaan sampah, visualisasi peta sebaran provinsi pilot project, dan ringkasan kinerja sistem.

### 🚛 Tracking Armada
Pantau pergerakan **124 armada** pengangkut sampah secara real-time lengkap dengan status operasional, lokasi terkini driver, dan riwayat rute pengangkutan.

### 📦 Distribusi
Sistem manajemen distribusi dan alokasi sumber daya pengelolaan sampah di seluruh wilayah Jakarta.

### 📝 Laporan (Reports)
Dashboard pelaporan komprehensif dengan data statistik, tren, dan analisis pengelolaan sampah berbasis data.

### 👥 Community (Laporan Masyarakat)
Platform pelaporan masalah sampah oleh warga Jakarta dengan fitur:
- Pembuatan laporan baru dengan prioritas (Critical / High / Medium / Low)
- Pelacakan status penanganan (Menunggu → Diproses → Selesai)
- Filter berdasarkan status dan prioritas

### 📚 Edukasi
Konten edukatif tentang pengelolaan sampah, daur ulang, dan gaya hidup ramah lingkungan untuk meningkatkan kesadaran masyarakat.

### 🏆 Gamifikasi
Sistem reward dan engagement yang mendorong partisipasi aktif masyarakat:
- **Level & XP System** — Naik level dengan berpartisipasi aktif
- **Achievement Badges** — Koleksi badge (Common, Rare, Epic, Legendary)
- **Leaderboard** — Kompetisi antar pengguna
- **Tantangan Mingguan** — Challenge dengan reward menarik
- **Toko Reward** — Tukarkan poin dengan hadiah nyata (voucher, merchandise, dll.)

### 🗺️ Nasional
Visualisasi peta integrasi pilot project pengelolaan sampah ke provinsi-provinsi lain di Indonesia (Sumatera Utara, Jawa Barat, Jawa Tengah, Bali, dll.).

### ℹ️ Tentang
Informasi lengkap tentang inisiatif Jakarta Bersih, visi, misi, dan tim pengembang.

---

## 🛠️ Tech Stack

| Teknologi | Versi | Keterangan |
|-----------|-------|------------|
| [Next.js](https://nextjs.org/) | 15.5 | Framework React dengan App Router & Turbopack |
| [React](https://react.dev/) | 19 | Library UI |
| [TypeScript](https://www.typescriptlang.org/) | 5 | Type-safe JavaScript |
| [Tailwind CSS](https://tailwindcss.com/) | 4 | Utility-first CSS framework |
| [Recharts](https://recharts.org/) | 3.2 | Library charting untuk visualisasi data |
| [Lucide React](https://lucide.dev/) | 0.544 | Icon library modern |
| [Sonner](https://sonner.emilkowal.dev/) | 2.0 | Toast notification system |
| [clsx](https://github.com/lukeed/clsx) | 2.1 | Utility untuk conditional classnames |
| [tailwind-merge](https://github.com/dcastil/tailwind-merge) | 3.3 | Merge Tailwind classes tanpa konflik |

---

## 🚀 Instalasi

### Prasyarat

- **Node.js** 18.17 atau lebih baru
- **npm**, **yarn**, **pnpm**, atau **bun**

### Langkah Instalasi

1. **Clone repository**

   ```bash
   git clone https://github.com/Rizky211010/Jakarta-Bersih.git
   cd Jakarta-Bersih
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Jalankan development server**

   ```bash
   npm run dev
   ```

4. **Buka di browser**

   Buka [http://localhost:3000](http://localhost:3000) untuk melihat hasilnya.

---

## 📁 Struktur Proyek

```
jakarta-bersih/
├── public/                     # Asset statis
│   ├── logo.png                # Logo Jakarta Bersih
│   └── begraund.png            # Background image
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx          # Root layout (Navbar, Footer, Notifications)
│   │   ├── page.tsx            # 🏠 Halaman Dashboard utama
│   │   ├── globals.css         # Global styles
│   │   ├── about/              # ℹ️ Halaman Tentang
│   │   ├── tracking/           # 🚛 Tracking Armada
│   │   ├── distribution/       # 📦 Distribusi
│   │   ├── reports/            # 📝 Laporan
│   │   ├── community/          # 👥 Laporan Masyarakat
│   │   ├── education/          # 📚 Edukasi
│   │   ├── gamification/       # 🏆 Gamifikasi
│   │   └── national/           # 🗺️ Nasional
│   └── components/
│       ├── common/             # Komponen umum (NotificationSystem)
│       ├── dashboard/          # Komponen dashboard (HeroSection, StatCard)
│       └── layout/             # Layout (Navbar, Footer)
├── tailwind.config.ts          # Konfigurasi Tailwind CSS
├── next.config.ts              # Konfigurasi Next.js
├── tsconfig.json               # Konfigurasi TypeScript
└── package.json                # Dependencies & scripts
```

---

## 📜 Skrip yang Tersedia

| Perintah | Keterangan |
|----------|------------|
| `npm run dev` | Menjalankan development server dengan Turbopack |
| `npm run build` | Build production dengan Turbopack |
| `npm run start` | Menjalankan production server |
| `npm run lint` | Menjalankan ESLint untuk pengecekan kode |

---

## 🤝 Kontribusi

Kontribusi sangat diterima! Ikuti langkah berikut:

1. **Fork** repository ini
2. Buat **branch** baru (`git checkout -b fitur/fitur-baru`)
3. **Commit** perubahan Anda (`git commit -m 'Menambahkan fitur baru'`)
4. **Push** ke branch (`git push origin fitur/fitur-baru`)
5. Buat **Pull Request**

### Panduan Kontribusi

- Pastikan kode mengikuti standar TypeScript dan ESLint
- Gunakan Tailwind CSS untuk styling
- Tulis deskripsi commit yang jelas dalam Bahasa Indonesia
- Pastikan tidak ada error saat build (`npm run build`)

---

## 📄 Lisensi

Proyek ini dilisensikan di bawah [MIT License](LICENSE).

---

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) — Framework React modern
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS
- [Lucide Icons](https://lucide.dev/) — Beautiful & consistent icons
- [Recharts](https://recharts.org/) — Composable charting library
- [Vercel](https://vercel.com/) — Platform deployment

---

<p align="center">
  Dibuat dengan 💚 untuk Jakarta yang lebih bersih
</p>

<p align="center">
  <strong>Jakarta Bersih</strong> — Gerakan Menuju Nol Sampah 🌱
</p>
