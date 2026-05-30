import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/dashboard/", "/employee/", "/portal/"],
    },
    sitemap: "https://correysdetailing.com/sitemap.xml",
  };
}
