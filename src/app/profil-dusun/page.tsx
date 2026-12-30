import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, MapPin, QrCode } from "lucide-react";
import { profilData } from "@/data/profil";
import { siteConfig } from "@/data/site";
import { beritaList } from "@/data/berita";
import { galeriList } from "@/data/galeri";
import { kegiatanList } from "@/data/kegiatan";
import { objekTamanList, tamanEdukatifOverview } from "@/data/taman-edukatif";
import { potensiList } from "@/data/potensi";
import { createPageMetadata } from "@/lib/metadata";
import { isPlaceholder } from "@/lib/placeholders";

export const metadata = createPageMetadata({
  title: "Profil Dusun",
  description:
    "Kenali wilayah, potensi lokal, Taman Edukatif, dan aktivitas warga Dusun Princi.",
  path: "/profil-dusun",
  image: "/images/hero-dusun.jpg",
});

function SectionMarker({ number, label }: { number: string; label: string }) {
  return (
    <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em]">
      <span className="text-forest">{number} /</span>
      <span className="text-text-muted">{label}</span>
    </div>
  );
}

const profileSections = [
  { number: "01", label: "Wilayah", href: "#wilayah" },
  { number: "02", label: "Taman & QR", href: "#taman-qr" },
  { number: "03", label: "Potensi", href: "#potensi-princi" },
  { number: "04", label: "Aktivitas warga", href: "#aktivitas" },
];

