import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Accepted for API compatibility; rendering is intentionally animation-free. */
  delay?: number;
  y?: number;
};

/**
 * Static wrapper used where scroll reveals used to live.
 *
 * Scroll-driven animations were removed because they kept below-the-fold
 * content transparent until it entered the viewport (which hurts contrast and
 * paint work). Content now renders immediately and remains fully visible.
 */
export function Reveal({ children, className }: RevealProps) {
  return <div className={cn(className)}>{children}</div>;
}

export function RevealText({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return <span className={cn(className)}>{children}</span>;
}
