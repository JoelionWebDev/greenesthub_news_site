import type { Metadata } from 'next';
import { getAllPosts } from '@/lib/posts';
import { CATEGORIES } from '@/lib/categories';
import { SITE_URL } from '@/lib/site';
import BlogListClient from './BlogListClient';

const PER_PAGE = 30;

// Static metadata for /blog. The old per-variant titles, descriptions and
// self-canonicals (one per ?category= / ?page= combination) needed
// searchParams, which forced the whole page to render per request — the
// main source of this site's Netlify function burn. Variants now share
// this one canonical; the category pages (/category/[slug], all static)
// carry the per-category SEO weight, and the client list updates the
// document title per filter.
export const metadata: Metadata = {
  title: 'All Blogs',
  description:
    'Every article on Greennest Hub — farming, crops, livestock, animals and more, newest first. Learn, use free farmer tools and check market prices.',
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    type: 'website',
    siteName: 'Greennest Hub',
    url: `${SITE_URL}/blog`,
    title: 'All Blogs',
    description:
      'Every article on Greennest Hub — farming, crops, livestock, animals and more, newest first. Learn, use free farmer tools and check market prices.',
    images: [{ url: '/images/hero-farm.jpg', width: 1920, height: 1280, alt: 'Greennest Hub' }],
  },
};

export default function AllBlogsPage() {
  const allPosts = getAllPosts();
  const counts = CATEGORIES.map((c) => ({
    slug: c.slug,
    name: c.name,
    emoji: c.emoji,
    count: allPosts.filter((p) => p.category === c.slug).length,
  }));

  return (
    <BlogListClient
      initialPosts={allPosts.slice(0, PER_PAGE)}
      totalCount={allPosts.length}
      categories={counts}
      perPage={PER_PAGE}
    />
  );
}

// Static lock (Cache Components): this route must stay fully static.
export const ensureStatic = 'navigation';
