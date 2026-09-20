import type { Metadata } from "next";
import { SITE_URL } from "./site";
import { getSiteConfig } from "@/lib/data/site-config";

const FALLBACK_TITLE = "Portfolio";
const FALLBACK_DESCRIPTION = "Personal portfolio";

export async function generateMetadata(
  title?: string,
  description?: string,
  path?: string,
): Promise<Metadata> {
  const config = await getSiteConfig();

  const siteTitle = config?.title ?? FALLBACK_TITLE;
  const siteDescription = config?.description ?? FALLBACK_DESCRIPTION;
  const ogImage = config?.ogImage ?? "/og-image.png";
  const twitter = config?.twitterHandle ?? undefined;

  const pageTitle = title ? `${title} | ${siteTitle}` : siteTitle;
  const pageDescription = description || siteDescription;
  const pageUrl = path ? `${SITE_URL}${path}` : SITE_URL;

  return {
    title: pageTitle,
    description: pageDescription,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: pageUrl,
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: siteTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [ogImage],
      creator: twitter,
    },
  };
}
