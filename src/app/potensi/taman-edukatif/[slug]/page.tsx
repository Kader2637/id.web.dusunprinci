import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Droplets, Leaf, Sparkles, SunMedium } from "lucide-react";
import { getTanamanBySlug, tanamanList } from "@/data/tanaman";
import { SplitHeadline } from "@/components/animations/SplitHeadline";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { QrCodeCard } from "@/components/ui/QrCodeCard";
import { TanamanGalleryClient } from "@/components/ui/TanamanGalleryClient";
import { createPageMetadata } from "@/lib/metadata";

export async function generateStaticParams() {
  return tanamanList.map((plant) => ({ slug: plant.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const plant = getTanamanBySlug(slug);
  if (!plant) return { title: "Tanaman Tidak Ditemukan" };
  return createPageMetadata({
    title: `${plant.nama} (${plant.id}) — Taman Edukatif`,
    description: plant.deskripsiSingkat,
    path: `/potensi/taman-edukatif/${slug}`,
    image: plant.gambar,
  });
}

export default async function DetailTanamanPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const plant = getTanamanBySlug(slug);
  if (!plant) notFound();

  const currentIdx = tanamanList.findIndex((p) => p.slug === plant.slug);
  const nextPlant = tanamanList[(currentIdx + 1) % tanamanList.length];

  return (
    <div className="pt-22 sm:pt-28 pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top Mobile-Optimized Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/potensi/taman-edukatif"
            className="inline-flex items-center gap-2 rounded-full border border-text-primary/15 bg-bg-surface px-4 py-2 text-xs font-medium text-text-primary transition-colors hover:border-forest hover:text-forest"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali ke Taman Edukatif</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="rounded-full bg-forest px-4 py-1.5 font-mono text-xs font-bold tracking-wider text-[#F7F4EE]">
              {plant.id}
            </span>
            <span className="hidden rounded-full bg-sage-soft/75 px-3 py-1.5 font-mono text-xs text-forest sm:inline-block">
              {plant.kode}
            </span>
          </div>
        </div>

        {/* Main Content Split */}
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Interactive Photo Gallery */}
          <div className="lg:col-span-5">
            <TanamanGalleryClient nama={plant.nama} images={plant.galeri} />
          </div>

          {/* Botanical Information */}
          <div className="lg:col-span-7">
            <SectionEyebrow code={plant.id} label={plant.zona} />
            <SplitHeadline
              as="h1"
              triggerOnMount
              text={plant.nama}
              className="mt-3 font-display text-4xl font-medium leading-tight tracking-tight sm:text-5xl"
            />
            <p className="mt-2 font-display text-lg italic text-text-muted sm:text-xl">
              {plant.namaIlmiah} — <span className="not-italic text-sm font-mono text-forest">Famili {plant.famili}</span>
            </p>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-text-muted">
              {plant.deskripsi.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            {/* Karakteristik */}
            <div className="mt-8 rounded-3xl border border-text-primary/10 bg-bg-surface p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-forest">
                <Leaf className="h-4 w-4" />
                <span>Karakteristik Botani</span>
              </div>
              <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {plant.karakteristik.map((kar) => (
                  <div key={kar.label} className="rounded-2xl bg-bg-secondary/65 p-3.5">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                      {kar.label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-text-primary">{kar.nilai}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Manfaat */}
            <div className="mt-6 rounded-3xl border border-text-primary/10 bg-bg-surface p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-forest">
                <Sparkles className="h-4 w-4" />
                <span>Manfaat Tanaman</span>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-text-primary">
                {plant.manfaat.map((m) => (
                  <li key={m} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Informasi Perawatan & Penyiraman */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <section className="rounded-3xl border border-text-primary/10 bg-bg-secondary/65 p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-forest">
              <SunMedium className="h-4 w-4" />
              <span>Panduan Perawatan</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-medium">Pemeliharaan Berkala</h2>
            <div className="mt-5 space-y-4">
              {plant.perawatan.map((item) => (
                <div
                  key={item.judul}
                  className="rounded-2xl border border-text-primary/8 bg-bg-surface p-4"
                >
                  <h3 className="font-medium text-text-primary">{item.judul}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-text-muted">{item.keterangan}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-3xl bg-forest p-6 text-[#F7F4EE] sm:p-8 lg:col-span-5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-earth-soft">
              <Droplets className="h-4 w-4" />
              <span>Informasi Penyiraman</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-medium">
              Kebutuhan Air & Smart Irrigation
            </h2>

            <dl className="mt-6 space-y-4 text-sm">
              <div className="border-b border-[#F7F4EE]/15 pb-3">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-earth-soft">
                  Kebutuhan Air
                </dt>
                <dd className="mt-1 text-[#F7F4EE]/90">{plant.penyiraman.kebutuhanAir}</dd>
              </div>
              <div className="border-b border-[#F7F4EE]/15 pb-3">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-earth-soft">
                  Kelembapan Ideal
                </dt>
                <dd className="mt-1 font-medium text-[#F7F4EE]">{plant.penyiraman.kelembapanIdeal}</dd>
              </div>
              <div className="border-b border-[#F7F4EE]/15 pb-3">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-earth-soft">
                  Pola Smart Irrigation
                </dt>
                <dd className="mt-1 text-[#F7F4EE]/90">{plant.penyiraman.jadwalSmartIrrigation}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-earth-soft">
                  Catatan Lapangan
                </dt>
                <dd className="mt-1 text-[#F7F4EE]/85">{plant.penyiraman.catatanLapangan}</dd>
              </div>
            </dl>
          </section>
        </div>

        {/* QR Code Card for This Plant */}
        <section className="mt-12">
          <QrCodeCard
            path={`/potensi/taman-edukatif/${plant.slug}`}
            code={`${plant.id} • ${plant.kode}`}
            title={plant.nama}
          />
        </section>

        {/* Bottom Mobile-Friendly Nav */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-text-primary/12 pt-8">
          <Link
            href="/potensi/taman-edukatif"
            className="inline-flex items-center gap-2 text-sm font-medium text-text-muted hover:text-forest"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Taman Edukatif</span>
          </Link>
          <Link
            href={`/potensi/taman-edukatif/${nextPlant.slug}`}
            className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-medium text-[#F7F4EE] hover:bg-forest-deep"
          >
            <span>Tanaman Berikutnya: {nextPlant.nama}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
