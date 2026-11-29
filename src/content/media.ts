import type { Block, Status } from "./types";

export const media = {
  title: "Journalism & Media",
  standfirst: "Before he built schools, Amit Dave built bulletins: the nightly stories Gujarat tuned in to.",
};

/** The population figure in the brief is dropped so nothing implies personal reach. */
export const intro: Block[] = [
  {
    status: "CLIENT",
    text: "For the better part of his early career, Amit Dave worked where Gujarat’s news was made. As a bulletin producer and later a senior producer in Gujarati television, he helped decide what viewers across the state saw, in what order and with what context. It is a job that rewards speed, judgement and nerve, and it shaped the way he leads to this day.",
  },
];

export type RoleCard = {
  org: string;
  title: string;
  status: Status;
  note?: string;
  points: Block[];
};

export const roleCards: RoleCard[] = [
  {
    org: "ETV Gujarati News",
    title: "Crime Copy Editor to Bulletin Producer",
    status: "CLIENT",
    points: [
      { status: "CLIENT", text: "Joined on the crime desk, writing and editing copy under deadline." },
      {
        status: "CLIENT",
        text: "Promoted to bulletin producer within 60 days, taking responsibility for complete news bulletins.",
      },
      { status: "CLIENT", text: "Learned the core discipline of television: clarity, accuracy and timing." },
    ],
  },
  {
    org: "TV9 Gujarati",
    title: "Senior Producer",
    status: "CLIENT",
    points: [
      { status: "CLIENT", text: "Senior producer at one of Gujarat’s leading 24-hour Gujarati news channels." },
      { status: "CLIENT", text: "Led production of daily news bulletins and programmes." },
      {
        status: "CONFIRM",
        text: "Worked on what he describes as the first multimedia show produced in Gujarati in Gujarat.",
        note: "Confirm show name, year and the claim.",
        fallback: "Worked on pioneering multimedia programming in Gujarati.",
      },
    ],
  },
  {
    org: "Organisations to be confirmed",
    title: "Consultant Editor & Creative Consultant",
    status: "CONFIRM",
    note: "Titles appear on the old site without organisations or years.",
    points: [{ status: "CONFIRM", text: "Advises organisations on editorial direction, content and storytelling." }],
  },
];

export type MediaWork = {
  title: string; // show / bulletin / special
  channel: "ETV Gujarati News" | "TV9 Gujarati" | (string & {});
  year: string;
  role: string; // e.g. "Producer", "Conceptual Director"
  summary: string; // 40-60 words, third person
  link?: string; // YouTube / archive link
  image?: string;
  status: "CLIENT" | "CONFIRM";
};

/**
 * SLOT. Q19 lists 6-10 works but the handwriting cannot be transcribed.
 * The "Selected work" grid appears automatically once entries are added.
 * Q8's "Conceptual Director" / "Director" titles attach to specific works here.
 */
export const mediaWork: MediaWork[] = [];

/** Q16 (CLIENT). Shown as his stated values, not as a verbatim quotation, until the wording is confirmed. */
export const creed = {
  lines: ["Perfection.", "Never give up.", "Whatever is happening is for good."],
  attribution: "Amit Dave, on the values he works by",
};
