"use client";

import { useEffect, useRef } from "react";
import { observeScrollReveal } from "@/lib/scrollReveal";

interface SplitHeadlineProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  triggerOnMount?: boolean;
}

export function SplitHeadline({
  text,
  as: Tag = "h2",
  className = "",
  triggerOnMount = false,
}: SplitHeadlineProps) {
  const containerRef = useRef<HTMLElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const container = containerRef.current;
    if (!container || container.closest("article, [data-stagger-item]")) return;

    const stopObserving = observeScrollReveal(container);
    if (triggerOnMount) container.dataset.scrollVisible = "true";
    return stopObserving;
  }, [text, triggerOnMount]);

  return (
    <Tag
      ref={containerRef as React.RefObject<never>}
      data-scroll-reveal="true"
      data-scroll-visible={triggerOnMount ? "true" : undefined}
      className={className}
      aria-label={text}
    >
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="mr-[0.26em] inline-block overflow-hidden pb-[0.06em] align-top last:mr-0"
          aria-hidden="true"
        >
          <span className="inline-block">{word}</span>
        </span>
      ))}
    </Tag>
  );
}
