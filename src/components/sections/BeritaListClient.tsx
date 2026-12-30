"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { BeritaItem } from "@/data/berita";

export function BeritaListClient({ items }: { items: BeritaItem[] }) {
  const categories = ["Semua", ...Array.from(new Set(items.map((item) => item.kategori)))];
  const [activeCategory, setActiveCategory] = useState("Semua");

  const filtered =
    activeCategory === "Semua" ? items : items.filter((item) => item.kategori === activeCategory);

  const lead = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter kategori berita"
        className="flex gap-6 overflow-x-auto border-b border-text-primary/12"
      >
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            aria-pressed={activeCategory === cat}
            onClick={() => setActiveCategory(cat)}
            className={`shrink-0 border-b-2 px-0.5 py-4 text-xs transition-colors ${
              activeCategory === cat
                ? "border-forest font-semibold text-forest"
                : "border-transparent text-text-muted hover:text-forest"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {lead && (
        <article className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-7">
            <Link href={`/berita/${lead.slug}`} className="group block">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-bg-secondary">
                <Image
                  src={lead.gambar}
                  alt={lead.judul}
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
            </Link>
          </div>
          <div className="lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-forest">
              Sorotan · {lead.kategori}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] text-text-muted">
              <span>{lead.tanggal}</span>
              <span aria-hidden="true">·</span>
              <span>{lead.waktuBaca}</span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-medium leading-[1.08] tracking-tight text-text-primary sm:text-4xl">
              <Link href={`/berita/${lead.slug}`} className="hover:text-forest transition-colors">
                {lead.judul}
              </Link>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-text-muted sm:text-base">
              {lead.ringkasan}
            </p>
            <div className="mt-6">
              <Link
                href={`/berita/${lead.slug}`}
                className="group inline-flex items-center gap-2 border-b border-forest/30 pb-2 text-sm font-semibold text-forest transition-colors hover:border-forest"
              >
                <span>Baca artikel</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </article>
      )}

      {rest.length > 0 && (
        <div className="mt-14 divide-y divide-text-primary/14 border-t border-text-primary/14">
          {rest.map((item, index) => (
            <article key={item.id} className="py-8">
              <Link
                href={`/berita/${item.slug}`}
                className="group grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center"
              >
                <div className="md:col-span-3">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-bg-secondary">
                    <Image
                      src={item.gambar}
                      alt={item.judul}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
                <div className="md:col-span-7">
                  <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-forest">
                    {String(index + 2).padStart(2, "0")} / {item.kategori}
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2.5 font-mono text-[10px] text-text-muted">
                    <span>{item.tanggal}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.waktuBaca}</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-medium leading-snug text-text-primary transition-colors group-hover:text-forest">
                    {item.judul}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">{item.ringkasan}</p>
                </div>
                <div className="flex md:col-span-2 md:justify-end">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-text-primary/15 transition-colors group-hover:border-forest group-hover:bg-forest group-hover:text-[#F7F4EE]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
