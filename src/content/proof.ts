import type { Status } from "./types";

/**
 * Recognition, press and testimonials: structured SLOTS. Nothing here may be
 * invented. Each section (heading included) renders only when its array has
 * publishable entries.
 *
 * Family honours are not Amit's: Sairam Dave's Gujarat Gaurav Award must never
 * appear in this Recognition list.
 */

export type Recognition = {
  title: string; // award / honour name
  conferredBy: string;
  year: string;
  note?: string;
  evidenceUrl?: string; // required before status can be VERIFIED
  status: Status;
};
export const recognition: Recognition[] = []; // SLOT

export type PressItem = {
  outlet: string;
  headline: string;
  /** Leave undefined until the publication date is confirmed. */
  date?: string;
  url: string;
  language: "Gujarati" | "English" | "Hindi";
  status: "VERIFIED";
};
export const press: PressItem[] = [
  {
    outlet: "YourStory (Gujarati)",
    headline: "‘Nachiketa’: a school where every child receives a tulsi plant on admission",
    // date: CONFIRM
    url: "https://yourstory.com/gujarati/670da561d4--quot-nachiketa-39-are-the-same-as-you-take-your-child-to-a-school-where-admission-basil-",
    language: "Gujarati",
    status: "VERIFIED",
  },
];

export type Testimonial = { quote: string; name: string; role: string; consentOnFile: boolean };
export const testimonials: Testimonial[] = []; // SLOT: rendered only if consentOnFile

export const proofCopy = {
  recognition: { heading: "Recognition", intro: "Honours conferred on Amit Dave and the institutions he leads." },
  press: { heading: "In the press" },
  testimonials: { heading: "In their words" },
} as const;
