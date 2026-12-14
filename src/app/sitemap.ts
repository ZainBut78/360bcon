import type { MetadataRoute } from "next";
import { serviceSlugs } from "@/data/services";
import { industrySlugs } from "@/data/industries";
import { locationSlugs } from "@/data/locations";
import { getAllPosts } from "@/lib/mdx";
import { absoluteUrl } from "@/lib/utils";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: Array<{
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  }> = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/about/", priority: 0.8, changeFrequency: "monthly" },
    { path: "/services/", priority: 0.9, changeFrequency: "monthly" },
    { path: "/industries/", priority: 0.9, changeFrequency: "monthly" },
    { path: "/locations/", priority: 0.8, changeFrequency: "monthly" },
    { path: "/pricing/", priority: 0.9, changeFrequency: "monthly" },
    { path: "/portfolio/", priority: 0.6, changeFrequency: "monthly" },
    { path: "/blog/", priority: 0.8, changeFrequency: "weekly" },
    { path: "/contact/", priority: 0.8, changeFrequency: "yearly" },
    { path: "/careers/", priority: 0.5, changeFrequency: "monthly" },
    { path: "/faq/", priority: 0.6, changeFrequency: "monthly" },
    { path: "/privacy-policy/", priority: 0.3, changeFrequency: "yearly" },
    { path: "/terms/", priority: 0.3, changeFrequency: "yearly" },
    { path: "/cookie-policy/", priority: 0.3, changeFrequency: "yearly" },
  ];

  const serviceRoutes = serviceSlugs.map((slug) => ({
    path: `/services/${slug}/`,
    priority: 0.8,
    changeFrequency: "monthly" as const,
  }));

  const industryRoutes = industrySlugs.map((slug) => ({
    path: `/industries/${slug}/`,
    priority: 0.8,
    changeFrequency: "monthly" as const,
  }));

  const locationRoutes = locationSlugs.map((slug) => ({
    path: `/locations/${slug}/`,
    priority: 0.7,
    changeFrequency: "monthly" as const,
  }));

  const postRoutes = getAllPosts().map((post) => ({
    path: `/blog/${post.slug}/`,
    priority: 0.7,
    changeFrequency: "monthly" as const,
    lastModified: new Date(`${post.updated}T00:00:00Z`),
  }));

  return [
    ...staticRoutes.map((route) => ({
      url: absoluteUrl(route.path),
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...serviceRoutes.map((route) => ({
      url: absoluteUrl(route.path),
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...industryRoutes.map((route) => ({
      url: absoluteUrl(route.path),
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...locationRoutes.map((route) => ({
      url: absoluteUrl(route.path),
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...postRoutes.map((route) => ({
      url: absoluteUrl(route.path),
      lastModified: route.lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
  ];
}
