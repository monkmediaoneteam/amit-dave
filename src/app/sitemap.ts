import type { MetadataRoute } from "next";
import { nav, site } from "@/content/site";

/** Follows the navigation, so Writing is listed only once it has content. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", ...nav.map((n) => n.href)];
  return paths.map((p) => ({
    url: `${site.url}${p}`,
    changeFrequency: "monthly",
    priority: p === "" ? 1 : 0.7,
  }));
}
