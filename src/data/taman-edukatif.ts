export interface ObjekTamanItem {
  id: string;
  nomor: string;
  kodeQR: string;
  kategori: "Sistem Irigasi" | "Perangkat IoT" | "Tanaman Edukatif" | "Fasilitas Edukasi";
  nama: string;
  slug: string;
  href: string;
  deskripsiSingkat: string;
  gambar: string;
}

export const tamanEdukatifOverview = {
  id: "TAMAN-01",
  nama: "Taman Edukatif Dusun Princi",
  subjudul: "Laboratorium Alam Terbuka & Teknologi Irigasi Cerdas Berbasis QR Code",
  deskripsiSingkat:
    "Ruang edukasi terpadu di Dusun Princi yang menggabungkan budidaya tanaman produktif, papan informasi lingkungan, dan penerapan teknologi Smart Irrigation.",
  konsep:
    "Taman ini dibangun dengan konsep wisata belajar ringan: pengunjung berjalan di antara bedengan tanaman, memindai QR Code pada setiap objek fisik, dan langsung memperoleh informasi botani maupun cara kerja teknologi penyiraman otomatis tanpa perlu mengunduh aplikasi tambahan.",
  tujuan: [
    "Menjadi sarana pembelajaran terbuka mengenai perawatan tanaman buah pekarangan bagi warga, pelajar, dan tamu.",
    "Memperkenalkan penerapan teknologi Smart Irrigation berbasis kelembapan tanah secara sederhana dan mudah dipahami.",
    "Menghubungkan objek fisik di lapangan dengan arsip informasi digital melalui sistem QR Code unik pada setiap titik.",
  ],
  gambarUtama: "/images/taman-edukatif.jpg",
};

export const objekTamanList: ObjekTamanItem[] = [
  {
    id: "SIR-001",
    nomor: "01",
    kodeQR: "QR Smart Irrigation 001",
    kategori: "Sistem Irigasi",
    nama: "Smart Irrigation System",
    slug: "smart-irrigation",
    href: "/potensi/taman-edukatif/smart-irrigation",
    deskripsiSingkat:
      "Sistem penyiraman tanaman otomatis berdasarkan tingkat kelembapan tanah yang juga dapat dioperasikan secara manual melalui aplikasi.",
    gambar: "/images/smart-irrigation.jpg",
  },
  {
    id: "IOT-001",
    nomor: "02",
    kodeQR: "QR Perangkat IoT 001",
    kategori: "Perangkat IoT",
    nama: "Kotak Perangkat IoT 001",
    slug: "perangkat-iot",
    href: "/potensi/taman-edukatif/perangkat-iot",
    deskripsiSingkat:
      "Kotak panel pelindung unit kontrol utama, modul konektivitas, dan rangkaian pendukung yang mengatur distribusi air di taman.",
    gambar: "/images/perangkat-iot.svg",
  },
  {
    id: "TAN-001",
    nomor: "03",
    kodeQR: "QR Tanaman 001",
    kategori: "Tanaman Edukatif",
    nama: "Tanaman Jeruk",
    slug: "tanaman-jeruk",
    href: "/potensi/taman-edukatif/tanaman-jeruk",
    deskripsiSingkat:
      "Koleksi tanaman buah jeruk pekarangan yang terhubung langsung dengan jalur penyiraman tetes zona Blok A.",
    gambar: "/images/crop-jeruk.jpg",
  },
  {
    id: "TAN-002",
    nomor: "04",
    kodeQR: "QR Tanaman 002",
    kategori: "Tanaman Edukatif",
    nama: "Tanaman Mangga",
    slug: "tanaman-mangga",
    href: "/potensi/taman-edukatif/tanaman-mangga",
    deskripsiSingkat:
      "Pohon buah tahunan peneduh taman yang memperlihatkan adaptasi penyiraman berdasarkan fase pertumbuhan.",
    gambar: "/images/crop-mangga.jpg",
  },
  {
    id: "TAN-003",
    nomor: "05",
    kodeQR: "QR Tanaman 003",
    kategori: "Tanaman Edukatif",
    nama: "Tanaman Jambu",
    slug: "tanaman-jambu",
    href: "/potensi/taman-edukatif/tanaman-jambu",
    deskripsiSingkat:
      "Tanaman jambu produktif berumur genjah dengan fokus edukasi pemeliharaan tajuk dan pembungkusan buah.",
    gambar: "/images/crop-jambu.jpg",
  },
  {
    id: "EDU-001",
    nomor: "06",
    kodeQR: "QR Papan Edukasi 001",
    kategori: "Fasilitas Edukasi",
    nama: "Papan Informasi Edukasi",
    slug: "papan-informasi",
    href: "/potensi/taman-edukatif/papan-informasi",
    deskripsiSingkat:
      "Titik panduan fisik di pintu masuk taman yang memuat peta zona tanaman, etika kunjungan, serta indeks QR Code lapangan.",
    gambar: "/images/crop-intro.jpg",
  },
];

