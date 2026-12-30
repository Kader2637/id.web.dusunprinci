import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Calendar, Clock, User } from "lucide-react";
import { beritaList, getBeritaBySlug } from "@/data/berita";
import { isPlaceholder } from "@/lib/placeholders";
import { createPageMetadata } from "@/lib/metadata";

export async function generateStaticParams() {
  return beritaList.map((berita) => ({ slug: berita.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const berita = getBeritaBySlug(slug);
  if (!berita) return { title: "Berita Tidak Ditemukan" };
  return createPageMetadata({
    title: berita.judul,
    description: berita.ringkasan,
    path: `/berita/${slug}`,
    image: berita.gambar,
    type: "article",
  });
}

export default async function DetailBeritaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const berita = getBeritaBySlug(slug);
  if (!berita) notFound();

  const currentIdx = beritaList.findIndex((item) => item.slug === berita.slug);
  const prevBerita = currentIdx > 0 ? beritaList[currentIdx - 1] : null;
  const nextBerita = currentIdx < beritaList.length - 1 ? beritaList[currentIdx + 1] : null;
  const related = beritaList.filter((item) => item.slug !== berita.slug).slice(0, 2);
  const isiTerverifikasi = berita.isi.filter((paragraph) => !isPlaceholder(paragraph));

  return (
    <article className="pb-24">
      <header className="bg-bg-secondary/55 pb-12 pt-24 sm:pb-16 sm:pt-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Link
            href="/berita"
            className="inline-flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-forest"
          >
            <ArrowLeft className="h-4 w-4" />
            Daftar berita
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-forest sm:text-xs">
                Berita / {berita.kategori}
              </p>
              <h1 className="mt-4 max-w-4xl font-display text-4xl font-medium leading-[1.04] tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
                {berita.judul}
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-relaxed text-text-muted sm:text-lg">
                {berita.ringkasan}
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-x-5 gap-y-4 border-t border-text-primary/15 pt-5 text-xs text-text-muted sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1 lg:content-end lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div>
                <dt className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-wider text-forest">
                  <Calendar className="h-3.5 w-3.5" /> Tanggal
                </dt>
                <dd className="mt-1.5">{berita.tanggal}</dd>
              </div>
              <div>
                <dt className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-wider text-forest">
                  <Clock className="h-3.5 w-3.5" /> Waktu baca
                </dt>
                <dd className="mt-1.5">{berita.waktuBaca}</dd>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <dt className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-wider text-forest">
                  <User className="h-3.5 w-3.5" /> Penulis
                </dt>
                <dd className="mt-1.5">{berita.penulis}</dd>
              </div>
            </dl>
          </div>
        </div>
      </header>

      <figure className="mx-auto -mt-2 max-w-7xl px-5 sm:px-8">
        <div className="relative aspect-[16/8.5] overflow-hidden rounded-2xl bg-bg-secondary">
          <Image
            src={berita.gambar}
            alt={berita.judul}
            fill
            loading="eager"
            sizes="(max-width: 1024px) 100vw, 90vw"
            className="object-cover"
          />
        </div>
      </figure>

      <div className="mx-auto mt-14 max-w-7xl px-5 sm:mt-20 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <aside className="lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-forest">
              Catatan Dusun Princi
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-text-muted">
              Dokumentasi informasi dan perkembangan wilayah untuk warga serta pengunjung.
            </p>
          </aside>

          <div className="lg:col-span-7">
            <div className="space-y-6 text-base leading-[1.85] text-text-primary/90 sm:text-lg">
              {isiTerverifikasi.length > 0 ? (
                isiTerverifikasi.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
              ) : (
                <p>Konten artikel sedang disiapkan.</p>
              )}
            </div>

            {berita.kutipan && !isPlaceholder(berita.kutipan) && (
              <blockquote className="my-12 border-l-2 border-forest py-2 pl-6 font-display text-2xl italic leading-relaxed text-forest-deep sm:pl-8 sm:text-3xl">
                “{berita.kutipan}”
              </blockquote>
            )}

            {berita.galeri.length > 1 && (
              <section className="mt-14">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-forest">
                  Dokumentasi tambahan
                </p>
                <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {berita.galeri.slice(1).map((image, index) => (
                    <figure key={`${image}-${index}`}>
                      <div
                        className="relative aspect-[4/3] overflow-hidden rounded-xl bg-bg-secondary"
                      >
                        <Image
                          src={image}
                          alt={`${berita.judul} dokumentasi ${index + 2}`}
                          fill
                          sizes="(max-width: 640px) 100vw, 45vw"
                          className="object-cover"
                        />
                      </div>
                    </figure>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>

        <nav
          aria-label="Navigasi artikel berita"
          className="mt-16 grid gap-6 border-y border-text-primary/15 py-6 sm:grid-cols-2"
        >
          {prevBerita && (
            <Link
              href={`/berita/${prevBerita.slug}`}
              className="group max-w-md"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-text-muted">
                <ArrowLeft className="h-3.5 w-3.5" />
                Berita sebelumnya
              </span>
              <p className="mt-2 font-display text-lg font-medium leading-snug text-text-primary transition-colors group-hover:text-forest">
                {prevBerita.judul}
              </p>
            </Link>
          )}
          {nextBerita && (
            <Link
              href={`/berita/${nextBerita.slug}`}
              className="group max-w-md sm:col-start-2 sm:ml-auto sm:text-right"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-text-muted">
                Berita berikutnya
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <p className="mt-2 font-display text-lg font-medium leading-snug text-text-primary transition-colors group-hover:text-forest">
                {nextBerita.judul}
              </p>
            </Link>
          )}
        </nav>

        <section className="mt-14">
          <div className="flex items-end justify-between gap-5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-forest">
                Lanjut membaca
              </p>
              <h2 className="mt-2 font-display text-2xl font-medium sm:text-3xl">
                Catatan lainnya
              </h2>
            </div>
            <Link
              href="/berita"
              className="group hidden items-center gap-2 text-sm font-medium text-forest sm:inline-flex"
            >
              Semua berita
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
          <div className="mt-6 grid gap-x-10 divide-y divide-text-primary/12 border-y border-text-primary/12 sm:grid-cols-2 sm:divide-y-0">
            {related.map((item, index) => (
              <Link
                key={item.id}
                href={`/berita/${item.slug}`}
                className="group flex gap-4 py-5 sm:border-b sm:border-text-primary/12"
              >
                <span className="pt-1 font-mono text-[10px] text-forest/70">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-wider text-text-muted">
                    {item.kategori} · {item.tanggal}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-medium leading-snug text-text-primary transition-colors group-hover:text-forest">
                    {item.judul}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-text-muted">
                    {item.ringkasan}
                  </p>
                </div>
                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-forest" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
