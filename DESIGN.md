# DESIGN.md: amitdave.net

Rules that keep future work consistent, each with the instruction it came from. Written for an agent that has not seen this project. Read before building or changing UI.

## What was rejected (and must not come back)

User feedback, 2026-11-20, in order:

1. Pale, beige, "faded" colours → white background with saturated colour.
2. "Heavy purple yellow in bg doesn't look good" → no solid purple, blue or gold slabs.
3. "Still sloppy patterns like those purple/yellow gradients and tickers over image… Chapter 1…2… third person… vibe-coded horizontal lines, footer style" → everything below.

## Color

- **Flat colour only. No gradients, anywhere.** White `#FFF`, black `#0B0B0F`, one accent blue `#1C4EFF`, one soft tint `#F3F6FF`. Gold `#F3C161` appears only as the accent on the night tone. (Underline and select-arrow effects use `linear-gradient` as a drawing trick with a single solid colour; that is not a visual gradient.)
- Tokens live in `src/app/styles.css`. Never a raw hex in a component. Tones are `data-tone="tint"` and `data-tone="night"`; text colour comes from `--fg` / `--fg-2`.
- The night tone is used for the footer and the Journalism page head only. Do not add more dark sections.

## Layout and ornament

- **No decorative horizontal rules.** Separate things with space, scale and weight. Borders are allowed only where they carry meaning (form fields).
- **No "Chapter 01 / 02" labels, numbered pills, eyebrow stacks on every block.** One small eyebrow on a page head is enough.
- **Nothing sits on top of a photograph.** No chips, badges, captions or tickers over the portrait. It stands directly on the page and rests on the next section's edge.
- **No placeholder frames on live pages.** If there is no photo, there is no frame. Empty lists show one plain sentence or nothing, never a ghost row.
- **No marquee, no filler tickers.**
- The footer is the call to action: one large email address, a row of links, a copyright line.

## Typography

- **Poppins (500/600) for headlines, Inter for everything else.** Headlines are tight (`-0.045em` to `-0.065em`). Weight 600 for the hero name, page `h1` and motto; 500 for section headings and index rows. `<em>` is never italic; it is coloured (`--mark`).

## Voice

- **First person ("I"), confirmed facts only.** (User, 2026-11-20: the third-person copy felt wrong. Note Q26 on the questionnaire says third person; confirm with Amit.) Copy restates facts from `CONTENT-INVENTORY.md`; it never adds feelings, claims, superlatives or dates.
- Short, plain sentences. No marketing phrases.

## Libraries (from the pick-ui-library skill) and why

| Need | Library | Where |
| --- | --- | --- |
| Accordion | **Base UI** | role index (`IdentityIndex`) |
| Form, field, validation | **Base UI** | `ContactForm` |
| Mobile menu sheet, drag to dismiss | **Vaul** | `MobileNavigation` |
| Toasts | **Sonner** | form feedback |
| Springs, scroll-linked values, shared layout | **Motion** | header, nav underline, portrait drift, scroll-read statement |
| Share image | **Satori** (`next/og`) | `opengraph-image.tsx` |
| Conditional classes | clsx | installed, use when a component needs variants |

Predetermined entrances (hero, page heads) are plain CSS: they must not wait for hydration and CSS stays smooth while the page loads. Motion is for things that are interactive or scroll-driven.

## Motion (emil-design-eng, animate, choreograph)

- Curves: `--ease-out` and `--ease-in-out` from `styles.css`. Never `ease-in`, `transition: all` or `scale(0)`.
- UI motion under 300ms. Exceptions: hero entrance (≤900ms, once per visit), accordion height (240ms).
- Every `:hover` is inside `@media (hover: hover) and (pointer: fine)`. Press feedback is `scale(0.97)`.
- Keyboard actions do not animate (accordion opened by keyboard is instant).
- One entrance per container; nothing blocks interaction.
- The statement that reads itself in on scroll appears **once** per page. No scroll-linking elsewhere, no parallax beyond the portrait's 14px drift, no cursor effects.
- `MotionConfig reducedMotion="user"` plus CSS fallbacks: keep opacity, drop movement.

## Photography

- The portrait (`public/images/amit-dave-portrait.webp`) is a transparent cutout. It works on white or the tint. A replacement should also be a cutout or have a plain light backdrop. `amit-dave-portrait.jpg` (flattened on white) exists only for the share image.

## Platform pattern (added after the "feels like a designer portfolio" feedback)

The site must read as a professional person's platform, not a portfolio. Sections say what they are in plain words ("Leading today", "My journey", "What I stand for", "Write to me about"), use real logos for places and icons for ideas, and keep sentences to a few words. Prefer a component that shows (logo cards, the scroll-driven journey, icon tiles) over a paragraph that tells. Do not reintroduce abstract category lists ("five ways of working"), marquees or accordion-of-nouns.
