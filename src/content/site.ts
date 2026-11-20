export const site = {
  name: "Amit Dave",
  url: "https://amitdave.net",
  descriptor: "Journalism. Storytelling. Education. Beyond.",
  intro: "Building a burdenless, skill-based education.",
  location: "Rajkot, Gujarat",
  /** Taken from the current public amitdave.net. Confirm before launch. */
  email: "amit@amitdave.net",
  description:
    "Amit Dave: television journalist and producer turned educator and foundation chairman. One person, many ways of working.",
  nav: [
    { href: "/story", label: "Story" },
    { href: "/work", label: "Work" },
    { href: "/journalism-media", label: "Journalism & Media" },
    { href: "/education-initiatives", label: "Education" },
    { href: "/writing", label: "Writing" },
    { href: "/contact", label: "Contact" },
  ],
} as const;

/** Supplied portrait: transparent cutout, trimmed to the figure. */
export const portrait = {
  src: "/images/amit-dave-portrait.webp",
  width: 467,
  height: 550,
  alt: "Amit Dave in a grey bandhgala jacket and gold-rimmed glasses",
} as const;

/** Q16 / Q17. Exact wording and spelling to be approved by Amit. */
export const motto = {
  line: "Whatever happens is for good.",
  values: ["Perfection.", "Never give up."],
  status: "pending" as const,
};
