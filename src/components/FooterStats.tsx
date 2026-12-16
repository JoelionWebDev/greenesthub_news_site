"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  getPageViewSummary,
  visitorStatsConfigured,
  type PageViewSummary,
} from "@/lib/stats";

type State =
  | { status: "loading" }
  | { status: "ready"; summary: PageViewSummary }
  | { status: "unavailable" };

export default function FooterStats() {
  const [state, setState] = useState<State>(
    visitorStatsConfigured ? { status: "loading" } : { status: "unavailable" },
  );

  useEffect(() => {
    if (!visitorStatsConfigured) return;
    let cancelled = false;
    getPageViewSummary()
      .then((summary) => {
        if (!cancelled) setState({ status: "ready", summary });
      })
      .catch(() => {
        if (!cancelled) setState({ status: "unavailable" });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="footer-stats" aria-label="Website statistics">
      <div className="wrap footer-stats-inner">
        <div className="footer-stats-heading">
          <p>📊 Website statistics</p>
          <span>Page views — no cookies or personal data</span>
        </div>

        {state.status === "ready" ? (
          <dl className="footer-stats-grid" aria-live="polite">
            <div>
              <dt>Page views today</dt>
              <dd>{state.summary.today.toLocaleString()}</dd>
            </div>
            <div>
              <dt>Last 7 days</dt>
              <dd>{state.summary.last7Days.toLocaleString()}</dd>
            </div>
            <div>
              <dt>Last 30 days</dt>
              <dd>{state.summary.last30Days.toLocaleString()}</dd>
            </div>
            <div>
              <dt>Total page views</dt>
              <dd>{state.summary.total.toLocaleString()}</dd>
            </div>
          </dl>
        ) : (
          <p className="footer-stats-note" aria-live="polite">
            {state.status === "loading"
              ? "Loading real page-view counts…"
              : "Real page-view counting starts once the statistics counter is connected."}
          </p>
        )}

        <Link href="/stats" className="footer-stats-link">
          View site statistics →
        </Link>
      </div>
    </section>
  );
}
