import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Cpu, Shield } from "lucide-react";
import { perangkatIotList } from "@/data/taman-edukatif";
import { SplitHeadline } from "@/components/animations/SplitHeadline";
import { RevealMedia } from "@/components/animations/RevealMedia";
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
    <div className="pt-22 sm:pt-28 pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/potensi/taman-edukatif"
            className="inline-flex items-center gap-2 rounded-full border border-text-primary/15 bg-bg-surface px-4 py-2 text-xs font-medium text-text-primary transition-colors hover:border-forest hover:text-forest"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali ke Taman Edukatif</span>
          </Link>
          <span className="rounded-full bg-forest px-3.5 py-1.5 font-mono text-xs font-semibold text-[#F7F4EE]">
            {perangkat.id} • {perangkat.kodeQR}
          </span>
        </div>

        {/* Hero */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionEyebrow code={perangkat.id} label="Panel Pelindung & Kontrol" />
            <SplitHeadline
              as="h1"
              triggerOnMount
              text={perangkat.nama}
              className="mt-4 font-display text-3xl font-medium leading-[1.1] tracking-tight sm:text-5xl"
            />
            <p className="mt-3 font-mono text-xs text-forest">{perangkat.lokasi}</p>
            <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-text-muted sm:text-base">
              {perangkat.deskripsi.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <RevealMedia triggerOnMount className="organic-mask-2 aspect-[4/3.4] bg-bg-secondary shadow-md">
              <Image
                src={perangkat.gambar}
                alt={perangkat.nama}
                width={900}
                height={765}
                priority
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="h-full w-full object-cover"
              />
            </RevealMedia>
          </div>
        </div>

        {/* Fungsi & Komponen Utama */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <section className="rounded-3xl border border-text-primary/10 bg-bg-surface p-6 sm:p-8 lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-forest">
              <Shield className="h-4 w-4" />
              <span>Fungsi Kotak Perangkat</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-medium">Peran Perlindungan di Lapangan</h2>
            <ul className="mt-5 space-y-3.5">
              {perangkat.fungsi.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm leading-relaxed text-text-primary">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-3xl border border-text-primary/10 bg-bg-secondary/70 p-6 sm:p-8 lg:col-span-7">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-forest">
              <Cpu className="h-4 w-4" />
              <span>Komponen Utama</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-medium">Bagian di Dalam Panel</h2>
            <div className="mt-5 divide-y divide-text-primary/10">
              {perangkat.komponenUtama.map((komp) => (
                <div key={komp.nama} className="py-3.5 first:pt-0 last:pb-0">
                  <h3 className="text-sm font-semibold text-text-primary sm:text-base">
                    {komp.nama}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-text-muted sm:text-sm">
                    {komp.peran}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Cara Kerja Secara Umum */}
        <section className="mt-10 rounded-3xl border border-text-primary/10 bg-forest-deep p-6 text-[#F7F4EE] sm:p-9">
          <p className="font-mono text-xs uppercase tracking-widest text-earth-soft">
            Penjelasan Umum
          </p>
          <h2 className="mt-2 font-display text-2xl font-medium sm:text-3xl">
            Bagaimana Kotak Perangkat Bekerja Bersama Sistem Irigasi
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {perangkat.caraKerjaUmum.map((step, idx) => (
              <div
                key={step}
                className="rounded-2xl border border-[#F7F4EE]/15 bg-[#F7F4EE]/6 p-4 text-sm leading-relaxed text-[#F7F4EE]/88"
              >
                <span className="font-mono text-xs text-earth-soft">0{idx + 1}</span>
                <p className="mt-1.5">{step}</p>
              </div>
            ))}
          </div>
        </section>

        {/* QR Code */}
        <section className="mt-12">
          <QrCodeCard
            path="/potensi/taman-edukatif/perangkat-iot"
            code={`${perangkat.id} • ${perangkat.kodeQR}`}
            title={perangkat.nama}
          />
        </section>

        {/* Bottom Nav */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-text-primary/12 pt-8">
          <Link
            href="/potensi/taman-edukatif/smart-irrigation"
            className="inline-flex items-center gap-2 text-sm font-medium text-text-muted hover:text-forest"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Smart Irrigation (SIR-001)</span>
          </Link>
          <Link
            href="/potensi/taman-edukatif/tanaman-jeruk"
            className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-medium text-[#F7F4EE] hover:bg-forest-deep"
          >
            <span>Lihat Tanaman Jeruk (TAN-001)</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
