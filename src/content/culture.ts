import type { Block, Status } from "./types";

export const culture = {
  title: "Culture & Community",
  standfirst: "A people’s language, songs and stories are part of their education too.",
};

export const foundationIntro: Block[] = [
  {
    status: "CONFIRM",
    text: "Amit Dave chairs the Shree Sailaxmi Foundation, a Rajkot-based foundation founded by Sairam Dave and devoted to preserving and passing on Gujarat’s cultural heritage: its language, its folk music, its stories and its traditions.",
    note: "Naming Sairam Dave as founder: publish only with Amit’s OK.",
    fallback:
      "Amit Dave chairs the Shree Sailaxmi Foundation, a Rajkot-based foundation devoted to preserving and passing on Gujarat’s cultural heritage: its language, its folk music, its stories and its traditions.",
  },
];

/** The foundation's philosophy, from sailaxmifoundation.com (CLIENT). */
export const philosophy = ["Preserve.", "Practise.", "Participate.", "Pass on."];

export const missionLines = [
  "Create stages for Gujarati language, literature and music, for masters and new voices alike.",
  "Strengthen education and child welfare through open conversation about parenting and teaching.",
  "Give practising artists financial and medical security, and build a lasting ecosystem for the arts.",
];

/** Self-reported by the foundation (CLIENT + CONFIRM): hidden in production until approved. */
export const reach: { figure: string; label: string; status: Status }[] = [
  { figure: "30,000+", label: "educators trained", status: "CONFIRM" },
  { figure: "7 lakh+", label: "people engaged through events and festivals", status: "CONFIRM" },
  { figure: "Hundreds", label: "of schools enriched with cultural, value-based learning", status: "CONFIRM" },
];

/**
 * Programme names from sailaxmifoundation.com (CLIENT). Glosses are editorial.
 * Copy credits the foundation, not Amit personally; confirm his role in each
 * and whether each programme is current or past.
 */
export const programmes: {
  group: string;
  items: { name: string; gloss: string; glossStatus: Status }[];
}[] = [
  {
    group: "Education",
    items: [
      {
        name: "Ka Kelavani No Ka",
        gloss: "The “ABC of education”; a programme for teachers.",
        glossStatus: "CONFIRM",
      },
      {
        name: "Varta nu Vavetar",
        gloss: "“Sowing stories”; training teachers in the art of storytelling.",
        glossStatus: "CLIENT",
      },
    ],
  },
  {
    group: "Community",
    items: [
      { name: "Chhandotsav", gloss: "A festival of Gujarati poetry and metre.", glossStatus: "CLIENT" },
      { name: "Mane Halardu Sambhre Re", gloss: "Reviving the Gujarati lullaby tradition.", glossStatus: "CLIENT" },
      {
        name: "Balpan Bachavo",
        gloss: "“Save childhood”; a campaign for the right to a childhood.",
        glossStatus: "CLIENT",
      },
    ],
  },
  {
    group: "For children",
    items: [
      { name: "Balvarta", gloss: "Children’s stories.", glossStatus: "CLIENT" },
      { name: "Baalgeet", gloss: "Children’s songs.", glossStatus: "CLIENT" },
    ],
  },
];

export const pastEvents: { name: string; gloss?: string }[] = [
  { name: "Perfect Parenting" },
  { name: "Bhasha nu Bhaavi", gloss: "the future of language" },
  { name: "Laughter Dose" },
  { name: "Haasyanjali" },
  { name: "Lokvaarta ni Raslahaan", gloss: "an evening of folk tales" },
  { name: "Jail Daayro", gloss: "a folk-music evening held for prison inmates" },
];

export const scouts = {
  heading: "Gujarat State Bharat Scouts & Guides",
  role: "IT Committee Head",
  years: {
    text: "2015–2018",
    status: "CONFIRM" as Status,
    note: "From the old site, where the same range repeats on unrelated rows. Confirm.",
  },
  blocks: [
    {
      status: "CONFIRM",
      text: "From 2015 to 2018 Amit Dave headed the IT Committee of the Gujarat State Bharat Scouts & Guides, part of the national scouting movement that has shaped generations of young Indians through service, discipline and self-reliance. He brought to it a practitioner’s command of technology: web platforms, digital publishing and media production.",
      note: "Confirm the years and the technology claim; ask for one concrete outcome (a portal launched, a system introduced).",
      fallback:
        "Amit Dave headed the IT Committee of the Gujarat State Bharat Scouts & Guides, part of the national scouting movement that has shaped generations of young Indians through service, discipline and self-reliance.",
    },
  ] as Block[],
};

/**
 * "Technology as a quiet superpower". Held as CONFIRM: the skills list comes
 * from the old site, which CONTENT-INVENTORY.md identifies as a stock template
 * with leftover demo content. Confirm the skills are Amit's before publishing.
 */
export const technology: { heading: string; block: Block } = {
  heading: "Technology as a quiet superpower",
  block: {
    status: "CONFIRM",
    text: "Few education leaders can also build a website. Amit’s toolkit spans newsroom production software and the web stack: PHP, Joomla, Drupal, Magento and Adobe’s media suite. That rare combination of editor, producer and technologist lets him take ideas from concept to screen without losing anything in translation.",
    note: "Skills are listed on the old template site alongside demo content. Confirm they are Amit’s own.",
  },
};
