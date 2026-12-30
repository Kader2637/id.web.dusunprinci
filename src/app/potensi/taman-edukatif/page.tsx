import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, QrCode, Sprout } from "lucide-react";
import { objekTamanList, tamanEdukatifOverview } from "@/data/taman-edukatif";
import { PotensiDetailHero } from "@/components/potensi/PotensiDetailHero";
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
    <div className="pb-24">
      <PotensiDetailHero
        image={tamanEdukatifOverview.gambarUtama}
        imageAlt={tamanEdukatifOverview.nama}
        eyebrow={`${tamanEdukatifOverview.id} / Potensi Unggulan`}
        title={tamanEdukatifOverview.nama}
        subtitle={tamanEdukatifOverview.subjudul}
        description={tamanEdukatifOverview.deskripsiSingkat}
        meta={<span className="font-mono text-xs uppercase tracking-wider">Edukasi • Tanaman • Teknologi</span>}
        backHref="/potensi"
        backLabel="Semua potensi"
        scrollLabel="Jelajahi taman"
      />

      <section id="detail-content" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionEyebrow code="01" label="Konsep Pengembangan" />
              <h2 className="mt-4 max-w-xl font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
                Ruang belajar yang tumbuh bersama warga.
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="text-base leading-relaxed text-text-muted sm:text-lg">
                {tamanEdukatifOverview.konsep}
              </p>
              <p className="mt-8 font-mono text-xs uppercase tracking-[0.16em] text-forest">
                Tujuan pembangunan
              </p>
              <ul className="mt-4 divide-y divide-text-primary/10">
                {tamanEdukatifOverview.tujuan.map((item, index) => (
                  <li key={item} className="flex gap-4 py-4 text-sm leading-relaxed sm:text-base">
                    <span className="font-mono text-xs text-forest/65">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1">{item}</span>
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-bg-secondary/55 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <SectionEyebrow code="02" label="Daftar Titik QR Code" />
              <h2 className="mt-3 font-display text-3xl font-medium tracking-tight sm:text-4xl">
                Objek & koleksi taman.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-text-muted">
              Buka detail objek untuk mengenal fungsi, perawatan, dan informasi lapangannya.
            </p>
          </div>

          <div className="mt-12 divide-y divide-text-primary/12">
            {objekTamanList.map((objek, index) => (
              <article
                key={objek.id}
                className="grid gap-6 py-8 first:pt-0 last:pb-0 sm:grid-cols-12 sm:items-center sm:gap-10"
              >
                <Link
                  href={objek.href}
                  className={`relative aspect-[16/10] overflow-hidden rounded-2xl sm:col-span-5 ${
                    index % 2 === 1 ? "sm:order-2" : ""
                  }`}
                >
                  <Image
                    src={objek.gambar}
                    alt={objek.nama}
                    fill
                    sizes="(max-width: 639px) 100vw, 42vw"
                    className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </Link>

                <div className={`sm:col-span-7 ${index % 2 === 1 ? "sm:order-1" : ""}`}>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-wider text-text-muted">
                    <span className="text-forest">{objek.nomor}</span>
                    <span>{objek.id}</span>
                    <span>{objek.kategori}</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-medium sm:text-3xl">
                    <Link href={objek.href} className="transition-colors hover:text-forest">
                      {objek.nama}
                    </Link>
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-muted sm:text-base">
                    {objek.deskripsiSingkat}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <Link
                      href={objek.href}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-forest-deep"
                    >
                      Lihat detail objek <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-text-muted">
                      <QrCode className="h-3.5 w-3.5 text-forest" />
                      {objek.kodeQR}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-forest">
              <Sprout className="h-4 w-4" />
              <span>Integrasi QR Code Lapangan</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-medium sm:text-4xl">
              Pusat QR Code objek taman.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-text-muted sm:text-base">
              Pindai untuk membuka informasi objek, atau unduh QR Code beresolusi tinggi untuk
              penanda di area taman.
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
