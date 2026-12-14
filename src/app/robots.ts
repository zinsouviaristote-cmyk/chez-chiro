import type { MetadataRoute } from "next";

/**
 * Demo: crawling allowed so Google can read the noindex, and no sitemap line.
 * Launch checklist (research/BRIEF.md): remove noindex, restore the sitemap
 * line (`sitemap: \`${SITE_URL}/sitemap.xml\``), set SITE_URL to the domain.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
  };
}
