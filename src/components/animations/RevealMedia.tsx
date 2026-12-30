"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface RevealMediaProps {
  children: React.ReactNode;
  className?: string;
  triggerOnMount?: boolean;
  delay?: number;
  revealDuration?: number;
}

export function RevealMedia({
  children,
  className = "",
  triggerOnMount = false,
  delay = 0.1,
  revealDuration = 1.35,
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
        gsap.set(wrapper, { opacity: 1, y: 0 });
        gsap.set(inner, { scale: 1 });
        return;
      }

      const animation = gsap.timeline({ paused: true, delay });
      animation.fromTo(
        wrapper,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: revealDuration,
          ease: "power3.out",
        },
        0
      );
      animation.fromTo(
        inner,
        { scale: 1.05 },
        {
          scale: 1,
          duration: revealDuration,
          ease: "power3.out",
        },
        0
      );

      if (triggerOnMount) animation.play();

      ScrollTrigger.create({
        trigger: wrapper,
        start: "top 86%",
        onEnter: () => {
          if (!triggerOnMount || !animation.isActive()) animation.restart();
        },
        onEnterBack: () => animation.restart(),
        onLeaveBack: () => animation.pause(0),
      });
    },
    {
      scope: wrapperRef,
      dependencies: [triggerOnMount, delay, revealDuration],
    }
  );

  return (
    <div ref={wrapperRef} className={`overflow-hidden ${className}`}>
      <div ref={innerRef} className="h-full w-full">
        {children}
      </div>
    </div>
  );
}
