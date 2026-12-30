"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

interface AbstractBlobProps {
  variant?: "sage" | "earth" | "forest";
  className?: string;
  interactive?: boolean;
}

const blobPaths = {
  sage: {
    d1: "M121.6,-152.9C156.9,-128.8,184.5,-89.7,196.4,-45.7C208.3,-1.7,204.5,47.2,181.2,86.1C157.8,125,114.9,153.9,68.2,169.3C21.6,184.7,-28.9,186.6,-74.5,169.6C-120.1,152.6,-160.8,116.8,-178.9,71.4C-197.1,26,-192.6,-29,-169.1,-74.4C-145.6,-119.8,-103.2,-155.7,-58.1,-174.1C-13,-192.5,34.7,-193.3,80.1,-177.2C101.5,-169.6,108.5,-161.9,121.6,-152.9Z",
    d2: "M138.4,-166.7C177.2,-137.4,205.1,-90.5,209.6,-41.7C214.1,7.1,195.2,57.8,164.8,100.3C134.5,142.8,92.7,177.1,44.4,191.2C-3.9,205.3,-58.7,199.1,-103.7,173.3C-148.7,147.4,-184,101.9,-194.8,50.8C-205.7,-0.4,-192.1,-57.1,-161.3,-103.5C-130.5,-149.9,-82.5,-185.9,-31.4,-192.8C19.8,-199.6,74.1,-177.3,138.4,-166.7Z",
  },
  earth: {
    d1: "M114.3,-138.7C151.1,-113.6,185.9,-80.2,197.6,-38.8C209.3,2.5,197.9,51.9,170.5,91.1C143.1,130.3,99.7,159.4,50.8,175.9C1.8,192.4,-52.7,196.4,-97.4,175.8C-142.1,155.3,-177.1,110.2,-189.1,59.5C-201.1,8.8,-190.2,-47.5,-160.3,-89.3C-130.4,-131.2,-81.4,-158.6,-34.9,-164.9C11.6,-171.2,55.5,-156.4,114.3,-138.7Z",
    d2: "M129.1,-152.2C163.8,-122.4,185.7,-78.4,193.2,-32.2C200.7,14,193.8,62.4,167.8,100.8C141.8,139.2,96.7,167.5,48.1,179.9C-0.5,192.2,-52.7,188.6,-98.2,165.8C-143.7,143,-182.5,101,-192.2,52.3C-201.9,3.7,-182.6,-51.7,-149.4,-93.7C-116.2,-135.8,-69.2,-164.5,-20.1,-172.3C29,-180.1,79.9,-166.9,129.1,-152.2Z",
  },
  forest: {
    d1: "M104.7,-134.9C139.3,-104.8,173.4,-74.3,187.5,-35.3C201.6,3.7,195.8,51.2,171.3,88.6C146.9,126,103.8,153.3,57.1,167.9C10.5,182.5,-39.7,184.4,-84.1,166.3C-128.6,148.2,-167.3,110.1,-182.1,63.9C-196.9,17.7,-187.8,-36.6,-161.1,-80.3C-134.4,-124,-90.2,-157.1,-44.4,-166.9C1.4,-176.7,48.8,-163.2,104.7,-134.9Z",
    d2: "M119.8,-146.6C153.7,-115.6,178.4,-75.8,188.5,-32.1C198.6,11.6,194.1,59.1,169.3,97.2C144.4,135.3,99.2,163.9,50.8,175.6C2.4,187.4,-49.1,182.3,-94.5,159.4C-139.9,136.5,-179.2,95.9,-190.5,48.2C-201.8,0.5,-185.1,-54.3,-153.1,-96.8C-121.2,-139.2,-74,-169.3,-25.1,-176.1C23.8,-182.9,74.5,-166.4,119.8,-146.6Z",
  },
};

const variantFill = {
  sage: "var(--sage-soft)",
  earth: "var(--earth-soft)",
  forest: "var(--forest)",
};

export function AbstractBlob({
  variant = "sage",
  className = "",
  interactive = false,
}: AbstractBlobProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      const el = containerRef.current;
      const path = pathRef.current;
      if (!el || !path) return;

      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReducedMotion) return;

      // Floating & gentle rotation
      gsap.to(el, {
        y: "+=18",
        x: "+=10",
        rotation: 8,
        duration: 7.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Organic path morphing between two asymmetric curved shapes
      gsap.to(path, {
        attr: { d: blobPaths[variant].d2 },
        duration: 9,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      if (interactive && window.matchMedia("(pointer: fine)").matches) {
        const xTo = gsap.quickTo(el, "x", { duration: 0.9, ease: "power3.out" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.9, ease: "power3.out" });

        const onMouseMove = (e: MouseEvent) => {
          const rx = (e.clientX / window.innerWidth - 0.5) * 34;
          const ry = (e.clientY / window.innerHeight - 0.5) * 34;
          xTo(rx);
          yTo(ry);
        };

        window.addEventListener("mousemove", onMouseMove, { passive: true });
        return () => window.removeEventListener("mousemove", onMouseMove);
      }
    },
    { scope: containerRef, dependencies: [variant, interactive] }
  );

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <svg viewBox="-220 -220 440 440" className="h-full w-full overflow-visible">
        <path
          ref={pathRef}
          d={blobPaths[variant].d1}
          fill={variantFill[variant]}
        />
      </svg>
    </div>
  );
}
