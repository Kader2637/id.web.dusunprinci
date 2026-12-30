export interface NavItem {
  label: string;
  href: string;
  code: string;
}

export const siteConfig = {
  namaDusun: "Dusun Princi",
  wilayahKode: "Dusun Princi · Taman Edukatif",
  tagline: "Catatan wilayah, kebun warga, dan Taman Edukatif.",
  deskripsiSingkat:
    "Website informasi Dusun Princi berisi profil wilayah, potensi kebun dan UMKM, kabar warga, serta panduan tanaman di Taman Edukatif berbasis QR Code.",
  baseUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://dusunprinci.vercel.app",
  identitasWilayah: {
    dusun: "Dusun Princi",
    desa: "[Placeholder: Nama Desa]",
    kecamatan: "[Placeholder: Nama Kecamatan]",
    kabupaten: "[Placeholder: Nama Kabupaten]",
    provinsi: "[Placeholder: Nama Provinsi]",
    kodePos: "[Placeholder: Kode Pos]",
    alamatLengkap:
      "Dusun Princi, [Placeholder: Nama Desa], [Placeholder: Kecamatan], [Placeholder: Kabupaten], [Placeholder: Provinsi]",
    koordinat: "[Placeholder: -7.xxxx, 112.xxxx]",
    mapsEmbedQuery: "Dusun Princi",
  },
  kontak: {
    kepalaDusun: "[Placeholder: Nama Kepala Dusun]",
    sekretariat: "[Placeholder: Nama Pengelola Informasi]",
    telepon: "[Placeholder: +62 8xx-xxxx-xxxx]",
    email: "[Placeholder: kontak@dusunprinci.web.id]",
    jamPelayanan: "Senin – Jumat, 08.00 – 15.00 WIB",
  },
  sosialMedia: [
    { label: "Instagram", handle: "@dusunprinci.id", href: "#" },
    { label: "YouTube", handle: "Dusun Princi Official", href: "#" },
  ],
  navItems: [
    { label: "Beranda", href: "/", code: "00" },
    { label: "Profil Dusun", href: "/profil-dusun", code: "01" },
    { label: "Potensi Dusun", href: "/potensi", code: "02" },
    { label: "Berita", href: "/berita", code: "03" },
    { label: "Kegiatan", href: "/kegiatan", code: "04" },
    { label: "Galeri", href: "/galeri", code: "05" },
    { label: "Kontak", href: "/kontak", code: "06" },
  ] as NavItem[],
};
