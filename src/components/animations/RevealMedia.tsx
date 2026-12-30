"use client";

import { useEffect, useRef } from "react";
import { observeScrollReveal } from "@/lib/scrollReveal";

interface RevealMediaProps {
  children: React.ReactNode;
  className?: string;
  triggerOnMount?: boolean;
}

export function RevealMedia({
  children,
  className = "",
  triggerOnMount = false,
}: RevealMediaProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper || wrapper.closest("article, [data-stagger-item]")) return;

    const stopObserving = observeScrollReveal(wrapper);
    if (triggerOnMount) wrapper.dataset.scrollVisible = "true";
    return stopObserving;
  }, [triggerOnMount]);

  return (
    <div
      ref={wrapperRef}
      data-scroll-reveal="true"
      data-scroll-visible={triggerOnMount ? "true" : undefined}
      className={`overflow-hidden ${className}`}
    >
      {children}
    </div>
  );
}
