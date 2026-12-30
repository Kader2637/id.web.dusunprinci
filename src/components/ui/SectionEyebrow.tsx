interface SectionEyebrowProps {
  code?: string;
  label: string;
  light?: boolean;
}

export function SectionEyebrow({ code, label, light = false }: SectionEyebrowProps) {
  return (
    <div className="inline-flex items-center gap-3">
      <svg
        viewBox="0 0 28 24"
        className={`h-4 w-5 shrink-0 ${light ? "text-earth-soft" : "text-forest"}`}
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M5 18C1 11 5 3 14 2C22 1 26 7 24 14C22 20 12 23 5 18Z" opacity="0.28" />
        <path d="M8 16C6 10 10 5 17 5C22 5 24 10 21 15C18 19 11 20 8 16Z" />
      </svg>
      <span
        className={`font-mono text-xs uppercase tracking-[0.18em] ${
          light ? "text-[#F7F4EE]/80" : "text-text-muted"
        }`}
      >
        {code ? `${code} — ` : ""}
        {label}
      </span>
    </div>
  );
}
