import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

/*
 * Cloudflare Workers build (OpenNext). Every page is prerendered and nothing revalidates,
 * so prerendered pages are served straight from the Worker's static assets: no R2 or KV needed.
 */
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
