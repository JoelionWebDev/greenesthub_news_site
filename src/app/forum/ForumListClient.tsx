'use client';

import { Suspense, useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import type { ForumTopic } from '@/lib/forum';

type CategoryCount = {
  name: string;
  emoji: string;
  count: number;
};

const CATEGORY_EMOJI: Record<string, string> = {
  'Crop Problems': '🌱',
  Livestock: '🐄',
  'Pests & Diseases': '🐛',
  'Market & Prices': '💰',
  'Farm Business': '📈',
  General: '💬',
};

function pageHref(params: { category?: string; q?: string }) {
  const query = new URLSearchParams();
  if (params.category) query.set('category', params.category);
  if (params.q) query.set('q', params.q);
  const s = query.toString();
  return s ? `/forum?${s}` : '/forum';
}

// Reads the URL query string and reports it up. It renders nothing and
// lives inside its own Suspense boundary, so the rest of this page can
// stay fully static: useSearchParams() must never be read while the
// page itself is prerendered. (Same pattern as BlogListClient.)
function SearchParamsReader({
  onParams,
}: {
  onParams: (p: { category: string; q: string }) => void;
}) {
  const params = useSearchParams();
  useEffect(() => {
    onParams({
      category: params.get('category') ?? '',
      q: params.get('q') ?? '',
    });
  }, [params, onParams]);
  return null;
}

// The forum topic list, rendered from the static page HTML and then
// filtered/searched in the browser. The full topic list arrives as
// props from the static server render, so filtering never touches
// the server.
export default function ForumListClient({
  topics,
  counts,
  categories,
}: {
  topics: Omit<ForumTopic, 'contentHtml'>[];
  counts: Record<string, number>;
  categories: CategoryCount[];
}) {
  const router = useRouter();
  const [filters, setFilters] = useState({ category: '', q: '' });
  const [draft, setDraft] = useState('');

  const applyParams = useCallback((p: { category: string; q: string }) => {
    setFilters(p);
    setDraft(p.q);
  }, []);

  const { category, q } = filters;

  const filtered = topics.filter((t) => {
    if (category && t.category !== category) return false;
    if (q) {
      const hay = `${t.title} ${t.body} ${t.author} ${t.location}`.toLowerCase();
      if (!hay.includes(q.toLowerCase())) return false;
    }
    return true;
  });

  function onSearch(e: React.FormEvent) {
    e.preventDefault();
    router.push(pageHref({ category, q: draft.trim() }));
  }

  return (
    <>
      <Suspense fallback={null}>
        <SearchParamsReader onParams={applyParams} />
      </Suspense>

      <form
        className="market-filters"
        role="search"
        aria-label="Search forum topics"
        onSubmit={onSearch}
      >
        <input
          type="search"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Search cassava, layers, armyworm…"
          aria-label="Search forum topics"
          className="market-search"
        />
        <button type="submit" className="btn btn-primary">
          Search
        </button>
      </form>

      <div className="blog-filters" role="navigation" aria-label="Filter topics by category">
        <Link href={pageHref({ q })} className={`filter-chip${!category ? ' active' : ''}`}>
          All topics ({topics.length})
        </Link>
        {categories.map((c) => (
          <Link
            key={c.name}
            href={pageHref({ category: c.name, q })}
            className={`filter-chip${category === c.name ? ' active' : ''}`}
          >
            {c.emoji} {c.name} ({c.count})
          </Link>
        ))}
      </div>

      <p className="market-count">
        {filtered.length} {filtered.length === 1 ? 'topic' : 'topics'}
        {category ? ` in ${category}` : ''}
        {q ? ` matching “${q}”` : ''}
      </p>

      {filtered.length === 0 ? (
        <p className="empty-state">
          No topics here yet.{' '}
          {category || q ? (
            <>
              Try another category or search — or{' '}
              <Link href="/forum" className="category-card-link">
                see all topics
              </Link>
              .
            </>
          ) : (
            <>
              Be the first to ask —{' '}
              <Link href="/forum/new" className="category-card-link">
                start a topic
              </Link>
              .
            </>
          )}
        </p>
      ) : (
        <div className="forum-list">
          {filtered.map((t) => {
            const n = counts[t.slug] ?? 0;
            return (
              <article key={t.slug} className="forum-card">
                <div className="forum-card-main">
                  <p className="forum-card-category">
                    {CATEGORY_EMOJI[t.category] ?? '💬'} {t.category}
                  </p>
                  <h2 className="forum-card-title">
                    <Link href={`/forum/${t.slug}`}>{t.title}</Link>
                  </h2>
                  <p className="forum-card-excerpt">
                    {t.body.length > 180 ? `${t.body.slice(0, 180).trim()}…` : t.body}
                  </p>
                  <p className="post-card-meta">
                    👤 {t.author} · 📍 {t.location} · {t.date}
                  </p>
                </div>
                <div className="forum-card-side">
                  <span className="forum-replies" aria-label={`${n} replies`}>
                    💬 {n} {n === 1 ? 'reply' : 'replies'}
                  </span>
                  <Link href={`/forum/${t.slug}`} className="btn btn-secondary">
                    Join the talk →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </>
  );
}
