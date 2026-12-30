"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { observeScrollReveal } from "@/lib/scrollReveal";

gsap.registerPlugin(useGSAP);

export function PageTransitionWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const contentRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const content = contentRef.current;
      const curtain = curtainRef.current;
      if (!content || !curtain) return;

      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReducedMotion) {
        gsap.set(curtain, { scaleY: 0 });
        gsap.set(content, { opacity: 1, y: 0 });
        return;
      }

      gsap.set(curtain, { scaleY: 1, transformOrigin: "top center" });
      gsap.set(content, { opacity: 0, y: 10 });

      gsap
        .timeline()
        .to(curtain, { scaleY: 0, duration: 0.42, ease: "power2.inOut" })
        .to(content, { opacity: 1, y: 0, duration: 0.38, ease: "power2.out" }, "-=0.2");
    },
    { scope: contentRef, dependencies: [pathname] }
  );

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    const sectionTargets = Array.from(
      content.querySelectorAll<HTMLElement>(
        "main section:not(.home-hero) > div.mx-auto, main section.mx-auto > div"
      )
    ).filter((target) => {
      if (target.closest("article")) return false;
      return !target.querySelector(
        "article, [data-animate-stagger], [data-galeri-card], [data-scroll-reveal]"
      );
    });

    const articleTargets = Array.from(content.querySelectorAll<HTMLElement>("main article")).filter(
      (target) =>
        !target.closest("[data-stagger-item]") &&
        !target.parentElement?.closest("article")
    );

    const staggerTargets = Array.from(content.querySelectorAll<HTMLElement>("[data-stagger-item]"));
    const targets = [...new Set([...sectionTargets, ...articleTargets, ...staggerTargets])];
    const cleanups = targets.map(observeScrollReveal);

    return () => cleanups.forEach((cleanup) => cleanup());
  }, [pathname]);

  return (
    <div className="relative min-h-screen">
      <div
        ref={curtainRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[70] origin-top scale-y-0 bg-forest-deep"
      />
      <div ref={contentRef}>{children}</div>
    </div>
  );
}
