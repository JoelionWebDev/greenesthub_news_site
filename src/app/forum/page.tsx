import Link from "next/link";
import type { Metadata } from "next";
import {
  FORUM_CATEGORIES,
  getCommentCounts,
  getPublishedTopics,
} from "@/lib/forum";
import { SITE_URL } from "@/lib/site";
import ForumListClient from "./ForumListClient";

export const metadata: Metadata = {
  title: "Farmers Forum",
  description:
    "Post your farming problem and get opinions from other farmers — crops, livestock, pests, market prices and farm business. Ask, answer, learn.",
  alternates: { canonical: `${SITE_URL}/forum` },
  openGraph: {
    type: "website",
    siteName: "Greennest Hub",
    url: `${SITE_URL}/forum`,
    title: "Farmers Forum | Greennest Hub",
    description:
      "Post your farming problem and get opinions from other farmers — crops, livestock, pests, market prices and farm business.",
    images: [{ url: "/images/hero-farm.jpg", width: 1920, height: 1280, alt: "A Nigerian farmer standing in a maize field at sunrise" }],
  },
};

const CATEGORY_EMOJI: Record<string, string> = {
  "Crop Problems": "🌱",
  Livestock: "🐄",
  "Pests & Diseases": "🐛",
  "Market & Prices": "💰",
  "Farm Business": "📈",
  General: "💬",
};

// Static list page: the full published-topic list is rendered at build
// time and filtered/searched in the browser (ForumListClient), so the
// page costs zero function invocations per view. The old per-request
// render (searchParams + connection()) was a source of Netlify
// function burn. Filtered variants share this one canonical; the
// category chips and search still land on the right view from a
// shared link, after hydration.
export default async function ForumPage() {
  const topics = await getPublishedTopics();
  const counts = await getCommentCounts();
  const categories = FORUM_CATEGORIES.map((c) => ({
    name: c,
    emoji: CATEGORY_EMOJI[c] ?? "💬",
    count: topics.filter((t) => t.category === c).length,
  }));

  return (
    <div className="wrap">
      <header className="page-head">
        <h1>💬 Farmers Forum</h1>
        <p>
          Got a problem on your farm? Post it here and other farmers will share
          what worked for them. Or read a topic and add your own opinion —
          somebody&apos;s question today is your answer tomorrow.
        </p>
        <p>
          <Link href="/forum/new" className="btn btn-primary">
            ✍️ Start a new topic
          </Link>
        </p>
      </header>

      <section className="section" aria-label="Browse forum topics">
        <ForumListClient topics={topics} counts={counts} categories={categories} />

        <p className="section-more">
          Topics and replies appear immediately once you post them — please
          keep it helpful and respectful. Signed-in farmers can post; the
          admin can remove anything that breaks that.{" "}
          <Link href="/community" className="category-card-link">
            Prefer a direct answer from our team? Ask in the Community →
          </Link>
        </p>
      </section>
    </div>
  );
}
