import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Calendar, Clock, User } from "lucide-react";
import { beritaList, getBeritaBySlug } from "@/data/berita";
import { SplitHeadline } from "@/components/animations/SplitHeadline";
import { RevealMedia } from "@/components/animations/RevealMedia";
import { createPageMetadata } from "@/lib/metadata";

export async function generateStaticParams() {
  return beritaList.map((b) => ({ slug: b.slug }));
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

  const currentIdx = beritaList.findIndex((b) => b.slug === berita.slug);
  const prevBerita = currentIdx > 0 ? beritaList[currentIdx - 1] : null;
  const nextBerita = currentIdx < beritaList.length - 1 ? beritaList[currentIdx + 1] : null;
  const related = beritaList.filter((b) => b.slug !== berita.slug).slice(0, 2);

  return (
    <article className="pt-24 sm:pt-28 pb-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Link
          href="/berita"
          className="inline-flex items-center gap-2 rounded-full border border-text-primary/15 px-4 py-2 text-xs font-medium text-text-muted transition-colors hover:border-forest hover:text-forest"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Kembali ke Daftar Berita</span>
        </Link>

        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-text-muted">
            <span className="rounded-full bg-sage-soft/75 px-3 py-1 font-semibold text-forest">
              {berita.kategori}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              {berita.tanggal}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              {berita.waktuBaca}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <User className="h-3.5 w-3.5" />
              {berita.penulis}
            </span>
          </div>

          <SplitHeadline
            as="h1"
            triggerOnMount
            text={berita.judul}
            className="mt-5 font-display text-3xl font-medium leading-[1.12] tracking-tight sm:text-5xl"
          />

          <p className="mt-5 text-lg leading-relaxed text-text-muted">{berita.ringkasan}</p>
        </header>

        <RevealMedia triggerOnMount className="mt-8 aspect-[16/10] rounded-[28px] shadow-md">
          <Image
            src={berita.gambar}
            alt={berita.judul}
            width={1100}
            height={688}
            priority
            sizes="(max-width: 896px) 100vw, 896px"
            className="h-full w-full object-cover"
          />
        </RevealMedia>

        <div className="mt-10 space-y-6 text-base leading-[1.8] text-text-primary/90 sm:text-lg">
          {berita.isi.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        {berita.kutipan && (
          <blockquote className="my-10 rounded-3xl border-l-4 border-forest bg-bg-secondary/75 p-6 font-display text-xl italic leading-relaxed text-forest-deep sm:p-8 sm:text-2xl">
            “{berita.kutipan}”
          </blockquote>
        )}

        {berita.galeri.length > 1 && (
          <section className="mt-12">
            <h2 className="font-mono text-xs uppercase tracking-widest text-text-muted">
              Dokumentasi Tambahan
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {berita.galeri.slice(1).map((img, i) => (
                <div key={`${img}-${i}`} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image
                    src={img}
                    alt={`${berita.judul} dokumentasi ${i + 2}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 45vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Prev / Next Navigation */}
        <nav
          aria-label="Navigasi Artikel Berita"
          className="mt-14 grid grid-cols-1 gap-4 border-y border-text-primary/12 py-8 sm:grid-cols-2"
        >
          {prevBerita ? (
            <Link
              href={`/berita/${prevBerita.slug}`}
              className="group rounded-2xl border border-text-primary/10 bg-bg-surface p-5 transition-colors hover:border-forest/40"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted">
                <ArrowLeft className="h-3.5 w-3.5" />
                Berita Sebelumnya
              </span>
              <p className="mt-2 font-display text-lg font-medium group-hover:text-forest">
                {prevBerita.judul}
              </p>
            </Link>
          ) : (
            <div />
          )}

          {nextBerita && (
            <Link
              href={`/berita/${nextBerita.slug}`}
              className="group rounded-2xl border border-text-primary/10 bg-bg-surface p-5 text-left sm:text-right transition-colors hover:border-forest/40"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted">
                Berita Berikutnya
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <p className="mt-2 font-display text-lg font-medium group-hover:text-forest">
                {nextBerita.judul}
              </p>
            </Link>
          )}
        </nav>

        {/* Berita Terkait */}
        <section className="mt-14">
          <h2 className="font-display text-2xl font-medium">Berita Terkait Lainnya</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/berita/${item.slug}`}
                className="group rounded-3xl border border-text-primary/10 bg-bg-surface p-5 transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-center justify-between font-mono text-xs text-forest">
                  <span>{item.kategori}</span>
                  <ArrowUpRight className="h-4 w-4 text-text-muted group-hover:text-forest" />
                </div>
                <h3 className="mt-2 font-display text-xl font-medium group-hover:text-forest">
                  {item.judul}
                </h3>
                <p className="mt-2 text-xs text-text-muted">{item.tanggal}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
