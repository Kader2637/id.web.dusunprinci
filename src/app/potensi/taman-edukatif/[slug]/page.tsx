import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Droplets, Leaf } from "lucide-react";
import { getTanamanBySlug, tanamanList } from "@/data/tanaman";
import { PotensiDetailHero } from "@/components/potensi/PotensiDetailHero";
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
  const galleryImages = plant.galeri.filter((image) => image !== plant.gambar);

  return (
    <div className="pb-24">
      <PotensiDetailHero
        image={plant.gambar}
        imageAlt={plant.nama}
        eyebrow={`${plant.id} / ${plant.zona}`}
        title={plant.nama}
        subtitle={plant.namaIlmiah}
        description={plant.deskripsiSingkat}
        meta={<span className="font-mono text-xs uppercase tracking-wider">{plant.kode} • Famili {plant.famili}</span>}
        backHref="/potensi/taman-edukatif"
        backLabel="Taman Edukatif"
        scrollLabel="Jelajahi tanaman"
      />

      <div id="detail-content" className="scroll-mt-24">
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              {galleryImages.length > 0 && (
                <div className="lg:col-span-5">
                  <TanamanGalleryClient nama={plant.nama} images={galleryImages} />
                </div>
              )}
              <div className={galleryImages.length > 0 ? "lg:col-span-7" : "lg:col-span-12"}>
                <SectionEyebrow code="01" label="Mengenal Tanaman" />
                <div className="mt-6 space-y-4 text-base leading-relaxed text-text-muted">
                  {plant.deskripsi.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-10 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-forest">
                  <Leaf className="h-4 w-4" />
                  <span>Karakteristik Botani</span>
                </div>
                <dl className="mt-4 divide-y divide-text-primary/10 border-y border-text-primary/10">
                  {plant.karakteristik.map((item) => (
                    <div
                      key={item.label}
                      className="grid gap-1 py-4 sm:grid-cols-[minmax(8rem,0.7fr)_1.3fr] sm:gap-6"
                    >
                      <dt className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                        {item.label}
                      </dt>
                      <dd className="text-sm leading-relaxed text-text-primary">{item.nilai}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-bg-secondary/55 py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
            <div>
              <SectionEyebrow code="02" label="Nilai & Manfaat" />
              <h2 className="mt-3 font-display text-3xl font-medium sm:text-4xl">
                Peran tanaman bagi lingkungan dan warga.
              </h2>
              <ol className="mt-8 divide-y divide-text-primary/12">
                {plant.manfaat.map((benefit, index) => (
                  <li key={benefit} className="flex gap-4 py-4 text-sm leading-relaxed sm:text-base">
                    <span className="font-mono text-xs text-forest/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <SectionEyebrow code="03" label="Panduan Perawatan" />
              <h2 className="mt-3 font-display text-3xl font-medium sm:text-4xl">
                Pemeliharaan berkala.
              </h2>
              <div className="mt-8 divide-y divide-text-primary/12">
                {plant.perawatan.map((item, index) => (
                  <article key={item.judul} className="py-4">
                    <p className="font-mono text-xs text-forest/70">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-2 font-medium text-text-primary">{item.judul}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-text-muted">{item.keterangan}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-forest py-20 text-[#F7F4EE] sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-earth-soft">
                <Droplets className="h-4 w-4" />
                <span>Informasi Penyiraman</span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-medium sm:text-4xl">
                Kebutuhan air & Smart Irrigation.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#F7F4EE]/75">
                Informasi lapangan untuk membantu menjaga kondisi tanaman sesuai kebutuhan
                pertumbuhannya.
              </p>
            </div>
            <dl className="divide-y divide-[#F7F4EE]/15 lg:col-span-7">
              {[
                ["Kebutuhan air", plant.penyiraman.kebutuhanAir],
                ["Kelembapan ideal", plant.penyiraman.kelembapanIdeal],
                ["Pola Smart Irrigation", plant.penyiraman.jadwalSmartIrrigation],
                ["Catatan lapangan", plant.penyiraman.catatanLapangan],
              ].map(([label, value]) => (
                <div key={label} className="grid gap-2 py-4 sm:grid-cols-[minmax(10rem,0.7fr)_1.3fr] sm:gap-6">
                  <dt className="font-mono text-xs uppercase tracking-wider text-earth-soft">
                    {label}
                  </dt>
                  <dd className="text-sm leading-relaxed text-[#F7F4EE]/90">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="mx-auto mt-16 max-w-7xl px-5 sm:px-8">
          <QrCodeCard
            path={`/potensi/taman-edukatif/${plant.slug}`}
            code={`${plant.id} • ${plant.kode}`}
            title={plant.nama}
          />
        </section>

        <nav
          aria-label="Navigasi tanaman"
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
            href={`/potensi/taman-edukatif/${nextPlant.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-forest-deep"
          >
            Tanaman berikutnya: {nextPlant.nama}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </nav>
      </div>
    </div>
  );
}
