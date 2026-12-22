const SITE_URL = "https://joyogaflow.com";

export default function robots() {
  return {
    rules: {
      // Allow all crawlers, including AI answer-engine bots (GPTBot, PerplexityBot,
      // ClaudeBot, Google-Extended, etc.), so Joyanna's info is discoverable everywhere.
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
