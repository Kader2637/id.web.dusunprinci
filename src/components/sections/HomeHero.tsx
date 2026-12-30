"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { AbstractBlob } from "@/components/animations/AbstractBlobs";
import { TypingSubtitle } from "@/components/animations/TypingSubtitle";
import { MagneticButton } from "@/components/animations/MagneticButton";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function HomeHero() {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const hero = heroRef.current;
      if (!hero) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const bg = hero.querySelector("[data-hero-bg]");
      const bgImg = hero.querySelector("[data-hero-img]");
      const fades = hero.querySelectorAll("[data-hero-fade]");
      const titleLines = hero.querySelectorAll("[data-hero-title-line]");

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (bg) {
        tl.fromTo(
          bg,
          { scale: 1.08, clipPath: "inset(3% 2% 3% 2% round 24px)" },
          {
            scale: 1,
            clipPath: "inset(0% 0% 0% 0% round 0px)",
            duration: 1.8,
            ease: "power2.inOut",
          }
        );
      }

      if (titleLines.length) {
        tl.fromTo(
          titleLines,
          { yPercent: 110, opacity: 0, filter: "blur(6px)" },
          {
            yPercent: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 1.1,
            stagger: 0.14,
            ease: "power3.out",
          },
          "-=1.2"
        );
      }

      if (fades.length) {
        tl.fromTo(
          fades,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.12,
            ease: "power2.out",
          },
          "-=1"
        );
      }

      // Subtle full-screen scroll parallax on hero photo
      if (bgImg) {
        gsap.to(bgImg, {
          yPercent: 14,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      className="relative flex h-[100svh] min-h-[660px] w-full flex-col justify-between overflow-hidden bg-forest-deep text-[#F7F4EE] pt-22 pb-8 sm:pt-28 sm:pb-12"
    >
      {/* Fullscreen Photographic Canvas */}
      <div data-hero-bg className="absolute inset-0 z-0 overflow-hidden will-change-transform">
        <div data-hero-img className="relative h-[112%] w-full -top-[4%] will-change-transform">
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

      {/* Subtle Organic Abstract Shape */}
      <AbstractBlob
        variant="sage"
        interactive
        className="absolute -right-28 top-12 z-0 h-80 w-80 opacity-[0.06] mix-blend-screen sm:h-[440px] sm:w-[440px]"
      />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
        <div
          data-hero-smoke
          className="home-hero-mist home-hero-mist--left absolute -left-[12%] top-[24%] h-36 w-[65%] rounded-[50%] opacity-[0.1] blur-3xl mix-blend-screen"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(255,244,220,0.38) 0%, rgba(255,244,220,0.12) 48%, transparent 72%)",
          }}
        />
        <div
          data-hero-smoke
          className="home-hero-mist home-hero-mist--center absolute left-[18%] top-[38%] h-44 w-[72%] rounded-[50%] opacity-[0.1] blur-3xl mix-blend-screen"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(255,244,220,0.32) 0%, rgba(255,244,220,0.10) 52%, transparent 74%)",
          }}
        />
        <div
          data-hero-smoke
          className="home-hero-mist home-hero-mist--right absolute -right-[18%] top-[18%] h-32 w-[58%] rounded-[50%] opacity-[0.1] blur-3xl mix-blend-screen"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(255,244,220,0.28) 0%, rgba(255,244,220,0.09) 50%, transparent 72%)",
          }}
        />
      </div>

      {/* Minimal Top Territory Tag */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div data-hero-fade className="flex items-center justify-between text-xs text-[#F7F4EE]/75">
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
          data-hero-fade
          className="mb-4 flex items-center gap-3 font-mono text-[10px] tracking-[0.18em] text-earth-soft sm:mb-5 sm:text-xs"
        >
          <span aria-hidden="true" className="h-px w-8 bg-earth-soft/80" />
          <span>CATATAN WILAYAH &amp; RUANG BELAJAR</span>
        </div>

        <h1
          aria-label="Dusun Princi, dari Pekarangan ke Ruang Belajar."
          className="max-w-6xl font-display text-[clamp(2.5rem,4.9vw,4.6rem)] font-medium leading-[1.04] tracking-[-0.045em] text-[#F7F4EE]"
        >
          <span className="block overflow-hidden pb-[0.06em]">
            <span data-hero-title-line className="inline-block will-change-transform">
              Dusun Princi, dari
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.06em]">
            <span data-hero-title-line className="inline-block will-change-transform">
              <span className="italic text-earth-soft">Pekarangan</span> ke Ruang Belajar.
            </span>
          </span>
        </h1>

        <div
          data-hero-fade
          className="mt-6 grid grid-cols-1 gap-5 border-t border-[#F7F4EE]/20 pt-5 sm:mt-7 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-8 sm:pt-6"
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
