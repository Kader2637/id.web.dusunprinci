import Image from "next/image";
import { Compass, MapPin, ShieldCheck, Users } from "lucide-react";
import { profilData } from "@/data/profil";
import { siteConfig } from "@/data/site";
import { SplitHeadline } from "@/components/animations/SplitHeadline";
import { RevealMedia } from "@/components/animations/RevealMedia";
import { AnimatedCounter } from "@/components/animations/AnimatedCounter";
import { AbstractBlob } from "@/components/animations/AbstractBlobs";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Profil Dusun",
  description:
    "Informasi sejarah, letak geografis, batas wilayah, statistik kependudukan, struktur pengelola, dan visi misi Dusun Princi.",
  path: "/profil-dusun",
  image: "/images/hero-dusun.jpg",
});

export default function ProfilDusunPage() {
  return (
    <div className="pt-24 sm:pt-28">
      {/* Hero Section */}
      <section className="relative overflow-hidden pb-16 sm:pb-24">
        <AbstractBlob
          variant="sage"
          interactive
          className="absolute -right-24 -top-12 h-80 w-80 opacity-45"
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionEyebrow code="01" label={profilData.hero.eyebrow} />
              <SplitHeadline
                as="h1"
                triggerOnMount
                text={profilData.hero.judul}
                className="mt-4 font-display text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
              />
              <p className="mt-5 max-w-xl text-base leading-relaxed text-text-muted sm:text-lg">
                {profilData.hero.subjudul}
              </p>
            </div>
            <div className="lg:col-span-5">
              <RevealMedia triggerOnMount className="organic-mask-1 aspect-[4/3] bg-bg-secondary shadow-md">
                <Image
                  src={profilData.hero.gambar}
                  alt="Profil lingkungan Dusun Princi"
                  width={900}
                  height={675}
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  className="h-full w-full object-cover"
                />
              </RevealMedia>
            </div>
          </div>
        </div>
      </section>

      {/* Statistik / Demografi Animated Counters */}
      <section className="border-y border-text-primary/10 bg-forest py-16 text-[#F7F4EE]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div data-animate-stagger className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {profilData.statistik.map((stat) => (
              <div
                key={stat.label}
                data-stagger-item
                className="border-l border-[#F7F4EE]/20 pl-5"
              >
                <p className="font-mono text-xs uppercase tracking-widest text-earth-soft">
                  {stat.label}
                </p>
                <p className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                  <AnimatedCounter target={stat.nilai} suffix={stat.satuan} />
                </p>
                <p className="mt-2 text-xs text-[#F7F4EE]/70">{stat.catatan}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sejarah & Timeline */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionEyebrow code="SEJARAH" label="Asal-Usul & Jejak Wilayah" />
              <SplitHeadline
                as="h2"
                text={profilData.sejarah.judul}
                className="mt-4 font-display text-3xl font-medium leading-tight sm:text-4xl"
              />
              <p className="mt-5 text-base leading-relaxed text-text-muted">
                {profilData.sejarah.pengantar}
              </p>
              <div className="mt-6 rounded-3xl border border-earth/30 bg-earth-soft/35 p-5">
                <p className="font-mono text-xs uppercase tracking-wider text-forest">
                  Asal-Usul Nama Dusun
                </p>
                <p className="mt-2 text-sm leading-relaxed text-text-primary">
                  {profilData.sejarah.asalUsul}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 lg:pl-8">
              <div data-animate-stagger className="relative border-l border-text-primary/15 pl-8 space-y-10">
                {profilData.sejarah.timeline.map((item, idx) => (
                  <div key={item.judul} data-stagger-item className="relative">
                    <span className="absolute -left-[41px] top-1 flex h-5 w-5 items-center justify-center rounded-[42%_58%_45%_55%/55%_42%_58%_45%] bg-forest font-mono text-[10px] text-[#F7F4EE]">
                      {idx + 1}
                    </span>
                    <span className="font-mono text-xs uppercase tracking-widest text-sage">
                      {item.periode}
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-medium text-text-primary">
                      {item.judul}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-muted sm:text-base">
                      {item.deskripsi}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Geografis & Batas Wilayah */}
      <section className="border-t border-text-primary/10 bg-bg-secondary/65 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <SectionEyebrow code="GEOGRAFI" label="Letak & Batas Wilayah" />
              <SplitHeadline
                as="h2"
                text={profilData.geografis.judul}
                className="mt-4 font-display text-3xl font-medium sm:text-4xl"
              />
              <p className="mt-4 text-base leading-relaxed text-text-muted">
                {profilData.geografis.deskripsi}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {profilData.geografis.karakteristik.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-text-primary/10 bg-bg-surface p-4"
                  >
                    <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                      {item.label}
                    </p>
                    <p className="mt-1 text-sm font-medium text-text-primary">{item.nilai}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-[32px] border border-text-primary/12 bg-bg-surface p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <Compass className="h-5 w-5 text-forest" />
                  <h3 className="font-display text-xl font-medium">Batas Wilayah Administratif</h3>
                </div>
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {profilData.geografis.batasWilayah.map((item) => (
                    <div
                      key={item.arah}
                      className="rounded-2xl bg-bg-secondary/80 p-4 border border-text-primary/8"
                    >
                      <p className="font-mono text-xs uppercase tracking-wider text-forest">
                        {item.arah}
                      </p>
                      <p className="mt-1.5 text-sm text-text-primary">{item.batas}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex items-start gap-3 rounded-2xl border border-forest/15 bg-sage-soft/45 p-4 text-sm text-text-primary">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                  <div>
                    <p className="font-medium">Alamat & Koordinat</p>
                    <p className="mt-0.5 text-xs text-text-muted">
                      {siteConfig.identitasWilayah.alamatLengkap} ({siteConfig.identitasWilayah.koordinat})
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Kondisi Lingkungan */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <RevealMedia scaleOnScroll className="organic-mask-2 aspect-[16/11] shadow-md">
                <Image
                  src={profilData.lingkungan.gambar}
                  alt="Kondisi lingkungan hijau Dusun Princi"
                  width={960}
                  height={660}
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="h-full w-full object-cover"
                />
              </RevealMedia>
            </div>
            <div className="lg:col-span-6 lg:pl-8">
              <SectionEyebrow code="EKOSISTEM" label="Kondisi Lingkungan" />
              <SplitHeadline
                as="h2"
                text={profilData.lingkungan.judul}
                className="mt-4 font-display text-3xl font-medium sm:text-4xl"
              />
              <p className="mt-4 text-base leading-relaxed text-text-muted sm:text-lg">
                {profilData.lingkungan.deskripsi}
              </p>
              <div className="mt-7">
                <MagneticButton href="/potensi/taman-edukatif" variant="primary">
                  <span>Lihat Taman Edukatif</span>
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Struktur Pemerintahan & Pengelola + Visi Misi */}
      <section className="border-t border-text-primary/10 bg-bg-secondary/50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Struktur */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5">
                <Users className="h-5 w-5 text-forest" />
                <SectionEyebrow label="Tata Kelola Wilayah" />
              </div>
              <h2 className="mt-3 font-display text-3xl font-medium">
                {profilData.pemerintahan.judul}
              </h2>
              <p className="mt-2 text-sm text-text-muted">{profilData.pemerintahan.catatan}</p>

              <div data-animate-stagger className="mt-8 divide-y divide-text-primary/12 rounded-3xl border border-text-primary/12 bg-bg-surface px-6">
                {profilData.pemerintahan.daftar.map((item) => (
                  <div
                    key={item.jabatan}
                    data-stagger-item
                    className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="font-mono text-xs uppercase tracking-wider text-forest">
                        {item.jabatan}
                      </p>
                      <p className="mt-1 font-display text-xl font-medium text-text-primary">
                        {item.nama}
                      </p>
                    </div>
                    <p className="max-w-xs text-xs leading-relaxed text-text-muted sm:text-right">
                      {item.keterangan}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Visi Misi */}
            <div className="lg:col-span-5">
              <div className="rounded-[32px] bg-forest-deep p-7 text-[#F7F4EE] sm:p-9">
                <div className="flex items-center gap-2.5 text-earth-soft">
                  <ShieldCheck className="h-5 w-5" />
                  <span className="font-mono text-xs uppercase tracking-widest">Visi & Misi</span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-medium leading-snug">
                  “{profilData.visiMisi.visi}”
                </h3>

                <div className="mt-7 border-t border-[#F7F4EE]/15 pt-6">
                  <p className="font-mono text-xs uppercase tracking-widest text-earth-soft">
                    Arah Gerak Bersama
                  </p>
                  <ul className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#F7F4EE]/85">
                    {profilData.visiMisi.misi.map((misi, idx) => (
                      <li key={misi} className="flex gap-3">
                        <span className="font-mono text-xs text-earth-soft">0{idx + 1}</span>
                        <span>{misi}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
