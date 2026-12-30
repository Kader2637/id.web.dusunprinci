import { galeriList } from "@/data/galeri";
import { SplitHeadline } from "@/components/animations/SplitHeadline";
import { AbstractBlob } from "@/components/animations/AbstractBlobs";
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
    <div className="pt-24 sm:pt-28 pb-24">
      <section className="relative overflow-hidden pb-12">
        <AbstractBlob
          variant="sage"
          className="absolute -right-24 top-0 h-72 w-72 opacity-40"
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <SectionEyebrow code="05" label="Arsip Visual & Dokumentasi" />
          <SplitHeadline
            as="h1"
            triggerOnMount
            text="Galeri Kehidupan & Lanskap Dusun Princi."
            className="mt-4 max-w-4xl font-display text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
          />
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg">
            Telusuri dokumentasi foto berdasarkan kategori—klik gambar mana saja untuk melihatnya
            dalam ukuran penuh.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <GaleriClient items={galeriList} />
      </section>
    </div>
  );
}
