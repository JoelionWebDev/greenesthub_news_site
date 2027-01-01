import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms of Use for Greennest Hub (greennesthub.com.ng) — how you may use our farming articles, tools, community, forum and marketplace, in plain words.",
  alternates: { canonical: `${SITE_URL}/terms` },
};

export default function TermsPage() {
  return (
    <div className="wrap">
      <article className="article">
        <h1>Terms of Use</h1>
        <p className="article-meta">Last updated: 1 January 2027</p>
        <div className="article-body">
          <p>
            Welcome to Greennest Hub (greennesthub.com.ng), an agricultural platform for
            Nigeria and Africa founded by Igono Joel. By using this website, you agree to
            these terms. If you do not agree, please do not use the site.
          </p>
          <h2>Using this site</h2>
          <ul>
            <li>
              You may read our articles, use our free farmer tools, and join our Community
              and Farmers Forum for your own learning and farm work.
            </li>
            <li>
              Please do not copy large parts of the site, scrape it in bulk, or republish
              our articles as your own. Short quotes with a clear link back to Greennest
              Hub are welcome.
            </li>
            <li>
              Do not misuse the site: no spam, no fraud, no impersonating another person,
              and no attempt to break or overload the site.
            </li>
          </ul>
          <h2>Educational content, not professional advice</h2>
          <p>
            Our articles, tools, market prices and community answers are for general
            education and information. They are not veterinary, medical, legal, financial
            or other professional advice, and they do not replace a qualified professional
            who knows your farm, your animals and your local conditions.
          </p>
          <ul>
            <li>
              For a sick animal, contact a veterinary doctor near you. For a serious crop
              or livestock problem, speak with your local agricultural extension officer.
            </li>
            <li>
              Market prices change often and differ by market. Always confirm the current
              price before you buy or sell.
            </li>
            <li>
              Farming decisions are yours. We work hard to keep information accurate, but
              we cannot guarantee that every article, price or tool result fits every farm,
              and we are not responsible for losses from acting on general information.
            </li>
          </ul>
          <h2>Community, forum and marketplace content</h2>
          <ul>
            <li>
              When you post a question, topic, comment or marketplace listing, you are
              responsible for what you write. Post only what is true, lawful and respectful,
              and do not post another person&rsquo;s private details.
            </li>
            <li>
              By posting, you allow Greennest Hub to display your post on the site. We may
              edit, hide or remove posts or listings that break these terms, look like spam
              or fraud, or could harm other users.
            </li>
            <li>
              Marketplace listings are posted by sellers, not by Greennest Hub. Sample or
              demo listings are labelled as such and are not real offers. Any buying or
              selling is between the buyer and the seller — please verify the person, the
              produce and the price yourself before paying anyone.
            </li>
          </ul>
          <h2>Adverts and affiliate links</h2>
          <p>
            This site may show adverts, including adverts served by Google AdSense and
            other third-party advertising partners, and some links may be affiliate links.
            If you buy through an affiliate link, we may earn a small commission at no extra
            cost to you. Adverts and affiliate products are provided by third parties; we do
            not control them and a mention on this site is not a guarantee of any product
            or service. How cookies and adverts work on this site is explained in our{' '}
            <Link href="/privacy">Privacy Policy</Link>.
          </p>
          <h2>Links to other sites</h2>
          <p>
            Some articles link to other websites. We are not responsible for the content,
            products or privacy practices of those sites.
          </p>
          <h2>Changes to these terms</h2>
          <p>
            We may update these terms as the site grows. When we do, we will change the date
            at the top of this page. Continuing to use the site after a change means you
            accept the updated terms.
          </p>
          <h2>Contact</h2>
          <p>
            Questions about these terms? Email us at{' '}
            <strong>info@joetech360.ng</strong> or visit our{' '}
            <Link href="/contact">Contact page</Link>.
          </p>
        </div>
      </article>
    </div>
  );
}

// Static lock (Cache Components): this route must stay fully static.
export const ensureStatic = 'navigation';
