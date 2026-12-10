'use client';

import { Suspense, useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  PRODUCE_CATEGORIES,
  produceCategoryName,
  type ProduceListing,
} from '@/lib/marketplace/types';
import ListingCard from '@/components/marketplace/ListingCard';
import StatePicker from '@/components/marketplace/StatePicker';

const PAGE_SIZE = 12;

function pageHref(params: { category?: string; state?: string; q?: string; page?: number }) {
  const query = new URLSearchParams();
  if (params.category) query.set('category', params.category);
  if (params.state) query.set('state', params.state);
  if (params.q) query.set('q', params.q);
  if (params.page && params.page > 1) query.set('page', String(params.page));
  const s = query.toString();
  return s ? `/marketplace?${s}` : '/marketplace';
}

// Reads the URL query string and reports it up. It renders nothing and
// lives inside its own Suspense boundary, so the rest of this page can
// stay fully static: useSearchParams() must never be read while the
// page itself is prerendered. (Same pattern as BlogListClient.)
function SearchParamsReader({
  onParams,
}: {
  onParams: (p: { category: string; state: string; q: string; page: number }) => void;
}) {
  const params = useSearchParams();
  useEffect(() => {
    onParams({
      category: params.get('category') ?? '',
      state: params.get('state') ?? '',
      q: params.get('q') ?? '',
      page: Math.max(1, parseInt(params.get('page') ?? '1', 10) || 1),
    });
  }, [params, onParams]);
  return null;
}

// The marketplace listing, rendered from the static page HTML and then
// filtered/searched/paginated in the browser. The full listing set
// arrives as props from the static server render, so browsing never
// touches the server.
export default function MarketplaceListClient({
  listings,
  counts,
}: {
  listings: ProduceListing[];
  counts: Record<string, number>;
}) {
  const router = useRouter();
  const [filters, setFilters] = useState({ category: '', state: '', q: '', page: 1 });
  const [draft, setDraft] = useState('');

  const applyParams = useCallback(
    (p: { category: string; state: string; q: string; page: number }) => {
      setFilters(p);
      setDraft(p.q);
    },
    [],
  );

  const { category, state, q, page: requestedPage } = filters;

  // Mirror the server's demo-mode filtering (see getListings): category
  // and search narrow the set; a chosen state sorts its produce first
  // ("near you") instead of hiding the rest.
  let filtered = listings;
  if (category) filtered = filtered.filter((l) => l.category === category);
  if (q) {
    const needle = q.toLowerCase();
    filtered = filtered.filter(
      (l) =>
        l.title.toLowerCase().includes(needle) ||
        (l.description ?? '').toLowerCase().includes(needle) ||
        l.city.toLowerCase().includes(needle) ||
        l.state.toLowerCase().includes(needle),
    );
  }
  if (state) {
    const near = filtered.filter((l) => l.state === state);
    const rest = filtered.filter((l) => l.state !== state);
    filtered = [...near, ...rest];
  }

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(requestedPage, totalPages);
  const pageListings = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // The state picker changes the filter without a navigation; keep the
  // URL in step (replaceState) so the filtered view stays shareable.
  // The picker itself also remembers the choice in localStorage.
  function setStateFilter(next: string) {
    setFilters((f) => ({ ...f, state: next, page: 1 }));
    const params = new URLSearchParams(window.location.search);
    if (next) params.set('state', next);
    else params.delete('state');
    params.delete('page');
    const s = params.toString();
    window.history.replaceState(null, '', s ? `/marketplace?${s}` : '/marketplace');
  }

  function onSearch(e: React.FormEvent) {
    e.preventDefault();
    router.push(pageHref({ category, state, q: draft.trim() }));
  }

  return (
    <>
      <Suspense fallback={null}>
        <SearchParamsReader onParams={applyParams} />
      </Suspense>

      {state && (
        <p className="near-you-banner">
          📍 Showing produce from <strong>{state}</strong> first — nearest you.
        </p>
      )}

      <form
        className="market-filters"
        role="search"
        aria-label="Search and filter produce"
        onSubmit={onSearch}
      >
        <input
          type="search"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Search rice, yam, tomatoes…"
          aria-label="Search produce"
          className="market-search"
        />
        <button type="submit" className="btn btn-primary">
          Search
        </button>
        <StatePicker value={state} onChange={setStateFilter} />
      </form>

      <div className="blog-filters" role="navigation" aria-label="Filter produce by category">
        <Link
          href={pageHref({ state, q })}
          className={`filter-chip${!category ? ' active' : ''}`}
        >
          All ({total})
        </Link>
        {PRODUCE_CATEGORIES.map((c) => (
          <Link
            key={c.slug}
            href={pageHref({ category: c.slug, state, q })}
            className={`filter-chip${category === c.slug ? ' active' : ''}`}
          >
            {c.emoji} {c.name} ({counts[c.slug] ?? 0})
          </Link>
        ))}
      </div>

      <p className="market-count">
        {total} {total === 1 ? 'listing' : 'listings'}
        {category ? ` in ${produceCategoryName(category)}` : ''}
        {state ? ` · ${state} first` : ''}
        {q ? ` · matching “${q}”` : ''}
      </p>

      {pageListings.length === 0 ? (
        <p className="empty-state">
          No produce here yet.{' '}
          {category || state || q ? (
            <>
              Try another category or state — or{' '}
              <Link href="/marketplace" className="category-card-link">
                see everything
              </Link>
              .
            </>
          ) : (
            <>
              Be the first farmer to list —{' '}
              <Link href="/marketplace/sell" className="category-card-link">
                sell your produce
              </Link>
              .
            </>
          )}
        </p>
      ) : (
        <div className="listing-grid">
          {pageListings.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <nav className="pagination" aria-label="Marketplace pages">
          {page > 1 && (
            <Link
              className="btn btn-primary"
              href={pageHref({ category, state, q, page: page - 1 })}
            >
              ← Newer
            </Link>
          )}
          <span className="page-info">
            Page {page} of {totalPages}
          </span>
          {page < totalPages && (
            <Link
              className="btn btn-primary"
              href={pageHref({ category, state, q, page: page + 1 })}
            >
              Older →
            </Link>
          )}
        </nav>
      )}
    </>
  );
}
