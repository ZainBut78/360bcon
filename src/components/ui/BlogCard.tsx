import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { PostMeta } from "@/lib/mdx";
import { formatDate } from "@/lib/utils";

export function BlogCard({
  post,
  priority = false,
  light = false,
}: {
  post: PostMeta;
  priority?: boolean;
  light?: boolean;
}) {
  return (
    <article
      className={
        light
          ? "group flex h-full flex-col overflow-hidden rounded-2xl border border-cream/15 bg-cream/[0.04]"
          : "group flex h-full flex-col overflow-hidden rounded-2xl border border-sand bg-white/55"
      }
    >
      <Link
        href={`/blog/${post.slug}/`}
        className="relative block aspect-[16/10] overflow-hidden"
        aria-label={`${post.category}: ${post.title}`}
      >
        <Image
          src={post.cover}
          alt={post.coverAlt ?? `Abstract cover graphic for ${post.title}`}
          width={1200}
          height={750}
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <span className="absolute left-4 top-4 rounded-full bg-navy/90 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-gold-soft backdrop-blur">
          {post.category}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div
          className={
            light
              ? "flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.12em] text-cream/70"
              : "flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.12em] text-muted"
          }
        >
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{post.readingTime} min read</span>
        </div>
        <h3 className="mt-3 font-serif text-[1.3rem] leading-snug tracking-[-0.02em]">
          <Link
            href={`/blog/${post.slug}/`}
            className={
              light
                ? "text-cream transition-colors hover:text-gold-soft"
                : "text-navy transition-colors hover:text-gold-dark"
            }
          >
            {post.title}
          </Link>
        </h3>
        <p
          className={
            light
              ? "mt-2 line-clamp-3 text-[0.88rem] leading-relaxed text-cream/60"
              : "mt-2 line-clamp-3 text-[0.88rem] leading-relaxed text-muted"
          }
        >
          {post.description}
        </p>
        <span
          className={
            light
              ? "mt-auto flex items-center gap-1.5 pt-5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-gold-soft"
              : "mt-auto flex items-center gap-1.5 pt-5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-gold-dark"
          }
        >
          Read article
          <ArrowUpRight
            size={14}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </div>
    </article>
  );
}
