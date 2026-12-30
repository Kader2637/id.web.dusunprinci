"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, ChevronDown, Menu, QrCode, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { potensiList } from "@/data/potensi";

gsap.registerPlugin(useGSAP);

const tamanSubLinks = [
  { label: "Ringkasan Taman Edukatif", href: "/potensi/taman-edukatif", code: "01" },
  { label: "Smart Irrigation System", href: "/potensi/taman-edukatif/smart-irrigation", code: "SIR-001" },
  { label: "Kotak Perangkat IoT", href: "/potensi/taman-edukatif/perangkat-iot", code: "IOT-001" },
  { label: "Tanaman Jeruk", href: "/potensi/taman-edukatif/tanaman-jeruk", code: "TAN-001" },
  { label: "Tanaman Mangga", href: "/potensi/taman-edukatif/tanaman-mangga", code: "TAN-002" },
  { label: "Tanaman Jambu", href: "/potensi/taman-edukatif/tanaman-jambu", code: "TAN-003" },
  { label: "Papan Informasi & Indeks QR", href: "/potensi/taman-edukatif/papan-informasi", code: "EDU-001" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [submenuOpen, setSubmenuOpen] = useState(false);
  const [mobilePotensiOpen, setMobilePotensiOpen] = useState(false);

  const navRef = useRef<HTMLElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isHeroTransparent = pathname === "/" && !scrolled && !menuOpen && !submenuOpen;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSubmenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleOpenSubmenu = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setSubmenuOpen(true);
  };

  const handleCloseSubmenu = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setSubmenuOpen(false);
    }, 150);
  };

  // Navbar subtle entrance
  useGSAP(
    () => {
      if (!navRef.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(
        navRef.current,
        { y: -14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, ease: "power3.out" }
      );
    },
    { scope: navRef }
  );

  // Desktop Sub-menu GSAP transition
  useGSAP(
    () => {
      const panel = dropdownRef.current;
      if (!panel) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      if (submenuOpen) {
        gsap.fromTo(
          panel,
          { opacity: 0, y: -10 },
          { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }
        );
      }
    },
    { scope: dropdownRef, dependencies: [submenuOpen] }
  );

  // Mobile Fullscreen GSAP Overlay
  useGSAP(
    () => {
      const overlay = overlayRef.current;
      if (!overlay) return;

      const items = overlay.querySelectorAll<HTMLElement>("[data-mobile-nav-item]");
      const footerEl = overlay.querySelector<HTMLElement>("[data-mobile-nav-footer]");
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (menuOpen) {
        gsap.set(overlay, { display: "flex" });
        if (prefersReducedMotion) {
          gsap.set(overlay, { opacity: 1, clipPath: "inset(0% 0% 0% 0%)" });
          gsap.set(items, { opacity: 1, y: 0 });
          if (footerEl) gsap.set(footerEl, { opacity: 1, y: 0 });
          return;
        }

        const tl = gsap.timeline();
        tl.fromTo(
          overlay,
          { opacity: 0, clipPath: "inset(0% 0% 100% 0%)" },
          { opacity: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 0.72, ease: "power3.inOut" }
        )
          .fromTo(
            items,
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.72, stagger: 0.09, ease: "power3.out" },
            "-=0.18"
          )
          .fromTo(
            footerEl,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.55, ease: "power2.out" },
            "-=0.2"
          );
      } else {
        if (prefersReducedMotion) {
          gsap.set(overlay, { display: "none" });
          return;
        }
        gsap.to(overlay, {
          opacity: 0,
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.28,
          ease: "power2.in",
          onComplete: () => {
            gsap.set(overlay, { display: "none" });
          },
        });
      }
    },
    { scope: overlayRef, dependencies: [menuOpen] }
  );

  const isActivePath = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const otherPotensi = potensiList.filter((item) => !item.isTamanEdukatif);

  return (
    <>
      <header
        ref={navRef}
        onMouseLeave={handleCloseSubmenu}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isHeroTransparent
            ? "bg-gradient-to-b from-[#0E1E14]/65 to-transparent text-[#F7F4EE]"
            : "border-b border-text-primary/10 bg-[#F7F4EE]/92 text-text-primary backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-[72px] sm:px-8">
          {/* Editorial Wordmark Logo */}
          <Link
            href="/"
            className="group inline-flex items-center gap-3 focus:outline-none"
            aria-label="Beranda Dusun Princi"
          >
            <svg
              viewBox="0 0 32 32"
              className={`h-7 w-7 transition-transform duration-300 group-hover:rotate-6 ${
                isHeroTransparent ? "text-earth-soft" : "text-forest"
              }`}
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6 19C6 10.5 12.5 5 24.5 5C25.5 14 21 24 12.5 26C8.5 27 6 23.5 6 19Z"
                fill="currentColor"
                fillOpacity="0.16"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path
                d="M11 24C13.5 18 17 13.5 23 9.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
            <div className="flex flex-col leading-none">
              <span className="font-display text-lg font-semibold tracking-tight sm:text-[1.15rem]">
                {siteConfig.namaDusun}
              </span>
              <span
                className={`mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.18em] ${
                  isHeroTransparent ? "text-[#F7F4EE]/70" : "text-text-muted"
                }`}
              >
                Profil & Taman Edukatif
              </span>
            </div>
          </Link>

          {/* Desktop Navigation — Clean Editorial Line */}
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Navigasi Utama">
            {siteConfig.navItems.map((item) => {
              const active = isActivePath(item.href);
              const isPotensi = item.href === "/potensi";

              if (isPotensi) {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={handleOpenSubmenu}
                  >
                    <Link
                      href={item.href}
                      data-active={active}
                      className={`nav-link-underline inline-flex items-center gap-1 py-2 text-[13.5px] font-medium tracking-wide transition-colors ${
                        active
                          ? isHeroTransparent
                            ? "text-earth-soft"
                            : "text-forest"
                          : isHeroTransparent
                          ? "text-[#F7F4EE]/88 hover:text-[#F7F4EE]"
                          : "text-text-primary/75 hover:text-forest"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          submenuOpen ? "rotate-180" : ""
                        }`}
                      />
                    </Link>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-active={active}
                  onMouseEnter={() => setSubmenuOpen(false)}
                  className={`nav-link-underline inline-flex items-center gap-1.5 py-2 text-[13.5px] font-medium tracking-wide transition-colors ${
                    active
                      ? isHeroTransparent
                        ? "text-earth-soft"
                        : "text-forest"
                      : isHeroTransparent
                      ? "text-[#F7F4EE]/88 hover:text-[#F7F4EE]"
                      : "text-text-primary/75 hover:text-forest"
                  }`}
                >
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Quick Action (Desktop) + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <Link
              href="/potensi/taman-edukatif"
              className={`hidden items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors lg:inline-flex ${
                isHeroTransparent
                  ? "border-[#F7F4EE]/30 text-[#F7F4EE] hover:border-earth-soft hover:bg-[#F7F4EE]/10"
                  : "border-forest/25 bg-forest text-[#F7F4EE] hover:bg-forest-deep"
              }`}
            >
              <QrCode className="h-3.5 w-3.5" />
              <span>Taman QR</span>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Tutup Menu" : "Buka Menu"}
              aria-expanded={menuOpen}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden ${
                isHeroTransparent
                  ? "border-[#F7F4EE]/30 bg-[#F7F4EE]/10 text-[#F7F4EE]"
                  : "border-text-primary/15 bg-bg-surface text-text-primary"
              }`}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Sub-Menu Mega-Drawer for Potensi Dusun */}
        {submenuOpen && (
          <div
            ref={dropdownRef}
            onMouseEnter={handleOpenSubmenu}
            onMouseLeave={handleCloseSubmenu}
            className="hidden border-t border-text-primary/10 bg-[#F7F4EE]/98 text-text-primary shadow-[0_24px_48px_-20px_rgba(20,40,28,0.22)] backdrop-blur-lg lg:block"
          >
            <div className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-8 py-8">
              {/* Spotlight Taman Edukatif */}
              <div className="col-span-5 border-r border-text-primary/10 pr-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-forest">
                  01 · Unggulan Taman Edukatif
                </p>
                <Link
                  href="/potensi/taman-edukatif"
                  className="group mt-3 flex items-center gap-4 rounded-2xl border border-text-primary/10 bg-bg-surface p-3 transition-colors hover:border-forest/40"
                >
                  <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl">
                    <Image
                      src="/images/taman-edukatif.jpg"
                      alt="Taman Edukatif Dusun Princi"
                      fill
                      sizes="100px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-lg font-medium text-text-primary group-hover:text-forest">
                      Taman Edukatif QR
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-text-muted">
                      Smart Irrigation, Kotak IoT, & koleksi tanaman buah terintegrasi QR Code.
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-text-muted group-hover:text-forest" />
                </Link>

                <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
                  {tamanSubLinks.slice(1).map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      className="group flex items-center justify-between rounded-lg px-2 py-1.5 text-xs text-text-muted transition-colors hover:bg-bg-secondary hover:text-forest"
                    >
                      <span className="truncate font-medium">{sub.label}</span>
                      <span className="ml-2 font-mono text-[10px] text-sage">{sub.code}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Other Potensi Categories */}
              <div className="col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted">
                      02–06 · Kategori Potensi Wilayah
                    </p>
                    <Link
                      href="/potensi"
                      className="inline-flex items-center gap-1 text-xs font-medium text-forest hover:underline underline-offset-4"
                    >
                      <span>Semua Potensi</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-3">
                    {otherPotensi.map((pot) => (
                      <Link
                        key={pot.id}
                        href={`/potensi/${pot.slug}`}
                        className="group flex items-start justify-between gap-3 rounded-xl border border-transparent p-3 transition-colors hover:border-text-primary/10 hover:bg-bg-surface"
                      >
                        <div>
                          <span className="font-mono text-[10px] text-sage">{pot.nomor}</span>
                          <p className="mt-0.5 font-display text-base font-medium text-text-primary group-hover:text-forest">
                            {pot.nama}
                          </p>
                          <p className="mt-0.5 line-clamp-1 text-xs text-text-muted">
                            {pot.kategori}
                          </p>
                        </div>
                        <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-text-muted opacity-0 transition-opacity group-hover:opacity-100" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Fullscreen Mobile Navigation Overlay */}
      <div
        ref={overlayRef}
        style={{ display: "none" }}
        className="fixed inset-0 z-40 flex-col justify-between overflow-y-auto bg-forest-deep px-6 pt-24 pb-8 text-[#F7F4EE] lg:hidden"
        role="dialog"
        aria-modal="true"
        aria-label="Menu Navigasi Mobile"
      >
        <nav className="flex flex-col gap-1" aria-label="Navigasi Mobile">
          {siteConfig.navItems.map((item) => {
            const active = isActivePath(item.href);
            const isPotensi = item.href === "/potensi";

            if (isPotensi) {
              return (
                <div
                  key={item.href}
                  data-mobile-nav-item
                  className="border-b border-[#F7F4EE]/12 py-3"
                >
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-baseline gap-4 ${
                        active ? "text-earth-soft" : "text-[#F7F4EE]/92"
                      }`}
                    >
                      <span className="font-mono text-xs text-[#F7F4EE]/45">{item.code}</span>
                      <span className="font-display text-2xl font-medium sm:text-3xl">
                        {item.label}
                      </span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => setMobilePotensiOpen((prev) => !prev)}
                      aria-label="Buka sub-menu potensi"
                      className="rounded-full border border-[#F7F4EE]/20 p-2 text-[#F7F4EE]/80"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          mobilePotensiOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>

                  {mobilePotensiOpen && (
                    <div className="mt-3 ml-8 grid grid-cols-1 gap-2 border-l border-[#F7F4EE]/18 pl-4">
                      {tamanSubLinks.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setMenuOpen(false)}
                          className="flex items-center justify-between py-1 text-sm text-[#F7F4EE]/80 hover:text-earth-soft"
                        >
                          <span>{sub.label}</span>
                          <span className="font-mono text-[10px] text-earth-soft/80">
                            {sub.code}
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                data-mobile-nav-item
                onClick={() => setMenuOpen(false)}
                className={`group flex items-baseline justify-between border-b border-[#F7F4EE]/12 py-3 transition-colors ${
                  active ? "text-earth-soft" : "text-[#F7F4EE]/92 hover:text-earth-soft"
                }`}
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs text-[#F7F4EE]/45">{item.code}</span>
                  <span className="font-display text-2xl font-medium tracking-tight sm:text-3xl">
                    {item.label}
                  </span>
                </div>
                <ArrowUpRight className="h-5 w-5 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
              </Link>
            );
          })}
        </nav>

        <div data-mobile-nav-footer className="mt-6 flex flex-col gap-2 border-t border-[#F7F4EE]/12 pt-5">
          <p className="font-mono text-xs text-earth-soft">{siteConfig.wilayahKode}</p>
          <p className="text-sm text-[#F7F4EE]/75">{siteConfig.identitasWilayah.alamatLengkap}</p>
        </div>
      </div>
    </>
  );
}
