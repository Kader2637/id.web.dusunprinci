"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { TypingSubtitle } from "@/components/animations/TypingSubtitle";
import { MagneticButton } from "@/components/animations/MagneticButton";

export function HomeHero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const observer = new IntersectionObserver((entries) => {
      const [entry] = entries;
      if (entry) hero.dataset.heroVisible = String(entry.isIntersecting);
    });

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={heroRef}
      data-hero-visible="true"
      className="home-hero relative flex h-[100svh] min-h-[660px] w-full flex-col justify-between overflow-hidden bg-forest-deep text-[#F7F4EE] pt-22 pb-8 sm:pt-28 sm:pb-12"
    >
      {/* Fullscreen Photographic Canvas */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="relative -top-[4%] h-[108%] w-full">
          <Image
            src="/images/hero-dusun.jpg"
            alt="Lanskap pagi Dusun Princi dengan jalur batu dan rumah warga di antara pepohonan"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center home-hero-photo-drift"
          />
        </div>
        {/* Clean editorial scrim: luminous sky & hills in upper half, deep readability at bottom-left */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1C13]/92 via-[#122419]/35 to-[#0D1C13]/38" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D1C13]/72 via-transparent to-transparent" />
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
        <div
          className="home-hero-mist home-hero-mist--left absolute -left-[12%] top-[24%] h-36 w-[65%] rounded-[50%] opacity-[0.08]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(255,244,220,0.38) 0%, rgba(255,244,220,0.12) 48%, transparent 72%)",
          }}
        />
        <div
          className="home-hero-mist home-hero-mist--center absolute left-[18%] top-[38%] h-44 w-[72%] rounded-[50%] opacity-[0.08]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(255,244,220,0.32) 0%, rgba(255,244,220,0.10) 52%, transparent 74%)",
          }}
        />
      </div>

      {/* Minimal Top Territory Tag */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="home-hero-enter flex items-center justify-between text-xs text-[#F7F4EE]/75">
          <span className="font-mono tracking-[0.16em] uppercase">
            00 / {siteConfig.namaDusun}
          </span>
          <div className="hidden sm:block">
            <TypingSubtitle
              phrases={[
                "taman edukatif & smart irrigation",
                "pekarangan, kebun, dan umkm warga",
                "informasi tanaman berbasis qr code",
              ]}
            />
          </div>
        </div>
      </div>

      {/* Bottom-Anchored Editorial Composition */}
      <div className="relative z-10 mx-auto mt-auto w-full max-w-7xl px-5 sm:px-8">
        <div
          className="home-hero-enter home-hero-enter--delay mb-4 flex items-center gap-3 font-mono text-[10px] tracking-[0.18em] text-earth-soft sm:mb-5 sm:text-xs"
        >
          <span aria-hidden="true" className="h-px w-8 bg-earth-soft/80" />
          <span>CATATAN WILAYAH &amp; RUANG BELAJAR</span>
        </div>

        <h1
          aria-label="Dusun Princi, dari Pekarangan ke Ruang Belajar."
          className="max-w-6xl font-display text-[clamp(2.5rem,4.9vw,4.6rem)] font-medium leading-[1.04] tracking-[-0.045em] text-[#F7F4EE]"
        >
          <span className="block overflow-hidden pb-[0.06em]">
            <span className="home-hero-title-line inline-block">
              Dusun Princi, dari
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.06em]">
            <span className="home-hero-title-line home-hero-title-line--second inline-block">
              <span className="italic text-earth-soft">Pekarangan</span> ke Ruang Belajar.
            </span>
          </span>
        </h1>

        <div
          className="home-hero-enter home-hero-enter--late mt-6 grid grid-cols-1 gap-5 border-t border-[#F7F4EE]/20 pt-5 sm:mt-7 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-8 sm:pt-6"
        >
          <div className="max-w-xl">
            <p className="text-sm leading-relaxed text-[#F7F4EE]/80 sm:text-base">
              Catatan wilayah, kegiatan warga, potensi kebun, dan Taman Edukatif yang informasinya
              bisa langsung dibuka dari QR Code di lapangan.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-4">
            <Link
              href="/potensi/taman-edukatif"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#F7F4EE] transition-colors hover:text-earth-soft"
            >
              <span>Taman Edukatif</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <MagneticButton href="#pengenalan-dusun" variant="light">
              <span>Jelajahi Dusun</span>
              <ArrowDown className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
