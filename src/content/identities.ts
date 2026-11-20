import type { Identity } from "./types";

/**
 * The five ways of working, in first person. Each line restates only what the
 * questionnaire and the current public site support. Provisional until Amit approves.
 */
export const identities: Identity[] = [
  {
    id: "journalism",
    n: "01",
    title: "Journalism",
    line: "I spent years in Gujarati television newsrooms, including ETV Gujarati and TV9, from the bulletin desk to senior producer.",
    href: "/journalism-media",
    cta: "The newsroom years",
  },
  {
    id: "media",
    n: "02",
    title: "Media & Production",
    line: "I've produced daily news bulletins and programmes.",
    href: "/journalism-media#production",
    cta: "Programmes",
  },
  {
    id: "storytelling",
    n: "03",
    title: "Storytelling",
    line: "I work on the concept and direction of shows and programmes.",
    href: "/story",
    cta: "My story",
  },
  {
    id: "education",
    n: "04",
    title: "Education",
    line: "I'm Campus Director at Nachiketa Schooling System, working toward a burdenless, skill-based education.",
    href: "/education-initiatives",
    cta: "The school",
  },
  {
    id: "initiatives",
    n: "05",
    title: "Social Initiatives",
    line: "I chair Shree Sailaxmi Foundation and serve as IT committee head at Bharat Scouts & Guides Gujarat.",
    href: "/education-initiatives#foundation",
    cta: "The foundation",
  },
];
