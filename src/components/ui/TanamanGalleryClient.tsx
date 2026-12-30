"use client";

import { useState } from "react";
import Image from "next/image";

interface TanamanGalleryClientProps {
  nama: string;
  images: string[];
}

export function TanamanGalleryClient({ nama, images }: TanamanGalleryClientProps) {
  const [selected, setSelected] = useState(0);
  const currentImg = images[selected] ?? images[0];

  return (
    <div className="space-y-4">
      <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-[30px] border border-text-primary/10 bg-bg-secondary shadow-md">
        <Image
          src={currentImg}
          alt={`${nama} — foto ${selected + 1}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 45vw"
          className="object-cover transition-opacity duration-300"
        />
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-3 gap-3">
          {images.map((img, idx) => (
            <button
              key={`${img}-${idx}`}
              type="button"
              onClick={() => setSelected(idx)}
              aria-label={`Lihat foto ${nama} ${idx + 1}`}
              className={`relative aspect-[4/3] overflow-hidden rounded-2xl border-2 transition-all ${
                selected === idx
                  ? "border-forest ring-2 ring-forest/20"
                  : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              <Image
                src={img}
                alt={`${nama} thumbnail ${idx + 1}`}
                fill
                sizes="140px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
