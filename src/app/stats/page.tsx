import Link from "next/link";
import type { Metadata } from "next";
import { getStats } from "@/lib/stats";
import { SITE_URL } from "@/lib/site";
import StatsClient from "./StatsClient";

export const metadata: Metadata = {
  title: "Site Statistics",
  description:
    "How many people visit Greennest Hub — total visits and the most visited pages, for the last 24 hours, 48 hours, 7 days, 24 days, or since tracking started.",
  alternates: { canonical: `${SITE_URL}/stats` },
  openGraph: {
    type: "website",
    siteName: "Greennest Hub",
    url: `${SITE_URL}/stats`,
    title: "Site Statistics | Greennest Hub",
    description:
      "How many people visit Greennest Hub — total visits and the most visited pages.",
  },
};

// Static page: the statistics snapshot is taken at build time and the
// range tabs are client-side state (StatsClient), so the page costs
// zero function invocations per view. The old per-request render
// (searchParams + connection()) burned one invocation per stats view.
// Tracking is not switched on yet, so the snapshot is the real empty
// state (configured: false, zero visits) — revisit when Supabase
// tracking goes live.
export default async function StatsPage() {
  const stats = await getStats("24h").catch(() => null);

  return (
    <div className="wrap">
      <header className="page-head">
        <h1>📊 Site Statistics</h1>
        <p>
          How many people visit Greennest Hub, and which pages they read. Only
          page views are counted — no personal data, no cookies, no tracking of
          who you are.
        </p>
      </header>

      <section className="section" aria-label="Visit statistics">
        <StatsClient
          stats={
            stats ?? { configured: false, range: "24h", total: 0, pages: [], countingSince: null }
          }
        />

        <p className="section-more">
          Page-view tracking on this site is powered by our own visit counter
          (Supabase) and Vercel Analytics.{" "}
          <Link href="/" className="category-card-link">
            Back to the homepage →
          </Link>
        </p>
      </section>
    </div>
  );
}
