import { galeriList } from "@/data/galeri";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { GaleriClient } from "@/components/sections/GaleriClient";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Galeri Dusun",
  description:
    "Galeri visual lingkungan Dusun Princi, Taman Edukatif, pertanian, peternakan, UMKM, dan kegiatan masyarakat.",
  path: "/galeri",
  image: "/images/hero-dusun.jpg",
});

export default function GaleriPage() {
  return (
    <div className="pb-24">
      <section className="bg-bg-secondary/55 pb-12 pt-24 sm:pb-16 sm:pt-28">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionEyebrow code="06" label="Arsip Visual & Dokumentasi" />
            <h1 className="mt-4 max-w-4xl font-display text-5xl font-medium leading-[0.98] tracking-tight text-text-primary sm:text-6xl lg:text-7xl">
              Galeri Dusun Princi.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg">
              Dokumentasi lingkungan, kegiatan warga, dan Taman Edukatif dalam satu arsip visual.
              Pilih foto untuk melihat detailnya.
            </p>
          </div>
          <div className="flex gap-8 border-t border-text-primary/15 pt-5 lg:col-span-4 lg:justify-end lg:border-l lg:border-t-0 lg:pb-1 lg:pl-8 lg:pt-0">
            <div>
              <p className="font-display text-4xl font-medium text-forest">
                {String(galeriList.length).padStart(2, "0")}
              </p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-text-muted">
                Dokumentasi
              </p>
            </div>
            <div>
              <p className="font-display text-4xl font-medium text-forest">
                {String(new Set(galeriList.map((item) => item.kategori)).size).padStart(2, "0")}
              </p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-text-muted">
                Kategori
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <GaleriClient items={galeriList} />
      </section>
    </div>
  );
}
