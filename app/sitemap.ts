import type { MetadataRoute } from "next";
import { allPages, lastModified, pagePath } from "@/lib/pages";
import { absoluteUrl, languages } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return allPages.map(({ locale, page }) => ({
    url: absoluteUrl(pagePath(locale, page)),
    lastModified: lastModified[page],
    alternates: {
      languages: Object.fromEntries(
        Object.entries(languages(page)).map(([lang, path]) => [lang, absoluteUrl(path)]),
      ),
    },
  }));
}
