"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar, MapPin, Users } from "lucide-react";
import type { KegiatanItem } from "@/data/kegiatan";

export function KegiatanListClient({ items }: { items: KegiatanItem[] }) {
  const categories = ["Semua", ...Array.from(new Set(items.map((item) => item.kategori)))];
  const [selected, setSelected] = useState("Semua");

  const filtered =
    selected === "Semua" ? items : items.filter((item) => item.kategori === selected);

  return (
    <div>
      <div className="flex flex-wrap gap-2 border-b border-text-primary/12 pb-5">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelected(cat)}
            className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
              selected === cat
                ? "bg-forest text-[#F7F4EE]"
                : "text-text-muted hover:bg-bg-secondary hover:text-forest"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2">
        {filtered.map((item, idx) => (
          <article
            key={item.id}
            className={`group ${idx % 2 === 1 ? "md:translate-y-8" : ""}`}
          >
            <Link href={`/kegiatan/${item.slug}`} className="block">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[24px]">
                <Image
                  src={item.gambar}
                  alt={item.nama}
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="mt-4 border-t border-text-primary/14 pt-4">
                <div className="flex items-center justify-between font-mono text-xs text-text-muted">
                  <span className="font-semibold text-forest">{item.kategori}</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    {item.tanggal} · {item.waktu}
                  </span>
                </div>

                <h2 className="mt-2 font-display text-2xl font-medium leading-snug text-text-primary group-hover:text-forest">
                  {item.nama}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {item.deskripsiSingkat}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-text-muted">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-forest shrink-0" />
                      {item.lokasi}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-forest shrink-0" />
                      {item.peserta}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 font-medium text-forest">
                    Detail <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
