/**
 * Picture slots. To add a picture: put the file in /public/images and set
 * `src` here (for example src: "/images/campus.jpg"). Nothing else changes.
 * While `src` is empty the slot shows a plain lilac panel with its brief, so
 * the layout is visible; the hero simply keeps its portrait on ink.
 *
 * Real photographs only: no stock imagery, no AI portraits (see ASSETS.md).
 */
export type PhotoSlot = {
  src?: string;
  alt: string;
  /** What the picture should show, and the shape it is cropped to. */
  brief: string;
  ratio: string;
};

export const photos = {
  /** Optional full-width hero photograph. When set it replaces the cutout portrait and sits under a dark veil. */
  hero: {
    alt: "Amit Dave",
    brief: "Wide photograph of Amit at work, subject on the right, 2400 px wide or more",
    ratio: "16 / 9",
  },
  about: {
    alt: "Amit Dave",
    brief: "Amit at work, landscape",
    ratio: "4 / 3",
  },
  newsroom: {
    alt: "A television newsroom",
    brief: "Newsroom or studio, portrait crop",
    ratio: "4 / 5",
  },
  campus: {
    alt: "The Nachiketa campus in Rajkot",
    brief: "Nachiketa campus, portrait crop",
    ratio: "4 / 5",
  },
  culture: {
    alt: "A Shree Sailaxmi Foundation event",
    brief: "Foundation event, portrait crop",
    ratio: "4 / 5",
  },
  service: {
    alt: "Gujarat State Bharat Scouts & Guides",
    brief: "Scouts & Guides, portrait crop",
    ratio: "4 / 5",
  },
  values: {
    alt: "Amit Dave",
    brief: "Amit with students or colleagues, landscape",
    ratio: "5 / 4",
  },
} satisfies Record<string, PhotoSlot>;
