import type { Metadata } from "next";
import hubData from "@/data/hub.json";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://kinfinds.com"),
  title: `${hubData.brandName} — Curated Home, Pet & Kitchen Directories`,
  description: hubData.tagline,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: hubData.brandName,
    url: "https://kinfinds.com",
    description: hubData.tagline,
  };

  return (
    <html lang="en">
      <body className="bg-[#faf8f5] text-stone-900 antialiased min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
