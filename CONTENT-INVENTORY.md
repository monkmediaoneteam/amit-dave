# Content inventory

> **Update, 2026-11-29.** The owner supplied the *Website Content Master Document* (draft copy v1, pending Amit's sign-off). It is now the source of truth for site copy and supersedes the three-state table below where they differ. Its fact register (§13) is implemented as status tags in `src/content/*.ts`:
>
> - `VERIFIED` and `CLIENT` render. `CLIENT` assumes Amit approves the master document; nothing has been signed off yet.
> - `CONFIRM` renders only with `NEXT_PUBLIC_SHOW_DRAFT=true`, with a "Needs confirmation" badge.
> - SLOT arrays (recognition, testimonials, selected media work, writing) are empty and render nothing.
>
> Two places where this inventory is stricter than the master document, and the stricter reading was kept (both are `CONFIRM` in code):
>
> 1. **Scouts years "2015–2018".** The master document tags them `CLIENT`; this inventory found the same range repeated on unrelated rows of the old template site. Role is published, years are not.
> 2. **Technology skills (PHP, Joomla, Drupal, Magento, §7.4).** The master document tags them `CLIENT`; this inventory lists them among the old template's leftovers. The "quiet superpower" block and the technology sentence in the Scouts copy are draft-only.
>
> Also held as `CONFIRM`: every mention of Sairam Dave (publish only with Amit's OK), the Roots section, degree details, all years, the "first multimedia show" claim (softer line published), consultant titles, the foundation's reach figures, the four education principle tiles, the Dholakiya school link, nature-named classrooms, the Facebook link, ETV/TV9 logos (now shown, by the owner's decision).

The original inventory follows for reference.

Sources: the handwritten questionnaire (4 photographed pages, Q1–Q35), `context.md`, `guide.md`, and the **current public amitdave.net**.

Three states: **Verified** (shown as fact), **Pending** (shown, but needs Amit's approval), **Held back** (not on the site at all).

Findings worth knowing first:

- The current amitdave.net is a stock "Materialize" portfolio template with leftovers: Lorem ipsum education blurbs, a Skype id `linda.smith`, skills like "php, joomla, magento, drupal", and project cards for "Envato / Themeforest / Videohive". **None of that was used.** Its dates are also the template's (identical "2015 – 2018" on unrelated rows), so **no years are published anywhere**.
- `context.md` and the handwriting **disagree** in places (the dates in Q14 read differently on the page than in the summary; Q13 reads as "ETV Ramoji Film City" on the page, "old/walled city" in the summary). Those answers are held back until Amit confirms.
- The legacy site says *Bachelor* in Journalism & Mass Communication; `context.md` says *Master's*. Education is not stated on the new site.

## Verified (both sources agree, or unambiguous in the questionnaire)

| Fact | Where | Source |
| --- | --- | --- |
| Name: Amit Dave | everywhere | Q-form header, domain |
| Campus Director, Nachiketa Schooling System (current) | Work, Education, Home | Q8 + legacy site |
| Chairman, Shree Sailaxmi Foundation (current) | Work, Education, Home | Q8 + legacy site |
| Senior Producer (past), Bulletin Producer (past) | Work, Journalism | Q8 "Past" + legacy "Ex." titles |
| Television newsroom years at ETV Gujarati and TV9 | Journalism, Story, Home | Q8, Q14 |
| English only | whole site | Q6 |
| Third-person voice | whole site | Q26 |
| Values "Perfection. Never give up." | Home, Story | Q16 |
| Future: books, shows, projects | Work, Story | Q28 |
| Photo shoot to be planned | placeholders | Q32 |

## Pending (on the site; needs approval)

| Item | Why pending | Action |
| --- | --- | --- |
| Motto wording: "Whatever happens is for good." | Q17 is handwritten; the guide's wording is used. The page may read "…is happening is for good…" | Confirm exact wording. Until then it is set without quote marks and unattributed. |
| "Burdenless education / skill-based education system" as the thread | Q9 is partly legible; the end of the line is unclear | Approve the sentence; it appears on Home, Story, Education. |
| IT Committee Head, Gujarat State Bharat Scouts & Guides | Legacy site only; its years are template values | Confirm role and whether it is past or current. Shown without years or status. |
| Title-to-organisation pairing (Bulletin Producer → ETV Gujarati; Senior Producer → TV9) | Inferred from the table's rows | Confirm. |
| "Began in Gujarati television news" / "producing daily bulletins and programmes" / "conceptual direction for shows" | Q8, Q14, Q18, partly legible | Confirm wording; "conceptual direction" is the weakest. |
| Location "Rajkot, Gujarat" | Legacy site address | Confirm public use. |
| Email `amit@amitdave.net` | Legacy site | Confirm it is monitored; set in `src/content/site.ts`. |
| Descriptor "Journalism. Storytelling. Education. Beyond." | The brief marks it provisional | Approve or replace. |
| Palette (white, black, blue, soft tint) | Chosen by you after two rounds of feedback; Amit has not seen it (Q30, Q31 blank) | Show Amit. |

## Held back (not on the site)

| Question | Why |
| --- | --- |
| Q7 one-sentence introduction | Blank |
| Q10 three words / one unwanted word | Blank |
| Q11 admired brands | Handwriting unreadable |
| Q12 positioning (Storyteller / Institution Builder / Public Servant) | No selection visible |
| Q13 upbringing | Readings conflict |
| Q14 turning points and dates | Readings conflict; no dates published |
| Q15 "crime copy editor to bulletin producer in 60 days"; "1st multimedia show of Gujarat in Gujarati" | Plausible, handwritten, and "first" claims need proof |
| Q8 further rows (Director, Conceptual Director, other organisations, e.g. "Tatvamasi…", "Sajeevan…") | Handwriting unreadable |
| Q19 best 6–10 works (names such as "Radhaji", "Namotsav", "KL"…) | Not reliably readable. Needs a typed list, links and media. |
| Q20–Q23 impact numbers, awards, press, testimonials | Blank |
| Q24 formats | Marks unclear; the site only says formats are "under consideration" |
| Q25 topics, Q27 social profiles, Q29 enquiries | Blank |
| Q33 domain / hosting owner ("own" / "team") | Unclear. Confirm who holds the login before launch. |
| Q34 phone number and who answers | Not confidently legible; **not published**. Obtain verified number and consent. |
| Date of birth, street address, phone from the legacy site | Personal data; not reused |

## What is needed from Amit

1. Typed list of 6–10 projects: title, his actual role, organisation, year, one line, link or media.
2. Confirmed role history with years.
3. Approval of the Pending table above.
4. Verified public contact details and who answers enquiries.
5. Portrait and on-location photography (see `ASSETS.md`).

## Journey order (needs Amit)

The home and Story pages show the career as three stages: **Newsroom** (ETV Gujarati, TV9), **Public service** (Shree Sailaxmi Foundation, Bharat Scouts & Guides), **Education** (Nachiketa Schooling System). No years are shown. The *order* of "Public service" and "Education" is a guess: the sources do not say which came first. Confirm it, or reorder `src/content/journey.ts`.

Also confirm: the IT Committee Head role (Scouts) is still `pending`, and the hero line "Former TV news producer" is inferred from the two past producer roles.
