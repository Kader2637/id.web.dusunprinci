import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, QrCode } from "lucide-react";
import { potensiList } from "@/data/potensi";
import { SplitHeadline } from "@/components/animations/SplitHeadline";
import { RevealMedia } from "@/components/animations/RevealMedia";
import { AbstractBlob } from "@/components/animations/AbstractBlobs";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Potensi Dusun",
  description:
    "Eksplorasi seluruh potensi Dusun Princi: Taman Edukatif terintegrasi QR Code, Pertanian, Peternakan, UMKM, Lingkungan, dan Sosial Budaya.",
  path: "/potensi",
  image: "/images/taman-edukatif.jpg",
});

export default function PotensiPage() {
  return (
    <div className="pt-24 sm:pt-28 pb-24">
      {/* Header */}
      <section className="relative overflow-hidden pb-14 sm:pb-20">
        <AbstractBlob
          variant="earth"
          interactive
          className="absolute -left-24 top-0 h-72 w-72 opacity-50"
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <SectionEyebrow code="02" label="Eksplorasi Potensi Wilayah" />
          <SplitHeadline
            as="h1"
            triggerOnMount
            text="Kekayaan Alam, Inovasi Taman, dan Karya Ekonomi Warga."
            className="mt-4 max-w-4xl font-display text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
          />
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg">
            Setiap kategori potensi di Dusun Princi disusun sebagai etalase informasi terbuka — mulai
            dari Taman Edukatif berbasis QR Code hingga penggerak ekonomi lokal.
          </p>
        </div>
      </section>

      {/* Exploratory Asymmetric Showcase — Varied layouts per category */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 space-y-12 sm:space-y-16">
        {potensiList.map((item, idx) => {
          const isLead = idx === 0;
          const isReversed = idx % 2 === 1;
          const maskClass =
            idx % 3 === 0
              ? "rounded-[30px]"
              : idx % 3 === 1
              ? "organic-mask-1"
              : "organic-mask-2";

          if (isLead) {
            return (
              <article
                key={item.id}
                className="relative overflow-hidden rounded-[36px] bg-forest p-6 text-[#F7F4EE] sm:p-10 lg:p-12"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-6">
                    <div className="flex items-center gap-3">
                      <span className="font-display text-5xl font-medium text-earth-soft/90 sm:text-6xl">
                        {item.nomor}
                      </span>
                      <div>
                        <p className="font-mono text-xs uppercase tracking-widest text-earth-soft">
                          Potensi Unggulan • {item.kategori}
                        </p>
                        <h2 className="mt-1 font-display text-3xl font-medium sm:text-4xl">
                          {item.nama}
                        </h2>
                      </div>
                    </div>

                    <p className="mt-5 text-base leading-relaxed text-[#F7F4EE]/82">
                      {item.ringkasan}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {item.highlights.map((hl) => (
                        <span
                          key={hl}
                          className="rounded-full border border-[#F7F4EE]/20 bg-[#F7F4EE]/8 px-3.5 py-1.5 text-xs text-[#F7F4EE]/90"
                        >
                          {hl}
                        </span>
                      ))}
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <Link
                        href="/potensi/taman-edukatif"
                        className="inline-flex items-center gap-2 rounded-full bg-[#F7F4EE] px-6 py-3.5 text-sm font-medium text-forest-deep transition-colors hover:bg-earth-soft"
                      >
                        <QrCode className="h-4 w-4" />
                        <span>Buka Halaman Taman Edukatif</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <RevealMedia className="aspect-[16/11] rounded-[28px]">
                      <Image
                        src={item.gambar}
                        alt={item.nama}
                        width={960}
                        height={660}
                        sizes="(max-width: 1023px) 100vw, 50vw"
                        className="h-full w-full object-cover"
                      />
                    </RevealMedia>
                  </div>
                </div>
              </article>
            );
          }

          return (
            <article
              key={item.id}
              className="group grid grid-cols-1 gap-8 border-t border-text-primary/12 pt-12 lg:grid-cols-12 lg:items-center"
            >
              <div className={`lg:col-span-5 ${isReversed ? "lg:order-2" : ""}`}>
                <Link href={`/potensi/${item.slug}`} className="block">
                  <RevealMedia className={`aspect-[4/3] bg-bg-secondary ${maskClass}`}>
                    <Image
                      src={item.gambar}
                      alt={item.nama}
                      width={860}
                      height={645}
                      sizes="(max-width: 1023px) 100vw, 42vw"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </RevealMedia>
                </Link>
              </div>

              <div className={`lg:col-span-7 ${isReversed ? "lg:order-1 lg:pr-8" : "lg:pl-8"}`}>
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-4xl font-medium text-sage sm:text-5xl">
                    {item.nomor}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-widest text-text-muted">
                    {item.kategori}
                  </span>
                </div>

                <h2 className="mt-3 font-display text-3xl font-medium text-text-primary sm:text-4xl">
                  <Link href={`/potensi/${item.slug}`} className="hover:text-forest transition-colors">
                    {item.nama}
                  </Link>
                </h2>

                <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-muted">
                  {item.ringkasan}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {item.informasiPendukung.map((info) => (
                    <div
                      key={info.label}
                      className="rounded-2xl border border-text-primary/10 bg-bg-surface p-3.5"
                    >
                      <p className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                        {info.label}
                      </p>
                      <p className="mt-1 text-xs font-medium text-text-primary">{info.nilai}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6">
                  <Link
                    href={`/potensi/${item.slug}`}
                    className="inline-flex items-center gap-2 rounded-full border border-text-primary/20 px-5 py-2.5 text-sm font-medium text-text-primary transition-colors hover:border-forest hover:bg-forest hover:text-[#F7F4EE]"
                  >
                    <span>Lihat Detail {item.nama}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
