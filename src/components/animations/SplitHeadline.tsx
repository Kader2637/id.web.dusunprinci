"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface SplitHeadlineProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  triggerOnMount?: boolean;
  delay?: number;
  stagger?: number;
}

export function SplitHeadline({
  text,
  as: Tag = "h2",
  className = "",
  triggerOnMount = false,
  delay = 0.08,
  stagger = 0.045,
}: SplitHeadlineProps) {
  const containerRef = useRef<HTMLElement>(null);
  const words = text.split(" ");

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const targets = container.querySelectorAll<HTMLElement>("[data-word-inner]");
      if (!targets.length) return;

      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReducedMotion) {
        gsap.set(targets, { yPercent: 0, opacity: 1, filter: "blur(0px)" });
        return;
      }

      const animConfig: gsap.TweenVars = {
        yPercent: 0,
        opacity: 1,
        filter: "blur(0px)",
        duration: 1.05,
        stagger,
        delay,
        ease: "power3.out",
      };

      if (!triggerOnMount) {
        animConfig.scrollTrigger = {
          trigger: container,
          start: "top 86%",
          once: true,
        };
      }

      gsap.fromTo(
        targets,
        { yPercent: 108, opacity: 0, filter: "blur(6px)" },
        animConfig
      );
    },
    { scope: containerRef, dependencies: [text, triggerOnMount, delay, stagger] }
  );

  return (
    <Tag
      ref={containerRef as React.RefObject<never>}
      className={className}
      aria-label={text}
    >
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden align-top pb-[0.06em] mr-[0.26em] last:mr-0"
          aria-hidden="true"
        >
          <span data-word-inner className="inline-block will-change-transform">
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}
