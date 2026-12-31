import type { MetadataRoute } from "next";

// Динамический robots.txt — разрешает индексацию всех страниц.
// Dynamic robots.txt — allows indexing of all pages.
export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://your-domain.com";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
