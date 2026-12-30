export type GaleriKategori =
  | "Semua"
  | "Lingkungan Dusun"
  | "Taman Edukatif"
  | "Pertanian"
  | "Peternakan"
  | "UMKM"
  | "Kegiatan Masyarakat";

export interface GaleriItem {
  id: string;
  judul: string;
  kategori: Exclude<GaleriKategori, "Semua">;
  keterangan: string;
  tanggal: string;
  gambar: string;
  aspek: "tall" | "landscape" | "square" | "portrait";
}

export const galeriKategoriList: GaleriKategori[] = [
  "Semua",
  "Lingkungan Dusun",
  "Taman Edukatif",
  "Pertanian",
  "Peternakan",
  "UMKM",
  "Kegiatan Masyarakat",
];

export const galeriList: GaleriItem[] = [
  {
    id: "GAL-01",
    judul: "Lanskap Pagi Dusun Princi",
    kategori: "Lingkungan Dusun",
    keterangan: "Hamparan hijau lingkungan dusun dengan jalur batu alami diselimuti kabut tipis pagi hari.",
    tanggal: "Desember 2026",
    gambar: "/images/hero-dusun.jpg",
    aspek: "landscape",
  },
  {
    id: "GAL-02",
    judul: "Jalur Belajar Taman Edukatif",
    kategori: "Taman Edukatif",
    keterangan: "Bedengan kayu dan batu kali yang menampung tanaman koleksi dengan penanda QR Code lapangan.",
    tanggal: "Desember 2026",
    gambar: "/images/taman-edukatif.jpg",
    aspek: "tall",
  },
  {
    id: "GAL-03",
    judul: "Emiter Smart Irrigation",
    kategori: "Taman Edukatif",
    keterangan: "Detail titik tetes dan penyiraman mikro yang menjaga kelembapan tanah secara terukur.",
    tanggal: "Desember 2026",
    gambar: "/images/smart-irrigation.jpg",
    aspek: "square",
  },
  {
    id: "GAL-04",
    judul: "Kotak Panel Perangkat IoT",
    kategori: "Taman Edukatif",
    keterangan: "Instalasi box pelindung IP65 untuk sistem kontrol penyiraman otomatis taman.",
    tanggal: "Desember 2026",
    gambar: "/images/perangkat-iot.svg",
    aspek: "portrait",
  },
  {
    id: "GAL-05",
    judul: "Koleksi Tanaman Jeruk (TAN-001)",
    kategori: "Taman Edukatif",
    keterangan: "Ilustrasi botani tanaman jeruk yang dibudidayakan di Blok A Taman Edukatif.",
    tanggal: "November 2026",
    gambar: "/images/crop-jeruk.jpg",
    aspek: "portrait",
  },
  {
    id: "GAL-06",
    judul: "Lahan Terasering Pertanian",
    kategori: "Pertanian",
    keterangan: "Pengolahan lahan hijau dan komoditas kebun warga dengan pendekatan ramah lingkungan.",
    tanggal: "November 2026",
    gambar: "/images/crop-pertanian.jpg",
    aspek: "landscape",
  },
  {
    id: "GAL-07",
    judul: "Peternakan Rakyat Terpadu",
    kategori: "Peternakan",
    keterangan: "Integrasi pakan hijauan lokal dan pemanfaatan pupuk kandang untuk kebun warga.",
    tanggal: "November 2026",
    gambar: "/images/crop-mangga.jpg",
    aspek: "square",
  },
  {
    id: "GAL-08",
    judul: "Produk Olahan & Kerajinan UMKM",
    kategori: "UMKM",
    keterangan: "Hasil olahan pangan lokal dan kerajinan anyaman bambu karya warga dusun.",
    tanggal: "November 2026",
    gambar: "/images/crop-jambu.jpg",
    aspek: "tall",
  },
  {
    id: "GAL-09",
    judul: "Gotong Royong Penataan Taman",
    kategori: "Kegiatan Masyarakat",
    keterangan: "Kebersamaan warga saat merawat jalur tanaman dan memasang penanda informasi.",
    tanggal: "Desember 2026",
    gambar: "/images/crop-kegiatan.jpg",
    aspek: "landscape",
  },
  {
    id: "GAL-10",
    judul: "Jalur Setapak & Vegetasi Dusun",
    kategori: "Lingkungan Dusun",
    keterangan: "Sudut asri permukiman warga yang dikelilingi pepohonan peneduh dan tanaman herbal.",
    tanggal: "Oktober 2026",
    gambar: "/images/crop-intro.jpg",
    aspek: "portrait",
  },
];
