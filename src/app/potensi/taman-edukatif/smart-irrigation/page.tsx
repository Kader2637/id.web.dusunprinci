import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Droplets, Info, Smartphone } from "lucide-react";
import { smartIrrigationDetail } from "@/data/taman-edukatif";
import { SplitHeadline } from "@/components/animations/SplitHeadline";
import { RevealMedia } from "@/components/animations/RevealMedia";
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
    <div className="pt-22 sm:pt-28 pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top Mobile-friendly Back Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/potensi/taman-edukatif"
            className="inline-flex items-center gap-2 rounded-full border border-text-primary/15 bg-bg-surface px-4 py-2 text-xs font-medium text-text-primary transition-colors hover:border-forest hover:text-forest"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali ke Taman Edukatif</span>
          </Link>
          <span className="rounded-full bg-forest px-3.5 py-1.5 font-mono text-xs font-semibold text-[#F7F4EE]">
            {smartIrrigationDetail.id} • {smartIrrigationDetail.kodeQR}
          </span>
        </div>

        {/* Hero Block */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionEyebrow code={smartIrrigationDetail.id} label="Sistem Irigasi Taman" />
            <SplitHeadline
              as="h1"
              triggerOnMount
              text={smartIrrigationDetail.nama}
              className="mt-4 font-display text-3xl font-medium leading-[1.1] tracking-tight sm:text-5xl"
            />
            <p className="mt-3 text-base font-medium text-forest sm:text-lg">
              {smartIrrigationDetail.subjudul}
            </p>

            <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-text-muted sm:text-base">
              {smartIrrigationDetail.deskripsi.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <RevealMedia triggerOnMount className="organic-mask-1 aspect-[4/3.3] shadow-lg">
              <Image
                src={smartIrrigationDetail.gambar}
                alt={smartIrrigationDetail.nama}
                width={900}
                height={740}
                priority
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="h-full w-full object-cover"
              />
            </RevealMedia>
          </div>
        </div>

        {/* Ringkasan Spesifikasi */}
        <section className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {smartIrrigationDetail.spesifikasiRingkas.map((spec) => (
            <div
              key={spec.label}
              className="rounded-2xl border border-text-primary/10 bg-bg-surface p-4"
            >
              <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                {spec.label}
              </p>
              <p className="mt-1.5 text-sm font-medium text-text-primary">{spec.nilai}</p>
            </div>
          ))}
        </section>

        {/* Cara Kerja & Ilustrasi Alur Kerja */}
        <section className="mt-14 rounded-[32px] border border-text-primary/10 bg-bg-secondary/70 p-6 sm:p-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-forest">
                <Droplets className="h-4 w-4" />
                <span>Cara Kerja Sistem</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-medium sm:text-3xl">
                Alur Penyiraman Otomatis & Mode Manual
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-bg-surface px-3.5 py-1.5 text-xs text-text-muted">
              <Smartphone className="h-3.5 w-3.5 text-forest" />
              <span>Mendukung kendali manual via aplikasi pengelola</span>
            </div>
          </div>

          {/* Simple Clean Visual Flow Diagram SVG */}
          <div className="mt-8 overflow-x-auto pb-2">
            <svg
              viewBox="0 0 920 150"
              className="min-w-[680px] w-full h-auto"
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

          <div data-animate-stagger className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {smartIrrigationDetail.alurKerja.map((step) => (
              <div
                key={step.langkah}
                data-stagger-item
                className="rounded-2xl border border-text-primary/10 bg-bg-surface p-5"
              >
                <span className="font-mono text-xs font-semibold text-forest">
                  LANGKAH {step.langkah}
                </span>
                <h3 className="mt-1.5 font-display text-xl font-medium text-text-primary">
                  {step.judul}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{step.keterangan}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tujuan Penggunaan */}
        <section className="mt-12 rounded-3xl border border-text-primary/10 bg-bg-surface p-6 sm:p-8">
          <h2 className="font-display text-2xl font-medium">Tujuan Penggunaan di Taman Edukatif</h2>
          <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {smartIrrigationDetail.tujuanPenggunaan.map((tujuan) => (
              <li key={tujuan} className="flex items-start gap-3 text-sm leading-relaxed text-text-primary">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                <span>{tujuan}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-start gap-3 rounded-2xl bg-sage-soft/45 p-4 text-xs leading-relaxed text-text-primary sm:text-sm">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
            <p>
              Catatan: Halaman ini ditujukan sebagai media edukasi publik untuk memahami cara kerja
              irigasi cerdas dan bukan merupakan antarmuka kendali pompa atau monitoring sensor jarak
              jauh.
            </p>
          </div>
        </section>

        {/* QR Code Section */}
        <section className="mt-12">
          <QrCodeCard
            path="/potensi/taman-edukatif/smart-irrigation"
            code={`${smartIrrigationDetail.id} • ${smartIrrigationDetail.kodeQR}`}
            title={smartIrrigationDetail.nama}
          />
        </section>

        {/* Next Object Navigation */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-text-primary/12 pt-8">
          <Link
            href="/potensi/taman-edukatif"
            className="inline-flex items-center gap-2 text-sm font-medium text-text-muted hover:text-forest"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Daftar Objek Taman Edukatif</span>
          </Link>
          <Link
            href="/potensi/taman-edukatif/perangkat-iot"
            className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-medium text-[#F7F4EE] hover:bg-forest-deep"
          >
            <span>Lihat Perangkat IoT (IOT-001)</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
