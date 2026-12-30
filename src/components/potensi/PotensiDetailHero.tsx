import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft } from "lucide-react";
import { AbstractBlob } from "@/components/animations/AbstractBlobs";

interface PotensiDetailHeroProps {
  image: string;
  imageAlt: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  description?: string;
  meta?: ReactNode;
  backHref: string;
  backLabel: string;
  scrollLabel?: string;
}

export function PotensiDetailHero({
  image,
  imageAlt,
  eyebrow,
  title,
  subtitle,
  description,
  meta,
  backHref,
  backLabel,
  scrollLabel = "Lihat informasi",
}: PotensiDetailHeroProps) {
  return (
    <section className="bg-bg-secondary/55 pb-14 pt-24 sm:pb-20 sm:pt-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-forest"
        >
          <ArrowLeft className="h-4 w-4" />
          {backLabel}
        </Link>

        <div className="mt-7 grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-forest sm:text-xs">
              {eyebrow}
            </p>
            <h1 className="mt-4 max-w-[14ch] font-display text-[clamp(2.75rem,5vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.045em] text-text-primary">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-4 max-w-2xl font-display text-lg italic leading-relaxed text-forest sm:text-xl">
                {subtitle}
              </p>
            )}
            {description && (
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-text-muted sm:text-base">
                {description}
              </p>
            )}
            {meta && <div className="mt-4 text-sm text-text-muted">{meta}</div>}
            <Link
              href="#detail-content"
              className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-forest-deep"
            >
              {scrollLabel}
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </Link>
          </div>

          <div className="relative isolate lg:col-span-6">
            <AbstractBlob
              variant="sage"
              className="absolute -right-8 -top-10 -z-10 h-40 w-40 opacity-70 sm:h-56 sm:w-56"
            />
            <div className="absolute -bottom-5 -left-5 -z-10 h-[72%] w-[72%] rounded-[48%] border border-forest/15" />
            <div className="organic-mask-1 relative aspect-[4/3.2] overflow-hidden bg-bg-secondary">
              <Image
                src={image}
                alt={imageAlt}
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
