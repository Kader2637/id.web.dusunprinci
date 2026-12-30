import Link from "next/link";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "outline" | "light";
  type?: "button" | "submit";
}

export function MagneticButton({
  children,
  href,
  onClick,
  className = "",
  variant = "primary",
  type = "button",
}: MagneticButtonProps) {
  const baseStyles =
    "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3.5 text-sm font-medium tracking-wide transition-colors duration-300";

  const variantStyles = {
    primary: "bg-forest text-[#F7F4EE] hover:bg-forest-deep",
    outline:
      "border border-text-primary/25 bg-transparent text-text-primary hover:border-forest hover:bg-forest hover:text-[#F7F4EE]",
    light: "bg-[#F7F4EE] text-forest-deep hover:bg-earth-soft",
  }[variant];

  return (
    <span className="inline-block transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]">
      {href ? (
        <Link href={href} className={`${baseStyles} ${variantStyles} ${className}`}>
          {children}
        </Link>
      ) : (
        <button type={type} onClick={onClick} className={`${baseStyles} ${variantStyles} ${className}`}>
          {children}
        </button>
      )}
    </span>
  );
}
