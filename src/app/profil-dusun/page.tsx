import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Compass, MapPin } from "lucide-react";
import { profilData } from "@/data/profil";
import { siteConfig } from "@/data/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Profil Dusun",
  description:
    "Kenali wilayah, lingkungan, sejarah, dan tata kelola Dusun Princi.",
  path: "/profil-dusun",
  image: "/images/hero-dusun.jpg",
});

function isPlaceholder(value: string) {
  const normalized = value.trim();
  return normalized.startsWith("[") && normalized.endsWith("]");
}

function profileValue(value: string, fallback = "Data resmi sedang diperbarui.") {
  return isPlaceholder(value) ? fallback : value;
}

function SectionMarker({ number, label }: { number: string; label: string }) {
  return (
    <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em]">
      <span className="text-forest">{number} /</span>
      <span className="text-text-muted">{label}</span>
    </div>
  );
}

const profileSections = [
  { number: "01", label: "Wilayah", href: "#wilayah" },
  { number: "02", label: "Sejarah", href: "#sejarah" },
  { number: "03", label: "Lingkungan", href: "#lingkungan" },
  { number: "04", label: "Tata kelola", href: "#tata-kelola" },
];

export default function ProfilDusunPage() {
  const verifiedTimeline = profilData.sejarah.timeline.filter(
    (item) => !isPlaceholder(item.deskripsi),
  );

  return (
    <div className="pt-24 sm:pt-28">
      <section className="pb-14 pt-8 sm:pb-20 sm:pt-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <SectionMarker number="01" label={profilData.hero.eyebrow} />
            <h1 className="mt-5 max-w-[11ch] font-display text-[clamp(3.5rem,7vw,6.5rem)] font-medium leading-[0.98] tracking-[-0.055em] text-text-primary">
              {profilData.hero.judul}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-text-muted sm:text-lg">
              {profilData.hero.subjudul}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                href="#wilayah"
                className="group inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-medium text-[#F7F4EE] transition-colors hover:bg-forest-deep"
              >
                Jelajahi profil
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </Link>
              <span className="inline-flex items-center gap-2 text-sm text-text-muted">
                <MapPin className="h-4 w-4 text-forest" />
                {siteConfig.namaDusun}
              </span>
            </div>
          </div>

          <figure className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-bg-secondary lg:col-span-6">
            <Image
              src={profilData.hero.gambar}
              alt="Lingkungan hijau di kawasan Dusun Princi"
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover"
            />
            <figcaption className="absolute bottom-4 left-4 rounded-full bg-[#14261D]/75 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F7F4EE] backdrop-blur-sm sm:bottom-6 sm:left-6">
              Wilayah · Warga · Potensi lokal
            </figcaption>
          </figure>
        </div>
      </section>

      <nav aria-label="Bagian profil dusun" className="bg-forest-deep text-[#F7F4EE]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 px-5 sm:px-8 lg:grid-cols-4">
          {profileSections.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              className="group flex min-h-20 items-center gap-3 border-b border-[#F7F4EE]/15 py-4 transition-colors hover:text-earth-soft sm:min-h-24 lg:border-b-0 lg:border-r lg:last:border-r-0 lg:px-5"
            >
              <span className="font-mono text-xs text-earth-soft">{section.number}</span>
              <span className="text-sm">{section.label}</span>
              <ArrowUpRight className="ml-auto h-4 w-4 opacity-50 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
            </Link>
          ))}
        </div>
      </nav>

      <section id="wilayah" className="scroll-mt-28 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionMarker number="01" label="Letak & karakter" />
              <h2 className="mt-5 max-w-lg font-display text-3xl font-medium leading-tight tracking-tight text-text-primary sm:text-5xl">
                {profilData.geografis.judul}
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-text-muted">
                {profileValue(
                  profilData.geografis.deskripsi,
                  "Informasi kondisi geografis sedang menunggu pemutakhiran data wilayah.",
                )}
              </p>
              <div className="mt-8 inline-flex items-center gap-3 border-t border-text-primary/10 pt-5 text-sm text-text-muted">
                <Compass className="h-4 w-4 shrink-0 text-forest" />
                <span>{siteConfig.namaDusun} · Informasi wilayah</span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 border-t border-text-primary/15 sm:grid-cols-2">
                {profilData.geografis.karakteristik.map((item) => (
                  <div
                    key={item.label}
                    className="border-b border-text-primary/15 py-5 sm:px-5 sm:[&:nth-child(odd)]:pl-0 sm:[&:nth-child(even)]:pr-0"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">
                      {item.label}
                    </p>
                    <p className="mt-2 text-sm font-medium leading-relaxed text-text-primary">
                      {profileValue(item.nilai, "Menunggu pembaruan data")}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-10">
                <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">
                  Batas wilayah administratif
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                  {profilData.geografis.batasWilayah.map((item) => (
                    <div
                      key={item.arah}
                      className="flex justify-between gap-4 border-b border-text-primary/10 py-3 text-sm"
                    >
                      <span className="text-text-muted">{item.arah}</span>
                      <span className="text-right font-medium text-text-primary">
                        {profileValue(item.batas, "Belum diperbarui")}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="sejarah" className="scroll-mt-28 bg-bg-secondary/70 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionMarker number="02" label="Jejak wilayah" />
              <h2 className="mt-5 font-display text-3xl font-medium leading-tight tracking-tight text-text-primary sm:text-5xl">
                {profilData.sejarah.judul}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-text-muted">
                {profileValue(
                  profilData.sejarah.pengantar,
                  "Catatan sejarah Dusun Princi sedang dihimpun bersama warga dan sumber wilayah.",
                )}
              </p>
              <div className="mt-7 border-l-2 border-earth pl-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-forest">
                  Asal-usul nama
                </p>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {profileValue(
                    profilData.sejarah.asalUsul,
                    "Narasi asal-usul nama akan ditambahkan setelah tersedia catatan yang terverifikasi.",
                  )}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 lg:pt-2">
              <div className="border-t border-text-primary/15">
                {verifiedTimeline.length > 0 ? (
                  verifiedTimeline.map((item) => (
                    <article
                      key={item.judul}
                      className="grid gap-3 border-b border-text-primary/15 py-7 sm:grid-cols-[10rem_1fr] sm:gap-8 sm:py-9"
                    >
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-forest">
                        {profileValue(item.periode, "Perkembangan saat ini")}
                      </p>
                      <div>
                        <h3 className="font-display text-2xl font-medium text-text-primary">
                          {item.judul}
                        </h3>
                        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-muted sm:text-base">
                          {item.deskripsi}
                        </p>
                      </div>
                    </article>
                  ))
                ) : (
                  <p className="border-b border-text-primary/15 py-7 text-sm leading-relaxed text-text-muted">
                    Catatan perkembangan wilayah akan ditampilkan setelah tersedia informasi yang
                    terverifikasi.
                  </p>
                )}
              </div>
              <p className="mt-5 text-xs leading-relaxed text-text-muted">
                Riwayat dan periode yang belum memiliki sumber terverifikasi tidak ditampilkan
                sebagai fakta.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="lingkungan" className="scroll-mt-28 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <figure className="relative aspect-[5/4] overflow-hidden rounded-[1.75rem] bg-bg-secondary lg:col-span-6">
            <Image
              src={profilData.lingkungan.gambar}
              alt="Pepohonan dan ruang hijau di lingkungan Dusun Princi"
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover"
            />
          </figure>
          <div className="lg:col-span-6">
            <SectionMarker number="03" label="Ruang hijau & kehidupan" />
            <h2 className="mt-5 font-display text-3xl font-medium leading-tight tracking-tight text-text-primary sm:text-5xl">
              {profilData.lingkungan.judul}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-text-muted sm:text-lg">
              {profilData.lingkungan.deskripsi}
            </p>
            <Link
              href="/potensi/taman-edukatif"
              className="group mt-7 inline-flex items-center gap-2 border-b border-forest/30 pb-2 text-sm font-medium text-forest transition-colors hover:border-forest hover:text-forest-deep"
            >
              Jelajahi Taman Edukatif
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </section>

      <section id="tata-kelola" className="scroll-mt-28 bg-forest-deep py-20 text-[#F7F4EE] sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-earth-soft">
                  04 /
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F7F4EE]/65">
                  Pengelolaan wilayah
                </span>
              </div>
              <h2 className="mt-5 max-w-xl font-display text-3xl font-medium leading-tight tracking-tight sm:text-5xl">
                {profilData.pemerintahan.judul}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#F7F4EE]/65">
                Susunan peran pengelola ditampilkan untuk memberi gambaran tanggung jawab; nama
                resmi menunggu pembaruan data.
              </p>

              <div className="mt-8 border-t border-[#F7F4EE]/20">
                {profilData.pemerintahan.daftar.map((item) => (
                  <article
                    key={item.jabatan}
                    className="grid gap-2 border-b border-[#F7F4EE]/20 py-5 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:gap-8"
                  >
                    <div>
                      <h3 className="text-sm font-medium text-[#F7F4EE]">{item.jabatan}</h3>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-earth-soft">
                        {profileValue(item.nama, "Nama belum diperbarui")}
                      </p>
                    </div>
                    <p className="text-xs leading-relaxed text-[#F7F4EE]/65 sm:text-sm">
                      {item.keterangan}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 lg:pt-1">
              <div className="lg:sticky lg:top-32">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-earth-soft">
                  Arah bersama
                </p>
                <h3 className="mt-5 font-display text-3xl font-medium leading-snug sm:text-4xl">
                  {profileValue(
                    profilData.visiMisi.visi,
                    "Rumusan visi resmi belum tersedia pada data yang dihimpun.",
                  )}
                </h3>
                <div className="mt-8 border-t border-[#F7F4EE]/20 pt-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-earth-soft">
                    Misi
                  </p>
                  <ol className="mt-4 space-y-4">
                    {profilData.visiMisi.misi.map((misi, index) => (
                      <li key={misi} className="flex gap-4 text-sm leading-relaxed text-[#F7F4EE]/80">
                        <span className="font-mono text-[10px] text-earth-soft">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span>{misi}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
