export interface TanamanItem {
  id: string;
  kode: string;
  slug: string;
  nama: string;
  namaIlmiah: string;
  famili: string;
  zona: string;
  gambar: string;
  galeri: string[];
  deskripsiSingkat: string;
  deskripsi: string[];
  karakteristik: {
    label: string;
    nilai: string;
  }[];
  manfaat: string[];
  perawatan: {
    judul: string;
    keterangan: string;
  }[];
  penyiraman: {
    kebutuhanAir: string;
    kelembapanIdeal: string;
    jadwalSmartIrrigation: string;
    catatanLapangan: string;
  };
}

export const tanamanList: TanamanItem[] = [
  {
    id: "TAN-001",
    kode: "QR Tanaman 001",
    slug: "tanaman-jeruk",
    nama: "Tanaman Jeruk",
    namaIlmiah: "Citrus reticulata / Citrus sp.",
    famili: "Rutaceae",
    zona: "Blok A — Koleksi Buah Pekarangan",
    gambar: "/images/crop-jeruk.jpg",
    galeri: ["/images/crop-jeruk.jpg", "/images/taman-edukatif.jpg", "/images/smart-irrigation.jpg"],
    deskripsiSingkat:
      "Tanaman hortikultura unggulan pekarangan yang dibudidayakan sebagai media edukasi pemeliharaan buah tropis dengan irigasi tetes.",
    deskripsi: [
      "Tanaman jeruk di Taman Edukatif Dusun Princi menjadi salah satu koleksi percontohan untuk budidaya hortikultura skala pekarangan. Kehadiran tanaman ini bertujuan memperlihatkan bagaimana pemeliharaan yang terukur mampu menghasilkan pertumbuhan tajuk yang sehat dan produktif.",
      "Dalam pengelolaannya, tanaman jeruk terhubung dengan jalur penyiraman terarah dari sistem Smart Irrigation sehingga kelembapan zona perakaran terjaga stabil tanpa pemborosan air.",
    ],
    karakteristik: [
      { label: "Bentuk Daun", nilai: "Oval mengilap berwarna hijau tua dengan tangkai bersayap tipis" },
      { label: "Tipe Perakaran", nilai: "Akar tunggang dan serabut dangkal yang sensitif terhadap genangan" },
      { label: "Pencahayaan", nilai: "Matahari penuh 6–8 jam per hari" },
      { label: "Media Tanam", nilai: "Tanah gembur kaya kompos dengan drainase baik (pH 5,5–6,5)" },
    ],
    manfaat: [
      "Sumber vitamin C dan antioksidan alami untuk konsumsi keluarga.",
      "Tanaman pekarangan bernilai ekonomi yang mudah diperbanyak dan dipelihara.",
      "Menjadi media pembelajaran warga mengenai pemangkasan bentuk dan pemupukan organik.",
    ],
    perawatan: [
      {
        judul: "Pemangkasan Tajuk",
        keterangan:
          "Pangkas tunas air dan cabang kering secara berkala agar sirkulasi udara dan cahaya masuk merata ke bagian dalam kanopi.",
      },
      {
        judul: "Pemupukan Berimbang",
        keterangan:
          "Gunakan pupuk kompos matang setiap 2–3 bulan sekali, ditambah nutrisi mikro menjelang fase pembungaan.",
      },
      {
        judul: "Pengendalian Hama Terpadu",
        keterangan:
          "Pantau bagian pucuk muda dari kutu daun atau ulat penggerek dengan penyemprotan nabati ringan bila diperlukan.",
      },
    ],
    penyiraman: {
      kebutuhanAir: "Sedang dan teratur — hindari kekeringan ekstrem maupun tanah tergenang",
      kelembapanIdeal: "55% – 70% kelembapan media tanam",
      jadwalSmartIrrigation:
        "Dilayani emiter tetes zona Blok A saat kelembapan tanah turun di bawah ambang batas, khususnya pagi dan sore hari.",
      catatanLapangan:
        "Mulsa organik di sekitar pangkal batang membantu menjaga kelembapan tanah lebih tahan lama.",
    },
  },
  {
    id: "TAN-002",
    kode: "QR Tanaman 002",
    slug: "tanaman-mangga",
    nama: "Tanaman Mangga",
    namaIlmiah: "Mangifera indica",
    famili: "Anacardiaceae",
    zona: "Blok B — Koleksi Pohon Buah Tahunan",
    gambar: "/images/crop-mangga.jpg",
    galeri: ["/images/crop-mangga.jpg", "/images/taman-edukatif.jpg", "/images/crop-intro.jpg"],
    deskripsiSingkat:
      "Pohon buah tahunan peneduh pekarangan yang menunjukkan adaptasi kuat terhadap iklim lokal dan pola penyiraman musiman.",
    deskripsi: [
      "Tanaman mangga merupakan salah satu komoditas pekarangan yang akrab dengan keseharian warga dusun. Selain menghasilkan buah musiman, tajuknya yang rimbun memberikan naungan sejuk bagi jalur pejalan kaki di area Taman Edukatif.",
      "Melalui penandaan QR Code di lokasi tanam, pengunjung dapat mempelajari perbedaan kebutuhan air tanaman mangga antara fase vegetatif muda dengan fase menjelang pembungaan.",
    ],
    karakteristik: [
      { label: "Bentuk Daun", nilai: "Memanjang (lanset) berujung runcing, berwarna hijau pekat saat tua" },
      { label: "Habitus", nilai: "Pohon berkayu keras dengan kanopi melebar" },
      { label: "Pencahayaan", nilai: "Matahari penuh sepanjang hari" },
      { label: "Media Tanam", nilai: "Tanah lempung berpasir yang dalam dan tidak mudah tergenang" },
    ],
    manfaat: [
      "Menghasilkan buah konsumsi kaya vitamin A, vitamin C, dan serat pangan.",
      "Berfungsi sebagai pohon peneduh dan penahan erosi mikro di area taman.",
      "Menjadi contoh edukasi teknik sambung pucuk (grafting) bagi kelompok tani.",
    ],
    perawatan: [
      {
        judul: "Penjarangan Cabang",
        keterangan:
          "Pertahankan 3–4 cabang utama yang tumbuh simetris agar struktur pohon kokoh menghadapi angin.",
      },
      {
        judul: "Pembersihan Gulma Piringan",
        keterangan:
          "Jaga area radius 1 meter dari pangkal batang bersih dari rumput liar agar serapan nutrisi optimal.",
      },
      {
        judul: "Pemupukan Pascapanen",
        keterangan:
          "Berikan pupuk organik setelah masa panen untuk memulihkan energi vegetatif pohon.",
      },
    ],
    penyiraman: {
      kebutuhanAir: "Lebih intensif pada masa pertumbuhan bibit muda; berkurang menjelang pembungaan",
      kelembapanIdeal: "45% – 65% kelembapan media tanam",
      jadwalSmartIrrigation:
        "Penyiraman otomatis difokuskan pada fase pertumbuhan daun muda dan periode kemarau panjang.",
      catatanLapangan:
        "Pengurangan suplai air sesaat sebelum musim bunga membantu merangsang pembentukan malai bunga secara alami.",
    },
  },
  {
    id: "TAN-003",
    kode: "QR Tanaman 003",
    slug: "tanaman-jambu",
    nama: "Tanaman Jambu",
    namaIlmiah: "Syzygium aqueum / Psidium guajava",
    famili: "Myrtaceae",
    zona: "Blok C — Zona Edukasi Tanaman Produktif Cepat Panen",
    gambar: "/images/crop-jambu.jpg",
    galeri: ["/images/crop-jambu.jpg", "/images/taman-edukatif.jpg", "/images/smart-irrigation.jpg"],
    deskripsiSingkat:
      "Tanaman buah produktif berumur genjah yang ideal untuk demonstrasi penyiraman teratur dan pembungkusan buah.",
    deskripsi: [
      "Tanaman jambu dipilih sebagai koleksi edukatif karena kemampuannya berbuah relatif cepat dan cocok ditanam di halaman rumah warga dengan lahan terbatas. Pertumbuhan tunasnya yang responsif sangat baik untuk memperlihatkan efektivitas penyiraman terukur.",
      "Pengunjung dapat memindai QR Code pada ajir kayu di dekat tanaman ini untuk membaca panduan pemangkasan hingga perlindungan buah secara ramah lingkungan.",
    ],
    karakteristik: [
      { label: "Bentuk Daun", nilai: "Lonjong hingga elips dengan tulang daun menyirip yang jelas" },
      { label: "Kecepatan Berbuah", nilai: "Relatif genjah (cepat berbuah dengan pemeliharaan teratur)" },
      { label: "Pencahayaan", nilai: "Cahaya matahari penuh hingga sedang" },
      { label: "Media Tanam", nilai: "Tanah subur kaya bahan organik dengan kelembapan terjaga" },
    ],
    manfaat: [
      "Buah segar kaya air, vitamin C, dan mineral yang digemari segala usia.",
      "Daun jambu tertentu dikenal masyarakat sebagai bahan herbal tradisional.",
      "Potensial dikembangkan sebagai komoditas buah segar atau olahan UMKM dusun.",
    ],
    perawatan: [
      {
        judul: "Pembungkusan Bakal Buah",
        keterangan:
          "Bungkus bakal buah berukuran kecil menggunakan plastik berpori atau kantong kertas untuk mencegah serangan lalat buah.",
      },
      {
        judul: "Pemangkasan Tinggi",
        keterangan:
          "Jaga ketinggian pohon tetap terjangkau (± 2–2,5 meter) agar perawatan dan pemanenan mudah dilakukan.",
      },
      {
        judul: "Penambahan Kompos Rutin",
        keterangan:
          "Berikan kompos daun kering yang telah terfermentasi di sekeliling perakaran setiap pergantian musim.",
      },
    ],
    penyiraman: {
      kebutuhanAir: "Tinggi saat fase pembesaran buah agar tekstur buah tetap renyah dan berair",
      kelembapanIdeal: "60% – 75% kelembapan media tanam",
      jadwalSmartIrrigation:
        "Jalur mikro-sprinkler dan drip bekerja otomatis menjaga kelembapan zona akar saat penguapan siang hari tinggi.",
      catatanLapangan:
        "Kekurangan air mendadak pada fase pembesaran buah dapat menyebabkan kerontokan pentil jambu.",
    },
  },
];

export function getTanamanBySlug(slug: string): TanamanItem | undefined {
  return tanamanList.find((item) => item.slug === slug);
}
