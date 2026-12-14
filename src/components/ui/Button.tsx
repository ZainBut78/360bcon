import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "navy" | "outline" | "light" | "ghost";
type Size = "sm" | "md" | "lg";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  arrow?: boolean;
  ariaLabel?: string;
};

const variants: Record<Variant, string> = {
  primary:
    "bg-gold-dark text-white hover:bg-navy border border-gold-dark hover:border-navy",
  navy: "bg-navy text-cream hover:bg-navy-700 border border-navy",
  outline:
    "bg-transparent text-navy border border-navy/30 hover:border-navy hover:bg-navy hover:text-cream",
  light:
    "bg-cream text-navy border border-cream hover:bg-gold-dark hover:border-gold-dark hover:text-white",
  ghost:
    "bg-transparent text-cream border border-cream/30 hover:border-gold hover:text-gold",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-[0.8rem]",
  md: "px-6 py-3 text-[0.86rem]",
  lg: "px-7 py-3.5 text-[0.92rem]",
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  arrow = false,
  ariaLabel,
}: ButtonProps) {
  const classes = cn(
    "group inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide transition-colors duration-300",
    variants[variant],
    sizes[size],
    className,
  );

  const content = (
    <>
      <span>{children}</span>
      {arrow ? (
        <ArrowUpRight
          size={16}
          strokeWidth={1.8}
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      ) : null}
    </>
  );

  if (href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} aria-label={ariaLabel} prefetch={false}>
      {content}
    </Link>
  );
}
