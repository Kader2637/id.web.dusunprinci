"use client";

import { useEffect, useState } from "react";

interface TypingSubtitleProps {
  phrases: string[];
  className?: string;
}

export function TypingSubtitle({ phrases, className = "" }: TypingSubtitleProps) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setDisplayed(phrases[0] ?? "");
      return;
    }

    const current = phrases[phraseIndex] ?? "";
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length + 1));
      }, 42);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => {
        setDeleting(true);
      }, 2400);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length - 1));
      }, 24);
    } else {
      setDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, phraseIndex, phrases]);

  return (
    <span className={`inline-flex items-center font-mono text-xs sm:text-sm tracking-wider ${className}`}>
      <span>{displayed}</span>
      <span className="ml-1 inline-block h-3.5 w-[2px] animate-pulse bg-earth" aria-hidden="true" />
    </span>
  );
}
