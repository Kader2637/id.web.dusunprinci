import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, MapPin, QrCode } from "lucide-react";
import { potensiList } from "@/data/potensi";
import { createPageMetadata } from "@/lib/metadata";

const categoryImages: Record<string, string> = {
  "pertanian-perkebunan": "/images/potensi-pertanian.svg",
  peternakan: "/images/potensi-peternakan.svg",
  umkm: "/images/potensi-umkm.svg",
  "potensi-lainnya": "/images/kegiatan-gotong-royong.svg",
};

export const metadata = createPageMetadata({
  title: "Potensi Dusun",
  description:
    "Jelajahi potensi Dusun Princi, mulai dari Taman Edukatif hingga pertanian, UMKM, lingkungan, dan kehidupan sosial warga.",
  path: "/potensi",
  image: "/images/hero-dusun.jpg",
});

function displayValue(value: string, fallback: string) {
  const normalized = value.trim();
  return normalized.startsWith("[") && normalized.endsWith("]") ? fallback : value;
}

function SectionMarker({ number, label }: { number: string; label: string }) {
  return (
    <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em]">
      <span className="text-forest">{number} /</span>
      <span className="text-text-muted">{label}</span>
    </div>
  );
}

export default function PotensiPage() {
  const [featuredPotensi, ...otherPotensi] = potensiList;

  return (
    <div className="pt-20 sm:pt-24">
      <section className="relative isolate min-h-[560px] overflow-hidden bg-forest-deep text-[#F7F4EE] sm:min-h-[68svh]">
        <Image
          src="/images/hero-dusun.jpg"
          alt="Lanskap hijau dan jalur lingkungan Dusun Princi"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#102017]/90 via-[#102017]/45 to-[#102017]/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#102017]/65 via-transparent to-transparent" />

        <div className="relative mx-auto flex min-h-[560px] max-w-7xl items-end px-5 pb-12 pt-16 sm:min-h-[68svh] sm:px-8 sm:pb-16">
          <div className="max-w-3xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-earth-soft sm:text-xs">
              01 / Potensi Dusun Princi
            </p>
            <h1 className="mt-5 max-w-[13ch] font-display text-[clamp(3rem,6vw,5.75rem)] font-medium leading-[0.98] tracking-[-0.055em]">
              Potensi lokal,
              <br />
              <span className="italic text-earth-soft">tumbuh bersama.</span>
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#F7F4EE]/80 sm:text-base">
              Ruang belajar, usaha warga, dan kekayaan lingkungan yang dirawat sebagai bagian dari
              kehidupan Dusun Princi.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                href="#daftar-potensi"
                className="group inline-flex items-center gap-2 rounded-full bg-[#F7F4EE] px-5 py-3 text-sm font-medium text-forest-deep transition-colors hover:bg-earth-soft"
              >
                Jelajahi potensi
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </Link>
              <Link
                href="/potensi/taman-edukatif"
                className="group inline-flex items-center gap-2 text-sm font-medium text-[#F7F4EE] transition-colors hover:text-earth-soft"
              >
                Taman Edukatif
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        id={`potensi-${featuredPotensi.slug}`}
        className="scroll-mt-28 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10">
            <div>
              <SectionMarker number={featuredPotensi.nomor} label="Potensi unggulan" />
              <h2 className="mt-4 font-display text-3xl font-medium tracking-tight text-text-primary sm:text-5xl">
                {featuredPotensi.nama}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-text-muted">
              Kebun sebagai ruang belajar, dengan informasi dan teknologi yang bisa dijelajahi
              langsung di lokasi.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-12">
            <figure className="relative min-h-[300px] overflow-hidden rounded-[1.5rem] bg-bg-secondary sm:min-h-[420px] lg:col-span-7">
              <Image
                src={featuredPotensi.gambar}
                alt={`Suasana ${featuredPotensi.nama} di Dusun Princi`}
                fill
                sizes="(max-width: 1023px) 100vw, 58vw"
                className="object-cover"
              />
              <figcaption className="absolute bottom-4 left-4 rounded-full bg-[#14261D]/75 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F7F4EE] backdrop-blur-sm sm:bottom-6 sm:left-6">
                Edukasi · Tanaman · Teknologi
              </figcaption>
            </figure>

            <div className="flex flex-col justify-center lg:col-span-5">
              <p className="text-base leading-relaxed text-text-muted sm:text-lg">
                {featuredPotensi.ringkasan}
              </p>
              <p className="mt-5 inline-flex items-center gap-2 text-sm text-text-muted">
                <MapPin className="h-4 w-4 shrink-0 text-forest" />
                {displayValue(featuredPotensi.lokasi, "Lokasi belum diperbarui")}
              </p>

              <dl className="mt-7 border-t border-text-primary/15">
                {featuredPotensi.informasiPendukung.map((info) => (
                  <div
                    key={info.label}
                    className="grid grid-cols-[minmax(7rem,0.8fr)_minmax(0,1.2fr)] gap-4 border-b border-text-primary/15 py-3.5"
                  >
                    <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-muted">
                      {info.label}
                    </dt>
                    <dd className="text-sm font-medium leading-relaxed text-text-primary">
                      {displayValue(info.nilai, "Menunggu pembaruan data")}
                    </dd>
                  </div>
                ))}
              </dl>

              <Link
                href="/potensi/taman-edukatif"
                className="group mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-medium text-[#F7F4EE] transition-colors hover:bg-forest-deep"
              >
                <QrCode className="h-4 w-4" />
                Buka Taman Edukatif
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          <ul className="mt-8 grid grid-cols-1 gap-x-8 border-t border-text-primary/15 sm:grid-cols-2 lg:grid-cols-4">
            {featuredPotensi.highlights.map((highlight, index) => (
              <li
                key={highlight}
                className="flex gap-3 border-b border-text-primary/10 py-4 text-sm leading-relaxed text-text-muted"
              >
                <span className="font-mono text-[10px] text-forest">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="daftar-potensi" className="scroll-mt-28 bg-bg-secondary/70 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-10 flex flex-col gap-5 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <SectionMarker number="02" label="Ragam potensi lokal" />
              <h2 className="mt-4 max-w-2xl font-display text-3xl font-medium leading-tight tracking-tight text-text-primary sm:text-5xl">
                Setiap potensi punya ceritanya.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-text-muted">
              Jelajahi kegiatan produktif dan kekuatan komunitas yang tumbuh di sekitar warga.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
            {otherPotensi.map((item, index) => {
              const sizeClass = index < 3 ? "md:col-span-4" : "md:col-span-6";
              const detailHref = `/potensi/${item.slug}`;

              return (
                <article
                  id={`potensi-${item.slug}`}
                  key={item.id}
                  className={`group min-h-[350px] scroll-mt-28 md:min-h-[380px] ${sizeClass}`}
                >
                  <Link
                    href={detailHref}
                    aria-label={`Lihat detail ${item.nama}`}
                    className="relative flex h-full min-h-[350px] overflow-hidden rounded-[1.5rem] bg-forest-deep text-[#F7F4EE] md:min-h-[380px]"
                  >
                    <Image
                      src={categoryImages[item.slug] ?? item.gambar}
                      alt=""
                      fill
                      sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 42vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#102017]/95 via-[#102017]/30 to-[#102017]/5 transition-colors group-hover:from-[#102017]/90" />

                    <div className="relative flex w-full flex-col justify-between p-5 sm:p-7">
                      <div className="flex items-start justify-between gap-4">
                        <span className="rounded-full bg-forest-deep/80 px-3 py-1.5 font-mono text-[10px] leading-normal text-earth-soft backdrop-blur-sm">
                          {item.nomor} / {item.kategori}
                        </span>
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#F7F4EE]/35 text-[#F7F4EE] transition-all group-hover:border-earth-soft group-hover:bg-earth-soft group-hover:text-forest-deep">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>

                      <div>
                        <h3 className="font-display text-2xl font-medium leading-tight sm:text-3xl">
                          {item.nama}
                        </h3>
                        <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#F7F4EE]/80 line-clamp-3">
                          {item.ringkasan}
                        </p>
                        <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-earth-soft">
                          Lihat detail potensi
                        </p>
                      </div>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
