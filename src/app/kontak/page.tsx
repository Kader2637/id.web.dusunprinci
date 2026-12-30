import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone, QrCode, Users } from "lucide-react";
import { siteConfig } from "@/data/site";
import { profilData } from "@/data/profil";
import { SplitHeadline } from "@/components/animations/SplitHeadline";
import { AbstractBlob } from "@/components/animations/AbstractBlobs";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Kontak & Lokasi",
  description:
    "Informasi alamat, kontak pengelola, struktur pemerintahan dusun, dan peta lokasi Dusun Princi.",
  path: "/kontak",
  image: "/images/hero-dusun.jpg",
});

export default function KontakPage() {
  return (
    <div className="pt-24 sm:pt-28 pb-24">
      <section className="relative overflow-hidden pb-12">
        <AbstractBlob
          variant="earth"
          className="absolute -left-24 top-0 h-72 w-72 opacity-40"
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <SectionEyebrow code="06" label="Alamat & Informasi Layanan" />
          <SplitHeadline
            as="h1"
            triggerOnMount
            text="Terhubung dengan Pengelola Informasi Dusun Princi."
            className="mt-4 max-w-4xl font-display text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
          />
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg">
            Informasi alamat wilayah, kontak sekretariat, serta daftar pengurus dusun untuk
            keperluan kunjungan edukasi atau koordinasi kemasyarakatan.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Informasi Kontak & Alamat */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-[30px] border border-text-primary/10 bg-bg-surface p-6 sm:p-8">
              <h2 className="font-display text-2xl font-medium">Alamat & Kontak Resmi</h2>
              <dl className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                      Alamat Dusun
                    </dt>
                    <dd className="mt-1 font-medium text-text-primary">
                      {siteConfig.identitasWilayah.alamatLengkap}
                    </dd>
                    <dd className="mt-1 font-mono text-xs text-text-muted">
                      Kode Pos: {siteConfig.identitasWilayah.kodePos} • Koordinat:{" "}
                      {siteConfig.identitasWilayah.koordinat}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                      Telepon / WhatsApp
                    </dt>
                    <dd className="mt-1 font-medium text-text-primary">
                      {siteConfig.kontak.telepon}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                      Surel Informasi
                    </dt>
                    <dd className="mt-1 font-medium text-text-primary">
                      {siteConfig.kontak.email}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                      Jam Pelayanan Informasi
                    </dt>
                    <dd className="mt-1 font-medium text-text-primary">
                      {siteConfig.kontak.jamPelayanan}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-7 border-t border-text-primary/10 pt-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                  Kanal Digital
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {siteConfig.sosialMedia.map((soc) => (
                    <a
                      key={soc.label}
                      href={soc.href}
                      className="inline-flex items-center gap-1.5 rounded-full border border-text-primary/15 px-4 py-2 text-xs font-medium text-text-primary transition-colors hover:border-forest hover:text-forest"
                    >
                      <span>{soc.label}: {soc.handle}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-[28px] bg-forest p-6 text-[#F7F4EE]">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-earth-soft">
                <QrCode className="h-4 w-4" />
                <span>Kunjungan Taman Edukatif</span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#F7F4EE]/85">
                Ingin melihat koleksi tanaman dan sistem Smart Irrigation secara langsung? Jelajahi
                daftar objek taman terlebih dahulu sebelum berkunjung.
              </p>
              <Link
                href="/potensi/taman-edukatif"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#F7F4EE] px-4 py-2 text-xs font-medium text-forest-deep hover:bg-earth-soft"
              >
                <span>Buka Taman Edukatif</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Peta Lokasi & Pemerintahan Dusun */}
          <div className="space-y-8 lg:col-span-7">
            {/* Peta Lokasi Card */}
            <div className="overflow-hidden rounded-[32px] border border-text-primary/12 bg-bg-surface">
              <div className="flex items-center justify-between border-b border-text-primary/10 px-6 py-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-forest">
                    Peta Wilayah
                  </p>
                  <p className="font-display text-lg font-medium">Lokasi Dusun Princi</p>
                </div>
                <span className="rounded-full bg-bg-secondary px-3 py-1 font-mono text-xs text-text-muted">
                  {siteConfig.identitasWilayah.koordinat}
                </span>
              </div>
              <div className="relative flex aspect-[16/9] w-full flex-col items-center justify-center bg-bg-secondary/75 p-6 text-center">
                <svg
                  viewBox="0 0 600 260"
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M20 210C140 160 220 90 340 120C460 150 510 70 590 40"
                    stroke="#1F3D2B"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                  />
                  <path
                    d="M0 110C180 120 290 210 470 190C540 182 580 165 600 150"
                    stroke="#6E8B74"
                    strokeWidth="1.5"
                  />
                </svg>
                <div className="relative z-10 max-w-md rounded-2xl border border-text-primary/12 bg-bg-surface/95 p-5 shadow-sm backdrop-blur-sm">
                  <MapPin className="mx-auto h-6 w-6 text-forest" />
                  <p className="mt-2 font-display text-lg font-medium">
                    Titik Koordinat Peta Belum Ditautkan
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-text-muted">
                    [Placeholder: Masukkan koordinat tepat atau embed Google Maps Dusun Princi pada{" "}
                    <code className="font-mono text-forest">src/data/site.ts</code> agar peta
                    interaktif tampil langsung di sini.]
                  </p>
                </div>
              </div>
            </div>

            {/* Pengurus & Pemerintahan Dusun */}
            <div className="rounded-[32px] border border-text-primary/10 bg-bg-surface p-6 sm:p-8">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-forest">
                <Users className="h-4 w-4" />
                <span>Pengelola & Pemerintahan Dusun</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-medium">
                {profilData.pemerintahan.judul}
              </h2>
              <div className="mt-5 divide-y divide-text-primary/10">
                {profilData.pemerintahan.daftar.map((item) => (
                  <div
                    key={item.jabatan}
                    className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-forest">
                        {item.jabatan}
                      </p>
                      <p className="mt-0.5 font-medium text-text-primary">{item.nama}</p>
                    </div>
                    <p className="text-xs text-text-muted sm:text-right">{item.keterangan}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
