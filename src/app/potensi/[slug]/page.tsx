import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, MapPin } from "lucide-react";
import { getPotensiBySlug, potensiList } from "@/data/potensi";
import { SplitHeadline } from "@/components/animations/SplitHeadline";
import { RevealMedia } from "@/components/animations/RevealMedia";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { createPageMetadata } from "@/lib/metadata";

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

  const otherPotensi = potensiList.filter((p) => p.slug !== item.slug).slice(0, 3);

  return (
    <div className="pt-24 sm:pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Link
          href="/potensi"
          className="inline-flex items-center gap-2 rounded-full border border-text-primary/15 px-4 py-2 text-xs font-medium text-text-muted transition-colors hover:border-forest hover:text-forest"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Kembali ke Potensi Dusun</span>
        </Link>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <SectionEyebrow code={item.nomor} label={item.kategori} />
            <SplitHeadline
              as="h1"
              triggerOnMount
              text={item.nama}
              className="mt-4 font-display text-4xl font-medium leading-tight tracking-tight sm:text-5xl"
            />
            <div className="mt-4 inline-flex items-center gap-2 text-sm text-text-muted">
              <MapPin className="h-4 w-4 text-forest" />
              <span>{item.lokasi}</span>
            </div>

            <div className="mt-8 space-y-4 text-base leading-relaxed text-text-muted sm:text-lg">
              {item.deskripsi.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="mt-10 rounded-3xl border border-text-primary/10 bg-bg-surface p-6 sm:p-8">
              <h2 className="font-display text-2xl font-medium">Poin Utama & Praktik Lapangan</h2>
              <ul className="mt-4 space-y-3">
                {item.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-3 text-sm text-text-primary sm:text-base">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <RevealMedia triggerOnMount className="organic-mask-1 aspect-[4/3.6] bg-bg-secondary shadow-md">
              <Image
                src={item.gambar}
                alt={item.nama}
                width={900}
                height={810}
                sizes="(max-width: 1023px) 100vw, 42vw"
                className="h-full w-full object-cover"
              />
            </RevealMedia>

            <div className="rounded-3xl border border-text-primary/10 bg-bg-secondary/75 p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-forest">
                Informasi Pendukung
              </p>
              <dl className="mt-4 divide-y divide-text-primary/10">
                {item.informasiPendukung.map((info) => (
                  <div key={info.label} className="py-3 first:pt-0 last:pb-0">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                      {info.label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-text-primary">{info.nilai}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Potensi Lainnya */}
        <section className="mt-20 border-t border-text-primary/12 pt-14">
          <h2 className="font-display text-2xl font-medium sm:text-3xl">
            Eksplorasi Potensi Lainnya
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {otherPotensi.map((p) => (
              <Link
                key={p.id}
                href={`/potensi/${p.slug}`}
                className="group rounded-3xl border border-text-primary/10 bg-bg-surface p-5 transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center justify-between font-mono text-xs text-sage">
                  <span>{p.nomor}</span>
                  <ArrowUpRight className="h-4 w-4 text-text-muted group-hover:text-forest" />
                </div>
                <h3 className="mt-3 font-display text-xl font-medium group-hover:text-forest">
                  {p.nama}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-text-muted">{p.ringkasan}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
