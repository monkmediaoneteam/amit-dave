import type { Block, Status } from "./types";

export type StorySection = {
  id: string;
  heading: string;
  /** A date range beside the heading, with its own status. */
  when?: { text: string; status: Status; note?: string };
  /** A CONFIRM section is hidden entirely in production. */
  status: Status;
  note?: string;
  blocks: Block[];
};

export const story = {
  title: "The Story",
  standfirst:
    "A newsroom producer who decided the most important story in Gujarat was what happens in its classrooms.",
};

export const sections: StorySection[] = [
  {
    id: "roots",
    heading: "Roots",
    status: "CONFIRM",
    note: "Whole subsection: family details come from the Sailaxmi Foundation site and a YourStory Gujarati feature; Gondal roots are unverified; Q13 (where he grew up) is illegible. Ask Amit whether his brother should be named on his own site.",
    blocks: [
      {
        status: "CONFIRM",
        text: "Amit Dave grew up in Saurashtra, in a family where teaching was not a profession but a way of life. His father, Vishnuprasad Dave, is honoured by the Sailaxmi Foundation as its inspiration, and the values of that household (discipline, language, story and service) run through everything Amit has built since.",
      },
      {
        status: "CONFIRM",
        text: "He is the brother of Sairam Dave, the Gujarati poet, humorist and folklorist. The two brothers share a conviction that Gujarat’s children deserve an education that is joyful, rooted in their own language and culture, and useful for the lives they will actually lead.",
      },
    ],
  },
  {
    id: "journalist",
    heading: "The making of a journalist",
    status: "CLIENT",
    blocks: [
      {
        status: "CLIENT",
        text: "Amit trained in journalism and mass communication, then walked into a television newsroom at a moment when Gujarati-language news was becoming a 24-hour habit for millions of households.",
      },
      {
        status: "CONFIRM",
        text: "Qualification: Bachelor in Journalism & Mass Communication, Shree Arjunlal Hirani College of Journalism.",
        note: "The old site says Bachelor; the questionnaire (Q14) mentions a Master’s in Journalism. Which degrees, institutions and years are correct?",
      },
    ],
  },
  {
    id: "newsroom",
    heading: "The Newsroom",
    when: { text: "c. 2007 onward", status: "CONFIRM", note: "Q14 suggests ETV ~2007, TV9 ~2009." },
    status: "CLIENT",
    blocks: [
      {
        status: "CLIENT",
        text: "He began at **ETV Gujarati News**, starting on the crime desk as a copy editor. Within **60 days** he had moved up to **bulletin producer**, responsible for shaping entire news bulletins on air: what leads, what follows, how a day’s events become a story a viewer can follow.",
      },
      {
        status: "CLIENT",
        text: "He went on to **TV9 Gujarati**, one of the state’s leading 24-hour news channels, where he rose to **Senior Producer**.",
      },
      {
        status: "CONFIRM",
        text: "There he worked on programming that pushed Gujarati television forward, including what he describes as the first multimedia show produced in Gujarati in Gujarat.",
        note: "Get the show name, year and what made it a first.",
        fallback: "There he worked on pioneering multimedia programming in Gujarati.",
      },
      {
        status: "CLIENT",
        text: "Television taught him three things he would carry into every later role: how to make complex ideas clear, how to lead a team against a clock, and how to earn trust from an audience that can switch you off at any moment.",
      },
    ],
  },
  {
    id: "systems",
    heading: "From telling stories to building systems",
    status: "CLIENT",
    blocks: [
      {
        status: "CLIENT",
        text: "At some point the question changed. Reporting on the state of education was no longer enough; he wanted to change it.",
      },
      {
        status: "CONFIRM",
        text: "Amit moved from the newsroom into institution building. He became Chairman of the **Shree Sailaxmi Foundation**, a cultural and educational foundation working across Gujarat, and served as **IT Committee Head of the Gujarat State Bharat Scouts & Guides** (2015–2018), bringing a technologist’s eye to one of the country’s oldest youth movements.",
        note: "Years 2015–2018 come only from the old site, where the same range repeats on unrelated rows (template values). Confirm before publishing. Also confirm the Sailaxmi start year (old site 2011; foundation founded 2013).",
        fallback:
          "Amit moved from the newsroom into institution building. He became Chairman of the **Shree Sailaxmi Foundation**, a cultural and educational foundation working across Gujarat, and served as **IT Committee Head of the Gujarat State Bharat Scouts & Guides**, bringing a technologist’s eye to one of the country’s oldest youth movements.",
      },
      {
        status: "CONFIRM",
        text: "He also worked as a consultant editor and creative consultant, lending his media instincts to other organisations’ storytelling.",
        note: "The old site lists these titles without organisations. Get organisations and years, or cut.",
      },
    ],
  },
  {
    id: "campus",
    heading: "The Campus",
    status: "VERIFIED",
    blocks: [
      {
        status: "CLIENT",
        text: "Today Amit is **Campus Director of Nachiketa Schooling System** in Rajkot. Nachiketa is named after the boy in the Katha Upanishad who would not stop asking questions, even of Death, until he understood. It is a fitting name for a school built on the belief that curiosity, not memorisation, is the foundation of learning.",
      },
      {
        status: "CONFIRM",
        text: "Under his direction the campus has become known for doing ordinary things differently. Every child who joins receives a **tulsi sapling** to care for. Classrooms are named after the natural world rather than by letters. The aim is a school children are glad to walk into, not one they wait to leave.",
        note: "Nature-named classrooms are indicated in the YourStory article; confirm the details.",
        fallback:
          "Under his direction the campus has become known for doing ordinary things differently. Every child who joins receives a **tulsi sapling** to care for. The aim is a school children are glad to walk into, not one they wait to leave.",
      },
    ],
  },
  {
    id: "drive",
    heading: "What drives him",
    status: "CLIENT",
    blocks: [
      {
        status: "CLIENT",
        text: "Ask Amit what connects a crime desk, a scout movement, a folk-music festival and a primary-school classroom, and his answer is consistent: **a burdenless education, and a system that builds skills.** Children should leave school able to think, make, speak and belong, not only to pass.",
      },
    ],
  },
];

