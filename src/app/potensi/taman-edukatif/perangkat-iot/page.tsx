import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Cpu, Shield } from "lucide-react";
import { perangkatIotList } from "@/data/taman-edukatif";
import { PotensiDetailHero } from "@/components/potensi/PotensiDetailHero";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { QrCodeCard } from "@/components/ui/QrCodeCard";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Perangkat IoT (IOT-001) — Taman Edukatif",
  description:
    "Informasi kotak penyimpanan perangkat IoT sistem Smart Irrigation di Taman Edukatif Dusun Princi: fungsi, komponen utama, dan cara kerja umum.",
  path: "/potensi/taman-edukatif/perangkat-iot",
  image: "/images/taman-edukatif.jpg",
});

export default function PerangkatIotPage() {
  const perangkat = perangkatIotList[0];

  return (
    <div className="pb-24">
      <PotensiDetailHero
        image={perangkat.gambar}
        imageAlt={perangkat.nama}
        eyebrow={`${perangkat.id} / Panel Pelindung & Kontrol`}
        title={perangkat.nama}
        subtitle={perangkat.lokasi}
        description={perangkat.deskripsi[0]}
        meta={
          <span className="font-mono text-xs uppercase tracking-wider">
            {perangkat.kodeQR} • Taman Edukatif
          </span>
        }
        backHref="/potensi/taman-edukatif"
        backLabel="Taman Edukatif"
        scrollLabel="Lihat komponen"
      />

      <div id="detail-content" className="scroll-mt-24">
        <section className="py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionEyebrow code="01" label="Fungsi & Komponen" />
              <h2 className="mt-3 font-display text-3xl font-medium sm:text-4xl">
                Perlindungan dan pengendalian sistem.
              </h2>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-text-muted sm:text-base">
                {perangkat.deskripsi.slice(1).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <ul className="mt-8 divide-y divide-text-primary/12 border-y border-text-primary/12">
                {perangkat.fungsi.map((fungsi) => (
                  <li key={fungsi} className="flex gap-3 py-4 text-sm leading-relaxed">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                    <span>{fungsi}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-forest">
                <Cpu className="h-4 w-4" />
                <span>Komponen Utama</span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-medium sm:text-4xl">
                Bagian di dalam panel.
              </h2>
              <dl className="mt-8 divide-y divide-text-primary/12 border-y border-text-primary/12">
                {perangkat.komponenUtama.map((komponen, index) => (
                  <div
                    key={komponen.nama}
                    className="grid gap-2 py-5 sm:grid-cols-[4rem_0.8fr_1.2fr] sm:gap-5"
                  >
                    <span className="font-mono text-xs text-forest/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <dt className="font-medium text-text-primary">{komponen.nama}</dt>
                    <dd className="text-sm leading-relaxed text-text-muted">{komponen.peran}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="bg-forest py-20 text-[#F7F4EE] sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-earth-soft">
                <Shield className="h-4 w-4" />
                <span>Penjelasan Umum</span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-medium sm:text-4xl">
                Cara kerja bersama sistem irigasi.
              </h2>
            </div>
            <ol className="mt-10 grid gap-x-12 divide-y divide-[#F7F4EE]/15 sm:grid-cols-2 sm:divide-y-0">
              {perangkat.caraKerjaUmum.map((step, index) => (
                <li key={step} className="border-b border-[#F7F4EE]/15 py-5">
                  <span className="font-mono text-xs text-earth-soft">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-[#F7F4EE]/90 sm:text-base">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 pt-16 sm:px-8">
          <QrCodeCard
            path="/potensi/taman-edukatif/perangkat-iot"
            code={`${perangkat.id} • ${perangkat.kodeQR}`}
            title={perangkat.nama}
          />
        </section>

        <nav
          aria-label="Navigasi objek taman"
          className="mx-auto mt-10 flex max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-text-primary/12 px-5 pt-8 sm:px-8"
        >
          <Link
            href="/potensi/taman-edukatif/smart-irrigation"
            className="inline-flex items-center gap-2 text-sm font-medium text-text-muted transition-colors hover:text-forest"
          >
            <ArrowLeft className="h-4 w-4" />
            Smart Irrigation (SIR-001)
          </Link>
          <Link
            href="/potensi/taman-edukatif/tanaman-jeruk"
            className="inline-flex items-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-forest-deep"
          >
            Lihat Tanaman Jeruk (TAN-001) <ArrowRight className="h-4 w-4" />
          </Link>
        </nav>
      </div>
    </div>
  );
}
