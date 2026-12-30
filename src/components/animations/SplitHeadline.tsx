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
        gsap.set(targets, { yPercent: 0, opacity: 1 });
        return;
      }

      const animation = gsap.fromTo(
        targets,
        { yPercent: 108, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.05,
          stagger,
          delay,
          ease: "power3.out",
          paused: true,
        }
      );

      if (triggerOnMount) animation.play();

      ScrollTrigger.create({
        trigger: container,
        start: "top 86%",
        onEnter: () => {
          if (!triggerOnMount || !animation.isActive()) animation.restart();
        },
        onEnterBack: () => animation.restart(),
        onLeaveBack: () => animation.pause(0),
      });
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
          <span data-word-inner className="inline-block">
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}
