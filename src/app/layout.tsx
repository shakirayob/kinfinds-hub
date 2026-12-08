import type { Metadata } from "next";
import hubData from "@/data/hub.json";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://kinfinds.com"),
  title: `${hubData.brandName} — Calm Your Home, One Corner at a Time`,
  description: hubData.tagline,
  alternates: {
    canonical: "https://kinfinds.com/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: hubData.brandName,
    url: "https://kinfinds.com/",
    title: `${hubData.brandName} — Calm Your Home, One Corner at a Time`,
    description: hubData.tagline,
  },
  twitter: {
    card: "summary_large_image",
    title: `${hubData.brandName} — Calm Your Home, One Corner at a Time`,
    description: hubData.tagline,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: hubData.brandName,
    url: "https://kinfinds.com",
    description: hubData.tagline,
    publisher: {
      "@type": "Organization",
      name: hubData.brandName,
      url: "https://kinfinds.com",
    },
  };

  const directoryListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "KinFinds Curated Home & Lifestyle Directories",
    numberOfItems: hubData.directories.length,
    itemListElement: hubData.directories.map((d, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: `${d.brandName} — ${d.category}`,
      url: d.url,
    })),
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,600..800;1,9..144,600..700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body className="bg-[#FAF6F0] text-[#1F1A17] antialiased min-h-screen selection:bg-[#FCE5D8] selection:text-[#8F2D19]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(directoryListJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
