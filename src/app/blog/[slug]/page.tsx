import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Clock, Tag } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import { buildMetadata } from "@/lib/seo";
import { blogPostingSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { BlogCard } from "@/components/ui/BlogCard";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { CTABand } from "@/components/sections/CTABand";
import { getAllPosts, getPost, getPostSlugs } from "@/lib/mdx";
import { formatDate } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}/`,
    image: post.cover,
    imageAlt: post.coverAlt ?? post.title,
    imageWidth: 1200,
    imageHeight: 750,
    type: "article",
    publishedTime: `${post.date}T00:00:00Z`,
    modifiedTime: `${post.updated}T00:00:00Z`,
    authors: [post.author],
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const allPosts = getAllPosts();
  const related = allPosts.filter((item) => item.slug !== post.slug).slice(0, 3);
  const faqs = post.faqs ?? [];

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog/" },
    { name: post.title, href: `/blog/${post.slug}/` },
  ];

  return (
    <>
      <article>
        <header className="bg-navy pb-14 pt-10 text-cream sm:pb-16 sm:pt-12 lg:pb-20">
          <div className="container-x">
            <Breadcrumbs items={crumbs} light />
            <div className="mt-8 grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-9">
                <p className="eyebrow text-gold-soft">{post.category}</p>
                <h1 className="display-page mt-5 max-w-4xl text-cream">{post.title}</h1>
                <p className="mt-5 max-w-2xl text-[1rem] leading-relaxed text-cream/65">
                  {post.description}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.72rem] uppercase tracking-[0.12em] text-cream/70">
                  <span className="flex items-center gap-1.5">
                    <CalendarDays size={13} aria-hidden="true" />
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={13} aria-hidden="true" />
                    {post.readingTime} min read
                  </span>
                  <span>By {post.author}</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="relative aspect-[16/9] w-full overflow-hidden bg-navy-700 sm:aspect-[2/1]">
          <Image
            src={post.cover}
            alt={post.coverAlt ?? post.title}
            width={1200}
            height={750}
            priority
            sizes="100vw"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="bg-cream py-14 lg:py-20">
          <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-8">
              <div className="article">
                <MDXRemote source={post.content} />
              </div>

              {post.tags.length > 0 ? (
                <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-sand pt-6">
                  <Tag size={14} className="text-gold-dark" aria-hidden="true" />
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-sand bg-white/50 px-3 py-1 text-[0.72rem] text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              ) : null}

              <div className="mt-8">
                <Link
                  href="/blog/"
                  className="inline-flex items-center gap-2 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-gold-dark transition-colors hover:text-navy"
                >
                  <ArrowLeft size={14} aria-hidden="true" />
                  All articles
                </Link>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <div className="rounded-2xl border border-sand bg-cream-deep p-6">
                  <p className="eyebrow text-gold-dark">Talk it through</p>
                  <p className="mt-4 font-serif text-[1.3rem] leading-snug text-navy">
                    Have a specific version of this problem?
                  </p>
                  <p className="mt-2 text-[0.86rem] leading-relaxed text-muted">
                    Send a short message with your situation and we will reply with
                    a practical next step — no obligation.
                  </p>
                  <Link
                    href="/contact/"
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-[0.8rem] font-medium text-cream transition-colors hover:bg-gold hover:text-white"
                  >
                    Talk to our team
                  </Link>
                </div>

                <div className="mt-5 rounded-2xl border border-sand bg-cream p-6">
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                    Published
                  </p>
                  <p className="mt-2 text-[0.86rem] text-muted">
                    {formatDate(post.date)}
                    {post.updated !== post.date
                      ? ` · Updated ${formatDate(post.updated)}`
                      : ""}
                  </p>
                  <p className="mt-1 text-[0.86rem] text-muted">
                    Written by {post.author}
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>

        {faqs.length > 0 ? (
          <section className="bg-cream-deep py-16 lg:py-20">
            <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-4">
                <p className="eyebrow text-gold-dark">FAQs</p>
                <h2 className="mt-5 font-serif text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.1] tracking-[-0.03em] text-navy">
                  Common questions on this topic.
                </h2>
              </div>
              <div className="lg:col-span-8">
                <FAQAccordion faqs={faqs} />
              </div>
            </div>
          </section>
        ) : null}
      </article>

      {related.length > 0 ? (
        <section className="bg-cream py-16 lg:py-20">
          <div className="container-x">
            <h2 className="font-serif text-[clamp(1.8rem,3vw,2.6rem)] tracking-[-0.03em] text-navy">
              Keep reading
            </h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {related.map((item) => (
                <BlogCard key={item.slug} post={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CTABand
        eyebrow="Ready to act on this?"
        title="Turn the idea into something that works for your business."
        description="Tell us what you are trying to achieve and we will suggest the most sensible place to start."
      />

      <JsonLd
        data={blogPostingSchema({
          title: post.title,
          description: post.description,
          path: `/blog/${post.slug}/`,
          datePublished: `${post.date}T00:00:00Z`,
          dateModified: `${post.updated}T00:00:00Z`,
          author: post.author,
          image: post.cover,
          category: post.category,
          tags: post.tags,
        })}
      />
      <JsonLd data={breadcrumbSchema(crumbs)} />
      {faqs.length > 0 ? <JsonLd data={faqSchema(faqs)} /> : null}
    </>
  );
}
