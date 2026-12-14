export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  industry: string;
  summary: string;
  services: string[];
  image: string;
  href?: string;
};

/**
 * Portfolio data.
 *
 * Add real case studies here when they are ready. Do not invent client names,
 * projects, testimonials or results — only publish work you have permission to
 * show, with figures you can verify.
 *
 * Example entry (copy, uncomment and replace with real details):
 *
 * {
 *   slug: "client-project-name",
 *   title: "A short, descriptive project title",
 *   client: "Client name",
 *   industry: "Industry name",
 *   summary: "One or two sentences describing the brief, what was built and the outcome.",
 *   services: ["Website Development", "SEO"],
 *   image: "/images/portfolio/client-project-name.webp",
 *   href: "/portfolio/client-project-name/" // optional external or internal link
 * }
 */
export const caseStudies: CaseStudy[] = [];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((item) => item.slug === slug);
}
