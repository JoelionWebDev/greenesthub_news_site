import type { NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

/** Refresh the Supabase session on session-aware routes only (see matcher). */
export async function proxy(request: NextRequest) {
  return await updateSession(request);
}

export const config = {
  /*
   * Session refresh ONLY where server code reads the session: auth,
   * forum (server actions), community ask (server action), profile,
   * marketplace, admin and API routes. Static pages (home, blog,
   * posts, categories, tools, about/contact/privacy) must never pay
   * for an auth check per request — the header reads login state in
   * the browser (AuthNav), so narrowing this breaks nothing there.
   */
  matcher: [
    "/auth/:path*",
    "/forum/:path*",
    "/community/:path*",
    "/profile/:path*",
    "/marketplace/:path*",
    "/admin/:path*",
    "/api/:path*",
  ],
};
