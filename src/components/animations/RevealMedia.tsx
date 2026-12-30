"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface RevealMediaProps {
  children: React.ReactNode;
  className?: string;
  parallax?: boolean;
  triggerOnMount?: boolean;
  delay?: number;
  revealDuration?: number;
  scaleOnScroll?: boolean;
}

export function RevealMedia({
  children,
  className = "",
  parallax = false,
  triggerOnMount = false,
  delay = 0.1,
  revealDuration = 1.35,
  scaleOnScroll = false,
}: RevealMediaProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const wrapper = wrapperRef.current;
      const inner = innerRef.current;
      if (!wrapper || !inner) return;

      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReducedMotion) {
        gsap.set(wrapper, { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 });
        gsap.set(inner, { scale: 1, yPercent: 0 });
        return;
      }

      gsap.set(wrapper, { clipPath: "inset(14% 0% 10% 0%)", opacity: 0.2 });
      gsap.set(inner, { scale: scaleOnScroll ? 0.82 : 1.09 });

      if (scaleOnScroll) {
        gsap.to(inner, {
          scale: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: wrapper,
            start: "top 92%",
            end: "top 58%",
            scrub: 1.15,
          },
        });
      }

      const revealVars: gsap.TweenVars = {
        clipPath: "inset(0% 0% 0% 0%)",
        opacity: 1,
        duration: revealDuration,
        delay,
        ease: "power3.out",
      };

      const scaleVars: gsap.TweenVars = {
        scale: 1,
        duration: 1.5,
        delay,
        ease: "power3.out",
      };

      if (!triggerOnMount) {
        revealVars.scrollTrigger = {
          trigger: wrapper,
          start: "top 86%",
          once: true,
        };
        scaleVars.scrollTrigger = {
          trigger: wrapper,
          start: "top 86%",
          once: true,
        };
      }

      gsap.to(wrapper, revealVars);
      if (!scaleOnScroll) {
        gsap.to(inner, scaleVars);
      }

      if (parallax) {
        gsap.fromTo(
          inner,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: wrapper,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    },
    {
      scope: wrapperRef,
      dependencies: [parallax, triggerOnMount, delay, revealDuration, scaleOnScroll],
    }
  );

  return (
    <div ref={wrapperRef} className={`overflow-hidden ${className}`}>
      <div ref={innerRef} className="h-full w-full will-change-transform">
        {children}
      </div>
    </div>
  );
}
