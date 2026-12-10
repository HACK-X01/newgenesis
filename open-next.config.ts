import { defineCloudflareConfig } from "@opennextjs/cloudflare";

export default defineCloudflareConfig({
  // No paid R2 cache bucket configured; static routes + D1 API routes run on Workers.
  // To enable R2 incremental caching later, see: https://opennext.js.org/cloudflare/caching
});
