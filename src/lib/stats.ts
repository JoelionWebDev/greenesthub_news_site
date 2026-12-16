/**
 * Public page-view statistics, fetched directly from Supabase.
 *
 * Privacy/design choice: there is deliberately NO visitor/session ID,
 * cookie, IP address or user-agent stored. That means these numbers are
 * PAGE VIEWS, not unique visitors, and there is no honest "online now"
 * figure. The browser talks straight to Supabase REST/RPC with the
 * public anon key, so counting costs zero Netlify function invocations.
 * Row Level Security only allows inserting a strict site path and
 * executing aggregate RPCs; the public cannot read raw page_visits rows.
 */

export type StatsRange = "today" | "7d" | "30d" | "total";

export const STATS_RANGES: { slug: StatsRange; label: string }[] = [
  { slug: "today", label: "Today" },
  { slug: "7d", label: "Last 7 days" },
  { slug: "30d", label: "Last 30 days" },
  { slug: "total", label: "Total" },
];

export type PageViewSummary = {
  today: number;
  last7Days: number;
  last30Days: number;
  total: number;
  countingSince: string | null;
};

export type PageStat = { path: string; views: number };

export type PageViewRange = {
  range: StatsRange;
  total: number;
  countingSince: string | null;
  pages: PageStat[];
};

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const visitorStatsConfigured = Boolean(
  SUPABASE_URL?.startsWith("https://") && SUPABASE_ANON_KEY,
);

function headers(extra: Record<string, string> = {}): Record<string, string> {
  return {
    apikey: SUPABASE_ANON_KEY as string,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    "Content-Type": "application/json",
    ...extra,
  };
}

async function supabaseFetch(path: string, init: RequestInit): Promise<Response> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 6000);
  try {
    return await fetch(`${SUPABASE_URL}${path}`, {
      ...init,
      signal: controller.signal,
    });
  } finally {
    window.clearTimeout(timeout);
  }
}

function asNumber(value: unknown): number {
  const n = typeof value === "string" ? Number(value) : value;
  return typeof n === "number" && Number.isFinite(n) && n >= 0 ? n : 0;
}

function asDate(value: unknown): string | null {
  return typeof value === "string" && value ? value.slice(0, 10) : null;
}

async function callRpc<T>(name: string, body: Record<string, unknown>): Promise<T> {
  if (!visitorStatsConfigured) throw new Error("Visitor statistics are not connected yet.");
  const response = await supabaseFetch(`/rest/v1/rpc/${name}`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify(body),
  });
  if (!response.ok) throw new Error(`Statistics request failed (${response.status}).`);
  return (await response.json()) as T;
}

type SummaryRow = {
  today?: unknown;
  last_7_days?: unknown;
  last_30_days?: unknown;
  total?: unknown;
  counting_since?: unknown;
};

let summaryPromise: Promise<PageViewSummary> | null = null;

/** Footer/stats summary. Cached per page load; failures are not cached. */
export function getPageViewSummary(): Promise<PageViewSummary> {
  if (!summaryPromise) {
    summaryPromise = callRpc<SummaryRow[]>("get_page_view_summary", {})
      .then((rows) => {
        const row = Array.isArray(rows) ? rows[0] : undefined;
        if (!row) throw new Error("Statistics are not available yet.");
        return {
          today: asNumber(row.today),
          last7Days: asNumber(row.last_7_days),
          last30Days: asNumber(row.last_30_days),
          total: asNumber(row.total),
          countingSince: asDate(row.counting_since),
        };
      })
      .catch((error) => {
        summaryPromise = null;
        throw error;
      });
  }
  return summaryPromise;
}

type RangeRow = {
  total?: unknown;
  counting_since?: unknown;
  pages?: unknown;
};

export async function getPageViewRange(range: StatsRange): Promise<PageViewRange> {
  const rows = await callRpc<RangeRow[]>("get_page_view_range", { p_range: range });
  const row = Array.isArray(rows) ? rows[0] : undefined;
  if (!row) throw new Error("Statistics are not available yet.");
  const rawPages = Array.isArray(row.pages) ? row.pages : [];
  const pages = rawPages
    .map((page) => {
      if (!page || typeof page !== "object") return null;
      const p = page as { path?: unknown; views?: unknown };
      return typeof p.path === "string"
        ? { path: p.path, views: asNumber(p.views) }
        : null;
    })
    .filter((page): page is PageStat => page !== null)
    .slice(0, 20);
  return {
    range,
    total: asNumber(row.total),
    countingSince: asDate(row.counting_since),
    pages,
  };
}

const SAFE_PATH = /^\/[A-Za-z0-9/_%.~-]*$/;

export function isCountablePath(path: string): boolean {
  return (
    path.length <= 200 &&
    SAFE_PATH.test(path) &&
    !path.startsWith("//") &&
    path !== "/stats" &&
    !path.startsWith("/stats/") &&
    path !== "/admin" &&
    !path.startsWith("/admin/")
  );
}

/** Insert one page view directly into Supabase. Never throws. */
export async function logPageView(path: string): Promise<void> {
  if (!visitorStatsConfigured || !isCountablePath(path)) return;
  try {
    await supabaseFetch("/rest/v1/page_visits", {
      method: "POST",
      headers: headers({ Prefer: "return=minimal" }),
      body: JSON.stringify({ path }),
      keepalive: true,
    });
  } catch {
    // Counting must never break or delay the page.
  }
}
