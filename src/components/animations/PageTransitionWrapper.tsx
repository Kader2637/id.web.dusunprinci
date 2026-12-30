"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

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
      gsap.set(content, { opacity: 0, y: 14 });

      const tl = gsap.timeline();
      tl.to(curtain, {
        scaleY: 0,
        duration: 0.78,
        ease: "power3.inOut",
      }).to(
        content,
        { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" },
        "-=0.42"
      );

      const staggerItems = content.querySelectorAll<HTMLElement>("[data-animate-stagger]");
      if (staggerItems.length) {
        staggerItems.forEach((group) => {
          const childrenEls = group.querySelectorAll<HTMLElement>("[data-stagger-item]");
          if (!childrenEls.length) return;
          gsap.fromTo(
            childrenEls,
            { opacity: 0, y: 22 },
            {
              opacity: 1,
              y: 0,
              duration: 1,
              stagger: 0.11,
              ease: "power3.out",
              scrollTrigger: {
                trigger: group,
                start: "top 88%",
                toggleActions: "play none restart reset",
              },
            }
          );
        });
      }

      const sectionTargets = Array.from(
        content.querySelectorAll<HTMLElement>("main section:not(.home-hero) > div.mx-auto")
      ).filter(
        (target) =>
          !target.closest("article") && !target.querySelector("article, [data-animate-stagger]")
      );
      const articleTargets = Array.from(content.querySelectorAll<HTMLElement>("main article")).filter(
        (target) => !target.closest("[data-stagger-item]") && !target.parentElement?.closest("article")
      );

      [...sectionTargets, ...articleTargets].forEach((target) => {
        gsap.fromTo(
          target,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: target,
              start: "top 88%",
              toggleActions: "play none restart reset",
            },
          }
        );
      });
    },
    { scope: contentRef, dependencies: [pathname] }
  );

  return (
    <div className="relative min-h-screen">
      <div
        ref={curtainRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[70] bg-forest-deep origin-top scale-y-0"
      />
      <div ref={contentRef}>{children}</div>
    </div>
  );
}