export type TimelineEntry = {
  year: string;
  /** CONFIRM years render role-only (no year) in production. */
  yearStatus: Status;
  label: string;
  org: string;
  /** A CONFIRM entry is hidden entirely in production. */
  status: Status;
  note?: string;
};

export const timeline: TimelineEntry[] = [
  {
    year: "Year?",
    yearStatus: "CONFIRM",
    label: "Journalism & Mass Communication",
    org: "Shree Arjunlal Hirani College of Journalism",
    status: "CONFIRM",
    note: "Degree and institution conflict between sources.",
  },
  {
    year: "c. 2007",
    yearStatus: "CONFIRM",
    label: "Crime copy editor to Bulletin Producer in 60 days",
    org: "ETV Gujarati News",
    status: "CLIENT",
  },
  { year: "c. 2009", yearStatus: "CONFIRM", label: "Senior Producer", org: "TV9 Gujarati", status: "CLIENT" },
  { year: "Year?", yearStatus: "CONFIRM", label: "Chairman", org: "Shree Sailaxmi Foundation", status: "CLIENT" },
  {
    year: "2015–2018",
    yearStatus: "CONFIRM",
    label: "IT Committee Head",
    org: "Gujarat State Bharat Scouts & Guides",
    status: "CLIENT",
    note: "Years from the old site's template values.",
  },
  { year: "Year?", yearStatus: "CONFIRM", label: "Campus Director", org: "Nachiketa Schooling System", status: "VERIFIED" },
  { year: "Next", yearStatus: "CLIENT", label: "Books · Films · Shows", org: "In development, not announced", status: "CLIENT" },
];
