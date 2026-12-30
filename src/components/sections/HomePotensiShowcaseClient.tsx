"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { PotensiItem } from "@/data/potensi";

export function HomePotensiShowcaseClient({ items }: { items: PotensiItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = items[activeIndex] ?? items[0];

  return (
    <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
      {/* Left Interactive Editorial Frame (No bulky card wrappers) */}
      <div className="lg:col-span-5 lg:sticky lg:top-28">
        <Link
          href={`/potensi/${current.slug}`}
          className="group block overflow-hidden rounded-[28px] bg-bg-secondary"
        >
          <div className="relative aspect-[4/4.5] w-full overflow-hidden">
            <Image
              key={current.gambar}
              src={current.gambar}
              alt={current.nama}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#122419]/80 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-[#F7F4EE]">
              <span className="font-mono text-xs tracking-widest text-earth-soft">
                {current.nomor} — {current.kategori}
              </span>
              <p className="mt-1.5 font-display text-2xl font-medium">{current.nama}</p>
            </div>
          </div>
        </Link>
      </div>

      {/* Right Hairline Editorial Index */}
      <div
        data-animate-stagger
        className="divide-y divide-text-primary/14 border-y border-text-primary/14 lg:col-span-7"
      >
        {items.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={item.id}
              data-stagger-item
              onMouseEnter={() => setActiveIndex(idx)}
              onFocus={() => setActiveIndex(idx)}
              className="group py-6 transition-colors sm:py-7"
            >
              <Link
                href={`/potensi/${item.slug}`}
                className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between"
              >
                <div className="flex items-baseline gap-5 sm:gap-7">
                  <span
                    className={`font-display text-3xl font-medium transition-colors sm:text-4xl ${
                      isActive ? "text-forest" : "text-sage/70"
                    }`}
                  >
                    {item.nomor}
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                      {item.kategori}
                    </p>
                    <h3
                      className={`mt-1 font-display text-2xl font-medium transition-colors sm:text-3xl ${
                        isActive ? "text-forest" : "text-text-primary"
                      }`}
                    >
                      {item.nama}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-text-muted">
                      {item.ringkasan}
                    </p>
                  </div>
                </div>

                <span
                  className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all self-start ${
                    isActive
                      ? "border-forest bg-forest text-[#F7F4EE]"
                      : "border-text-primary/15 text-text-muted group-hover:border-forest group-hover:text-forest"
                  }`}
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
