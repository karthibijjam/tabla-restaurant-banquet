import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

interface PageMetadataOptions {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  ogImage?: string;
}

export function createPageMetadata({
  title,
  description,
  path = "/",
  keywords = [],
  ogImage = "/og-image.jpg",
}: PageMetadataOptions): Metadata {
  const canonicalUrl = new URL(path, SITE_CONFIG.url).toString();
  const mergedKeywords = Array.from(
    new Set([...SITE_CONFIG.keywords, ...keywords])
  );

  return {
    title,
    description,
    keywords: mergedKeywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      title,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${SITE_CONFIG.name} — ${title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    other: {
      "geo.region": "IN-TG",
      "geo.placename": "Kukatpally, Hyderabad",
      "geo.position": `${SITE_CONFIG.geo.latitude};${SITE_CONFIG.geo.longitude}`,
      ICBM: `${SITE_CONFIG.geo.latitude}, ${SITE_CONFIG.geo.longitude}`,
    },
  };
}
