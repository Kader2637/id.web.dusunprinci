"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { observeScrollReveal } from "@/lib/scrollReveal";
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

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cards = grid.querySelectorAll<HTMLElement>("[data-galeri-card]");
    if (!cards.length) return;

    const cleanups = Array.from(cards, observeScrollReveal);
    return () => cleanups.forEach((cleanup) => cleanup());
  }, [items, selectedCategory]);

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

  return (
    <div>
      <div
        role="group"
        aria-label="Filter kategori galeri"
        className="flex gap-5 overflow-x-auto border-b border-text-primary/12"
      >
        {galeriKategoriList.map((cat) => {
          const count =
            cat === "Semua" ? items.length : items.filter((item) => item.kategori === cat).length;

          return (
            <button
              key={cat}
              type="button"
              aria-pressed={selectedCategory === cat}
              onClick={() => {
                setSelectedCategory(cat);
                setLightboxIndex(null);
              }}
              className={`shrink-0 border-b-2 px-0.5 py-4 text-xs transition-colors ${
                selectedCategory === cat
                  ? "border-forest font-semibold text-forest"
                  : "border-transparent text-text-muted hover:text-forest"
              }`}
            >
              {cat}
              <span className="ml-1.5 font-mono text-[10px] opacity-60">{count}</span>
            </button>
          );
        })}
      </div>

      <div
        ref={gridRef}
        className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-12"
      >
        {filtered.map((foto, idx) => (
          <button
            key={foto.id}
            type="button"
            data-galeri-card
            onClick={() => setLightboxIndex(idx)}
            aria-label={`Buka foto ${foto.judul}`}
            className="group block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-forest"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-bg-secondary">
              <Image
                src={foto.gambar}
                alt={foto.judul}
                fill
                loading={idx === 0 ? "eager" : "lazy"}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-bg-surface/90 text-forest transition-transform group-hover:scale-105">
                <Maximize2 className="h-4 w-4" />
              </span>
            </div>
            <div className="mt-3 flex items-start gap-3">
              <span className="pt-0.5 font-mono text-[10px] text-forest/70">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-text-muted">
                  {foto.kategori} · {foto.tanggal}
                </p>
                <p className="mt-1 font-display text-lg font-medium leading-snug text-text-primary transition-colors group-hover:text-forest">
                  {foto.judul}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        createPortal(
          <div
            className="fixed inset-0 z-[80] flex items-center justify-center overflow-hidden bg-[#0F1E15]/95 p-4 backdrop-blur-md sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.judul}
            onClick={() => setLightboxIndex(null)}
          >
            <div
              ref={lightboxRef}
              className="relative flex h-full max-h-[900px] w-full max-w-7xl flex-col text-[#F7F4EE]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 py-2 sm:py-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-earth-soft sm:text-xs">
                    {activePhoto.kategori} · {activePhoto.tanggal}
                  </p>
                  <h2 className="mt-1 font-display text-xl font-medium sm:text-2xl">
                    {activePhoto.judul}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Tutup lightbox"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#F7F4EE]/25 transition-colors hover:bg-[#F7F4EE]/10"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative min-h-0 flex-1">
                <Image
                  src={activePhoto.gambar}
                  alt={activePhoto.judul}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>

              <div className="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center">
                <p className="max-w-3xl text-sm leading-relaxed text-[#F7F4EE]/80">
                  {activePhoto.keterangan}
                </p>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length)
                    }
                    aria-label="Foto sebelumnya"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F7F4EE]/20 transition-colors hover:bg-[#F7F4EE]/10"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <span className="px-2 font-mono text-xs text-[#F7F4EE]/70">
                    {lightboxIndex + 1} / {filtered.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % filtered.length)}
                    aria-label="Foto berikutnya"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F7F4EE]/20 transition-colors hover:bg-[#F7F4EE]/10"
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
