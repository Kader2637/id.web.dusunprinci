import Link from "next/link";
import { ArrowUpRight, BookOpen, QrCode } from "lucide-react";
import { objekTamanList, papanInformasiDetail } from "@/data/taman-edukatif";
import { PotensiDetailHero } from "@/components/potensi/PotensiDetailHero";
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
    <div className="pb-24">
      <PotensiDetailHero
        image={papanInformasiDetail.gambar}
        imageAlt={papanInformasiDetail.nama}
        eyebrow={`${papanInformasiDetail.id} / Fasilitas Panduan Pengunjung`}
        title={papanInformasiDetail.nama}
        description={papanInformasiDetail.deskripsi}
        meta={
          <span className="font-mono text-xs uppercase tracking-wider">
            {papanInformasiDetail.kodeQR} • Taman Edukatif
          </span>
        }
        backHref="/potensi/taman-edukatif"
        backLabel="Taman Edukatif"
        scrollLabel="Panduan pengunjung"
      />

      <div id="detail-content" className="scroll-mt-24">
        <section className="py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionEyebrow code="01" label="Cara Mengakses Informasi" />
              <h2 className="mt-3 font-display text-3xl font-medium sm:text-4xl">
                Panduan memindai QR Code.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-text-muted sm:text-base">
                Ikuti langkah sederhana berikut untuk membuka informasi setiap objek di taman.
              </p>
            </div>
            <ol className="divide-y divide-text-primary/12 border-y border-text-primary/12 lg:col-span-7">
              {papanInformasiDetail.panduanPengunjung.map((step, index) => (
                <li key={step} className="flex gap-5 py-4 text-sm leading-relaxed sm:text-base">
                  <span className="font-mono text-xs text-forest/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-bg-secondary/55 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <SectionEyebrow code="02" label="Indeks QR Taman" />
              <h2 className="mt-3 font-display text-3xl font-medium sm:text-4xl">
                Temukan informasi setiap objek.
              </h2>
            </div>
            <div className="mt-10 divide-y divide-text-primary/12 border-y border-text-primary/12">
              {objekTamanList.map((objek) => (
                <Link
                  key={objek.id}
                  href={objek.href}
                  className="group flex flex-wrap items-center justify-between gap-4 py-5"
                >
                  <div className="flex items-center gap-4">
                    <QrCode className="h-4 w-4 shrink-0 text-forest" />
                    <div>
                      <p className="font-display text-lg font-medium text-text-primary transition-colors group-hover:text-forest">
                        {objek.nama}
                      </p>
                      <p className="mt-1 font-mono text-xs text-text-muted">
                        {objek.id} · {objek.kategori}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-text-muted transition-colors group-hover:text-forest" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto mt-16 max-w-7xl px-5 sm:px-8">
          <div className="mb-5 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-forest">
            <BookOpen className="h-4 w-4" />
            <span>QR Code Papan Informasi</span>
          </div>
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
