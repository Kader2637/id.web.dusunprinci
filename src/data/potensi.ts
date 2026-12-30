export interface PotensiItem {
  id: string;
  nomor: string;
  slug: string;
  nama: string;
  kategori: string;
  ringkasan: string;
  deskripsi: string[];
  gambar: string;
  galeri: string[];
  lokasi: string;
  informasiPendukung: {
    label: string;
    nilai: string;
  }[];
  highlights: string[];
  isTamanEdukatif?: boolean;
}

export const potensiList: PotensiItem[] = [
  {
    id: "POT-01",
    nomor: "01",
    slug: "taman-edukatif",
    nama: "Taman Edukatif",
    kategori: "Edukasi & Teknologi Pertanian",
    ringkasan:
      "Ruang belajar terbuka yang memadukan koleksi tanaman produktif, sistem Smart Irrigation, dan papan informasi terintegrasi QR Code.",
    deskripsi: [
      "Taman Edukatif Dusun Princi dirancang sebagai ruang publik yang mempertemukan pengetahuan botani, pemanfaatan pekarangan, dan teknologi irigasi cerdas dalam satu kawasan yang mudah diakses oleh warga maupun pengunjung.",
      "Setiap tanaman, perangkat IoT, dan sistem penyiraman di dalam taman memiliki identitas QR Code tersendiri yang terhubung langsung ke halaman informasi digital di website ini.",
    ],
    gambar: "/images/taman-edukatif.jpg",
    galeri: [
      "/images/taman-edukatif.jpg",
      "/images/smart-irrigation.jpg",
      "/images/perangkat-iot.svg",
    ],
    lokasi: "Kawasan Tengah Dusun Princi",
    informasiPendukung: [
      { label: "Status Kawasan", nilai: "Aktif — Terbuka untuk Edukasi" },
      { label: "Integrasi Digital", nilai: "QR Code pada Tanaman & Perangkat" },
      { label: "Sistem Air", nilai: "Smart Irrigation Otomatis & Manual" },
    ],
    highlights: [
      "Sistem penyiraman otomatis berbasis kelembapan tanah",
      "Koleksi tanaman buah edukatif dengan penanda QR Code",
      "Kotak panel IoT terproteksi untuk kendali irigasi",
      "Papan informasi edukasi terbuka bagi pelajar dan warga",
    ],
    isTamanEdukatif: true,
  },
  {
    id: "POT-02",
    nomor: "02",
    slug: "pertanian-perkebunan",
    nama: "Pertanian & Perkebunan",
    kategori: "Ketahanan Pangan & Agribisnis",
    ringkasan:
      "Lahan produktif warga yang menopang budidaya komoditas pangan, sayuran, dan tanaman buah pekarangan secara berkelanjutan.",
    deskripsi: [
      "Sektor pertanian dan perkebunan merupakan tulang punggung aktivitas ekonomi masyarakat Dusun Princi. Lahan pekarangan dan tegalan dimanfaatkan secara bertahap dengan pola tanam yang menyesuaikan musim.",
      "[Placeholder: Detail luasan lahan, komoditas unggulan musiman, serta hasil panen tahunan kelompok tani dapat dilengkapi sesuai data monografi Dusun Princi.]",
    ],
    gambar: "/images/potensi-pertanian.svg",
    galeri: ["/images/potensi-pertanian.svg", "/images/crop-pertanian.jpg"],
    lokasi: "[Placeholder: Area Lahan Pertanian Dusun Princi]",
    informasiPendukung: [
      { label: "Pengelola", nilai: "Kelompok Tani Dusun Princi" },
      { label: "Pola Tanam", nilai: "Hortikultura & Tanaman Tahunan" },
      { label: "Pendekatan", nilai: "Penggunaan Pupuk Organik & Kompos" },
    ],
    highlights: [
      "Budidaya komoditas hortikultura dan tanaman buah",
      "Pengolahan kompos mandiri dari limbah organik pekarangan",
      "Penerapan pola tanam tumpang sari ramah tanah",
    ],
  },
  {
    id: "POT-03",
    nomor: "03",
    slug: "peternakan",
    nama: "Peternakan",
    kategori: "Peternakan Rakyat Terpadu",
    ringkasan:
      "Pengelolaan ternak skala rumah tangga yang terintegrasi dengan penyediaan pakan hijauan dan pupuk kandang untuk kebun.",
    deskripsi: [
      "Kegiatan peternakan di Dusun Princi dijalankan oleh warga secara mandiri maupun berkelompok sebagai penopang ekonomi keluarga sekaligus pemasok bahan baku pupuk organik bagi lahan kebun.",
      "[Placeholder: Jenis ternak utama, jumlah populasi ternak, serta kelompok ternak aktif dapat diperbarui di sini.]",
    ],
    gambar: "/images/potensi-peternakan.svg",
    galeri: ["/images/potensi-peternakan.svg", "/images/crop-intro.jpg"],
    lokasi: "[Placeholder: Zona Kandang Terpadu / Pekarangan Warga]",
    informasiPendukung: [
      { label: "Skala Usaha", nilai: "Peternakan Rakyat Skala Keluarga" },
      { label: "Integrasi", nilai: "Pupuk Kandang untuk Pertanian & Taman" },
      { label: "Pakan", nilai: "Hijauan Pakan Lokal & Fermentasi" },
    ],
    highlights: [
      "Pengolahan limbah ternak menjadi pupuk kompos matang",
      "Pemanfaatan rumput hijauan di pematang kebun",
      "Penguatan ekonomi sirkular antara kebun dan kandang",
    ],
  },
  {
    id: "POT-04",
    nomor: "04",
    slug: "umkm",
    nama: "UMKM & Produk Lokal",
    kategori: "Ekonomi Kreatif Warga",
    ringkasan:
      "Inisiatif usaha mikro warga dalam mengolah hasil bumi menjadi produk pangan dan kerajinan bernilai tambah.",
    deskripsi: [
      "Pelaku UMKM di Dusun Princi mengembangkan berbagai produk olahan berbasis bahan baku lokal, mulai dari pangan rumahan hingga kerajinan tangan ramah lingkungan.",
      "[Placeholder: Daftar nama unit usaha UMKM, varian produk unggulan, serta informasi pemesanan langsung dapat ditambahkan pada data ini.]",
    ],
    gambar: "/images/potensi-umkm.svg",
    galeri: ["/images/potensi-umkm.svg", "/images/crop-kegiatan.jpg"],
    lokasi: "Rumah Produksi Warga Dusun Princi",
    informasiPendukung: [
      { label: "Kategori Produk", nilai: "Olahan Pangan & Kerajinan Lokal" },
      { label: "Penggerak", nilai: "Kelompok Ibu-Ibu & Pemuda Dusun" },
      { label: "Ketersediaan", nilai: "[Placeholder: Informasi Pemesanan]" },
    ],
    highlights: [
      "Pengolahan hasil kebun menjadi produk tahan simpan",
      "Pelibatan tenaga kerja warga sekitar secara fleksibel",
      "Kemasan rapi yang siap dipromosikan melalui kanal digital",
    ],
  },
  {
    id: "POT-05",
    nomor: "05",
    slug: "potensi-lingkungan",
    nama: "Potensi Lingkungan",
    kategori: "Konservasi & Ruang Hijau",
    ringkasan:
      "Kekayaan vegetasi, jalur resapan air, dan kesadaran warga menjaga keasrian tata ruang lingkungan dusun.",
    deskripsi: [
      "Keasrian Dusun Princi ditopang oleh tutupan hijau pekarangan, pepohonan peneduh, serta pengelolaan ruang terbuka yang mendukung serapan air hujan dan kualitas udara bersih.",
      "[Placeholder: Informasi sumber air, program penghijauan, atau titik konservasi khusus milik Dusun Princi dapat diisikan di bagian ini.]",
    ],
    gambar: "/images/hero-dusun.jpg",
    galeri: ["/images/hero-dusun.jpg", "/images/crop-intro.jpg"],
    lokasi: "Seluruh Wilayah Dusun Princi",
    informasiPendukung: [
      { label: "Fokus Utama", nilai: "Resapan Air & Tutupan Hijau" },
      { label: "Peran Warga", nilai: "Kerja Bakti & Pemilahan Organik" },
      { label: "Edukasi", nilai: "Terhubung dengan Taman Edukatif" },
    ],
    highlights: [
      "Pelestarian vegetasi lokal di sepanjang jalan dusun",
      "Pengelolaan sampah organik pekarangan menjadi kompos",
      "Penataan ruang hijau yang asri dan nyaman",
    ],
  },
  {
    id: "POT-06",
    nomor: "06",
    slug: "potensi-lainnya",
    nama: "Potensi Sosial & Budaya",
    kategori: "Kearifan Lokal & Komunitas",
    ringkasan:
      "Tradisi gotong royong, keterbukaan sosial, dan ruang kolaborasi lintas generasi yang menjadi modal utama pembangunan dusun.",
    deskripsi: [
      "Selain potensi fisik dan ekonomi, kekuatan utama Dusun Princi terletak pada kohesi sosial warganya. Tradisi gotong royong dan musyawarah terus dijaga untuk merawat fasilitas bersama, termasuk Taman Edukatif.",
      "[Placeholder: Informasi kesenian tradisional, kelompok pemuda, atau agenda budaya tahunan dusun dapat ditambahkan di sini.]",
    ],
    gambar: "/images/kegiatan-gotong-royong.svg",
    galeri: ["/images/kegiatan-gotong-royong.svg", "/images/crop-kegiatan.jpg"],
    lokasi: "Balai & Ruang Komunitas Dusun Princi",
    informasiPendukung: [
      { label: "Nilai Utama", nilai: "Gotong Royong & Musyawarah" },
      { label: "Komunitas", nilai: "Karang Taruna, PKK, & Poktan" },
      { label: "Kolaborasi", nilai: "Terbuka untuk Kunjungan Edukasi" },
    ],
    highlights: [
      "Budaya kerja bakti rutin menjaga kebersihan fasilitas umum",
      "Keterlibatan aktif generasi muda dalam literasi digital",
      "Keterbukaan menerima kunjungan studi dan pembelajaran",
    ],
  },
];

export function getPotensiBySlug(slug: string): PotensiItem | undefined {
  return potensiList.find((item) => item.slug === slug);
}
