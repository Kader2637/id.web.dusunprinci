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
import { SplitHeadline } from "@/components/animations/SplitHeadline";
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
      const smoke = hero.querySelectorAll("[data-hero-smoke]");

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

        gsap.to(bgImg, {
          scale: 1.018,
          xPercent: -0.35,
          duration: 16,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      smoke.forEach((layer, index) => {
        gsap.fromTo(
          layer,
          {
            x: index % 2 === 0 ? -12 : 10,
            y: index * 3,
            opacity: 0.018,
            scale: 0.94,
          },
          {
            x: index % 2 === 0 ? 24 : -20,
            y: -10 - index * 4,
            opacity: index === 1 ? 0.045 : 0.032,
            scale: 1.08,
            duration: 18 + index * 4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          }
        );
      });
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
            className="object-cover object-center"
          />
        </div>
        {/* Clean editorial scrim: luminous sky & hills in upper half, deep readability at bottom-left */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1C13]/92 via-[#122419]/35 to-[#0D1C13]/38" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D1C13]/72 via-transparent to-transparent" />
        <div
          data-hero-smoke
          aria-hidden="true"
          className="pointer-events-none absolute -left-[12%] top-[24%] h-36 w-[65%] rounded-[50%] opacity-[0.018] blur-3xl mix-blend-screen will-change-transform"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(247,244,238,0.34) 0%, rgba(247,244,238,0.10) 48%, transparent 72%)",
          }}
        />
        <div
          data-hero-smoke
          aria-hidden="true"
          className="pointer-events-none absolute left-[18%] top-[38%] h-44 w-[72%] rounded-[50%] opacity-[0.018] blur-3xl mix-blend-screen will-change-transform"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(247,244,238,0.28) 0%, rgba(247,244,238,0.08) 52%, transparent 74%)",
          }}
        />
        <div
          data-hero-smoke
          aria-hidden="true"
          className="pointer-events-none absolute -right-[18%] top-[18%] h-32 w-[58%] rounded-[50%] opacity-[0.018] blur-3xl mix-blend-screen will-change-transform"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(247,244,238,0.24) 0%, rgba(247,244,238,0.07) 50%, transparent 72%)",
          }}
        />
      </div>

      {/* Subtle Organic Abstract Shape */}
      <AbstractBlob
        variant="sage"
        interactive
        className="absolute -right-28 top-12 z-0 h-80 w-80 opacity-16 mix-blend-screen sm:h-[440px] sm:w-[440px]"
      />

      {/* Minimal Top Territory Tag */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div data-hero-fade className="flex items-center justify-between text-xs text-[#F7F4EE]/75">
          <span className="font-mono tracking-[0.16em] uppercase">
            00 / {siteConfig.namaDusun}
          </span>
          <TypingSubtitle
            phrases={[
              "taman edukatif & smart irrigation",
              "pekarangan, kebun, dan umkm warga",
              "informasi tanaman berbasis qr code",
            ]}
            className="hidden text-earth-soft/90 !tracking-normal sm:inline-flex"
          />
        </div>
      </div>

      {/* Bottom-Anchored Sculptural Editorial Composition */}
      <div className="relative z-10 mx-auto mt-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="max-w-4xl">
          <SplitHeadline
            as="h1"
            triggerOnMount
            delay={0.18}
            stagger={0.045}
            text="Dusun Princi, dari Pekarangan ke Ruang Belajar."
            className="font-display text-[2.75rem] font-medium leading-[0.98] tracking-[-0.025em] text-[#F7F4EE] sm:text-6xl md:text-7xl lg:text-[5.25rem]"
          />
        </div>

        {/* Hairline Bottom Studio Index */}
        <div
          data-hero-fade
          className="mt-8 grid grid-cols-1 gap-6 border-t border-[#F7F4EE]/20 pt-6 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#F7F4EE]/82 sm:text-base">
              Catatan wilayah, kegiatan warga, potensi kebun, dan Taman Edukatif yang informasinya
              bisa langsung dibuka dari QR Code di lapangan.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 lg:col-span-4 lg:justify-center">
            <Link
              href="/potensi/taman-edukatif"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#F7F4EE] hover:text-earth-soft transition-colors"
            >
              <span>Taman Edukatif</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/potensi/taman-edukatif/smart-irrigation"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#F7F4EE]/80 hover:text-earth-soft transition-colors"
            >
              <span>Smart Irrigation</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/profil-dusun"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#F7F4EE]/80 hover:text-earth-soft transition-colors"
            >
              <span>Profil Dusun</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="flex items-center justify-between gap-4 lg:col-span-3 lg:justify-end">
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
