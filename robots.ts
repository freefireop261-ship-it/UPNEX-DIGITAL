import type { MetadataRoute } from "next";
import { SITE } from "@/lib/config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/dashboard", "/auth/", "/reset-password"] }],
    sitemap: SITE.siteUrl ? `${SITE.siteUrl}/sitemap.xml` : undefined,
  };
}
