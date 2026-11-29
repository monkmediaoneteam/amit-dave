import type { MetadataRoute } from "next";
import { buildNav, site } from "@/content/site";
import { getDoc } from "@/lib/content";

/** Follows the navigation, so Writing is listed only once it has content. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { articles } = await getDoc("writing");
  const paths = ["", ...buildNav(articles.length > 0).map((n) => n.href)];
  return paths.map((p) => ({
    url: `${site.url}${p}`,
    changeFrequency: "monthly",
    priority: p === "" ? 1 : 0.7,
  }));
}
