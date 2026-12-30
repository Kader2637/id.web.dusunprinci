"use client";

import { useEffect, useRef, useState } from "react";
import { observeInViewport } from "@/lib/scrollReveal";

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  className?: string;
}

export function AnimatedCounter({ target, suffix = "", className = "" }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(target);
      return;
    }

    let frame = 0;
    let stopObserving = () => {};
    let previousValue = -1;
    let startedAt = 0;
    const animate = (now: number) => {
      const progress = Math.min((now - startedAt) / 700, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const nextValue = Math.round(target * easedProgress);

      if (nextValue !== previousValue) {
        previousValue = nextValue;
        setValue(nextValue);
      }

      if (progress < 1) frame = requestAnimationFrame(animate);
    };

    stopObserving = observeInViewport(element, (isVisible) => {
      if (!isVisible || frame) return;
      stopObserving();
      startedAt = performance.now();
      frame = requestAnimationFrame(animate);
    });

    return () => {
      stopObserving();
      cancelAnimationFrame(frame);
    };
  }, [target]);

  return (
    <span ref={ref} className={className}>
      {value.toLocaleString("id-ID")}
      {suffix ? ` ${suffix}` : ""}
    </span>
  );
}
