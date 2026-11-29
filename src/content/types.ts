/**
 * Content models. All site copy lives in src/content as typed data and every
 * fact or block keeps its status tag (see the content master document, §0):
 *
 *   VERIFIED  confirmed by an independent public source. Published.
 *   CLIENT    from Amit's questionnaire or his previous site. Published once
 *             Amit approves the master document.
 *   CONFIRM   conflicting, illegible or unverified. NEVER rendered in
 *             production. Shown only when NEXT_PUBLIC_SHOW_DRAFT=true, with a
 *             yellow "Needs confirmation" badge.
 *
 * SLOT content (awards, press, metrics, testimonials, selected work) is an
 * empty array: the section and its heading render nothing until it is filled.
 *
 * Voice: third person (questionnaire Q26). Only the contact page addresses
 * the visitor directly.
 */

export type Status = "VERIFIED" | "CLIENT" | "CONFIRM";

/**
 * A paragraph. `**double asterisks**` mark bold. A CONFIRM block may carry a
 * `fallback`: the softer, publishable wording used in production instead.
 */
export type Block = {
  text: string;
  status: Status;
  /** Shown beside the badge in draft mode: what has to be confirmed. */
  note?: string;
  fallback?: string;
};

export type Fact = { label: string; value: string; status: Status; note?: string };
