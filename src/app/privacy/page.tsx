import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Greennest Hub (greennesthub.com.ng) — what information we collect and what we do with it, in plain words.",
  alternates: { canonical: `${SITE_URL}/privacy` },
};

export default function PrivacyPage() {
  return (
    <div className="wrap">
      <article className="article">
        <h1>Privacy Policy</h1>
        <p className="article-meta">Last updated: 1 January 2027</p>
        <div className="article-body">
          <p>
            Greennest Hub (greennesthub.com.ng) is an agricultural platform for Nigeria and
            Africa — farming knowledge, free tools, market prices and a farmers&rsquo;
            community. This page explains what information we collect and what we do with it,
            in plain words.
          </p>
          <h2>What we collect</h2>
          <ul>
            <li>
              <strong>You do not need an account to read or learn here, and we do not ask
              children for personal information.</strong>{' '}
              You can read every article and use every tool without giving us anything about
              yourself. An account is only needed if you choose to post in the Farmers Forum
              or list produce on the Marketplace; then we store the name and email address
              you sign up with, and what you post, so your posts and listings can be shown
              and managed.
            </li>
            <li>
              <strong>If you ask a question in our Community</strong>, we store the name,
              location and question you type in, so it can be published and answered. Do not
              put your phone number or home address in a question — it will be visible to
              everyone.
            </li>
            <li>
              <strong>If you email us</strong>, we receive your email address and whatever you
              write in the message. We use it only to read your message and reply to you. We
              do not sell it or share it with anyone else.
            </li>
            <li>
              <strong>Basic visit information.</strong> Like most websites, our hosting provider
              may record technical details such as the pages visited and the type of device used,
              so the site keeps working well. We do not use this to identify individual visitors.
            </li>
            <li>
              <strong>Weather.</strong> When you check the weather tool, your chosen city is
              sent to the weather provider (Open-Meteo) to fetch the forecast. No account or
              personal detail is sent with it.
            </li>
          </ul>
          <h2>Cookies, analytics and adverts</h2>
          <ul>
            <li>
              <strong>Cookies.</strong> Cookies are small files a website saves in your
              browser. We and our partners use them to keep the site working, remember
              basic preferences, measure visits and show adverts. You can block or delete
              cookies in your browser settings; the articles and tools will still work.
            </li>
            <li>
              <strong>Analytics.</strong> We use analytics tools (Google Tag Manager /
              Google Analytics and Vercel Analytics) to count visits and see which articles
              and tools farmers use most, so we can improve them. These tools may use
              cookies and record technical details such as pages visited, device type and
              approximate location. We look at totals and trends, not at individual people,
              and we do not sell this information.
            </li>
            <li>
              <strong>Adverts.</strong> This site shows, or may show, adverts served by
              Google AdSense and other third-party advertising partners. Third-party
              vendors, including Google, use cookies to serve adverts based on your earlier
              visits to this site and other websites. Google&rsquo;s use of advertising
              cookies enables it and its partners to serve adverts to you based on your
              visits to this site and other sites on the internet.
            </li>
            <li>
              <strong>Your choices.</strong> You can opt out of personalised advertising in{' '}
              <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">
                Google Ads Settings
              </a>
              , or opt out of some third-party vendors&rsquo; cookies at{' '}
              <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">
                aboutads.info
              </a>
              . You can also control cookies in your browser settings at any time.
            </li>
            <li>We do not run adverts aimed at collecting personal information from children.</li>
          </ul>
          <h2>Links to other sites</h2>
          <p>
            Some articles may link to other websites. We are not responsible for the content or
            privacy practices of those sites.
          </p>
          <h2>Contact us about privacy</h2>
          <p>
            Questions about this policy, or about information you have shared with us? Email
            us at <strong>info@joetech360.ng</strong> and we will help. That is the email
            for the team behind Greennest Hub.
          </p>
          <h2>How long we keep information, and your rights</h2>
          <p>
            We keep emails, community questions, forum posts and marketplace listings only
            for as long as they are needed to run the site and answer you. You may ask us
            what personal information we hold about you, ask us to correct it, or ask us to
            delete it — email <strong>info@joetech360.ng</strong> and we will act on your
            request. We do not sell personal information to anyone.
          </p>
          <h2>Parents</h2>
          <p>
            If you are a parent and you have a question about your child&rsquo;s privacy on this
            site, please email us at info@joetech360.ng and we will help.
          </p>
          <h2>Changes</h2>
          <p>If this policy changes, we will update this page and change the date at the top.</p>
        </div>
      </article>
    </div>
  );
}

// Static lock (Cache Components): this route must stay fully static.
export const ensureStatic = 'navigation';