export default function ProfilDusunPage() {
  const summaryMetrics = [
    { label: "Bidang potensi", value: potensiList.length },
    { label: "Titik QR Taman", value: objekTamanList.length },
    { label: "Arsip galeri", value: galeriList.length },
    { label: "Catatan berita", value: beritaList.length },
  ];
  const landUse = profilData.geografis.karakteristik.find(
    (item) => item.label === "Tata Guna Lahan",
  );
  const landUseAreas =
    landUse?.nilai.split(/,| & /).map((item) => item.trim()).filter(Boolean) ?? [];
  const documentedActivities = kegiatanList
    .filter((item) => !isPlaceholder(item.lokasi) && !isPlaceholder(item.deskripsiSingkat))
    .slice(0, 3);
  const documentedNews = beritaList
    .filter((item) => !isPlaceholder(item.ringkasan))
    .slice(0, 3);
  const qrCategories = Array.from(new Set(objekTamanList.map((item) => item.kategori))).map(
    (kategori) => ({
      kategori,
      jumlah: objekTamanList.filter((item) => item.kategori === kategori).length,
    }),
  );

  return (
    <div>
      <section className="relative isolate min-h-[560px] overflow-hidden bg-forest-deep text-[#F7F4EE] sm:min-h-[68svh]">
        <Image
          src={profilData.hero.gambar}
          alt="Lanskap hijau di kawasan Dusun Princi"
          fill
          loading="eager"
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#102017]/90 via-[#102017]/45 to-[#102017]/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#102017]/60 via-transparent to-transparent" />

        <div className="relative mx-auto flex min-h-[560px] max-w-7xl items-end px-5 pb-12 pt-32 sm:min-h-[68svh] sm:px-8 sm:pb-16">
          <div className="max-w-3xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-earth-soft sm:text-xs">
              Profil Dusun · {siteConfig.namaDusun}
            </p>
            <h1 className="mt-5 max-w-[12ch] font-display text-[clamp(3.25rem,6.5vw,6rem)] font-medium leading-[0.98] tracking-[-0.055em]">
              Profil Dusun Princi
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#F7F4EE]/80 sm:text-base">
              {profilData.hero.subjudul}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                href="#wilayah"
                className="group inline-flex items-center gap-2 rounded-full bg-[#F7F4EE] px-5 py-3 text-sm font-medium text-forest-deep transition-colors hover:bg-earth-soft"
              >
                Jelajahi profil
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </Link>
              <Link
                href="/potensi"
                className="group inline-flex items-center gap-2 text-sm font-medium text-[#F7F4EE] transition-colors hover:text-earth-soft"
              >
                Lihat potensi dusun
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <nav
        aria-label="Bagian profil dusun"
        className="border-b border-text-primary/10 bg-bg-surface"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-2 px-5 sm:px-8 lg:grid-cols-4">
          {profileSections.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              className="group flex min-h-20 items-center gap-3 border-b border-text-primary/10 py-4 transition-colors hover:text-forest sm:min-h-24 lg:border-b-0 lg:border-r lg:last:border-r-0 lg:px-5"
            >
              <span className="font-mono text-xs text-sage">{section.number}</span>
              <span className="text-sm font-medium">{section.label}</span>
              <ArrowUpRight className="ml-auto h-4 w-4 text-text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          ))}
        </div>
      </nav>

      <section aria-label="Ringkasan dokumentasi Dusun Princi" className="border-b border-text-primary/12">
        <div className="mx-auto grid max-w-7xl grid-cols-2 px-5 sm:px-8 lg:grid-cols-4">
          {summaryMetrics.map((metric, index) => (
            <div
              key={metric.label}
              className={`py-6 ${index % 2 === 0 ? "pr-5" : "pl-5"} ${
                index < 2 ? "border-b border-text-primary/12 lg:border-b-0" : ""
              } ${index > 0 ? "lg:border-l lg:border-text-primary/12 lg:pl-8" : "lg:pl-0"}`}
            >
              <p className="font-display text-3xl font-medium text-forest sm:text-4xl">
                {String(metric.value).padStart(2, "0")}
              </p>
              <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-text-muted sm:text-[10px]">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="wilayah" className="scroll-mt-28 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-5">
              <SectionMarker number="01" label="Sekilas wilayah" />
              <h2 className="mt-5 max-w-lg font-display text-3xl font-medium leading-tight tracking-tight text-text-primary sm:text-5xl">
                Ruang hidup, kebun, dan belajar bersama.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-text-muted">
                {profilData.lingkungan.deskripsi}
              </p>
              <div className="mt-7 flex items-start gap-3 border-t border-text-primary/12 pt-5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-text-muted">
                    Lokasi Taman Edukatif
                  </p>
                  <p className="mt-1 text-sm font-medium text-text-primary">
                    {potensiList[0].lokasi}
                  </p>
                </div>
              </div>
              <p className="mt-6 text-xs leading-relaxed text-text-muted">
                Data jumlah penduduk, luas, dan batas administratif belum tersedia dalam sumber
                terverifikasi, jadi tidak ditampilkan sebagai angka.
              </p>
            </div>

            <div className="lg:col-span-7">
              <figure className="relative overflow-hidden rounded-2xl bg-bg-secondary">
                <div className="relative aspect-[16/10]">
                  <Image
                    src={tamanEdukatifOverview.gambarUtama}
                    alt="Taman Edukatif Dusun Princi"
                    fill
                    sizes="(max-width: 1023px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-text-primary/10 bg-bg-surface px-5 py-4">
                  <span className="text-sm font-medium text-text-primary">
                    Tata guna lahan yang terdokumentasi
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-muted">
                    {landUseAreas.length} kategori
                  </span>
                </figcaption>
              </figure>
              <ol className="mt-4 grid grid-cols-2 gap-x-6">
                {landUseAreas.map((area, index) => (
                  <li
                    key={area}
                    className="flex items-center gap-3 border-b border-text-primary/12 py-3"
                  >
                    <span className="font-mono text-[10px] text-forest">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm font-medium text-text-primary">{area}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section id="taman-qr" className="scroll-mt-28 bg-bg-secondary/65 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-8 border-b border-text-primary/12 pb-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <SectionMarker number="02" label="Taman Edukatif" />
              <h2 className="mt-5 max-w-3xl font-display text-3xl font-medium leading-tight tracking-tight text-text-primary sm:text-5xl">
                Belajar langsung dari enam titik QR.
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-text-muted lg:col-span-4">
              Taman ini menghubungkan tanaman produktif, sistem irigasi, dan informasi digital.
              Setiap objek punya halaman panduan yang bisa dibuka langsung dari kode QR.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3 border-b border-text-primary/12 py-5">
            {qrCategories.map((item) => (
              <p key={item.kategori} className="flex items-center gap-2 text-xs text-text-muted">
                <span className="font-mono text-forest">{String(item.jumlah).padStart(2, "0")}</span>
                {item.kategori}
              </p>
            ))}
          </div>

          <div className="mt-2 grid gap-x-10 md:grid-cols-2">
            {objekTamanList.map((objek) => (
              <Link
                key={objek.id}
                href={objek.href}
                className="group flex gap-4 border-b border-text-primary/12 py-5 transition-colors hover:bg-bg-surface/70 sm:gap-5 sm:py-6"
              >
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-bg-surface sm:h-24 sm:w-24">
                  <Image
                    src={objek.gambar}
                    alt=""
                    fill
                    sizes="96px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-forest">
                    <QrCode className="h-3.5 w-3.5" />
                    {objek.kodeQR}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-medium text-text-primary sm:text-xl">
                    {objek.nama}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-text-muted sm:text-sm">
                    {objek.deskripsiSingkat}
                  </p>
                </div>
                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-forest" />
              </Link>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs leading-relaxed text-text-muted">
              {tamanEdukatifOverview.subjudul}
            </p>
            <Link
              href="/potensi/taman-edukatif"
              className="group inline-flex items-center gap-2 text-sm font-medium text-forest"
            >
              Lihat panduan taman
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>

      <section id="potensi-princi" className="scroll-mt-28 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <SectionMarker number="04" label="Potensi wilayah" />
              <h2 className="mt-5 max-w-3xl font-display text-3xl font-medium leading-tight tracking-tight text-text-primary sm:text-5xl">
                Kekuatan lokal yang terus dikembangkan.
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-text-muted lg:col-span-4 lg:pb-1">
              Dari ruang belajar dan pertanian hingga usaha warga serta gotong royong, jelajahi
              bidang potensi yang terdokumentasi di Dusun Princi.
            </p>
          </div>

          <div className="mt-10 grid gap-x-10 divide-y divide-text-primary/12 border-y border-text-primary/12 md:grid-cols-2 md:divide-y-0">
            {potensiList.map((potensi, index) => {
              const href = potensi.isTamanEdukatif
                ? "/potensi/taman-edukatif"
                : `/potensi/${potensi.slug}`;

              return (
                <Link
                  key={potensi.id}
                  href={href}
                  className="group flex gap-4 py-5 md:border-b md:border-text-primary/12"
                >
                  <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-xl bg-bg-surface sm:h-28 sm:w-36">
                    <Image
                      src={potensi.gambar}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 112px, 144px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-forest">
                      {String(index + 1).padStart(2, "0")} / {potensi.kategori}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-medium text-text-primary transition-colors group-hover:text-forest sm:text-xl">
                      {potensi.nama}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-text-muted sm:text-sm">
                      {potensi.ringkasan}
                    </p>
                  </div>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-forest" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section id="aktivitas" className="scroll-mt-28 bg-bg-secondary/65 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-6 border-b border-text-primary/12 pb-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <SectionMarker number="04" label="Catatan warga" />
              <h2 className="mt-5 max-w-3xl font-display text-3xl font-medium leading-tight tracking-tight text-text-primary sm:text-5xl">
                Aktivitas dan kabar Dusun Princi.
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-text-muted lg:col-span-4">
              Dokumentasi kegiatan, kerja bersama, dan pengembangan potensi yang tercatat di
              portal dusun.
            </p>
          </div>

          <div className="grid gap-10 pt-8 lg:grid-cols-2 lg:gap-14">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <h3 className="font-mono text-[10px] uppercase tracking-[0.15em] text-forest">
                  Kegiatan warga
                </h3>
                <span className="font-mono text-[10px] text-text-muted">
                  {String(documentedActivities.length).padStart(2, "0")} catatan
                </span>
              </div>
              <div className="border-t border-text-primary/15">
                {documentedActivities.map((item) => (
                  <Link
                    key={item.id}
                    href={`/kegiatan/${item.slug}`}
                    className="group block border-b border-text-primary/15 py-5"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-muted">
                      {item.tanggal} <span className="px-1.5 text-sage">/</span> {item.kategori}
                    </p>
                    <div className="mt-2 flex items-start justify-between gap-4">
                      <h4 className="max-w-xl font-display text-xl font-medium leading-snug text-text-primary transition-colors group-hover:text-forest sm:text-2xl">
                        {item.nama}
                      </h4>
                      <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-forest" />
                    </div>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-text-muted">
                      {item.deskripsiSingkat}
                    </p>
                  </Link>
                ))}
              </div>
              <Link
                href="/kegiatan"
                className="group mt-5 inline-flex items-center gap-2 text-sm font-medium text-forest"
              >
                Semua kegiatan
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="rounded-2xl bg-bg-surface p-5 sm:p-7">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="font-mono text-[10px] uppercase tracking-[0.15em] text-forest">
                  Kabar dusun
                </h3>
                <span className="font-mono text-[10px] text-text-muted">
                  {String(beritaList.length).padStart(2, "0")} berita
                </span>
              </div>
              <div className="border-t border-text-primary/12">
                {documentedNews.map((item) => (
                  <Link
                    key={item.id}
                    href={`/berita/${item.slug}`}
                    className="group block border-b border-text-primary/12 py-5 last:border-b-0"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-muted">
                      {item.tanggal} <span className="px-1.5 text-sage">/</span> {item.kategori}
                    </p>
                    <h4 className="mt-2 font-display text-xl font-medium leading-snug text-text-primary transition-colors group-hover:text-forest">
                      {item.judul}
                    </h4>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-text-muted">
                      {item.ringkasan}
                    </p>
                  </Link>
                ))}
              </div>
              <Link
                href="/berita"
                className="group mt-5 inline-flex items-center gap-2 text-sm font-medium text-forest"
              >
                Semua berita
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
