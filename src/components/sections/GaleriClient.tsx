"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { galeriKategoriList, type GaleriItem, type GaleriKategori } from "@/data/galeri";

gsap.registerPlugin(useGSAP);

export function GaleriClient({ items }: { items: GaleriItem[] }) {
  const [selectedCategory, setSelectedCategory] = useState<GaleriKategori>("Semua");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);

  const filtered =
    selectedCategory === "Semua"
      ? items
      : items.filter((item) => item.kategori === selectedCategory);

  useGSAP(
    () => {
      const grid = gridRef.current;
      if (!grid) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const cards = grid.querySelectorAll<HTMLElement>("[data-galeri-card]");
      if (!cards.length) return;

      gsap.fromTo(
        cards,
        { opacity: 0, y: 18, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.5,
          stagger: 0.045,
          ease: "power2.out",
        }
      );
    },
    { scope: gridRef, dependencies: [selectedCategory] }
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight")
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      if (e.key === "ArrowLeft")
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, filtered.length]);

  useGSAP(
    () => {
      const panel = lightboxRef.current;
      if (!panel || lightboxIndex === null) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        panel,
        { opacity: 0, y: 18, scale: 0.985 },
        { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: "power3.out" }
      );
    },
    { scope: lightboxRef, dependencies: [lightboxIndex] }
  );

  const activePhoto = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  const aspectClass = (aspek: GaleriItem["aspek"]) => {
    switch (aspek) {
      case "tall":
        return "aspect-[3/4.2]";
      case "portrait":
        return "aspect-[4/5]";
      case "square":
        return "aspect-square";
      default:
        return "aspect-[16/11]";
    }
  };

  return (
    <div>
      {/* Filter Kategori */}
      <div className="flex flex-wrap gap-2">
        {galeriKategoriList.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              setSelectedCategory(cat);
              setLightboxIndex(null);
            }}
            className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
              selectedCategory === cat
                ? "bg-forest text-[#F7F4EE]"
                : "border border-text-primary/15 bg-bg-surface text-text-muted hover:border-forest hover:text-forest"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Asymmetric Masonry Grid */}
      <div ref={gridRef} className="mt-10 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
        {filtered.map((foto, idx) => (
          <button
            key={foto.id}
            type="button"
            data-galeri-card
            onClick={() => setLightboxIndex(idx)}
            className="group relative block w-full break-inside-avoid overflow-hidden rounded-[26px] border border-text-primary/10 bg-bg-surface text-left transition-shadow duration-300 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-forest"
          >
            <div className={`relative w-full overflow-hidden ${aspectClass(foto.aspek)}`}>
              <Image
                src={foto.gambar}
                alt={foto.judul}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#14281C]/85 via-[#14281C]/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-bg-surface/90 text-forest opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <Maximize2 className="h-4 w-4" />
              </span>
              <div className="absolute bottom-0 left-0 right-0 p-5 text-[#F7F4EE] opacity-0 transition-all duration-300 translate-y-2 group-hover:translate-y-0 group-hover:opacity-100">
                <p className="font-mono text-[10px] uppercase tracking-widest text-earth-soft">
                  {foto.kategori} • {foto.tanggal}
                </p>
                <p className="mt-1 font-display text-lg font-medium">{foto.judul}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        createPortal(
          <div
            className="fixed inset-0 z-[80] flex items-center justify-center overflow-hidden bg-[#0F1E15]/92 p-3 backdrop-blur-md sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.judul}
            onClick={() => setLightboxIndex(null)}
          >
          <div
            ref={lightboxRef}
            className="relative max-h-[calc(100dvh-1.5rem)] w-full max-w-5xl overflow-y-auto rounded-[24px] border border-[#F7F4EE]/15 bg-[#15291D] p-3 text-[#F7F4EE] shadow-2xl sm:max-h-[calc(100dvh-4rem)] sm:rounded-[32px] sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-earth-soft">
                  {activePhoto.kategori} — {activePhoto.tanggal}
                </p>
                <h2 className="font-display text-xl font-medium sm:text-2xl">
                  {activePhoto.judul}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Tutup lightbox"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F7F4EE]/20 hover:bg-[#F7F4EE]/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative h-[min(52dvh,560px)] w-full overflow-hidden rounded-2xl bg-[#0D1A12] sm:h-[min(60dvh,620px)]">
              <Image
                src={activePhoto.gambar}
                alt={activePhoto.judul}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>

            <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <p className="text-sm text-[#F7F4EE]/80">{activePhoto.keterangan}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length)
                  }
                  aria-label="Foto sebelumnya"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F7F4EE]/20 hover:bg-[#F7F4EE]/10"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <span className="font-mono text-xs text-[#F7F4EE]/70 px-2">
                  {lightboxIndex + 1} / {filtered.length}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % filtered.length)}
                  aria-label="Foto berikutnya"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F7F4EE]/20 hover:bg-[#F7F4EE]/10"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
          </div>,
          document.body
        )
      )}
    </div>
  );
}
