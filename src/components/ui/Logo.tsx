import Link from "next/link";
import { cn } from "@/lib/utils";

type LogoProps = {
  light?: boolean;
  className?: string;
  href?: string;
};

export function Logo({ light = false, className, href = "/" }: LogoProps) {
  return (
    <Link
      href={href}
      className={cn("group inline-flex items-center gap-3", className)}
    >
      <svg
        width="44"
        height="44"
        viewBox="0 0 44 44"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="44" height="44" rx="22" fill={light ? "#FAF7F0" : "#0E2748"} />
        <ellipse
          cx="22"
          cy="22"
          rx="15"
          ry="6.5"
          stroke="#AD8959"
          strokeWidth="1.1"
          transform="rotate(-30 22 22)"
        />
        <ellipse
          cx="22"
          cy="22"
          rx="15"
          ry="6.5"
          stroke="#AD8959"
          strokeWidth="1.1"
          transform="rotate(30 22 22)"
          opacity="0.65"
        />
        <text
          x="22"
          y="26.5"
          textAnchor="middle"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontSize="12.5"
          fontWeight="700"
          letterSpacing="-0.5"
          fill={light ? "#0E2748" : "#FAF7F0"}
        >
          360
        </text>
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-serif text-[1.35rem] font-semibold tracking-tight",
            light ? "text-cream" : "text-navy",
          )}
        >
          360
        </span>
        <span
          className={cn(
            "mt-1 text-[0.57rem] font-semibold uppercase tracking-[0.2em]",
            light ? "text-cream/70" : "text-muted",
          )}
        >
          Business Consultants
        </span>
      </span>
    </Link>
  );
}
