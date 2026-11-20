import type { Metadata } from "next";
import { site } from "./site";

/** Per-page metadata with a correct canonical and Open Graph URL (the layout's would point at "/"). */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_IN",
      title: `${title} · ${site.name}`,
      description,
      url: `${site.url}${path}`,
    },
    twitter: { card: "summary", title: `${title} · ${site.name}`, description },
  };
}
