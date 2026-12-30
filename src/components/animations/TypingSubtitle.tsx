"use client";

import { useEffect, useRef, useState } from "react";

interface TypingSubtitleProps {
  phrases: string[];
  className?: string;
}

export function TypingSubtitle({ phrases, className = "" }: TypingSubtitleProps) {
  const subtitleRef = useRef<HTMLSpanElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const subtitle = subtitleRef.current;
    if (!subtitle) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry?.isIntersecting ?? false);
    });

    observer.observe(subtitle);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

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
      }, 62);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => {
        setDeleting(true);
      }, 2600);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length - 1));
      }, 36);
    } else {
      setDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, phraseIndex, phrases, isVisible]);

  return (
    <span
      ref={subtitleRef}
      className={`relative isolate inline-flex h-10 w-[22rem] max-w-[55vw] items-center gap-2.5 overflow-hidden rounded-full border border-[#F7F4EE]/20 bg-[#102118]/55 px-3.5 font-mono text-[10px] tracking-[0.1em] text-[#F7F4EE]/90 shadow-[0_10px_28px_rgba(0,0,0,0.16)] backdrop-blur-md sm:text-xs ${className}`}
    >
      <span
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-[#F7F4EE]/[0.08] via-transparent to-[#E9DCC7]/[0.1]"
        aria-hidden="true"
      />
      <span
        className="relative z-10 h-1.5 w-1.5 shrink-0 rounded-full bg-earth-soft shadow-[0_0_10px_rgba(233,220,199,0.8)]"
        aria-hidden="true"
      />
      <span className="relative z-10 min-w-0 flex-1 truncate">{displayed}</span>
      <span
        className="hero-typing-caret relative z-10 ml-0.5 inline-block h-3.5 w-[2px] shrink-0 rounded-full bg-earth-soft"
        aria-hidden="true"
      />
    </span>
  );
}
