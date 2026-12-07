/**
 * Picture slots. To add a picture: upload it in the admin panel (Pictures), or
 * put the file in /public/images and set `src` here ("/images/campus.jpg").
 * While `src` is empty the slot shows a plain grey panel with its brief, so
 * the layout is visible; the hero simply keeps its portrait on ink.
 *
 * Real photographs only: no stock imagery, no AI portraits (see ASSETS.md).
 */
export type PhotoSlot = {
  /** "" until a picture is supplied. A path under /public, or an /uploads/... address from the admin panel. */
  src: string;
  alt: string;
  /** What the picture should show, and the shape it is cropped to. */
  brief: string;
  ratio: string;
  /** CSS object-position, e.g. "center", "right center", "70% 30%". Decides what stays in view when the picture is cropped. */
  position: string;
};

export const photos = {
  /** The full-section hero background. It sits under a dark veil; until it is set the cutout portrait stands in. */
  hero: {
    src: "",
    alt: "Amit Dave",
    brief: "Wide photograph of Amit at work, subject on the right, 2400 px wide or more",
    ratio: "16 / 9",
    position: "center",
  },
  about: {
    src: "",
    alt: "Amit Dave",
    brief: "Amit at work, landscape",
    ratio: "4 / 3",
    position: "center",
  },
  newsroom: {
    src: "/images/arena-newsroom-hd.jpg",
    alt: "A television newsroom",
    brief: "Newsroom or studio, square crop",
    ratio: "1 / 1",
    position: "center",
  },
  campus: {
    src: "/images/arena-campus-hd.jpg",
    alt: "The Nachiketa campus in Rajkot",
    brief: "Nachiketa campus, square crop",
    ratio: "1 / 1",
    position: "center",
  },
  culture: {
    src: "/images/arena-culture-hd.jpg",
    alt: "A Shree Sailaxmi Foundation event",
    brief: "Foundation event, square crop",
    ratio: "1 / 1",
    position: "center 20%",
  },
  service: {
    src: "/images/arena-service-hd.jpg",
    alt: "Gujarat State Bharat Scouts & Guides",
    brief: "Scouts & Guides, square crop",
    ratio: "1 / 1",
    position: "center 20%",
  },
  values: {
    src: "/images/values-courthouse.jpg",
    alt: "Scales of justice, law books, and an hourglass on a desk in front of classical courthouse columns at sunset",
    brief: "Amit with students or colleagues, landscape",
    ratio: "4 / 3",
    position: "center",
  },
} satisfies Record<string, PhotoSlot>;
