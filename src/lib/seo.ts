import type { Metadata } from "next";
import { site } from "@/config/site";
import { absoluteUrl, assetUrl } from "@/lib/utils";

type BuildMetadataOptions = {
  /** Primary keyword-led title. The brand is appended unless already present. */
  title: string;
  description: string;
  /** Site-relative path such as "/services/seo-services/". */
  path: string;
  /** Site-relative OG image path, e.g. "/og/services.png". */
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  noindex?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
};

const BRAND = "360 Business Consultants";

export function buildMetadata({
  title,
  description,
  path,
  image = "/og/default.png",
  imageAlt = "360 Business Consultants — Your Business. Our Solutions. One Vision.",
  imageWidth = 1200,
  imageHeight = 630,
  noindex = false,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
}: BuildMetadataOptions): Metadata {
  const fullTitle = /360 Business Consultants|360BC/.test(title)
    ? title
    : `${title} | ${BRAND}`;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: {
      canonical: absoluteUrl(path),
    },
    openGraph: {
      type,
      url: absoluteUrl(path),
      siteName: site.name,
      title: fullTitle,
      description,
      locale: "en_GB",
      images: [
        {
          url: assetUrl(image),
          width: imageWidth,
          height: imageHeight,
          alt: imageAlt,
        },
      ],
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      ...(authors ? { authors } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [assetUrl(image)],
    },
    robots: noindex
      ? { index: false, follow: false, nocache: true }
      : { index: true, follow: true },
  };
}
