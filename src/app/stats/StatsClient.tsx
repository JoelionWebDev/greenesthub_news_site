"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  STATS_RANGES,
  getPageViewRange,
  getPageViewSummary,
  visitorStatsConfigured,
  type PageViewRange,
  type PageViewSummary,
  type StatsRange,
} from "@/lib/stats";

type LoadState<T> =
  | { status: "loading" }
  | { status: "ready"; data: T }
  | { status: "unavailable" };

const initialState = <T,>(): LoadState<T> =>
  visitorStatsConfigured ? { status: "loading" } : { status: "unavailable" };

export default function StatsClient() {
  const [range, setRange] = useState<StatsRange>("today");
  const [summary, setSummary] = useState<LoadState<PageViewSummary>>(initialState);
  const [rangeData, setRangeData] = useState<LoadState<PageViewRange>>(initialState);
  const label = STATS_RANGES.find((r) => r.slug === range)?.label ?? "Today";

  useEffect(() => {
    if (!visitorStatsConfigured) return;
    let cancelled = false;
    getPageViewSummary()
      .then((data) => {
        if (!cancelled) setSummary({ status: "ready", data });
      })
      .catch(() => {
        if (!cancelled) setSummary({ status: "unavailable" });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!visitorStatsConfigured) return;
    let cancelled = false;
    getPageViewRange(range)
      .then((data) => {
        if (!cancelled) setRangeData({ status: "ready", data });
      })
      .catch(() => {
        if (!cancelled) setRangeData({ status: "unavailable" });
      });
    return () => {
      cancelled = true;
    };
  }, [range]);

  if (!visitorStatsConfigured || summary.status === "unavailable") {
    return (
      <div className="stats-empty" aria-live="polite">
        <p>
          <strong>Page-view counting has not started yet.</strong>
        </p>
        <p>
          No numbers are shown because the statistics counter is not
          connected yet — Greennest Hub does not invent traffic figures.
          Counting will start from the first real page view after Supabase
          is connected, and this page will then show today, the last 7
          days, the last 30 days, the total and the most-read pages.
        </p>
      </div>
    );
  }

  return (
    <>
      {summary.status === "ready" ? (
        <dl className="stats-cards" aria-label="Page-view summary">
          <div>
            <dt>Page views today</dt>
            <dd>{summary.data.today.toLocaleString()}</dd>
          </div>
          <div>
            <dt>Last 7 days</dt>
            <dd>{summary.data.last7Days.toLocaleString()}</dd>
          </div>
          <div>
            <dt>Last 30 days</dt>
            <dd>{summary.data.last30Days.toLocaleString()}</dd>
          </div>
          <div>
            <dt>Total page views</dt>
            <dd>{summary.data.total.toLocaleString()}</dd>
          </div>
        </dl>
      ) : (
        <p className="stats-empty" aria-live="polite">
          Loading real page-view counts…
        </p>
      )}

      {summary.status === "ready" && (
        <p className="market-count">
          {summary.data.countingSince
            ? `Counting since ${summary.data.countingSince} — page views before that day were never recorded.`
            : "Counting is connected. The first recorded page view will start the history."}{" "}
          “Today” uses Nigeria time (Africa/Lagos).
        </p>
      )}

      <div className="blog-filters" role="navigation" aria-label="Filter page views by period">
        {STATS_RANGES.map((r) => (
          <button
            key={r.slug}
            type="button"
            onClick={() => setRange(r.slug)}
            className={`filter-chip${range === r.slug ? " active" : ""}`}
            aria-pressed={range === r.slug}
          >
            {r.label}
          </button>
        ))}
      </div>

      {rangeData.status === "loading" ||
      (rangeData.status === "ready" && rangeData.data.range !== range) ? (
        <p className="empty-state" aria-live="polite">
          Loading {label.toLowerCase()}…
        </p>
      ) : rangeData.status === "unavailable" ? (
        <p className="empty-state" aria-live="polite">
          These statistics could not be loaded right now. No estimated
          numbers are shown.
        </p>
      ) : (
        <>
          <p className="stats-total">
            <strong>{rangeData.data.total.toLocaleString()}</strong>{" "}
            {rangeData.data.total === 1 ? "page view" : "page views"} · {label}
          </p>

          {rangeData.data.pages.length === 0 ? (
            <p className="empty-state">
              No page views recorded in this period yet.
            </p>
          ) : (
            <table className="stats-table">
              <thead>
                <tr>
                  <th>Most-read page</th>
                  <th>Page views</th>
                  <th>Share</th>
                </tr>
              </thead>
              <tbody>
                {rangeData.data.pages.map((page) => (
                  <tr key={page.path}>
                    <td>
                      <Link href={page.path} className="category-card-link">
                        {page.path}
                      </Link>
                    </td>
                    <td>{page.views.toLocaleString()}</td>
                    <td>
                      {rangeData.data.total > 0
                        ? `${Math.round((page.views / rangeData.data.total) * 100)}%`
                        : "—"}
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
