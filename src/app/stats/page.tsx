import Link from "next/link";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import StatsClient from "./StatsClient";

export const metadata: Metadata = {
  title: "Site Statistics",
  description:
    "Greennest Hub page views today, in the last 7 days, in the last 30 days and in total, plus the most-read pages. No cookies or personal data.",
  alternates: { canonical: `${SITE_URL}/stats` },
  openGraph: {
    type: "website",
    siteName: "Greennest Hub",
    url: `${SITE_URL}/stats`,
    title: "Site Statistics | Greennest Hub",
    description:
      "Real Greennest Hub page views and most-read pages — no cookies or personal data.",
  },
};

// Static shell, live numbers: StatsClient fetches aggregate counts
// directly from Supabase in the browser, so viewing this page costs
// zero Netlify function invocations.
export default function StatsPage() {
  return (
    <div className="wrap">
      <header className="page-head">
        <h1>📊 Site Statistics</h1>
        <p>
          Real page views on Greennest Hub and the pages people read most.
          Only the page path and time are counted — no visitor ID, cookies,
          IP address or personal data.
        </p>
      </header>

      <section className="section" aria-label="Page-view statistics">
        <StatsClient />

        <p className="section-more">
          These are <strong>page views, not unique visitors</strong>: one
          person reading five pages counts five times. There is no
          “online now” figure because that would require session tracking,
          which Greennest Hub deliberately does not do.{" "}
          <Link href="/" className="category-card-link">
            Back to the homepage →
          </Link>
        </p>
      </section>
    </div>
  );
}
