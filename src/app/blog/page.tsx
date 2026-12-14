import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { BlogCard } from "@/components/ui/BlogCard";
import { Reveal } from "@/components/motion/Reveal";
import { CTABand } from "@/components/sections/CTABand";
import { getAllPosts, getCategories } from "@/lib/mdx";

export const metadata: Metadata = buildMetadata({
  title: "Insights on Websites, AI & Growth | 360 Business Consultants",
  description:
    "Practical guides on website costs, AI chatbots, local SEO, Google Ads and online ordering — written for business owners, not search engines.",
  path: "/blog/",
  image: "/og/blog.png",
  imageAlt: "Insights from 360 Business Consultants",
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Blog", href: "/blog/" },
];

export default function BlogPage() {
  const posts = getAllPosts();
  const categories = getCategories();
  const [featured, ...rest] = posts;

  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Practical thinking on websites, AI and growth."
        description="No listicles, no recycled definitions. These are the questions business owners actually ask us, answered with the detail they deserve."
        crumbs={crumbs}
      />

      <section className="bg-cream py-16 lg:py-20">
        <div className="container-x">
          <div className="mb-10 flex flex-wrap items-center gap-2 border-b border-sand pb-6">
            <span className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-muted">
              Topics
            </span>
            {categories.map((category) => (
              <span
                key={category}
                className="rounded-full border border-sand bg-white/50 px-3 py-1 text-[0.74rem] text-navy"
              >
                {category}
              </span>
            ))}
          </div>

          {posts.length === 0 ? (
            <p className="text-[0.95rem] text-muted">
              Articles are being prepared. Check back soon.
            </p>
          ) : (
            <>
              <Reveal>
                <BlogCard post={featured} priority />
              </Reveal>
              <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {rest.map((post, index) => (
                  <Reveal key={post.slug} delay={Math.min(index * 0.05, 0.2)}>
                    <BlogCard post={post} />
                  </Reveal>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <CTABand
        eyebrow="Need this applied to your business?"
        title="Reading is useful. A plan for your business is better."
        description="If an article raises a question specific to your situation, ask us directly. We will give you a straight answer."
      />

      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
