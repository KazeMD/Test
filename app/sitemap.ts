import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://correysdetailing.com";
  const lastModified = new Date();

  const staticRoutes = [
    { url: baseUrl, priority: 1.0, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/services`, priority: 0.9, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/booking`, priority: 0.9, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/gallery`, priority: 0.8, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/about`, priority: 0.7, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/contact`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/membership`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/shop`, priority: 0.7, changeFrequency: "weekly" as const },
    // SEO landing pages
    { url: `${baseUrl}/auto-detailing`, priority: 0.9, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/ceramic-coating`, priority: 0.9, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/paint-correction`, priority: 0.9, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/mobile-detailing`, priority: 0.9, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/interior-detailing`, priority: 0.9, changeFrequency: "monthly" as const },
  ];

  return staticRoutes.map((route) => ({
    ...route,
    lastModified,
  }));
}
