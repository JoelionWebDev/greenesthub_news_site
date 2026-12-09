'use client';

import { Suspense, useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { getCategoryName } from '@/lib/categories';
import PostCard from '@/components/PostCard';
import type { PostMeta } from '@/lib/posts';

type CategoryCount = {
  slug: string;
  name: string;
  emoji: string;
  count: number;
};

function pageHref(category: string, page: number) {
  const params = new URLSearchParams();
  if (category) params.set('category', category);
  if (page > 1) params.set('page', String(page));
  const query = params.toString();
  return query ? `/blog?${query}` : '/blog';
}

// Reads the URL query string and reports it up. It renders nothing and
// lives inside its own Suspense boundary, so the rest of this page can
// stay fully static: useSearchParams() must never be read while the
// page itself is prerendered. (Next 16 docs: with cacheComponents the
// boundary is client-side rendered only when the rest is prerendered.)
function SearchParamsReader({ onParams }: { onParams: (p: { page: number; category: string }) => void }) {
  const params = useSearchParams();
  useEffect(() => {
    onParams({
      page: Math.max(1, parseInt(params.get('page') ?? '1', 10) || 1),
      category: params.get('category') ?? '',
    });
  }, [params, onParams]);
  return null;
}

// The /blog listing, rendered from the static page-1 HTML and then
// filtered/paginated in the browser. The full post index lives in the
// static file /blog-posts.json (built by scripts/build-blog-index.js);
// it is fetched once and cached, so filtering never touches the server.
export default function BlogListClient({
  initialPosts,
  totalCount,
  categories,
  perPage,
}: {
  initialPosts: PostMeta[];
  totalCount: number;
  categories: CategoryCount[];
  perPage: number;
}) {
  const [filters, setFilters] = useState({ page: 1, category: '' });
  const [index, setIndex] = useState<PostMeta[] | null>(null);
  const [indexFailed, setIndexFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch('/blog-posts.json')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((data) => {
        if (!cancelled) setIndex(data);
      })
      .catch(() => {
        if (!cancelled) setIndexFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const applyParams = useCallback((p: { page: number; category: string }) => {
    setFilters(p);
  }, []);

  // Until the full index loads, the only honest view is the static
  // page 1. Filters take effect the moment the index arrives.
  const active = index || indexFailed ? filters : { page: 1, category: '' };
  const { page: requestedPage, category } = active;
  const source = index || initialPosts;

  const posts = category ? source.filter((p) => p.category === category) : source;
  const total = index ? posts.length : category ? posts.length : totalCount;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const page = Math.min(requestedPage, totalPages);
  const pagePosts = posts.slice((page - 1) * perPage, page * perPage);

  // Keep the tab title in step with the filter, as the old per-variant
  // server metadata used to. (The static metadata is /blog's own.)
  useEffect(() => {
    document.title = category
      ? `${getCategoryName(category)}${page > 1 ? ` — Page ${page}` : ''} | Greennest Hub`
      : page > 1
        ? `All Blogs — Page ${page} | Greennest Hub`
        : 'All Blogs | Greennest Hub';
  }, [category, page]);

  return (
    <div className="wrap">
      <Suspense fallback={null}>
        <SearchParamsReader onParams={applyParams} />
      </Suspense>

      <section className="section" aria-labelledby="all-blogs-heading">
        <div className="section-head">
          <h1 id="all-blogs-heading">All blogs 📖</h1>
          <p>
            {total} {total === 1 ? 'article' : 'articles'}
            {category ? ` in ${getCategoryName(category)}` : ' — farming, animals and everything in between'}
            , newest first.
          </p>
        </div>

        <div className="blog-filters" role="navigation" aria-label="Filter blogs by section">
          <Link href="/blog" className={`filter-chip${!category ? ' active' : ''}`}>
            All ({totalCount})
          </Link>
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={pageHref(c.slug, 1)}
              className={`filter-chip${category === c.slug ? ' active' : ''}`}
            >
              {c.emoji} {c.name} ({c.count})
            </Link>
          ))}
        </div>

        {indexFailed && (
          <p className="empty-state">
            Filters are temporarily unavailable — showing the latest articles.
          </p>
        )}

        {pagePosts.length === 0 ? (
          <p className="empty-state">No articles in this section yet — check back soon!</p>
        ) : (
          <div className="post-grid">
            {pagePosts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <nav className="pagination" aria-label="Blog pages">
            {page > 1 && (
              <Link className="btn btn-primary" href={pageHref(category, page - 1)}>
                ← Newer
              </Link>
            )}
            <span className="page-info">
              Page {page} of {totalPages}
            </span>
            {page < totalPages && (
              <Link className="btn btn-primary" href={pageHref(category, page + 1)}>
                Older →
              </Link>
            )}
          </nav>
        )}
      </section>
    </div>
  );
}
