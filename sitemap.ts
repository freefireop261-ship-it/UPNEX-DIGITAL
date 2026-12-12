import type { MetadataRoute } from "next";
import { COURSES } from "@/lib/courses";
import { SITE } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!SITE.siteUrl) return [];
  const base = SITE.siteUrl;
  const pages = ["", "/founder", "/courses", "/connect"].map((p) => ({ url: `${base}${p}` }));
  const courses = COURSES.map((c) => ({ url: `${base}/courses/${c.slug}` }));
  return [...pages, ...courses];
}
