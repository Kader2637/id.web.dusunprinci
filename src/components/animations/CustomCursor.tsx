"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || prefersReducedMotion) return;

    setEnabled(true);
    const cursor = cursorRef.current;
    if (!cursor) return;

    const xTo = gsap.quickTo(cursor, "x", { duration: 0.25, ease: "power3.out" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.25, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      gsap.to(cursor, { opacity: 1, duration: 0.2 });
      xTo(e.clientX);
      yTo(e.clientY);

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(target?.closest("a, button, [role='button'], [data-cursor='expand']"));
      gsap.to(cursor, {
        scale: isInteractive ? 2.1 : 1,
        borderColor: isInteractive ? "rgba(31, 61, 43, 0.75)" : "rgba(31, 61, 43, 0.35)",
        backgroundColor: isInteractive ? "rgba(110, 139, 116, 0.14)" : "transparent",
        duration: 0.25,
      });
    };

    const onLeave = () => {
      gsap.to(cursor, { opacity: 0, duration: 0.2 });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[90] h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-[44%_56%_48%_52%/52%_44%_56%_48%] border border-forest/40 opacity-0 mix-blend-multiply transition-none hidden lg:block"
    />
  );
}
