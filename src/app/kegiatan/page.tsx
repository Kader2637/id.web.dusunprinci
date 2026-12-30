import { kegiatanList } from "@/data/kegiatan";
import { SplitHeadline } from "@/components/animations/SplitHeadline";
import { AbstractBlob } from "@/components/animations/AbstractBlobs";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { KegiatanListClient } from "@/components/sections/KegiatanListClient";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Kegiatan Masyarakat",
  description:
    "Dokumentasi aktivitas komunitas, gotong royong, diskusi lapangan, dan musyawarah warga Dusun Princi.",
  path: "/kegiatan",
  image: "/images/crop-kegiatan.jpg",
});

export default function KegiatanPage() {
  return (
    <div className="pt-24 sm:pt-28 pb-28">
      <section className="relative overflow-hidden pb-12">
        <AbstractBlob
          variant="earth"
          className="absolute -left-24 top-0 h-72 w-72 opacity-45"
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <SectionEyebrow code="04" label="Dokumentasi Aktivitas Warga" />
          <SplitHeadline
            as="h1"
            triggerOnMount
            text="Jejak Gotong Royong & Kebersamaan Masyarakat."
            className="mt-4 max-w-4xl font-display text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
          />
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg">
            Catatan kegiatan komunitas Dusun Princi—terpisah dari rubrik berita—untuk merekam
            partisipasi warga dalam merawat ruang hidup bersama.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <KegiatanListClient items={kegiatanList} />
      </section>
    </div>
  );
}
