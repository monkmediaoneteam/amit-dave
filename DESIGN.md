# DESIGN.md: amitdave.net

Rules that keep future work consistent, each with the instruction it came from. Written for an agent that has not seen this project. Read before building or changing UI.

## Direction (2026-11-29, second round)

The owner supplied a **reference landing page** (a personal-brand template: dark photo hero with a stats strip, lavender partner band, about block with an overlapping card, image service cards, accordion beside a photo, rounded dark feature panel, giant name in the footer) and asked for the site to follow it. Pictures will be added by the owner later. The home page follows that structure section by section; inner pages share its skin.

Where the reference shows proof we do not have (statistics, client logos, testimonials, blog posts, a video), the slot is filled with confirmed content or left out: the hero strip carries his three roles, the feature panel carries the mission, testimonials and writing stay hidden until real entries exist. A premium presentation must never make unverified content look verified.

Text may sit over the hero photograph under a dark veil.

## Colour (saffron, 2026-11-29 third round)

The owner asked for saffron in place of the reference's purple, and for a tighter, less spaced-out page.

- Paper `#FFF`, ink `#131218`, saffron `#F58A1F` (press `#E27508`), tint `#F5F5F7` (neutral, never beige), draft yellow `#FFE45C`.
- **Saffron is a background for ink text** (buttons, the first arena card, the portrait arch). White text on saffron fails contrast, so never use it.
- **Accent-coloured text on white uses `--accent-ink` `#B84C00`**; on ink it uses `--accent-soft` `#FFB066`. Components use `--mark`, which picks the right one per tone.
- One gradient: `--wash`, a pale saffron-to-white wash behind the institutions strip and mission panel. The hero photograph also carries a dark veil (left-weighted on wide screens) so the headline stays readable.
- Tokens live in `src/app/styles.css`. Never a raw hex in a component.

## Density

Section padding is `--section` (48 to 88px). Keep new sections on that token; do not add taller bespoke padding. Checked at 360, 390, 768, 1024 and 1440px with no horizontal overflow.

## Typography

- **Inter Tight (500/600) for display, Inter for text.** Headings are tight (`-0.035em`), one or two words coloured with `<em>` (never italic).
- Eyebrows are small, sentence case, with a short rule before them. Buttons and links are sentence case.

## Components

- **Buttons** are saffron pills with ink text and an ink arrow disc (`.btn`); ghost variant for secondary.
- **Cards** have a 20px radius (`--r`). Arena cards: the first is saffron, the rest turn saffron on hover.
- **Picture slots** come from `src/content/photos.ts` via `<Photo>`. An empty slot shows a grey panel with its brief; pictures are uploaded in the admin panel. The hero is a full-section background photograph; until one is uploaded the cutout portrait stands in a saffron arch.
- Empty proof SLOTS (recognition, testimonials, selected work, writing) render nothing, heading included. No "coming soon".
- One rounded dark statement panel per page (mission on Home, values on Media, the foundation's four words on Culture).
- Footer: links and email pill, the name at full width (second word greyed), small print.
- No marquee, no filler tickers, no cursor effects.

## Voice

- **Third person** ("Amit Dave leads…"), Indian English spelling. Only `/contact` addresses the visitor.
- Assured, not boastful. Banned: visionary, thought leader, renowned, legendary, world-class, passionate, dynamic.
- Institution-level figures stay attributed to the institution. Future work is always phrased as intent.

## Content status (see `src/content/types.ts`)

Every fact or block carries `VERIFIED`, `CLIENT` or `CONFIRM`. `CONFIRM` never renders in production; with `NEXT_PUBLIC_SHOW_DRAFT=true` it renders inside a yellow dashed frame with a "Needs confirmation" badge (`components/Draft.tsx`). Do not style draft content to look finished.

## Motion

- Curves: `--ease-out` and `--ease-in-out`. Never `ease-in`, `transition: all` or `scale(0)`.
- Entrances are plain CSS: `.rise` on hero and page heads (once, ≤800ms), `.reveal` via scroll-driven `animation-timeline: view()` where supported. Nothing waits for hydration and nothing is hidden if the feature is missing.
- UI transitions under 300ms. Every `:hover` is inside `@media (hover: hover) and (pointer: fine)`. Press feedback is `scale(0.97)`.
- `prefers-reduced-motion`: no entrances; `MotionConfig reducedMotion="user"` covers the header.

## Libraries

| Need | Library | Where |
| --- | --- | --- |
| Form, field, validation | **Base UI** | `ContactForm` |
| Mobile menu sheet, drag to dismiss | **Vaul** | `MobileNavigation` |
| Toasts | **Sonner** | form feedback |
| Header hide/show, shared nav underline | **Motion** | `SiteHeader`, `NavLinks` |
| Icons | **lucide-react** | hero role strip |
| Share image | **Satori** (`next/og`) | `opengraph-image.tsx` |

## Photography

- See `ASSETS.md` for the slot list. The supplied portrait is a 467 × 550 px cutout, capped at 460 px wide.
- All five logos are shown, including the two broadcasters (ETV, TV9), by the owner's decision. They are third-party marks: set `logoStatus` to `CONFIRM` to fall back to a wordmark.

## Admin panel

`/admin` has its own plain stylesheet (`src/app/admin/admin.css`) and layout, separate from the public site. Keep it dense and utilitarian; do not bring the public site's display styling into it.
