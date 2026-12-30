export interface KegiatanItem {
  id: string;
  slug: string;
  nama: string;
  tanggal: string;
  waktu: string;
  lokasi: string;
  kategori: "Gotong Royong" | "Edukasi & Pelatihan" | "Pertanian" | "Kemasyarakatan";
  deskripsiSingkat: string;
  deskripsiLengkap: string[];
  peserta: string;
  gambar: string;
  dokumentasi: string[];
}

export const kegiatanList: KegiatanItem[] = [
  {
    id: "KEG-01",
    slug: "kerja-bakti-penataan-taman-edukatif",
    nama: "Kerja Bakti Penataan Bedengan & Pemasangan Label QR Taman",
    tanggal: "12 Desember 2026",
    waktu: "07.00 – 10.30 WIB",
    lokasi: "Kawasan Taman Edukatif Dusun Princi",
    kategori: "Gotong Royong",
    deskripsiSingkat:
      "Warga bersama pemuda dusun menata jalur batu pijakan, membersihkan gulma, serta memasang patok kayu penanda QR Code di setiap blok tanaman.",
    deskripsiLengkap: [
      "Kegiatan gotong royong dimulai sejak pukul tujuh pagi dengan pembagian tugas antara kelompok bapak-bapak, ibu-ibu, serta pemuda dusun. Fokus utama meliputi perapian tepi bedengan, pengecekan jalur selang irigasi tetes, dan penanaman patok informasi QR.",
      "Dengan adanya penandaan fisik yang tertata rapi, warga maupun tamu yang berkunjung dapat langsung mencoba pemindaian QR Code di lapangan untuk mengecek kesesuaian halaman informasi tanaman.",
    ],
    peserta: "Warga RT 01–04, Pengelola Taman, & Karang Taruna",
    gambar: "/images/crop-kegiatan.jpg",
    dokumentasi: [
      "/images/crop-kegiatan.jpg",
      "/images/taman-edukatif.jpg",
      "/images/smart-irrigation.jpg",
    ],
  },
  {
    id: "KEG-02",
    slug: "sosialisasi-perawatan-tanaman-buah-pekarangan",
    nama: "Diskusi Lapangan: Pemangkasan & Pemupukan Tanaman Buah Pekarangan",
    tanggal: "28 November 2026",
    waktu: "08.30 – 11.30 WIB",
    lokasi: "Blok A & B Taman Edukatif",
    kategori: "Edukasi & Pelatihan",
    deskripsiSingkat:
      "Berbagi praktik baik teknik pemangkasan tajuk jeruk, mangga, dan jambu serta pemanfaatan kompos matang untuk meningkatkan produktivitas pekarangan.",
    deskripsiLengkap: [
      "Kegiatan edukasi lapangan ini mengajak warga untuk mempraktikkan langsung cara memilih tunas air yang perlu dipangkas agar sinar matahari dapat menjangkau bagian tengah tajuk pohon.",
      "Peserta juga diajak mengamati pola sebaran air dari emiter Smart Irrigation sehingga memahami hubungan antara kadar air tanah dengan kesehatan akar tanaman buah.",
    ],
    peserta: "Kelompok Tani & Ibu-Ibu PKK Dusun Princi",
    gambar: "/images/taman-edukatif.jpg",
    dokumentasi: [
      "/images/taman-edukatif.jpg",
      "/images/crop-jeruk.jpg",
      "/images/crop-jambu.jpg",
    ],
  },
  {
    id: "KEG-03",
    slug: "pengolahan-kompos-organik-terpadu",
    nama: "Pembuatan Kompos Organik dari Serasah Kebun & Limbah Ternak",
    tanggal: "15 November 2026",
    waktu: "08.00 – 11.00 WIB",
    lokasi: "Area Produksi Kompos Dusun Princi",
    kategori: "Pertanian",
    deskripsiSingkat:
      "Pengolahan bahan organik lingkungan menjadi pupuk kompos padat yang dimanfaatkan kembali untuk menyuburkan tanaman koleksi taman dan kebun warga.",
    deskripsiLengkap: [
      "Daun kering, pangkasan ranting kecil, dan kotoran ternak yang telah melalui pengeringan dicampur secara bertahap menggunakan dekomposer alami.",
      "Hasil kompos matang digunakan sebagai media dasar penanaman baru sekaligus pupuk pemeliharaan berkala di Taman Edukatif.",
    ],
    peserta: "Kelompok Tani & Peternak Dusun Princi",
    gambar: "/images/crop-pertanian.jpg",
    dokumentasi: ["/images/crop-pertanian.jpg", "/images/crop-intro.jpg"],
  },
  {
    id: "KEG-04",
    slug: "musyawarah-warga-pengelolaan-informasi-dusun",
    nama: "Musyawarah Warga & Pengelola Ruang Publik Dusun",
    tanggal: "02 November 2026",
    waktu: "19.30 – 21.30 WIB",
    lokasi: "[Placeholder: Balai / Pendopo Pertemuan Dusun Princi]",
    kategori: "Kemasyarakatan",
    deskripsiSingkat:
      "Pertemuan rutin warga membahas jadwal perawatan fasilitas bersama, pemutakhiran data potensi UMKM, serta rencana agenda kunjungan edukatif.",
    deskripsiLengkap: [
      "Musyawarah berlangsung terbuka dengan melibatkan perwakilan setiap RT guna menyepakati pembagian jadwal piket perawatan area taman dan kebersihan lingkungan.",
      "[Placeholder: Catatan hasil keputusan musyawarah bulanan dapat diperbarui di sini sesuai arsip sekretariat dusun.]",
    ],
    peserta: "Perangkat Dusun, Ketua RT/RW, & Perwakilan Warga",
    gambar: "/images/crop-intro.jpg",
    dokumentasi: ["/images/crop-intro.jpg", "/images/hero-dusun.jpg"],
  },
];

export function getKegiatanBySlug(slug: string): KegiatanItem | undefined {
  return kegiatanList.find((item) => item.slug === slug);
}
