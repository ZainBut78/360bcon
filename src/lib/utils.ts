import { site } from "@/config/site";

/** Ensure a site-relative path becomes a fully qualified URL with a trailing slash. */
export function absoluteUrl(path = "/"): string {
  const base = site.url.replace(/\/$/, "");
  if (!path || path === "/") return `${base}/`;
  if (/^https?:\/\//.test(path)) return path;
  const clean = path.split("#")[0].split("?")[0];
  const withSlash = clean.endsWith("/") ? clean : `${clean}/`;
  return `${base}${withSlash.startsWith("/") ? "" : "/"}${withSlash}`;
}

/** Absolute URL for assets (no forced trailing slash). */
export function assetUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${site.url.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
}

export function formatDate(iso: string): string {
  const date = new Date(`${iso}T00:00:00Z`);
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function cn(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(" ");
}
