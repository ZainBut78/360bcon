import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type Crumb = { name: string; href: string };

export function Breadcrumbs({
  items,
  light = false,
}: {
  items: Crumb[];
  light?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb">
      <ol
        className={cn(
          "flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[0.72rem] uppercase tracking-[0.14em]",
          light ? "text-cream/60" : "text-muted",
        )}
      >
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-1.5">
              {last ? (
                <span
                  aria-current="page"
                  className={light ? "text-gold-soft" : "text-gold-dark"}
                >
                  {item.name}
                </span>
              ) : (
                <>
                  <Link
                    href={item.href}
                    className={cn(
                      "transition-colors",
                      light ? "hover:text-cream" : "hover:text-navy",
                    )}
                  >
                    {item.name}
                  </Link>
                  <ChevronRight size={12} aria-hidden="true" className="opacity-50" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
