import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublishedTopics, getTopic, getTopicComments } from "@/lib/forum";
import { SITE_URL } from "@/lib/site";
import TopicAuth from "./TopicAuth";

// Cache Components: dynamicParams does not exist here. ensureStatic
// requires the complete route to be produced at prerender time, so a
// topic page costs zero function invocations per view. A slug that was
// not prerendered generates once on first request and is then cached.
// Auth-dependent parts (delete buttons, the real comment form) are
// decided in the browser by TopicAuth, so the static page stays
// correct for guests and signed-in farmers alike.
export const ensureStatic = 'navigation';

export async function generateStaticParams() {
  const topics = await getPublishedTopics();
  return topics.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const topic = await getTopic(slug);
  if (!topic || topic.status !== "published") return { title: "Topic not found" };
  const description = `${topic.title} — ${topic.author} from ${topic.location}. Join the discussion on the Greennest Hub Farmers Forum.`;
  return {
    title: topic.title,
    description,
    alternates: { canonical: `${SITE_URL}/forum/${topic.slug}` },
    openGraph: {
      type: "website",
      siteName: "Greennest Hub",
      url: `${SITE_URL}/forum/${topic.slug}`,
      title: topic.title,
      description,
    },
  };
}

export default async function ForumTopicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const topic = await getTopic(slug);
  if (!topic || topic.status !== "published") notFound();
  const comments = await getTopicComments(slug);

  return (
    <div className="wrap">
      <p className="market-crumb">
        <Link href="/forum">← Forum</Link>
        {" · "}
        {topic.category}
      </p>

      <article className="article forum-topic">
        <h1>{topic.title}</h1>
        <p className="article-meta">
          👤 {topic.author} · 📍 {topic.location} · {topic.date}
        </p>
        <div
          className="article-body"
          dangerouslySetInnerHTML={{ __html: topic.contentHtml }}
        />
      </article>

      <TopicAuth topicSlug={topic.slug} topicAuthorId={topic.authorId} comments={comments} />

      <p className="section-more">
        <Link href="/forum" className="btn btn-secondary">
          ← Back to all topics
        </Link>{" "}
        <Link href="/forum/new" className="btn btn-primary">
          Start your own topic →
        </Link>
      </p>
    </div>
  );
}
