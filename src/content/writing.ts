export type Article = {
  slug: string;
  title: string;
  date: string; // ISO
  type: "article" | "video";
  summary: string;
  body?: string;
  videoUrl?: string;
  status: "CLIENT" | "VERIFIED";
};

/**
 * SLOT. Intentionally empty: the Writing page returns 404 and its navigation
 * item is hidden until at least one piece is published here.
 */
export const articles: Article[] = [];
