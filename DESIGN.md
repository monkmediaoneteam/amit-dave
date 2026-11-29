# DESIGN.md: amitdave.net

Rules that keep future work consistent, each with the instruction it came from. Written for an agent that has not seen this project. Read before building or changing UI.

## Direction (2026-11-29, second round)

The owner supplied a **reference landing page** (a personal-brand template: dark photo hero with a stats strip, lavender partner band, about block with an overlapping card, image service cards, accordion beside a photo, rounded dark feature panel, giant name in the footer) and asked for the site to follow it. Pictures will be added by the owner later. The home page follows that structure section by section; inner pages share its skin.

Where the reference shows proof we do not have (statistics, client logos, testimonials, blog posts, a video), the slot is filled with confirmed content or left out: the hero strip carries his three roles, the feature panel carries the mission, testimonials and writing stay hidden until real entries exist. A premium presentation must never make unverified content look verified.

This supersedes earlier rules: violet is now the accent, soft lavender washes are allowed, and text may sit over the hero photograph under a dark veil.

## Colour

- Paper `#FFF`, ink `#131218`, violet accent `#6D4DE0` (press `#5939C9`, soft `#B9A6FF` on ink), tint `#F5F2FD`, lilac `#E6DEFA` (empty photo slots). Draft yellow `#FFD84D` is reserved for "Needs confirmation".
- One gradient only: `--wash`, the pale lavender-to-white wash behind the institutions strip and the mission panel. No other gradients, no saturated colour slabs larger than a card.
- Tokens live in `src/app/styles.css`. Never a raw hex in a component. Tones: `data-tone="tint" | "night" | "wash"`; text from `--fg` / `--fg-2`, accent from `--mark`.
- Night tone: hero, page heads, the mission panel. The footer is white.

## Typography

- **Inter Tight (500/600) for display, Inter for text.** Headings are tight (`-0.035em`), one or two words coloured with `<em>` (never italic).
- Eyebrows are small, sentence case, with a short rule before them. Buttons and links are sentence case.

## Components

- **Buttons** are violet pills with a white arrow disc (`.btn`); ghost variant for secondary.
- **Cards** have a 20px radius (`--r`). Arena cards: the first is violet, the rest turn violet on hover.
- **Picture slots** come from `src/content/photos.ts` via `<Photo>`. An empty slot shows a lilac panel with its brief so the owner can see where each picture goes; set `src` to fill it. The hero keeps the cutout portrait in a violet arch until a wide hero photograph is set.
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
- Broadcaster logos (ETV, TV9) render as wordmarks until usage rights are confirmed.
