import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Calendar, MapPin } from "lucide-react";
import { siteConfig } from "@/data/site";
import { profilData } from "@/data/profil";
import { potensiList } from "@/data/potensi";
import { beritaList } from "@/data/berita";
import { kegiatanList } from "@/data/kegiatan";
import { galeriList } from "@/data/galeri";
import { SplitHeadline } from "@/components/animations/SplitHeadline";
import { RevealMedia } from "@/components/animations/RevealMedia";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { AbstractBlob } from "@/components/animations/AbstractBlobs";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { HomePotensiShowcaseClient } from "@/components/sections/HomePotensiShowcaseClient";
import { HomeTamanInteractiveClient } from "@/components/sections/HomeTamanInteractiveClient";

export function HomeIntroductionSection() {
  return (
    <section id="pengenalan-dusun" className="relative overflow-hidden py-24 sm:py-32">
      <AbstractBlob
        variant="sage"
        className="absolute -right-28 top-10 h-80 w-80 opacity-40"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Real Editorial Photograph (Zero SVG Clipart) */}
          <div className="lg:col-span-6">
            <RevealMedia
              parallax
              scaleOnScroll
              className="organic-mask-1 aspect-[4/4.2] w-full max-w-xl shadow-md"
            >
              <Image
                src="/images/crop-intro.jpg"
                alt="Jalur setapak batu dan rumah warga di lingkungan hijau Dusun Princi"
                width={900}
                height={945}
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="h-full w-full object-cover"
              />
            </RevealMedia>
          </div>

          {/* Right Editorial Copy & Crisp Hairline Metadata */}
          <div className="lg:col-span-6 lg:pl-6">
            <SectionEyebrow code="01" label="Tentang Wilayah" />
            <SplitHeadline
              as="h2"
              text="Wajah Wilayah dan Keseharian Warga Princi."
              className="mt-4 font-display text-3xl font-medium leading-[1.08] tracking-tight text-text-primary sm:text-4xl lg:text-[2.85rem]"
            />

            <p className="mt-5 text-base leading-relaxed text-text-muted sm:text-lg">
              {profilData.geografis.deskripsi}
            </p>

            <div
              data-animate-stagger
              className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-text-primary/14 py-6"
            >
              {profilData.geografis.karakteristik.map((item) => (
                <div key={item.label} data-stagger-item>
                  <p className="font-mono text-[10.5px] uppercase tracking-wider text-text-muted">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm font-medium text-text-primary">{item.nilai}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <MagneticButton href="/profil-dusun" variant="primary">
                <span>Baca Profil Dusun</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <span className="font-mono text-xs text-text-muted">
                {siteConfig.identitasWilayah.koordinat}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomePotensiSection() {
  const featured = potensiList.slice(0, 5);

  return (
    <section className="relative border-t border-text-primary/10 bg-bg-secondary/55 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <SectionEyebrow code="02" label="Potensi Dusun" />
            <SplitHeadline
              as="h2"
              text="Dari Kebun Pekarangan sampai Usaha Warga."
              className="mt-4 font-display text-3xl font-medium leading-[1.08] tracking-tight sm:text-4xl lg:text-[2.85rem]"
            />
          </div>
          <Link
            href="/potensi"
            className="group inline-flex items-center gap-2 self-start text-sm font-medium text-forest hover:underline underline-offset-4"
          >
            <span>Lihat Semua Kategori</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <HomePotensiShowcaseClient items={featured} />
      </div>
    </section>
  );
}

export function HomeTamanEdukatifSection() {
  return (
    <section className="relative overflow-hidden bg-forest-deep py-24 text-[#F7F4EE] sm:py-32">
      <AbstractBlob
        variant="earth"
        className="absolute -left-28 -top-24 h-80 w-80 opacity-10"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <HomeTamanInteractiveClient />
      </div>
    </section>
  );
}

export function HomeBeritaKegiatanSection() {
  const leadNews = beritaList[0];
  const sideNews = beritaList.slice(1, 4);
  const recentKegiatan = kegiatanList.slice(0, 3);
  const previewGallery = galeriList.slice(0, 5);

  return (
    <>
      {/* 04 · Berita Terbaru — Pure Magazine Editorial Grid (Zero Card Boxes) */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-text-primary/14 pb-6 sm:flex-row sm:items-end">
            <div>
              <SectionEyebrow code="04" label="Kabar Warga" />
              <SplitHeadline
                as="h2"
                text="Berita Terbaru."
                className="mt-3 font-display text-3xl font-medium tracking-tight sm:text-5xl"
              />
            </div>
            <Link
              href="/berita"
              className="inline-flex items-center gap-2 text-sm font-medium text-forest hover:underline underline-offset-4"
            >
              <span>Arsip Berita</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Lead Editorial Story */}
            <article className="lg:col-span-7">
              <Link href={`/berita/${leadNews.slug}`} className="group block">
                <RevealMedia className="aspect-[16/10.5] rounded-[24px]">
                  <Image
                    src={leadNews.gambar}
                    alt={leadNews.judul}
                    width={960}
                    height={630}
                    sizes="(max-width: 1023px) 100vw, 55vw"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </RevealMedia>
                <div className="mt-5 flex items-center gap-3 font-mono text-xs text-text-muted">
                  <span className="font-semibold text-forest">{leadNews.kategori}</span>
                  <span>—</span>
                  <span>{leadNews.tanggal}</span>
                </div>
                <h3 className="mt-2.5 font-display text-2xl font-medium leading-snug text-text-primary group-hover:text-forest sm:text-3xl">
                  {leadNews.judul}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-muted sm:text-base">
                  {leadNews.ringkasan}
                </p>
              </Link>
            </article>

            {/* Asymmetric Side Stories */}
            <div data-animate-stagger className="divide-y divide-text-primary/14 lg:col-span-5">
              {sideNews.map((item) => (
                <article key={item.id} data-stagger-item className="py-6 first:pt-0 last:pb-0">
                  <Link href={`/berita/${item.slug}`} className="group block">
                    <div className="flex items-center justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 font-mono text-[11px] text-text-muted">
                          <span className="font-semibold text-forest">{item.kategori}</span>
                          <span>·</span>
                          <span>{item.tanggal}</span>
                        </div>
                        <h3 className="mt-2 font-display text-xl font-medium leading-snug text-text-primary group-hover:text-forest">
                          {item.judul}
                        </h3>
                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-text-muted sm:text-sm">
                          {item.ringkasan}
                        </p>
                      </div>
                      <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl">
                        <Image
                          src={item.gambar}
                          alt={item.judul}
                          fill
                          sizes="120px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 05 · Kegiatan Masyarakat — Borderless Documentary Strip */}
      <section className="border-t border-text-primary/10 bg-bg-secondary/55 py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <SectionEyebrow code="05" label="Aktivitas Warga" />
              <SplitHeadline
                as="h2"
                text="Agenda & Kerja Bakti."
                className="mt-3 font-display text-3xl font-medium tracking-tight sm:text-5xl"
              />
            </div>
            <Link
              href="/kegiatan"
              className="inline-flex items-center gap-2 text-sm font-medium text-forest hover:underline underline-offset-4"
            >
              <span>Semua Kegiatan</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div data-animate-stagger className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {recentKegiatan.map((item, idx) => (
              <Link
                key={item.id}
                href={`/kegiatan/${item.slug}`}
                data-stagger-item
                className={`group block ${idx === 1 ? "md:translate-y-6" : ""}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-[22px]">
                  <Image
                    src={item.gambar}
                    alt={item.nama}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4 border-t border-text-primary/14 pt-3.5">
                  <div className="flex items-center justify-between font-mono text-[11px] text-text-muted">
                    <span className="text-forest font-semibold">{item.kategori}</span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {item.tanggal}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-medium leading-snug text-text-primary group-hover:text-forest">
                    {item.nama}
                  </h3>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-text-muted">
                    <MapPin className="h-3.5 w-3.5 text-forest shrink-0" />
                    <span>{item.lokasi}</span>
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 06 · Gallery Preview — Asymmetric Mosaic */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <SectionEyebrow code="06" label="Dokumentasi" />
              <SplitHeadline
                as="h2"
                text="Potret dari Lapangan."
                className="mt-3 font-display text-3xl font-medium tracking-tight sm:text-5xl"
              />
            </div>
            <MagneticButton href="/galeri" variant="outline">
              <span>Lihat Galeri</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-12 md:gap-5">
            {previewGallery.map((foto, idx) => {
              const colSpan =
                idx === 0
                  ? "col-span-2 md:col-span-5 aspect-[4/3]"
                  : idx === 1
                  ? "col-span-1 md:col-span-4 aspect-[4/4.6]"
                  : idx === 2
                  ? "col-span-1 md:col-span-3 aspect-[3/4]"
                  : idx === 3
                  ? "col-span-1 md:col-span-4 aspect-[4/3]"
                  : "col-span-1 md:col-span-8 aspect-[16/7]";
              return (
                <Link
                  key={foto.id}
                  href="/galeri"
                  className={`group relative overflow-hidden rounded-[22px] ${colSpan}`}
                >
                  <Image
                    src={foto.gambar}
                    alt={foto.judul}
                    fill
                    sizes="(max-width: 768px) 50vw, 40vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E1E14]/82 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-end p-5">
                    <div className="text-[#F7F4EE]">
                      <p className="font-mono text-[10px] uppercase tracking-widest text-earth-soft">
                        {foto.kategori}
                      </p>
                      <p className="mt-0.5 font-display text-base font-medium">{foto.judul}</p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
