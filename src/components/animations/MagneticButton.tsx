"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "outline" | "light";
  type?: "button" | "submit";
  strength?: number;
}

export function MagneticButton({
  children,
  href,
  onClick,
  className = "",
  variant = "primary",
  type = "button",
  strength = 0.28,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (!window.matchMedia("(pointer: fine)").matches) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });

      const onMove = (e: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
        xTo(dx);
        yTo(dy);
      };

      const onLeave = () => {
        xTo(0);
        yTo(0);
      };

      el.addEventListener("mousemove", onMove);
      el.addEventListener("mouseleave", onLeave);

      return () => {
        el.removeEventListener("mousemove", onMove);
        el.removeEventListener("mouseleave", onLeave);
      };
    },
    { scope: ref, dependencies: [strength] }
  );

  const baseStyles =
    "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3.5 text-sm font-medium tracking-wide transition-colors duration-300";

  const variantStyles = {
    primary: "bg-forest text-[#F7F4EE] hover:bg-forest-deep",
    outline:
      "border border-text-primary/25 bg-transparent text-text-primary hover:border-forest hover:bg-forest hover:text-[#F7F4EE]",
    light: "bg-[#F7F4EE] text-forest-deep hover:bg-earth-soft",
  }[variant];

  const innerContent = (
    <>
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  );

  return (
    <div ref={ref} className="inline-block will-change-transform">
      {href ? (
        <Link href={href} className={`${baseStyles} ${variantStyles} ${className}`}>
          {innerContent}
        </Link>
      ) : (
        <button type={type} onClick={onClick} className={`${baseStyles} ${variantStyles} ${className}`}>
          {innerContent}
        </button>
      )}
    </div>
  );
}
