<div align="center">

<img src="public/images/hero-dusun.jpg" alt="Lanskap hijau Dusun Princi" width="100%" />

# Dusun Princi

### Catatan wilayah, kebun warga, dan Taman Edukatif.

Portal digital untuk mengenal profil dusun, menjelajahi potensi warga, membaca kabar terkini, dan belajar langsung dari objek di Taman Edukatif melalui QR Code.

<p>
  <a href="https://dusunprinci.web.id"><strong>Kunjungi Website ↗</strong></a>
  &nbsp;·&nbsp;
  <a href="#-mulai-menjalankan">Jalankan Lokal</a>
  &nbsp;·&nbsp;
  <a href="#-fitur-utama">Jelajahi Fitur</a>
</p>

<p>
  <img src="https://img.shields.io/badge/Next.js-16.1%2B-111111?logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.7%2B-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
</p>

</div>

<br />

<div align="center">

| **Jelajahi wilayah** | **Kenali potensinya** | **Belajar di taman** |
|:---:|:---:|:---:|
| Profil, sejarah, dan lingkungan dusun | Pertanian, peternakan, UMKM, dan kegiatan warga | Tanaman, Smart Irrigation, IoT, dan QR Code |

</div>

## ✨ Tentang project

Dusun Princi adalah website informasi wilayah yang dirancang sebagai ruang digital bagi warga dan pengunjung. Tampilan editorial, fotografi lanskap, dan animasi yang lembut membantu menyajikan cerita dusun dengan cara yang nyaman di desktop maupun ponsel.

## 🌿 Fitur utama

<table>
  <tr>
    <td width="50%">
      <strong>Profil Dusun</strong><br />
      Informasi wilayah, sejarah, kondisi geografis, lingkungan, dan tata kelola.
    </td>
    <td width="50%">
      <strong>Potensi & kegiatan warga</strong><br />
      Jelajahi pertanian, peternakan, UMKM, berita, dan dokumentasi kegiatan.
    </td>
  </tr>
  <tr>
    <td width="50%">
      <strong>Taman Edukatif berbasis QR</strong><br />
      Buka informasi tanaman, Smart Irrigation, perangkat IoT, dan papan edukasi dari QR Code.
    </td>
    <td width="50%">
      <strong>Galeri interaktif</strong><br />
      Telusuri foto berdasarkan kategori dan buka detailnya dalam lightbox.
    </td>
  </tr>
  <tr>
    <td width="50%">
      <strong>Pengalaman yang imersif</strong><br />
      Animasi GSAP, transisi halaman, dan smooth scrolling dengan dukungan reduced motion.
    </td>
    <td width="50%">
      <strong>Responsif</strong><br />
      Navigasi dan tata letak menyesuaikan layar ponsel, tablet, maupun desktop.
    </td>
  </tr>
</table>

## 🧰 Teknologi

| Bagian | Teknologi |
|---|---|
| Framework | Next.js App Router |
| UI | React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Animasi & scroll | GSAP, ScrollTrigger, Lenis |
| Ikon & QR Code | Lucide React, `qrcode` |

## 🚀 Mulai menjalankan

### Prasyarat

- Node.js **20.9 atau lebih baru**
- npm

### Instalasi

```bash
git clone https://github.com/Kader2637/id.web.dusunprinci.git
cd id.web.dusunprinci
npm install
npm run dev
```

Buka **[http://localhost:3000](http://localhost:3000)** di browser.

### Build produksi

```bash
npm run build
npm start
```

## ⚙️ Konfigurasi

Website dapat dijalankan tanpa file environment tambahan. Untuk mengganti URL dasar website—misalnya untuk metadata dan QR Code—buat `.env.local`:

```env
NEXT_PUBLIC_SITE_URL=https://dusunprinci.vercel.app
```

## 🗂️ Struktur project

```text
src/
├── app/           # Halaman dan route website
├── components/    # Komponen UI, animasi, dan section
├── data/          # Konten profil, berita, galeri, dan taman
└── lib/           # Utilitas bersama
public/
└── images/        # Foto dan aset visual
```

## 🤝 Kontribusi

Ide, laporan bug, dan pull request sangat diterima. Untuk perubahan besar, buka issue terlebih dahulu agar arah perubahan dapat didiskusikan bersama.

---

<div align="center">

Dibuat untuk berbagi cerita dan potensi **Dusun Princi**. 🌱

</div>
