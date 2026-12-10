import type { MetadataRoute } from "next";
import { CATEGORIES } from "@/lib/categories";
import { getAllPosts } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";

// Build-time date: the sitemap is cached, so every entry shares the
// date of the build instead of calling new Date() per request (which
// would force the sitemap to render per request and burn a function
// invocation on every fetch).
const BUILD_DATE = new Date();

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  const posts = getAllPosts();
  const staticPages = [
    '/about',
    '/contact',
    '/privacy',
    '/tools',
    '/tools/fertilizer-calculator',
    '/tools/planting-calendar',
    '/tools/profit-calculator',
    '/tools/feed-calculator',
    '/tools/unit-converter',
    '/tools/market-prices',
    '/tools/weather',
    '/marketplace',
    '/marketplace/sell',
    '/community',
    '/community/ask',
    '/forum',
    '/forum/new',
    '/stats',
    '/blog',
  ];
  return [
    {
      url: SITE_URL,
      lastModified: BUILD_DATE,
      changeFrequency: "daily",
      priority: 1,
    },
    ...staticPages.map((page) => ({
      url: `${SITE_URL}${page}`,
      lastModified: BUILD_DATE,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...CATEGORIES.map((c) => ({
      url: `${SITE_URL}/category/${c.slug}`,
      lastModified: BUILD_DATE,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...posts.map((p) => ({
      url: `${SITE_URL}/posts/${p.slug}`,
      lastModified: new Date(`${p.date}T00:00:00Z`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
