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
      {/* Clean Hairline Filter Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-text-primary/12 pb-5">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
              activeCategory === cat
                ? "bg-forest text-[#F7F4EE]"
                : "text-text-muted hover:bg-bg-secondary hover:text-forest"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {lead && (
        <article className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <Link href={`/berita/${lead.slug}`} className="group block overflow-hidden rounded-[24px]">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={lead.gambar}
                  alt={lead.judul}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </Link>
          </div>
          <div className="lg:col-span-5 lg:pl-4">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-text-muted">
              <span className="font-semibold text-forest">{lead.kategori}</span>
              <span>—</span>
              <span>{lead.tanggal}</span>
              <span>·</span>
              <span>{lead.waktuBaca}</span>
            </div>
            <h2 className="mt-4 font-display text-2xl font-medium leading-snug text-text-primary sm:text-3xl">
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
                className="inline-flex items-center gap-2 text-sm font-medium text-forest hover:underline underline-offset-4"
              >
                <span>Baca Artikel</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </article>
      )}

      {rest.length > 0 && (
        <div className="mt-14 divide-y divide-text-primary/14 border-t border-text-primary/14">
          {rest.map((item) => (
            <article key={item.id} className="py-8">
              <Link
                href={`/berita/${item.slug}`}
                className="group grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center"
              >
                <div className="md:col-span-3">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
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
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-text-muted">
                    <span className="font-semibold text-forest">{item.kategori}</span>
                    <span>·</span>
                    <span>{item.tanggal}</span>
                    <span>·</span>
                    <span>{item.waktuBaca}</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-medium leading-snug text-text-primary group-hover:text-forest">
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
