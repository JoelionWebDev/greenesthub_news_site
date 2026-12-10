'use client';

import { useState } from 'react';
import Link from 'next/link';
import { STATS_RANGES, type SiteStats, type StatsRange } from '@/lib/stats';

/**
 * Visit statistics, rendered from a build-time snapshot. The range
 * tabs are client-side state: while tracking is not switched on they
 * only change the label (every range shows the same empty state —
 * there is no data for any period yet). Once tracking is live the
 * snapshot covers the last 24 hours as of the last site build; other
 * ranges say so plainly instead of inventing numbers.
 */
export default function StatsClient({ stats }: { stats: SiteStats }) {
  const [range, setRange] = useState<StatsRange>('24h');
  const label = STATS_RANGES.find((r) => r.slug === range)?.label ?? 'Last 24 hours';

  return (
    <>
      <div className="blog-filters" role="navigation" aria-label="Filter visits by period">
        {STATS_RANGES.map((r) => (
          <button
            key={r.slug}
            type="button"
            onClick={() => setRange(r.slug)}
            className={`filter-chip${range === r.slug ? ' active' : ''}`}
          >
            {r.label}
          </button>
        ))}
      </div>

      {!stats || !stats.configured ? (
        <div className="stats-empty">
          <p className="stats-total">
            <strong>0</strong> visits
          </p>
          <p>
            <strong>Tracking has not started yet — no visit data exists.</strong>{' '}
            Visit counting begins only once Supabase is connected and the{' '}
            <code>page_visits</code> table from <code>supabase/schema.sql</code>{' '}
            has been run (see <code>supabase/README.md</code>). There is no
            old visit data anywhere to show, so these numbers are real zeros,
            not estimates — and they will start counting from the day
            tracking is switched on.
          </p>
          <p>
            Once tracking is live, this page will show the total visits and
            the most visited pages for each period above.
          </p>
        </div>
      ) : range !== '24h' ? (
        <div className="stats-empty">
          <p className="stats-total">
            <strong>{stats.total.toLocaleString()}</strong> visits · Last 24 hours
          </p>
          <p>
            This is a static snapshot taken when the site was last built — it
            covers the last 24 hours only. The {label.toLowerCase()} view is
            not available in this snapshot yet.
          </p>
        </div>
      ) : (
        <>
          <p className="stats-total">
            <strong>{stats.total.toLocaleString()}</strong>{' '}
            {stats.total === 1 ? 'visit' : 'visits'} · {label}
          </p>
          {stats.countingSince ? (
            <p className="market-count">
              Counting since {stats.countingSince} — the day visit tracking was
              switched on. Visits before that day were never recorded.
            </p>
          ) : (
            <p className="market-count">
              No visits recorded yet in this period.
            </p>
          )}

          {stats.pages.length === 0 ? (
            <p className="empty-state">
              No page views recorded in this period yet. Come back after
              people have visited the site.
            </p>
          ) : (
            <table className="stats-table">
              <thead>
                <tr>
                  <th>Page</th>
                  <th>Visits</th>
                  <th>Share</th>
                </tr>
              </thead>
              <tbody>
                {stats.pages.map((p) => (
                  <tr key={p.path}>
                    <td>
                      <Link href={p.path} className="category-card-link">
                        {p.path}
                      </Link>
                    </td>
                    <td>{p.visits.toLocaleString()}</td>
                    <td>
                      {stats.total > 0
                        ? `${Math.round((p.visits / stats.total) * 100)}%`
                        : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </>
      )}
    </>
  );
}
