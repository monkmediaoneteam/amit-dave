/**
 * The site's content as nine documents. These values are the defaults that
 * ship with the code; the admin panel stores an edited copy of a document in
 * Postgres (table `site_content`) and `getDoc()` in src/lib/content.ts returns
 * that copy when it exists.
 */
import * as culture from "./culture";
import * as education from "./education";
import * as home from "./home";
import * as media from "./media";
import { photos } from "./photos";
import { press, proofCopy, recognition, testimonials } from "./proof";
import { portrait, site, socials, topics } from "./site";
import * as story from "./story";
import { articles } from "./writing";

export const defaults = {
  site: { site, portrait, socials, topics },
  home: {
    hero: home.hero,
    strip: home.strip,
    about: home.about,
    arenas: home.arenas,
    leading: home.leading,
    values: home.values,
    mission: home.mission,
    numbers: home.numbers,
    nextChapter: home.nextChapter,
  },
  photos: { photos },
  story: { story: story.story, sections: story.sections, timeline: story.timeline },
  media: {
    media: media.media,
    intro: media.intro,
    roleCards: media.roleCards,
    mediaWork: media.mediaWork,
    creed: media.creed,
  },
  education: {
    education: education.education,
    problem: education.problem,
    nachiketaFacts: education.nachiketaFacts,
    nachiketaBody: education.nachiketaBody,
    principles: education.principles,
    widerNetwork: education.widerNetwork,
    cta: education.cta,
  },
  culture: {
    culture: culture.culture,
    foundationIntro: culture.foundationIntro,
    philosophy: culture.philosophy,
    missionLines: culture.missionLines,
    reach: culture.reach,
    programmes: culture.programmes,
    pastEvents: culture.pastEvents,
    scouts: culture.scouts,
    technology: culture.technology,
  },
  proof: { recognition, press, testimonials, proofCopy },
  writing: { articles },
};

export type Docs = typeof defaults;
export type DocKey = keyof Docs;


export const isDocKey = (k: string): k is DocKey => Object.hasOwn(defaults, k);

/** How each document is presented in the admin panel. */
export const docInfo: Record<DocKey, { title: string; about: string; path: string }> = {
  home: { title: "Home page", about: "Hero, about, arenas, leading today, values, mission, numbers, next chapter.", path: "/" },
  photos: { title: "Pictures", about: "The hero background and the six picture slots on the home page.", path: "/" },
  story: { title: "Story", about: "The story sections and the timeline.", path: "/story" },
  media: { title: "Journalism & Media", about: "Intro, role cards, selected work, values.", path: "/media" },
  education: { title: "Education", about: "Nachiketa facts and copy, principles, call to action.", path: "/education" },
  culture: { title: "Culture & Community", about: "Foundation, programmes, past events, Scouts & Guides.", path: "/culture" },
  proof: { title: "Recognition, press, testimonials", about: "Each section appears on the site once it has entries.", path: "/" },
  writing: { title: "Writing", about: "Articles and videos. The page and its menu item appear with the first entry.", path: "/writing" },
  site: { title: "Site details", about: "Name, email, location, search description, social links, enquiry topics.", path: "/" },
};

/** In the order the admin panel lists them. */
export const docKeys = Object.keys(docInfo) as DocKey[];

/**
 * Blank entries for lists that start empty, so the admin panel knows what
 * fields a new entry has. Keyed by "document.field".
 */
export const templates: Record<string, unknown> = {
  "proof.recognition": { title: "", conferredBy: "", year: "", note: "", evidenceUrl: "", status: "CONFIRM" },
  "proof.testimonials": { quote: "", name: "", role: "", consentOnFile: false },
  "media.mediaWork": { title: "", channel: "", year: "", role: "", summary: "", link: "", image: "", status: "CONFIRM" },
  "writing.articles": { slug: "", title: "", date: "", type: "article", summary: "", body: "", videoUrl: "", status: "CLIENT" },
};
