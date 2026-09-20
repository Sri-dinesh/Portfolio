import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import "./globals.css";
import { ParticlesOcean } from "@/components/particles-ocean";
import { SignatureCursor } from "@/components/signature-cursor";
import GoogleAnalytics from "@/components/google-analytics";
import ScrollToTopButton from "@/components/scroll-to-top";

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sridinesh-portfolio.vercel.app"),
  title: "S Sridinesh | Full-Stack Developer | React, Node.js, TypeScript",
  description:
    "S Sridinesh is a full-stack developer in Hyderabad specializing in React, Node.js, and TypeScript. Explore projects, skills, and experience.",
  keywords:
    "S Sridinesh, full-stack developer, React developer, Node.js developer, TypeScript developer, web developer Hyderabad, software engineer portfolio",
  authors: [{ name: "S Sridinesh" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sridinesh-portfolio.vercel.app",
    siteName: "S Sridinesh Portfolio",
    title: "S Sridinesh | Full-Stack Developer",
    description:
      "S Sridinesh is a full-stack developer in Hyderabad specializing in React, Node.js, and TypeScript.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "S Sridinesh Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@srixdevv",
    creator: "@srixdevv",
  },
  icons: {
    icon: "/images/projects/cat.webp",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://sridinesh-portfolio.vercel.app",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "S Sridinesh",
    url: "https://sridinesh-portfolio.vercel.app/",
    image: "https://avatars.githubusercontent.com/u/101187384?v=4",
    sameAs: [
      "https://github.com/Sri-dinesh",
      "https://linkedin.com/in/sridinesh07",
      "https://x.com/srixdevv",
    ],
    jobTitle: "Full-Stack Developer",
    hasOccupation: {
      "@type": "Occupation",
      name: "Full-Stack Developer",
      occupationLocation: {
        "@type": "City",
        name: "Hyderabad",
      },
    },
    worksFor: {
      "@type": "Organization",
      name: "Happenix",
    },
    alumniOf: [
      {
        "@type": "EducationalOrganization",
        name: "Vardhaman College of Engineering",
      },
      {
        "@type": "EducationalOrganization",
        name: "T.R.R. College of Technology",
      },
    ],
    knowsAbout: [
      "Full-Stack Development",
      "React",
      "Next.js",
      "Node.js",
      "TypeScript",
      "AI Integration",
      "UI/UX Design",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      addressCountry: "IN",
    },
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "S Sridinesh Portfolio",
    url: "https://sridinesh-portfolio.vercel.app/",
    description:
      "Personal portfolio of S Sridinesh, a Full-Stack Developer and UI/UX Designer.",
    author: "S Sridinesh",
  };

  return (
    <html lang="en">
      <head>
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="LLM-friendly version"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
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
            <ParticlesOcean />
            <div className="absolute inset-0 bg-[radial-gradient(#a1a1a6_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.03]" />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-80" />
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
