import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2, QrCode, Sprout } from "lucide-react";
import { objekTamanList, tamanEdukatifOverview } from "@/data/taman-edukatif";
import { SplitHeadline } from "@/components/animations/SplitHeadline";
import { RevealMedia } from "@/components/animations/RevealMedia";
import { AbstractBlob } from "@/components/animations/AbstractBlobs";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { QrCodeCard } from "@/components/ui/QrCodeCard";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Taman Edukatif — QR Code & Smart Irrigation",
  description:
    "Dokumentasi Taman Edukatif Dusun Princi: koleksi tanaman edukatif, sistem Smart Irrigation, kotak perangkat IoT, dan integrasi QR Code lapangan.",
  path: "/potensi/taman-edukatif",
  image: tamanEdukatifOverview.gambarUtama,
});

export default function TamanEdukatifPage() {
  return (
    <div className="pt-24 sm:pt-28 pb-24">
      {/* Hero Taman Edukatif */}
      <section className="relative overflow-hidden pb-16 sm:pb-24">
        <AbstractBlob
          variant="sage"
          interactive
          className="absolute -right-24 top-0 h-80 w-80 opacity-45"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Link
            href="/potensi"
            className="inline-flex items-center gap-2 rounded-full border border-text-primary/15 px-4 py-2 text-xs font-medium text-text-muted transition-colors hover:border-forest hover:text-forest"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali ke Potensi Dusun</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <SectionEyebrow code={tamanEdukatifOverview.id} label="Potensi Unggulan" />
              <SplitHeadline
                as="h1"
                triggerOnMount
                text={tamanEdukatifOverview.nama}
                className="mt-4 font-display text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
              />
              <p className="mt-4 font-medium text-forest sm:text-lg">
                {tamanEdukatifOverview.subjudul}
              </p>
              <p className="mt-4 text-base leading-relaxed text-text-muted">
                {tamanEdukatifOverview.deskripsiSingkat}
              </p>

              <div className="mt-6 rounded-3xl border border-forest/15 bg-sage-soft/45 p-5">
                <p className="font-mono text-xs uppercase tracking-widest text-forest">
                  Konsep Pengembangan
                </p>
                <p className="mt-2 text-sm leading-relaxed text-text-primary">
                  {tamanEdukatifOverview.konsep}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <RevealMedia
                triggerOnMount
                revealDuration={1.8}
                className="organic-mask-1 aspect-[4/3.5] shadow-lg"
              >
                <Image
                  src={tamanEdukatifOverview.gambarUtama}
                  alt={tamanEdukatifOverview.nama}
                  width={960}
                  height={840}
                  priority
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="h-full w-full object-cover"
                />
              </RevealMedia>
            </div>
          </div>
        </div>
      </section>

      {/* Tentang Taman & Tujuan Pembangunan */}
      <section className="border-y border-text-primary/10 bg-forest py-16 text-[#F7F4EE] sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <SectionEyebrow code="TENTANG TAMAN" label="Edukasi & Teknologi" light />
              <h2 className="mt-4 font-display text-3xl font-medium leading-tight sm:text-4xl">
                Memadukan Tanaman Produktif, Informasi Lingkungan, dan Smart Irrigation.
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-widest text-earth-soft">
                Tujuan Pembangunan Taman
              </p>
              <ul className="mt-4 space-y-4">
                {tamanEdukatifOverview.tujuan.map((item) => (
                  <li key={item} className="flex items-start gap-3.5 text-sm leading-relaxed text-[#F7F4EE]/88 sm:text-base">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-earth-soft" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Daftar Objek Taman Edukatif — Flexible Asymmetric Editorial Grid */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <SectionEyebrow code="OBJEK LAPANGAN" label="Daftar Titik QR Code" />
              <SplitHeadline
                as="h2"
                text="Objek & Koleksi di Taman Edukatif."
                className="mt-3 font-display text-3xl font-medium tracking-tight sm:text-4xl"
              />
            </div>
            <p className="max-w-sm text-sm text-text-muted">
              Pilih salah satu objek di bawah ini untuk membuka halaman detailnya atau mengunduh QR
              Code lapangan.
            </p>
          </div>

          <div className="mt-12 space-y-10">
            {objekTamanList.map((objek, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <article
                  key={objek.id}
                  className="group grid grid-cols-1 gap-6 rounded-[32px] border border-text-primary/10 bg-bg-surface p-5 transition-all duration-300 hover:border-forest/35 hover:shadow-lg sm:p-7 lg:grid-cols-12 lg:items-center"
                >
                  <div className={`lg:col-span-5 ${!isEven ? "lg:order-2" : ""}`}>
                    <Link href={objek.href} className="block">
                      <RevealMedia
                        className={`aspect-[16/11] bg-bg-secondary ${
                          idx % 3 === 1 ? "organic-mask-2" : "rounded-[22px]"
                        }`}
                      >
                        <Image
                          src={objek.gambar}
                          alt={objek.nama}
                          width={720}
                          height={495}
                          sizes="(max-width: 1023px) 100vw, 42vw"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </RevealMedia>
                    </Link>
                  </div>

                  <div className={`lg:col-span-7 ${!isEven ? "lg:order-1 lg:pr-6" : "lg:pl-6"}`}>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-display text-4xl font-medium text-sage sm:text-5xl">
                        {objek.nomor}
                      </span>
                      <span className="rounded-full bg-sage-soft/75 px-3 py-1 font-mono text-xs font-semibold text-forest">
                        {objek.id}
                      </span>
                      <span className="font-mono text-xs uppercase tracking-wider text-text-muted">
                        {objek.kategori}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-medium text-text-primary sm:text-3xl">
                      <Link href={objek.href} className="hover:text-forest transition-colors">
                        {objek.nama}
                      </Link>
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-text-muted sm:text-base">
                      {objek.deskripsiSingkat}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <Link
                        href={objek.href}
                        className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-medium text-[#F7F4EE] transition-colors hover:bg-forest-deep"
                      >
                        <span>Lihat Detail Objek</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-text-primary/15 px-3.5 py-2 font-mono text-xs text-text-muted">
                        <QrCode className="h-3.5 w-3.5 text-forest" />
                        {objek.kodeQR}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pusat QR Code Siap Cetak */}
      <section className="border-t border-text-primary/10 bg-bg-secondary/65 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-forest">
              <Sprout className="h-4 w-4" />
              <span>Integrasi QR Code Lapangan</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-medium sm:text-4xl">
              Pusat QR Code Objek Taman Edukatif
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-text-muted sm:text-base">
              Setiap QR Code di bawah ini dapat langsung dipindai kamera smartphone maupun diunduh
              dalam format PNG beresolusi tinggi untuk ditempelkan pada tanaman dan kotak perangkat.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {objekTamanList.map((objek) => (
              <QrCodeCard
                key={objek.id}
                compact
                path={objek.href}
                code={`${objek.id} • ${objek.kodeQR}`}
                title={objek.nama}
                subtitle={`Mengarah langsung ke ${objek.href}`}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
