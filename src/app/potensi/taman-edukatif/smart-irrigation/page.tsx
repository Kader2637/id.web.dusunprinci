import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Info, Smartphone } from "lucide-react";
import { smartIrrigationDetail } from "@/data/taman-edukatif";
import { PotensiDetailHero } from "@/components/potensi/PotensiDetailHero";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { QrCodeCard } from "@/components/ui/QrCodeCard";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Smart Irrigation (SIR-001) — Taman Edukatif",
  description:
    "Penjelasan cara kerja sistem penyiraman tanaman otomatis berbasis kelembapan tanah dan kendali manual di Taman Edukatif Dusun Princi.",
  path: "/potensi/taman-edukatif/smart-irrigation",
  image: smartIrrigationDetail.gambar,
});

export default function SmartIrrigationPage() {
  return (
    <div className="pb-24">
      <PotensiDetailHero
        image={smartIrrigationDetail.gambar}
        imageAlt={smartIrrigationDetail.nama}
        eyebrow={`${smartIrrigationDetail.id} / Sistem Irigasi Taman`}
        title={smartIrrigationDetail.nama}
        subtitle={smartIrrigationDetail.subjudul}
        description={smartIrrigationDetail.deskripsi[0]}
        meta={
          <span className="font-mono text-xs uppercase tracking-wider">
            {smartIrrigationDetail.kodeQR} • Taman Edukatif
          </span>
        }
        backHref="/potensi/taman-edukatif"
        backLabel="Taman Edukatif"
        scrollLabel="Lihat cara kerja"
      />

      <div id="detail-content" className="scroll-mt-24">
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <SectionEyebrow code="01" label="Ringkasan Sistem" />
                <h2 className="mt-3 font-display text-3xl font-medium sm:text-4xl">
                  Penyiraman lebih terukur.
                </h2>
              </div>
              <div className="space-y-4 text-base leading-relaxed text-text-muted lg:col-span-7">
                {smartIrrigationDetail.deskripsi.slice(1).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <div className="mt-8 grid gap-x-8 divide-y divide-text-primary/12 border-y border-text-primary/12 sm:grid-cols-2 sm:divide-y-0">
                  {smartIrrigationDetail.spesifikasiRingkas.map((spec) => (
                    <div key={spec.label} className="py-4 sm:border-b sm:border-text-primary/12">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                        {spec.label}
                      </p>
                      <p className="mt-1 text-sm font-medium text-text-primary">{spec.nilai}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-bg-secondary/55 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <SectionEyebrow code="02" label="Cara Kerja Sistem" />
                <h2 className="mt-3 font-display text-3xl font-medium sm:text-4xl">
                  Alur otomatis dan kendali manual.
                </h2>
              </div>
              <p className="inline-flex items-center gap-2 text-sm text-text-muted">
                <Smartphone className="h-4 w-4 shrink-0 text-forest" />
                Mendukung kendali manual via aplikasi pengelola
              </p>
            </div>

            <div className="mt-10 overflow-x-auto pb-2">
              <svg
                viewBox="0 0 920 150"
                className="h-auto min-w-[680px] w-full"
                role="img"
                aria-label="Diagram alur kerja sistem Smart Irrigation dari sensor tanah hingga emiter air"
              >
                <rect x="10" y="25" width="190" height="96" rx="18" fill="#FBF9F4" stroke="#1F3D2B" strokeWidth="1.5" />
                <text x="105" y="64" textAnchor="middle" fill="#1F3D2B" fontSize="13" fontWeight="600">
                  Sensor Tanah
                </text>
                <text x="105" y="88" textAnchor="middle" fill="#536056" fontSize="11">
                  Deteksi Kelembapan
                </text>
                <path d="M206 73H242" stroke="#1F3D2B" strokeWidth="2" strokeDasharray="4 4" />
                <polygon points="242,68 252,73 242,78" fill="#1F3D2B" />
                <rect x="256" y="25" width="190" height="96" rx="18" fill="#1F3D2B" />
                <text x="351" y="64" textAnchor="middle" fill="#F7F4EE" fontSize="13" fontWeight="600">
                  Kotak Kontrol IoT
                </text>
                <text x="351" y="88" textAnchor="middle" fill="#E9DCC7" fontSize="11">
                  Otomatis / Manual App
                </text>
                <path d="M452 73H488" stroke="#1F3D2B" strokeWidth="2" strokeDasharray="4 4" />
                <polygon points="488,68 498,73 488,78" fill="#1F3D2B" />
                <rect x="502" y="25" width="190" height="96" rx="18" fill="#FBF9F4" stroke="#1F3D2B" strokeWidth="1.5" />
                <text x="597" y="64" textAnchor="middle" fill="#1F3D2B" fontSize="13" fontWeight="600">
                  Katup / Pompa Air
                </text>
                <text x="597" y="88" textAnchor="middle" fill="#536056" fontSize="11">
                  Alirkan Sesuai Kebutuhan
                </text>
                <path d="M698 73H734" stroke="#1F3D2B" strokeWidth="2" strokeDasharray="4 4" />
                <polygon points="734,68 744,73 734,78" fill="#1F3D2B" />
                <rect x="748" y="25" width="162" height="96" rx="18" fill="#D7E2D5" stroke="#1F3D2B" strokeWidth="1.5" />
                <text x="829" y="64" textAnchor="middle" fill="#14281C" fontSize="13" fontWeight="600">
                  Emiter Tetes
                </text>
                <text x="829" y="88" textAnchor="middle" fill="#1F3D2B" fontSize="11">
                  Zona Akar Tanaman
                </text>
              </svg>
            </div>

            <ol className="mt-8 divide-y divide-text-primary/12 border-y border-text-primary/12">
              {smartIrrigationDetail.alurKerja.map((step) => (
                <li
                  key={step.langkah}
                  className="grid gap-2 py-5 sm:grid-cols-[8rem_0.8fr_1.2fr] sm:gap-6"
                >
                  <span className="font-mono text-xs uppercase tracking-wider text-forest">
                    Langkah {step.langkah}
                  </span>
                  <h3 className="font-medium text-text-primary">{step.judul}</h3>
                  <p className="text-sm leading-relaxed text-text-muted">{step.keterangan}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionEyebrow code="03" label="Manfaat di Taman" />
              <h2 className="mt-3 font-display text-3xl font-medium sm:text-4xl">
                Tujuan penggunaan.
              </h2>
            </div>
            <div className="lg:col-span-7">
              <ul className="divide-y divide-text-primary/12 border-y border-text-primary/12">
                {smartIrrigationDetail.tujuanPenggunaan.map((tujuan, index) => (
                  <li key={tujuan} className="flex gap-4 py-4 text-sm leading-relaxed sm:text-base">
                    <span className="font-mono text-xs text-forest/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1">{tujuan}</span>
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex items-start gap-3 border-l-2 border-forest/35 pl-4 text-sm leading-relaxed text-text-muted">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                <p>
                  Catatan: Halaman ini merupakan media edukasi publik, bukan antarmuka kendali pompa
                  atau monitoring sensor jarak jauh.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 sm:px-8">
          <QrCodeCard
            path="/potensi/taman-edukatif/smart-irrigation"
            code={`${smartIrrigationDetail.id} • ${smartIrrigationDetail.kodeQR}`}
            title={smartIrrigationDetail.nama}
          />
        </section>

        <nav
          aria-label="Navigasi objek taman"
          className="mx-auto mt-10 flex max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-text-primary/12 px-5 pt-8 sm:px-8"
        >
          <Link
            href="/potensi/taman-edukatif"
            className="inline-flex items-center gap-2 text-sm font-medium text-text-muted transition-colors hover:text-forest"
          >
            <ArrowLeft className="h-4 w-4" />
            Taman Edukatif
          </Link>
          <Link
            href="/potensi/taman-edukatif/perangkat-iot"
            className="inline-flex items-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-forest-deep"
          >
            Lihat Perangkat IoT (IOT-001) <ArrowRight className="h-4 w-4" />
          </Link>
        </nav>
      </div>
    </div>
  );
}
