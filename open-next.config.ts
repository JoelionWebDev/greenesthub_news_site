// open-next.config.ts — Cloudflare adapter config (Joel approved Greennest migration 2026-12-11)
// R2 incremental cache enabled: prerendered dynamic pages live only in the
// incremental cache on Workers (Joetech lesson) — without it they 404.
// See https://opennext.js.org/cloudflare/caching
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";

export default defineCloudflareConfig({
	incrementalCache: r2IncrementalCache,
});