export const smartIrrigationDetail = {
  id: "SIR-001",
  kodeQR: "QR Smart Irrigation 001",
  nama: "Smart Irrigation — Sistem Penyiraman Otomatis",
  subjudul: "Efisiensi Air Berbasis Kelembapan Tanah di Taman Edukatif",
  gambar: "/images/smart-irrigation.jpg",
  deskripsi: [
    "Smart Irrigation merupakan sistem penyiraman tanaman otomatis yang bekerja berdasarkan kondisi aktual kelembapan tanah di area perakaran. Sistem ini diterapkan di Taman Edukatif Dusun Princi untuk menunjukkan bagaimana teknologi sederhana dapat membantu perawatan tanaman secara konsisten.",
    "Ketika sensor membaca bahwa tanah mulai mengering di bawah batas kelembapan yang dibutuhkan tanaman, sistem secara otomatis mengalirkan air melalui jaringan selang tetes dan emiter. Selain mode otomatis, pengelola taman juga dapat mengaktifkan atau menghentikan penyiraman secara manual melalui aplikasi saat dibutuhkan perawatan khusus.",
    "Halaman ini berfungsi sebagai dokumentasi informasi dan panduan edukasi sistem bagi pengunjung taman, bukan sebagai panel kontrol jarak jauh atau dashboard monitoring sensor.",
  ],
  tujuanPenggunaan: [
    "Menjaga kecukupan air tanaman secara konsisten tanpa ketergantungan penuh pada penyiraman manual.",
    "Menghemat pemakaian air karena aliran langsung diarahkan ke zona akar tanaman melalui jalur tetes.",
    "Menghindari kelebihan air atau kekeringan mendadak yang dapat menghambat pertumbuhan tanaman buah.",
    "Menjadi media percontohan teknologi pertanian presisi skala kecil bagi warga dan pelajar.",
  ],
  alurKerja: [
    {
      langkah: "01",
      judul: "Pembacaan Kelembapan Tanah",
      keterangan:
        "Sensor kelembapan tanah yang tertanam di area perakaran mendeteksi tingkat kadar air media tanam secara berkala.",
    },
    {
      langkah: "02",
      judul: "Evaluasi Ambang Batas",
      keterangan:
        "Unit kontrol membandingkan kondisi tanah dengan ambang batas kering-lembap yang telah disesuaikan dengan kebutuhan tanaman.",
    },
    {
      langkah: "03",
      judul: "Aktivasi Katup & Aliran Air",
      keterangan:
        "Saat tanah membutuhkan air, katup atau pompa aktif menyalurkan air ke jaringan pipa distribusi menuju emiter tanaman.",
    },
    {
      langkah: "04",
      judul: "Penghentian Otomatis / Mode Manual",
      keterangan:
        "Penyiraman berhenti otomatis ketika kelembapan kembali ideal, atau dapat dikendalikan secara manual melalui aplikasi oleh pengelola.",
    },
  ],
  spesifikasiRingkas: [
    { label: "Kode Objek", nilai: "SIR-001" },
    { label: "Metode Distribusi", nilai: "Irigasi Tetes (Drip) & Mikro-Emiter" },
    { label: "Mode Operasi", nilai: "Otomatis (Sensor Kelembapan) & Manual (Aplikasi)" },
    { label: "Cakupan Layanan", nilai: "Blok A, Blok B, dan Blok C Taman Edukatif" },
  ],
};

