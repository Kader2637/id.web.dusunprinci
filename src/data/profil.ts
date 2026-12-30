export interface TimelineItem {
  periode: string;
  judul: string;
  deskripsi: string;
}

export interface StatistikItem {
  label: string;
  nilai: number;
  satuan: string;
  catatan: string;
}

export interface PejabatDusun {
  jabatan: string;
  nama: string;
  keterangan: string;
}

export const profilData = {
  hero: {
    eyebrow: "PROFIL WILAYAH",
    judul: "Tentang Wilayah & Tata Kelola Dusun Princi.",
    subjudul:
      "Catatan geografis, sosial, dan kelembagaan yang disusun sebagai arsip terbuka bagi warga maupun pengunjung.",
    gambar: "/images/crop-intro.jpg",
  },
  sejarah: {
    judul: "Sejarah & Asal-Usul Wilayah",
    pengantar:
      "[Placeholder: Bagian ini disediakan untuk narasi resmi sejarah berdirinya Dusun Princi beserta asal-usul penamaan wilayah berdasarkan catatan sesepuh dan dokumen desa setempat.]",
    asalUsul:
      "[Placeholder: Narasi asal-usul nama 'Princi' dan jejak permukiman awal warga dapat dituliskan di sini tanpa mengubah tata letak halaman.]",
    timeline: [
      {
        periode: "[Era Awal / Tahun]",
        judul: "Pembentukan Permukiman Awal",
        deskripsi:
          "[Placeholder: Catatan mengenai pembukaan lahan awal, kelompok keluarga perintis, serta pemanfaatan sumber mata air setempat.]",
      },
      {
        periode: "[Periode Perkembangan]",
        judul: "Penguatan Pertanian & Gotong Royong",
        deskripsi:
          "[Placeholder: Masa penataan jalur penghubung antardusun, pengembangan komoditas kebun, serta pembentukan lembaga kemasyarakatan.]",
      },
      {
        periode: "[Periode Terkini]",
        judul: "Inovasi Taman Edukatif & Digitalisasi",
        deskripsi:
          "Pengembangan Taman Edukatif yang memadukan budidaya tanaman produktif, sistem Smart Irrigation, dan dokumentasi berbasis QR Code.",
      },
    ] as TimelineItem[],
  },
  geografis: {
    judul: "Letak & Kondisi Geografis",
    deskripsi:
      "[Placeholder: Dusun Princi terletak pada bentang alam perbukitan/dataran yang dikelilingi lahan pertanian dan pekarangan warga. Ketinggian wilayah, curah hujan tahunan, dan suhu rata-rata dapat diperbarui sesuai data monografi desa terbaru.]",
    karakteristik: [
      { label: "Topografi", nilai: "[Placeholder: Perbukitan / Dataran Tinggi]" },
      { label: "Ketinggian", nilai: "[Placeholder: ± xxx mdpl]" },
      { label: "Luas Wilayah", nilai: "[Placeholder: xx,x Hektar]" },
      { label: "Tata Guna Lahan", nilai: "Permukiman, Pekarangan, Pertanian, & Taman Edukatif" },
    ],
    batasWilayah: [
      { arah: "Sebelah Utara", batas: "[Placeholder: Berbatasan dengan wilayah utara]" },
      { arah: "Sebelah Selatan", batas: "[Placeholder: Berbatasan dengan wilayah selatan]" },
      { arah: "Sebelah Timur", batas: "[Placeholder: Berbatasan dengan wilayah timur]" },
      { arah: "Sebelah Barat", batas: "[Placeholder: Berbatasan dengan wilayah barat]" },
    ],
  },
  lingkungan: {
    judul: "Kondisi Lingkungan & Ekosistem",
    deskripsi:
      "Lingkungan Dusun Princi didominasi vegetasi hijau pekarangan, tanaman buah tropis, serta ruang terbuka produktif yang dikelola bersama oleh warga. Kehadiran Taman Edukatif menjadi contoh penataan ruang hijau yang memadukan konservasi tanah dan edukasi teknologi tepat guna.",
    gambar: "/images/hero-dusun.jpg",
  },
  statistik: [
    {
      label: "Jumlah Penduduk",
      nilai: 450,
      satuan: "Jiwa",
      catatan: "[Placeholder: Sesuaikan dengan data Kependudukan terbaru]",
    },
    {
      label: "Kepala Keluarga",
      nilai: 135,
      satuan: "KK",
      catatan: "[Placeholder: Sesuaikan dengan data RT/RW]",
    },
    {
      label: "Rukun Tetangga (RT)",
      nilai: 4,
      satuan: "RT",
      catatan: "[Placeholder: Jumlah unit RT di Dusun Princi]",
    },
    {
      label: "Objek Taman Edukatif",
      nilai: 6,
      satuan: "Titik QR",
      catatan: "Terhubung langsung dengan sistem QR Code lapangan",
    },
  ] as StatistikItem[],
  pemerintahan: {
    judul: "Struktur Kemasyarakatan & Pengelola Dusun",
    catatan:
      "Data nama di bawah ini menggunakan placeholder yang dapat langsung diperbarui sesuai SK Kepala Desa dan kepengurusan aktif.",
    daftar: [
      {
        jabatan: "Kepala Dusun (Kasun)",
        nama: "[Placeholder: Nama Kepala Dusun]",
        keterangan: "Koordinator wilayah dan penyelenggaraan kemasyarakatan Dusun Princi",
      },
      {
        jabatan: "Ketua RW",
        nama: "[Placeholder: Nama Ketua RW]",
        keterangan: "Koordinator rukun warga dan musyawarah lingkungan",
      },
      {
        jabatan: "Koordinator Taman Edukatif",
        nama: "[Placeholder: Nama Koordinator Taman]",
        keterangan: "Pengelola perawatan tanaman, papan edukasi, dan sarana irigasi",
      },
      {
        jabatan: "Kelompok Tani & Pemuda",
        nama: "[Placeholder: Nama Ketua Poktan / Karang Taruna]",
        keterangan: "Penggerak budidaya pertanian, UMKM, dan dokumentasi kegiatan",
      },
    ] as PejabatDusun[],
  },
  visiMisi: {
    visi: "[Placeholder: Mewujudkan Dusun Princi yang berdaya secara ekonomi, lestari secara ekologis, dan terbuka terhadap inovasi pengetahuan.]",
    misi: [
      "Memperkuat ketahanan pangan keluarga melalui pemanfaatan pekarangan dan pertanian berkelanjutan.",
      "Mengembangkan Taman Edukatif sebagai ruang belajar terbuka bagi warga, pelajar, dan pengunjung.",
      "Mendorong pemanfaatan teknologi tepat guna yang ramah lingkungan dan mudah dirawat bersama.",
      "Mendokumentasikan potensi lokal, UMKM, serta dinamika sosial warga secara transparan dan informatif.",
    ],
  },
};
