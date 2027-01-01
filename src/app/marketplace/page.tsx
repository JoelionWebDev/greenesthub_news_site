import Link from "next/link";
import type { Metadata } from "next";
import { getCategoryCounts, getListings } from "@/lib/marketplace/listings";
import { isConfigured } from "@/lib/marketplace/supabase";
import { isPaystackConfigured } from "@/lib/marketplace/paystack";
import { SITE_URL } from "@/lib/site";
import MarketplaceListClient from "./MarketplaceListClient";
import type { ProduceListing } from "@/lib/marketplace/types";

export const metadata: Metadata = {
  title: "Produce Marketplace",
  description:
    "Buy fresh produce straight from Nigerian farmers — rice, maize, garri, beans, yam, tomatoes and more. Listings from your state come first.",
  alternates: { canonical: `${SITE_URL}/marketplace` },
  // Demo mode: sample listings only, not real sellers yet — keep out of
  // search indexes until real farmer listings are live.
  robots: { index: false, follow: true },
  openGraph: {
    type: "website",
    siteName: "Greennest Hub",
    url: `${SITE_URL}/marketplace`,
    title: "Produce Marketplace",
    description:
      "Buy fresh produce straight from Nigerian farmers — rice, maize, garri, beans, yam, tomatoes and more.",
    images: [{ url: "/images/farmer-market.jpg", width: 1920, height: 1280, alt: "A farmer at a produce stall" }],
  },
};

// Static list page: the full listing set is collected at build time and
// filtered/searched/paginated in the browser (MarketplaceListClient),
// so the page costs zero function invocations per view. The old
// per-request render (searchParams + connection()) was a source of
// Netlify function burn. New listings posted through the site UI need
// a rebuild to appear here (or a revalidate once Supabase is
// connected) — the same trade-off as the blog and forum lists.
export default async function MarketplacePage() {
  // Collect every listing at build time (paged 12 at a time by
  // getListings). In demo mode this is the 10 sample listings.
  const all: ProduceListing[] = [];
  let page = 1;
  let totalPages = 1;
  do {
    const res = await getListings({ page });
    all.push(...res.listings);
    totalPages = res.totalPages;
    page++;
  } while (page <= totalPages);
  const counts = await getCategoryCounts();

  return (
    <div className="wrap">
      <section className="market-hero" aria-labelledby="market-heading">
        <div>
          <h1 id="market-heading">🧺 Produce Marketplace</h1>
          <p>
            Buy fresh produce straight from Nigerian farmers — rice, maize,
            garri, beans, yam, tomatoes and more. Pick your state and the
            produce nearest you comes first.
          </p>
        </div>
        <Link href="/marketplace/sell" className="btn btn-primary">
          Sell your produce →
        </Link>
      </section>

      {!isConfigured && (
        <p className="demo-banner">
          <strong>Demo mode — sample listings.</strong> These are samples with
          prices from our verified market prices page, not real sellers yet.
          Connect Supabase (see <code>supabase/README.md</code>) and real
          farmer listings will appear here.
        </p>
      )}

      {/* Card payment is off until the owner's CAC registration is ready —
          buyers pay the farmer directly on WhatsApp (bank transfer or cash).
          This note disappears on its own once Paystack keys are added. */}
      {!isPaystackConfigured() && (
        <p className="demo-banner">
          💵 <strong>Pay the farmer directly.</strong> Payment is arranged
          with the farmer on WhatsApp — bank transfer or cash. No online
          card payment yet.
        </p>
      )}

      <section className="section" aria-label="Browse produce">
        <MarketplaceListClient listings={all} counts={counts} />
        <p className="section-more">
          <Link className="btn btn-secondary" href="/tools/market-prices">
            Check today&apos;s market prices →
          </Link>
        </p>
      </section>
    </div>
  );
}
