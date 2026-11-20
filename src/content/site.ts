export const site = {
  name: "Amit Dave",
  url: "https://amitdave.net",
  descriptor: "Journalism. Storytelling. Education. Beyond.",
  intro: "I lead a school campus, chair a foundation and spent years producing television news in Gujarati.",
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

/** Supplied portrait: white backdrop, 1008 x 1560. */
export const portrait = {
  src: "/images/amit-dave-portrait.webp",
  width: 1008,
  height: 1560,
  alt: "Amit Dave in an orange shirt and rectangular glasses, looking at the camera",
} as const;

/** Q16 / Q17. Exact wording and spelling to be approved by Amit. */
export const motto = {
  line: "Whatever happens is for good.",
  values: ["Perfection.", "Never give up."],
  status: "pending" as const,
};
