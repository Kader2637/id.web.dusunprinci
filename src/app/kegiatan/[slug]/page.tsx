import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, MapPin, Users } from "lucide-react";
import { getKegiatanBySlug, kegiatanList } from "@/data/kegiatan";
import { SplitHeadline } from "@/components/animations/SplitHeadline";
import { RevealMedia } from "@/components/animations/RevealMedia";
import { createPageMetadata } from "@/lib/metadata";

export async function generateStaticParams() {
  return kegiatanList.map((k) => ({ slug: k.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const kegiatan = getKegiatanBySlug(slug);
  if (!kegiatan) return { title: "Kegiatan Tidak Ditemukan" };
  return createPageMetadata({
    title: `${kegiatan.nama} — Kegiatan`,
    description: kegiatan.deskripsiSingkat,
    path: `/kegiatan/${slug}`,
    image: kegiatan.gambar,
    type: "article",
  });
}

export default async function DetailKegiatanPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const kegiatan = getKegiatanBySlug(slug);
  if (!kegiatan) notFound();

  return (
    <div className="pt-24 sm:pt-28 pb-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Link
          href="/kegiatan"
          className="inline-flex items-center gap-2 rounded-full border border-text-primary/15 px-4 py-2 text-xs font-medium text-text-muted transition-colors hover:border-forest hover:text-forest"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Kembali ke Daftar Kegiatan</span>
        </Link>

        <div className="mt-8">
          <span className="rounded-full bg-sage-soft/75 px-3.5 py-1 font-mono text-xs font-semibold text-forest">
            {kegiatan.kategori}
          </span>
          <SplitHeadline
            as="h1"
            triggerOnMount
            text={kegiatan.nama}
            className="mt-4 font-display text-3xl font-medium leading-tight tracking-tight sm:text-5xl"
          />

          <div className="mt-6 grid grid-cols-1 gap-4 rounded-3xl border border-text-primary/10 bg-bg-surface p-5 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <Calendar className="mt-0.5 h-4 w-4 text-forest shrink-0" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                  Tanggal & Waktu
                </p>
                <p className="mt-0.5 text-sm font-medium">{kegiatan.tanggal}</p>
                <p className="text-xs text-text-muted inline-flex items-center gap-1 mt-0.5">
                  <Clock className="h-3 w-3" /> {kegiatan.waktu}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 text-forest shrink-0" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                  Lokasi
                </p>
                <p className="mt-0.5 text-sm font-medium">{kegiatan.lokasi}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Users className="mt-0.5 h-4 w-4 text-forest shrink-0" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                  Keterlibatan
                </p>
                <p className="mt-0.5 text-sm font-medium">{kegiatan.peserta}</p>
              </div>
            </div>
          </div>

          <RevealMedia triggerOnMount className="mt-8 aspect-[16/9.5] rounded-[30px] shadow-md">
            <Image
              src={kegiatan.gambar}
              alt={kegiatan.nama}
              width={1100}
              height={650}
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="h-full w-full object-cover"
            />
          </RevealMedia>

          <div className="mt-8 space-y-4 text-base leading-relaxed text-text-muted sm:text-lg">
            {kegiatan.deskripsiLengkap.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          {kegiatan.dokumentasi.length > 1 && (
            <section className="mt-12">
              <h2 className="font-display text-2xl font-medium">Rangkaian Dokumentasi</h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {kegiatan.dokumentasi.map((img, idx) => (
                  <div
                    key={`${img}-${idx}`}
                    className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-text-primary/10"
                  >
                    <Image
                      src={img}
                      alt={`${kegiatan.nama} dokumentasi ${idx + 1}`}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
