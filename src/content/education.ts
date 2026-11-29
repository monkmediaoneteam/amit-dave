import type { Block, Fact, Status } from "./types";

export const education = {
  title: "Education",
  standfirst: "A school children are glad to walk into.",
};

export const problem: Block[] = [
  {
    status: "CLIENT",
    text: "Too many children in India carry school as a weight: heavy bags, heavy syllabi, heavy pressure, and too little that prepares them for life. Amit Dave’s work in education starts from a simple refusal to accept that. His goal is a **burdenless, skill-based system**: learning that is lighter to carry and stronger in what it builds.",
  },
];

export const nachiketaFacts: Fact[] = [
  { label: "Role", value: "Campus Director", status: "VERIFIED" },
  { label: "Where", value: "Jivraj Park, Ambika Township, Rajkot", status: "VERIFIED" },
  { label: "Classes", value: "Pre-nursery to Class 10", status: "VERIFIED" },
  {
    label: "Board",
    value: "Gujarat Secondary and Higher Secondary Education Board (GSEB)",
    status: "VERIFIED",
    note: "Third-party listing; confirm.",
  },
  { label: "Medium", value: "English and Gujarati", status: "VERIFIED", note: "Third-party listing; confirm." },
  {
    label: "Founded by",
    value: "Sairam Dave, with Amit Dave as campus director",
    status: "CONFIRM",
    note: "Verified by YourStory Gujarati, but publish only with Amit’s OK to name his brother.",
  },
];

export const nachiketaBody: Block[] = [
  {
    status: "CONFIRM",
    text: "Nachiketa began as an initiative of two brothers from Saurashtra: the poet and humorist Sairam Dave, and Amit Dave, a known name in Gujarati media. Their shared conviction was that schooling could be both rigorous and joyful.",
    note: "Public fact (YourStory Gujarati), but naming his brother on his own site is Amit’s choice.",
  },
  {
    status: "CONFIRM",
    text: "As Campus Director, Amit translates that conviction into daily practice. The school’s distinctive rituals have drawn press attention: each new student receives a tulsi plant to nurture, and classrooms take their names from nature, signalling from day one that learning here is about growing something, not just finishing a syllabus.",
    note: "Confirm the details of the nature-named classrooms.",
    fallback:
      "As Campus Director, Amit works on the conviction that schooling can be both rigorous and joyful, and translates it into daily practice. One of the school’s rituals has drawn press attention: each new student receives a tulsi plant to nurture, signalling from day one that learning here is about growing something, not just finishing a syllabus.",
  },
];

/** All four tiles are CONFIRM: specific pedagogy must not be implied unless true. */
export const principles: { title: string; line: string; status: Status }[] = [
  { title: "Lighter bags, deeper learning.", line: "Less rote, more understanding.", status: "CONFIRM" },
  { title: "Skills that travel.", line: "Communication, creativity, practical problem-solving.", status: "CONFIRM" },
  { title: "Rooted in language.", line: "Gujarati and English, side by side.", status: "CONFIRM" },
  {
    title: "Values by doing.",
    line: "Caring for a living plant teaches responsibility better than a lecture.",
    status: "CONFIRM",
  },
];

export const widerNetwork: Block = {
  status: "CONFIRM",
  text: "Public CBSE records show **Dholakiya International School, Gondal** (CBSE, senior secondary) as managed by the **Nachiketa Education and Charitable Trust**.",
  note: "Is this the same trust, and does Amit have a role there? If yes, add a card; if no, omit entirely.",
};

export const cta = {
  heading: "For parents and schools",
  body: "Parents, educators, school leaders: talk to Amit about admissions, parenting programmes or bringing skills-based learning to your school.",
  label: "Write to Amit",
  href: "/contact?topic=schools",
};
