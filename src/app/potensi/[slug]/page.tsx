import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowUpRight, MapPin } from "lucide-react";
import { getPotensiBySlug, potensiList } from "@/data/potensi";
import { createPageMetadata } from "@/lib/metadata";
import { isPlaceholder, valueOrFallback } from "@/lib/placeholders";
import { PotensiDetailHero } from "@/components/potensi/PotensiDetailHero";

export async function generateStaticParams() {
  return potensiList
    .filter((item) => !item.isTamanEdukatif)
    .map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getPotensiBySlug(slug);
  if (!item) return { title: "Potensi Tidak Ditemukan" };
  return createPageMetadata({
    title: `${item.nama} — Potensi Dusun`,
    description: item.ringkasan,
    path: `/potensi/${slug}`,
    image: item.gambar,
  });
}

export default async function DetailPotensiPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === "taman-edukatif") {
    redirect("/potensi/taman-edukatif");
  }

  const item = getPotensiBySlug(slug);
  if (!item) notFound();

  const otherPotensi = potensiList
    .filter((potensi) => potensi.slug !== item.slug)
    .slice(0, 3);
  const verifiedDescriptions = item.deskripsi.filter((paragraph) => !isPlaceholder(paragraph));

  return (
    <div>
      <PotensiDetailHero
        image={item.gambar}
        imageAlt={`${item.nama} di Dusun Princi`}
        eyebrow={`${item.nomor} / ${item.kategori}`}
        title={item.nama}
        description={item.ringkasan}
        meta={
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-forest" />
            {valueOrFallback(item.lokasi, "Lokasi belum diperbarui")}
          </span>
        }
        backHref="/potensi"
        backLabel="Semua potensi"
      />

      <section id="detail-content" className="scroll-mt-28 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-forest">
                Tentang potensi
              </p>
              <h2 className="mt-4 font-display text-3xl font-medium leading-tight tracking-tight text-text-primary sm:text-4xl">
                {item.nama} di kehidupan Dusun Princi
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-text-muted">
                {verifiedDescriptions.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {verifiedDescriptions.length < item.deskripsi.length && (
                  <p className="text-sm">
                    Informasi rinci lainnya menunggu pemutakhiran data.
                  </p>
                )}
                {verifiedDescriptions.length === 0 && (
                  <p>
                    Informasi mengenai potensi ini akan ditambahkan setelah data yang terverifikasi
                    tersedia.
                  </p>
                )}
              </div>

              <div className="mt-12">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-forest">
                  Praktik & kontribusi
                </p>
                <ol className="mt-4 border-t border-text-primary/15">
                  {item.highlights.map((highlight, index) => (
                    <li
                      key={highlight}
                      className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-text-primary/15 py-4 text-sm leading-relaxed text-text-primary sm:text-base"
                    >
                      <span className="font-mono text-[10px] text-sage">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <aside className="lg:col-span-5 lg:pt-1">
              <div className="border-t-2 border-forest pt-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-forest">
                  Informasi lapangan
                </p>
                <dl className="mt-4 divide-y divide-text-primary/12">
                  {item.informasiPendukung.map((info) => (
                    <div key={info.label} className="py-4 first:pt-0">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">
                        {info.label}
                      </dt>
                      <dd className="mt-1.5 text-sm font-medium leading-relaxed text-text-primary">
                        {valueOrFallback(info.nilai, "Menunggu pembaruan data")}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="bg-bg-secondary/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-8 flex items-end justify-between gap-5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-forest">
                Temukan lainnya
              </p>
              <h2 className="mt-3 font-display text-2xl font-medium tracking-tight text-text-primary sm:text-3xl">
                Potensi Dusun Princi
              </h2>
            </div>
            <Link
              href="/potensi"
              className="group hidden items-center gap-2 text-sm font-medium text-forest sm:inline-flex"
            >
              Semua potensi
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {otherPotensi.map((potensi) => {
              const href = potensi.isTamanEdukatif
                ? "/potensi/taman-edukatif"
                : `/potensi/${potensi.slug}`;

              return (
                <Link
                  key={potensi.id}
                  href={href}
                  className="group flex items-center gap-4 border-t border-text-primary/15 py-4"
                >
                  <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-bg-surface sm:h-20 sm:w-24">
                    <Image
                      src={potensi.gambar}
                      alt=""
                      fill
                      sizes="96px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-sage">
                      {potensi.nomor} / {potensi.kategori}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-medium text-text-primary transition-colors group-hover:text-forest">
                      {potensi.nama}
                    </h3>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