export interface PerangkatIotItem {
  id: string;
  kodeQR: string;
  slug: string;
  nama: string;
  lokasi: string;
  gambar: string;
  deskripsi: string[];
  fungsi: string[];
  komponenUtama: {
    nama: string;
    peran: string;
  }[];
  caraKerjaUmum: string[];
}

export const perangkatIotList: PerangkatIotItem[] = [
  {
    id: "IOT-001",
    kodeQR: "QR Perangkat IoT 001",
    slug: "perangkat-iot",
    nama: "Kotak Penyimpanan Perangkat IoT 001",
    lokasi: "Tiang Panel Utama — Sisi Barat Taman Edukatif",
    gambar: "/images/perangkat-iot.svg",
    deskripsi: [
      "Kotak penyimpanan perangkat IoT ini merupakan rumah pelindung tahan cuaca (weatherproof enclosure) yang menaungi perangkat kendali sistem Smart Irrigation di Taman Edukatif Dusun Princi.",
      "Penempatan seluruh komponen elektronik di dalam kotak tertutup bertujuan melindungi rangkaian dari paparan hujan, debu kebun, kelembapan tinggi, serta menjaga kerapian instalasi agar aman di sekitar area pengunjung.",
    ],
    fungsi: [
      "Melindungi modul mikrokontroler, relay, dan sambungan daya dari hujan maupun panas matahari langsung.",
      "Menjadi titik pusat pengkabelan antara sensor tanah, sumber daya listrik, dan aktuator katup air.",
      "Mempermudah petugas taman saat melakukan pemeriksaan rutin atau pemeliharaan berkala.",
    ],
    komponenUtama: [
      {
        nama: "Unit Kontroler (Mikrokontroler)",
        peran: "Memproses sinyal pembacaan dari sensor kelembapan tanah serta menjalankan logika penyiraman otomatis maupun perintah manual.",
      },
      {
        nama: "Modul Relay / Sakelar Aktuator",
        peran: "Menghubungkan dan memutus aliran listrik menuju pompa atau katup solenoid air secara aman.",
      },
      {
        nama: "Sensor Kelembapan Tanah (Eksternal)",
        peran: "Terpasang di zona tanam dan terhubung melalui kabel pelindung menuju kotak panel.",
      },
      {
        nama: "Catu Daya & Proteksi",
        peran: "Menyuplai tegangan stabil untuk kontroler dan aktuator dilengkapi pengaman arus.",
      },
      {
        nama: "Box Pelindung Tahan Cuaca (IP65)",
        peran: "Menjaga seluruh komponen tetap kering, rapi, dan terlindung dari serangga maupun benturan ringan.",
      },
    ],
    caraKerjaUmum: [
      "Kabel dari sensor kelembapan di bedengan tanaman masuk ke dalam kotak melalui kelenjar kabel kedap air (cable gland).",
      "Kontroler di dalam kotak membaca kondisi tanah dan menentukan apakah penyiraman perlu dijalankan.",
      "Jika syarat terpenuhi atau terdapat perintah manual dari aplikasi pengelola, modul relay mengaktifkan jalur penyiraman.",
      "Seluruh proses berlangsung secara tertata di balik panel tertutup sehingga aman bagi pengunjung yang membaca papan informasi di dekatnya.",
    ],
  },
];

export const papanInformasiDetail = {
  id: "EDU-001",
  kodeQR: "QR Papan Edukasi 001",
  nama: "Papan Informasi & Indeks QR Taman Edukatif",
  gambar: "/images/crop-kegiatan.jpg",
  deskripsi:
    "Papan informasi fisik berada di titik awal jalur Taman Edukatif untuk membantu pengunjung memahami peta blok tanaman, fungsi setiap perangkat, serta cara memindai QR Code yang terpasang di lapangan.",
  panduanPengunjung: [
    "Arahkan kamera smartphone atau pemindai QR ke label QR Code yang terpasang pada tanaman atau kotak perangkat.",
    "Ketuk tautan yang muncul untuk langsung membuka halaman informasi detail tanpa perlu login atau menginstal aplikasi.",
    "Gunakan tombol navigasi kembali ke Taman Edukatif untuk menjelajahi objek lainnya secara berurutan.",
  ],
};
