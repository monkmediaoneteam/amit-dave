import type { OrgId } from "./organisations";
import type { Status } from "./types";

export const hero = {
  eyebrow: "Rajkot, Gujarat",
  name: "Amit Dave",
  display: ["Newsroom.", "Classroom.", "Culture."],
  close: "One purpose.",
  sub: "From telling Gujarat’s stories to shaping how its children learn.",
  roles: [
    { role: "Campus Director", org: "Nachiketa Schooling System" },
    { role: "Chairman", org: "Shree Sailaxmi Foundation" },
    { role: "Former Senior Producer", org: "TV9 Gujarati" },
  ],
} as const;

export const strip: { heading: string; orgs: OrgId[] } = {
  heading: "Institutions and newsrooms",
  orgs: ["nachiketa", "sailaxmi", "scouts", "etv", "tv9"],
};

export const leading: { orgId: OrgId; kicker: string; body: string; link: string; status: Status }[] = [
  {
    orgId: "nachiketa",
    kicker: "Campus Director",
    body: "Amit Dave runs the Nachiketa campus in Rajkot, a co-educational school from pre-nursery to Class 10 teaching in English and Gujarati. It is where his idea of burdenless, skills-first schooling is tested every day, in real classrooms with real children.",
    link: "Visit Nachiketa",
    status: "VERIFIED",
  },
  {
    orgId: "sailaxmi",
    kicker: "Chairman",
    body: "As Chairman, Amit Dave guides a foundation devoted to keeping Gujarat’s language, folk music, stories and traditions alive, and to helping parents and teachers raise children with roots.",
    link: "Visit the foundation",
    status: "VERIFIED",
  },
];

/**
 * "By the numbers". Institution-level figures stay attributed to the
 * institution; never rewrite them as personal claims. The band renders only
 * when at least two figures are publishable, so in production it stays hidden
 * until Amit approves the foundation's self-reported numbers and the year.
 */
export const numbers: { figure: string; label: string; attribution: string; status: Status; note?: string }[] = [
  {
    figure: "30,000+",
    label: "educators reached through teacher-training programmes",
    attribution: "Shree Sailaxmi Foundation",
    status: "CONFIRM",
    note: "Self-reported on sailaxmifoundation.com. Needs Amit's approval.",
  },
  {
    figure: "7 lakh+",
    label: "people engaged through events and festivals",
    attribution: "Shree Sailaxmi Foundation",
    status: "CONFIRM",
    note: "Self-reported on sailaxmifoundation.com. Needs Amit's approval.",
  },
  {
    figure: "2007",
    label: "the year he entered television news",
    attribution: "Career",
    status: "CONFIRM",
    note: "Q14 is handwritten; confirm the year.",
  },
  {
    figure: "4",
    label: "institutions he has led or served",
    attribution: "Nachiketa, Sailaxmi, Scouts & Guides, newsrooms",
    status: "CLIENT",
  },
];

/** Positioning, master document section 1.1 (CLIENT). */
export const about = {
  eyebrow: "About",
  heading: ["Meet Amit Dave, the storyteller who became an ", "institution builder"],
  note: "Educationist, institution builder and former television news producer.",
  body: "Amit Dave spent his formative career inside Gujarat\u2019s television newsrooms, learning how to hold the attention of a whole state. He then turned that craft toward the slower, deeper work of shaping how children learn and how a culture remembers itself.",
} as const;

/** The four arenas (master document section 1.2). `photo` is a key in photos.ts. */
export const arenas = [
  {
    n: "01",
    title: "The Newsroom",
    line: "Daily bulletins, deadline pressure, a whole state watching. ETV Gujarati News, then TV9 Gujarati.",
    href: "/media",
    photo: "newsroom",
  },
  {
    n: "02",
    title: "The Campus",
    line: "Taking the discipline of the newsroom into the classroom. Nachiketa Schooling System, Rajkot.",
    href: "/education",
    photo: "campus",
  },
  {
    n: "03",
    title: "The Culture",
    line: "Folk stories, lullabies, language and parenting: the inheritance children should not lose. Shree Sailaxmi Foundation.",
    href: "/culture",
    photo: "culture",
  },
  {
    n: "04",
    title: "The Service",
    line: "Public institutions and technology. IT Committee Head, Gujarat State Bharat Scouts & Guides.",
    href: "/culture#scouts-title",
    photo: "service",
  },
] as const;

/** Q9 (CLIENT). */
export const mission = {
  lines: ["Education without the burden.", "A system that builds skills."],
  caption: "Amit Dave’s stated purpose, the thread connecting every role he has held.",
} as const;

/** Q16 / Q17 (CLIENT). The one-line explanations are editorial and need Amit's approval. */
export const values = [
  {
    title: "Perfection.",
    line: "Do the work properly, or do it again. A habit formed in live television, where there is no second take.",
  },
  {
    title: "Never give up.",
    line: "Every institution he has helped build began as an idea someone said was too ambitious.",
  },
  {
    title: "Whatever happens is for good.",
    line: "His personal motto: setbacks are part of the story, not the end of it.",
  },
] as const;

/** Q28 (CLIENT). Always phrased as intent, never as announced work. */
export const nextChapter = {
  heading: "The next chapter",
  display: ["Books.", "Films.", "Shows."],
  body: "Having spent years putting ideas into practice in classrooms and communities, Amit Dave is preparing to take them back to the page and the screen.",
  footnote: "Nothing has been announced yet. Follow along or write to him about collaborations.",
  cta: { label: "Collaborate", href: "/contact?topic=collaborations" },
} as const;
