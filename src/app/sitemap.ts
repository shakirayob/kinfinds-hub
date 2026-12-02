import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: "https://kinfinds.com", lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: "https://kinfinds.com/about", lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: "https://kinfinds.com/privacy", lastModified: now, changeFrequency: "monthly", priority: 0.4 },
  ];
}
