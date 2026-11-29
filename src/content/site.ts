import type { Status } from "./types";

export const site = {
  name: "Amit Dave",
  url: "https://amitdave.net",
  location: "Rajkot, Gujarat",
  /** From the previous amitdave.net (CLIENT). Confirm it is monitored and who answers (Q34). */
  email: "amit@amitdave.net",
  title: "Amit Dave: Educationist, Institution Builder, Former TV News Producer",
  description:
    "Amit Dave leads Nachiketa Schooling System and chairs the Shree Sailaxmi Foundation in Rajkot, after years producing news at ETV Gujarati and TV9 Gujarati.",
  brandLine: "Newsroom. Classroom. Culture.",
} as const;

export type NavItem = { href: string; label: string; short?: string };

/** Writing joins the navigation only once at least one piece is published. */
export function buildNav(hasWriting: boolean): NavItem[] {
  return [
    { href: "/story", label: "Story" },
    { href: "/media", label: "Journalism & Media", short: "Media" },
    { href: "/education", label: "Education" },
    { href: "/culture", label: "Culture & Community", short: "Culture" },
    ...(hasWriting ? [{ href: "/writing", label: "Writing" }] : []),
    { href: "/contact", label: "Contact" },
  ];
}

/** Only profiles Amit supplies. CONFIRM entries never reach production. */
export const socials: { label: string; href: string; status: Status; note?: string }[] = [
  {
    label: "Facebook",
    href: "https://facebook.com/amit.dave.2009",
    status: "CONFIRM",
    note: "From the old site. Confirm it is still active.",
  },
];

/** Supplied portrait: transparent cutout, trimmed to the figure. Replace after the planned shoot (Q32). */
export const portrait = {
  src: "/images/amit-dave-portrait.webp",
  width: 467,
  height: 550,
  alt: "Amit Dave in a grey bandhgala jacket and gold-rimmed glasses",
} as const;

/** Enquiry routing (Q4/Q5, CLIENT). The key is the `?topic=` value on /contact. */
export const topics = [
  {
    key: "government",
    title: "Government & institutions",
    line: "Education planning, programme design and execution, public-sector partnerships.",
  },
  {
    key: "media",
    title: "Media & editorial",
    line: "Interviews, commentary on education and Gujarati media, editorial consulting.",
  },
  {
    key: "schools",
    title: "Schools, parents & students",
    line: "Admissions and learning at Nachiketa, parenting programmes, talks for schools.",
  },
  {
    key: "collaborations",
    title: "Brands & collaborations",
    line: "Cultural programmes, content, shows and creative partnerships.",
  },
] as const;
