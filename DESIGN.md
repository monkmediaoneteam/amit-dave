# DESIGN.md: amitdave.net

Rules that keep future work consistent, each with the instruction it came from. Written for an agent that has not seen this project. Read before building or changing UI.

## Direction (2026-11-29)

The owner asked for a site that "looks more premium and should feel like a personal branding website for a prominent figure", and supplied the content master document (third person, four arenas, status-tagged facts). The effect comes from **scale, framing, typography, photography and sequencing**, never from invented claims. A premium presentation must never make unverified content look verified.

This revision supersedes three earlier rules: the voice is now third person, the display face is a serif, and the dark ink tone is used for the hero, every page head, the mission band and the footer.

## What was rejected earlier (and must not come back)

Owner feedback, 2026-11-20:

1. Pale, beige, "faded" colours → white background with saturated colour.
2. "Heavy purple yellow in bg doesn't look good" → no solid purple, bright blue or gold slabs. Gold is an accent on ink only (a word, a full stop, a numeral), never a background.
3. Gradients, tickers over the image, vibe-coded horizontal lines, "Chapter 1…2" pills on every block.

## Colour

- **Flat colour only. No gradients, anywhere.** Paper `#FFF`, ink `#0A0F1F`, panel `#141B33` (the arch behind the portrait), accent blue `#1C4EFF`, cool tint `#F4F6FB`, gold `#E8B65A` (accent on ink only). Draft yellow `#FFD84D` is reserved for "Needs confirmation". (Underline and select-arrow effects use `linear-gradient` as a drawing trick with one solid colour; that is not a visual gradient.)
- Tokens live in `src/app/styles.css`. Never a raw hex in a component. Tones are `data-tone="tint"` and `data-tone="night"`; text colour comes from `--fg` / `--fg-2`, the accent from `--mark` (blue on paper, gold on ink).
- Night tone: hero, page heads, the one statement band per page, footer. Body sections are paper or tint.

## Typography

- **Newsreader (serif, weight 400) for display, Inter for text.** Display is set large and tight (`-0.02em` to `-0.045em`), never bold. The name in the hero is the largest thing on the site.
- Labels, buttons and nav are small uppercase Inter with wide tracking (`.eyebrow`, `.btn`, `.text-link`).
- `<em>` is never italic; it is coloured (`--mark`).

## Layout and ornament

- Separate things with space, scale and tone. Hairlines only where they structure a list of records (timeline, fact sheet, press rows, form fields).
- One eyebrow per block at most. Chapter numerals `01 02 03` appear once, on the home journey teaser.
- **Nothing sits on top of a photograph.** The portrait stands in a flat arch on the hero's bottom edge.
- **No placeholder frames, no "coming soon".** Empty SLOT sections render nothing, heading included.
- No marquee, no filler tickers, no cursor effects.
- One full-bleed statement band per page (mission on Home, values on Media, the foundation's four words on Culture).
- The footer is the closing call to action: one large email address, links, location, copyright.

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
| Share image | **Satori** (`next/og`) | `opengraph-image.tsx` |

## Photography

- The portrait (`public/images/amit-dave-portrait.webp`) is a transparent cutout, only 467 × 550 px, so it is capped at 500 px wide. A larger cutout from the planned shoot (Q32) will let the hero figure grow. `amit-dave-portrait.jpg` (flattened on white) is for the share image and structured data.
- Broadcaster logos (ETV, TV9) render as wordmarks in the site's own type until usage rights are confirmed.
