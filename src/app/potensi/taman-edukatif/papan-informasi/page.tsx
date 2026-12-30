import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BookOpen, QrCode } from "lucide-react";
import { objekTamanList, papanInformasiDetail } from "@/data/taman-edukatif";
import { SplitHeadline } from "@/components/animations/SplitHeadline";
import { RevealMedia } from "@/components/animations/RevealMedia";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { QrCodeCard } from "@/components/ui/QrCodeCard";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Papan Informasi Edukasi (EDU-001) — Taman Edukatif",
  description:
    "Panduan penggunaan QR Code dan indeks objek lapangan di Taman Edukatif Dusun Princi.",
  path: "/potensi/taman-edukatif/papan-informasi",
  image: "/images/crop-intro.jpg",
});

export default function PapanInformasiPage() {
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
            {papanInformasiDetail.id} • {papanInformasiDetail.kodeQR}
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionEyebrow code={papanInformasiDetail.id} label="Fasilitas Panduan Pengunjung" />
            <SplitHeadline
              as="h1"
              triggerOnMount
              text={papanInformasiDetail.nama}
              className="mt-4 font-display text-3xl font-medium leading-[1.1] tracking-tight sm:text-5xl"
            />
            <p className="mt-5 text-base leading-relaxed text-text-muted">
              {papanInformasiDetail.deskripsi}
            </p>

            <div className="mt-7 rounded-3xl border border-text-primary/10 bg-bg-surface p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-forest">
                <BookOpen className="h-4 w-4" />
                <span>Panduan Memindai QR Code</span>
              </div>
              <ol className="mt-4 space-y-3 text-sm leading-relaxed text-text-primary">
                {papanInformasiDetail.panduanPengunjung.map((step, i) => (
                  <li key={step} className="flex gap-3">
                    <span className="font-mono text-xs font-semibold text-forest">0{i + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="lg:col-span-6">
            <RevealMedia triggerOnMount className="organic-mask-1 aspect-[4/3.3] bg-bg-secondary shadow-md">
              <Image
                src={papanInformasiDetail.gambar}
                alt={papanInformasiDetail.nama}
                width={900}
                height={740}
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="h-full w-full object-cover"
              />
            </RevealMedia>
          </div>
        </div>

        {/* Indeks Semua Objek Taman */}
        <section className="mt-14">
          <h2 className="font-display text-2xl font-medium">Indeks Lengkap Titik QR Taman</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {objekTamanList.map((obj) => (
              <Link
                key={obj.id}
                href={obj.href}
                className="group rounded-2xl border border-text-primary/10 bg-bg-surface p-5 transition-all hover:-translate-y-0.5 hover:border-forest/40"
              >
                <div className="flex items-center justify-between font-mono text-xs text-forest">
                  <span className="inline-flex items-center gap-1.5">
                    <QrCode className="h-3.5 w-3.5" />
                    {obj.id}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-text-muted group-hover:text-forest" />
                </div>
                <p className="mt-2 font-display text-lg font-medium">{obj.nama}</p>
                <p className="mt-1 text-xs text-text-muted">{obj.kategori}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <QrCodeCard
            path="/potensi/taman-edukatif/papan-informasi"
            code={`${papanInformasiDetail.id} • ${papanInformasiDetail.kodeQR}`}
            title={papanInformasiDetail.nama}
          />
        </section>
      </div>
    </div>
  );
}
