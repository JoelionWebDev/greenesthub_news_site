"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { isCountablePath, logPageView } from "@/lib/stats";

const BOT_PATTERN =
  /bot|crawler|spider|headless|lighthouse|pagespeed|preview|facebookexternalhit|whatsapp|telegrambot|slackbot|discordbot|bingpreview/i;

let lastLoggedPath = "";
let lastLoggedAt = 0;

/**
 * Logs one page view per navigation directly to Supabase (no Netlify
 * function). Sends only the page path — no visitor/session ID, cookie,
 * IP address, user-agent or personal data. Skips /stats and /admin,
 * obvious bots/previewers, prerenders and immediate duplicate effects.
 */
export default function VisitLogger() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || !isCountablePath(pathname)) return;
    if (navigator.webdriver || BOT_PATTERN.test(navigator.userAgent)) return;
    if ((document as Document & { prerendering?: boolean }).prerendering) return;

    const now = Date.now();
    if (pathname === lastLoggedPath && now - lastLoggedAt < 1500) return;
    lastLoggedPath = pathname;
    lastLoggedAt = now;

    void logPageView(pathname);
  }, [pathname]);

  return null;
}
