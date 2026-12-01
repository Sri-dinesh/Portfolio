import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import "./globals.css";
// import { SiteBackground } from "@/components/site-background";
import { SignatureCursor } from "@/components/signature-cursor";
import GoogleAnalytics from "@/components/google-analytics";
import ScrollToTopButton from "@/components/scroll-to-top";
import { SITE_URL, GA_MEASUREMENT_ID } from "@/config/site";
import { getSiteConfig, getSocialLinks } from "@/lib/data/site-config";

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export async function generateMetadata(): Promise<Metadata> {
  const config = await getSiteConfig();

  const title = config?.title ?? "Portfolio";
  const description = config?.description ?? "";
  const ogImage = config?.ogImage ?? "/og-image.png";
  const twitter = config?.twitterHandle ?? undefined;
  const author = config?.authorName ?? undefined;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    authors: author ? [{ name: author }] : undefined,
    openGraph: {
      type: "website",
      locale: "en_US",
      url: SITE_URL,
      siteName: title,
      title,
      description,
      images: ogImage ? [{ url: ogImage, width: 1200, height: 630, alt: title }] : undefined,
    },
    twitter: twitter
      ? { card: "summary_large_image", site: twitter, creator: twitter }
      : undefined,
    icons: {
      icon: "/images/projects/cat.webp",
    },
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: SITE_URL,
    },
  };
}

/** Builds JSON-LD structured data from DB-backed config. */
async function buildJsonLd() {
  const [config, social] = await Promise.all([getSiteConfig(), getSocialLinks()]);

  // Escape so admin-authored text can never break out of the script tag.
  const esc = (s: string) =>
    s.replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");

  const sameAs = social
    .filter((l) => l.url.startsWith("https://"))
    .map((l) => l.url);

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: esc(config?.authorName ?? ""),
    url: `${SITE_URL}/`,
    image: config?.avatarUrl ?? undefined,
    email: config?.authorEmail ?? undefined,
    sameAs: sameAs.length > 0 ? sameAs : undefined,
    jobTitle: config?.heroTitle ?? undefined,
    address:
      config?.locationCity || config?.locationRegion || config?.locationCountry
        ? {
            "@type": "PostalAddress",
            addressLocality: config?.locationCity ?? undefined,
            addressRegion: config?.locationRegion ?? undefined,
            addressCountry: config?.locationCountry ?? undefined,
          }
        : undefined,
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: esc(config?.title ?? ""),
    url: `${SITE_URL}/`,
    description: esc(config?.description ?? ""),
    author: esc(config?.authorName ?? ""),
  };

  return { personJsonLd, websiteJsonLd };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { personJsonLd, websiteJsonLd } = await buildJsonLd();

  return (
    <html lang="en">
      <head>
        {/* Bing Webmaster Tools site verification — keep this tag in place. */}
        <meta name="msvalidate.01" content="3A3A9315A36DA2B2B9A5EF8F1C2F9D9C" />
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="LLM-friendly version"
        />
        {/* Google Analytics (gtag.js) & Google Search Console Ownership Verification */}
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_MEASUREMENT_ID}');
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd),
          }}
        />
      </head>
      <body className={`${geistMono.variable} font-mono antialiased`}>
        <div className="min-h-screen bg-obsidian text-alabaster selection:bg-charcoal-light selection:text-white pb-24 relative">
          <div
            className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
            aria-hidden="true">
            {/* Background animation disabled for now — re-enable by uncommenting:
            <SiteBackground /> */}
          </div>
          <GoogleAnalytics />
          <SignatureCursor />
          {children}
          <ScrollToTopButton />
        </div>
      </body>
    </html>
  );
}
