import { beritaList } from "@/data/berita";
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
    <div className="pb-24">
      <section className="bg-bg-secondary/55 pb-12 pt-24 sm:pb-16 sm:pt-28">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionEyebrow code="04" label="Portal Informasi Wilayah" />
            <h1 className="mt-4 max-w-4xl font-display text-5xl font-medium leading-[0.98] tracking-tight text-text-primary sm:text-6xl lg:text-7xl">
              Berita dari
              <br />
              <span className="text-forest">Dusun Princi.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg">
              Kabar, program warga, dan perkembangan potensi lokal dirangkum dalam satu ruang
              informasi.
            </p>
          </div>
          <div className="border-t border-text-primary/15 pt-5 lg:col-span-4 lg:border-l lg:border-t-0 lg:pb-1 lg:pl-8 lg:pt-0">
            <p className="font-display text-4xl font-medium text-forest">
              {String(beritaList.length).padStart(2, "0")}
            </p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-text-muted">
              Catatan berita
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-text-muted">
              Pilih kategori untuk menelusuri artikel berdasarkan topiknya.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <BeritaListClient items={beritaList} />
      </section>
    </div>
  );
}
