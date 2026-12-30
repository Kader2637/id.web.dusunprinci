import { beritaList } from "@/data/berita";
import { SplitHeadline } from "@/components/animations/SplitHeadline";
import { AbstractBlob } from "@/components/animations/AbstractBlobs";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { BeritaListClient } from "@/components/sections/BeritaListClient";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Berita Dusun",
  description:
    "Kabar terbaru, catatan inovasi Taman Edukatif, teknologi Smart Irrigation, dan perkembangan potensi warga Dusun Princi.",
  path: "/berita",
  image: "/images/taman-edukatif.jpg",
});

export default function BeritaPage() {
  return (
    <div className="pt-24 sm:pt-28 pb-24">
      <section className="relative overflow-hidden pb-12">
        <AbstractBlob
          variant="sage"
          className="absolute -right-24 -top-12 h-72 w-72 opacity-40"
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <SectionEyebrow code="03" label="Portal Informasi Wilayah" />
          <SplitHeadline
            as="h1"
            triggerOnMount
            text="Berita & Catatan Perkembangan Dusun Princi."
            className="mt-4 max-w-4xl font-display text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
          />
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg">
            Informasi terpilih mengenai penataan Taman Edukatif, penerapan irigasi terukur, serta
            kegiatan produktif masyarakat dusun.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <BeritaListClient items={beritaList} />
      </section>
    </div>
  );
}
