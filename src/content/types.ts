/**
 * Content models. Everything the owner will eventually maintain lives in
 * src/content as typed data, never inside presentation components.
 *
 * `status` is the honesty switch:
 *   verified  - supported by the questionnaire and/or the current public site
 *   pending   - legible but needs confirmation; shown only where the copy does
 *               not assert it as established fact
 * Anything that could not be read confidently is NOT in these files at all;
 * see CONTENT-INVENTORY.md.
 *
 * Voice: first person. Copy only restates confirmed facts; it never adds feelings
 * or claims. (Q26 on the form says third person; this was changed on the owner's
 * instruction and should be confirmed with Amit.)
 */

export type Status = "verified" | "pending";

export type Role = {
  id: string;
  title: string;
  organisation: string;
  url?: string;
  state?: "current" | "past";
  status: Status;
};

export type Identity = {
  id: string;
  n: string;
  title: string;
  line: string;
  href: string;
  cta: string;
};

export type Project = {
  slug: string;
  title: string;
  role: string;
  organisation: string;
  year?: string;
  summary?: string;
  image?: { src: string; alt: string };
  area: "journalism" | "education" | "initiative" | "creative";
};

export type Article = {
  slug: string;
  title: string;
  dek: string;
  format: "Article" | "Column" | "Video" | "Essay";
  date: string; // ISO
};

export type StoryBlock = {
  title: string;
  body: string[];
};

export type Initiative = {
  id: string;
  name: string;
  role: string;
  url: string;
  host: string;
  summary?: string;
};
