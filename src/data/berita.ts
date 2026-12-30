export interface BeritaItem {
  id: string;
  slug: string;
  judul: string;
  tanggal: string;
  kategori: string;
  penulis: string;
  waktuBaca: string;
  ringkasan: string;
  isi: string[];
  kutipan?: string;
  gambar: string;
  galeri: string[];
  featured?: boolean;
}

export const beritaList: BeritaItem[] = [
  {
    id: "BRT-01",
    slug: "peluncuran-taman-edukatif-dan-sistem-qr-code-dusun-princi",
    judul: "Penataan Taman Edukatif Berbasis QR Code Mulai Dibuka untuk Pembelajaran Warga",
    tanggal: "14 Desember 2026",
    kategori: "Inovasi & Edukasi",
    penulis: "Tim Pengelola Informasi Dusun",
    waktuBaca: "3 menit baca",
    ringkasan:
      "Taman Edukatif Dusun Princi kini mengintegrasikan penanda QR Code pada koleksi tanaman dan kotak panel Smart Irrigation agar informasi perawatan mudah diakses melalui smartphone.",
    isi: [
      "Warga bersama pengelola kawasan menuntaskan penataan tahap awal Taman Edukatif Dusun Princi yang berfokus pada pengenalan budidaya tanaman buah pekarangan dan teknologi penyiraman terukur.",
      "Setiap titik koleksi—mulai dari tanaman jeruk, mangga, jambu, hingga unit kotak perangkat IoT dan sistem Smart Irrigation—kini dipasangi label QR Code yang terhubung langsung ke halaman informasi detail di website resmi dusun.",
      "Pendekatan ini dirancang agar pengunjung maupun pelajar yang datang ke lokasi dapat langsung memindai QR Code dengan kamera ponsel tanpa perlu mengunduh aplikasi tambahan atau melakukan login.",
      "[Placeholder: Kutipan atau keterangan resmi Kepala Dusun maupun Koordinator Taman mengenai rencana pengembangan koleksi berikutnya dapat ditambahkan di sini.]",
    ],
    kutipan:
      "Teknologi tidak harus rumit; cukup hadir sebagai jembatan agar warga lebih akrab dengan cara merawat tanaman dan menjaga efisiensi air.",
    gambar: "/images/taman-edukatif.jpg",
    galeri: ["/images/taman-edukatif.jpg", "/images/smart-irrigation.jpg", "/images/perangkat-iot.svg"],
    featured: true,
  },
  {
    id: "BRT-02",
    slug: "penerapan-smart-irrigation-untuk-efisiensi-air-pekarangan",
    judul: "Mengenal Cara Kerja Smart Irrigation di Zona Tanaman Produktif Dusun",
    tanggal: "05 Desember 2026",
    kategori: "Teknologi Tepat Guna",
    penulis: "Kelompok Tani & Pemuda",
    waktuBaca: "4 menit baca",
    ringkasan:
      "Sistem irigasi tetes otomatis berbasis sensor kelembapan tanah membantu menjaga kesegaran tanaman koleksi sekaligus menekan pemborosan air.",
    isi: [
      "Penerapan Smart Irrigation di Taman Edukatif Dusun Princi berawal dari kebutuhan menjaga kelembapan media tanam secara konsisten, terutama saat memasuki peralihan musim.",
      "Melalui sensor kelembapan yang ditempatkan di area perakaran, unit kontrol di dalam kotak perangkat IoT mendeteksi kondisi media tanam dan mengaktifkan aliran air secara otomatis ketika tanah membutuhkan suplai air.",
      "Selain berjalan otomatis, sistem tetap menyediakan opsi kendali manual melalui aplikasi pengelola untuk menyesuaikan kebutuhan perawatan khusus seperti pemupukan cair atau pemeliharaan pascatanam.",
    ],
    gambar: "/images/smart-irrigation.jpg",
    galeri: ["/images/smart-irrigation.jpg", "/images/perangkat-iot.svg"],
  },
  {
    id: "BRT-03",
    slug: "penguatan-kompos-mandiri-dan-pemetaan-potensi-umkm-warga",
    judul: "Pemetaan Potensi Pekarangan, Peternakan, dan UMKM Lokal Terus Dilengkapi",
    tanggal: "22 November 2026",
    kategori: "Potensi & Ekonomi",
    penulis: "Redaksi Dusun Princi",
    waktuBaca: "3 menit baca",
    ringkasan:
      "Pendataan potensi pertanian, peternakan rakyat, dan unit usaha warga dirangkum dalam satu portal terbuka agar mudah diakses mitra dan masyarakat luas.",
    isi: [
      "Sebagai bagian dari upaya transparansi informasi wilayah, pengelola informasi Dusun Princi menyusun dokumentasi menyeluruh atas potensi unggulan yang dikelola masyarakat.",
      "Fokus utama meliputi keterhubungan antara sektor pertanian, pemanfaatan limbah peternakan menjadi kompos kebun, serta pengemasan produk olahan UMKM warga.",
      "[Placeholder: Informasi jadwal bazar dusun, pelatihan pengemasan produk, atau pendataan kelompok usaha baru dapat diperbarui secara berkala melalui file data berita.]",
    ],
    gambar: "/images/crop-pertanian.jpg",
    galeri: ["/images/crop-pertanian.jpg", "/images/hero-dusun.jpg"],
  },
  {
    id: "BRT-04",
    slug: "kerja-bakti-perawatan-jalur-hijau-dan-bedengan-taman",
    judul: "Warga Bergotong Royong Merawat Jalur Hijau dan Menambah Mulsa Organik",
    tanggal: "10 November 2026",
    kategori: "Lingkungan",
    penulis: "Karang Taruna Dusun Princi",
    waktuBaca: "2 menit baca",
    ringkasan:
      "Kegiatan kerja bakti akhir pekan difokuskan pada perapian jalur batu taman, pemangkasan ranting peneduh, serta penambahan mulsa daun kering.",
    isi: [
      "Suasana kebersamaan tampak sejak pagi hari ketika warga dari berbagai RT berkumpul membersihkan saluran drainase dan merapikan bedengan tanaman di sekitar Taman Edukatif.",
      "Serasah daun kering yang terkumpul tidak dibakar, melainkan dimanfaatkan kembali sebagai mulsa penutup tanah untuk membantu mempertahankan kelembapan alami di sekitar pangkal batang tanaman buah.",
    ],
    gambar: "/images/crop-kegiatan.jpg",
    galeri: ["/images/crop-kegiatan.jpg", "/images/hero-dusun.jpg"],
  },
];

export function getBeritaBySlug(slug: string): BeritaItem | undefined {
  return beritaList.find((item) => item.slug === slug);
}
