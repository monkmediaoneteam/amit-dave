# amitdave.net

Personal site for Amit Dave. Next.js 16 (App Router), React 19, TypeScript, plain CSS. Libraries are the ones from Emil Kowalski's pick-ui-library list: Base UI, Vaul, Sonner, Motion, Satori (via `next/og`). Design rules and what was deliberately removed are in `DESIGN.md`.

```powershell
npm install
npm run dev      # http://localhost:3310
npm run build    # every page prerenders statically
npm run start
```

## Draft preview

```powershell
$env:NEXT_PUBLIC_SHOW_DRAFT="true"; npm run dev
```

Shows every `CONFIRM` item inside a yellow "Needs confirmation" frame and marks the site noindex. Leave the variable unset in production: `CONFIRM` content is then not rendered at all.

## Where things are

| You want to change | Edit |
| --- | --- |
| Name, email, location, nav, social links, portrait, enquiry topics | `src/content/site.ts` |
| Home: hero, cards, numbers, chapters, mission, values, next chapter | `src/content/home.ts` |
| Story sections and timeline | `src/content/story.ts` |
| Journalism & Media, and the **Selected work** slot | `src/content/media.ts` |
| Education | `src/content/education.ts` |
| Culture & Community | `src/content/culture.ts` |
| **Recognition, press, testimonials** (appear when filled) | `src/content/proof.ts` |
| **Writing** (page and nav item appear when filled) | `src/content/writing.ts` |
| **Pictures** (seven slots, see `ASSETS.md`) | `src/content/photos.ts` |
| Organisations and logos | `src/content/organisations.ts` |
| Colours, type scale, motion curves | `src/app/styles.css` |

Every fact or block has a `status` (`VERIFIED`, `CLIENT`, `CONFIRM`); see `src/content/types.ts`. To publish a confirmed item, change its status; no component changes are needed.

## Pages

`/` · `/story` · `/media` · `/education` · `/culture` · `/contact`, and `/writing` once it has content. Old addresses (`/work`, `/journalism-media`, `/education-initiatives`) redirect. Plus `sitemap.xml`, `robots.txt`, Person and WebSite structured data, per-page metadata and a generated share image.

## Before launch

1. **Sign-off.** Amit approves the content master document; then work through the `CONFIRM` items (run the draft preview to see them all).
2. **Contact form.** Without `NEXT_PUBLIC_FORM_ENDPOINT` it composes an email in the visitor's mail app. Set that variable to a form handler (JSON POST) routed to the address Amit specifies to get the in-page "message received" state.
3. **Photography.** One small portrait so far. See `ASSETS.md`.
4. **Logo rights.** ETV and TV9 are wordmarks until usage is confirmed.
5. **Real-device test.** Checked in emulation only.
6. **Domain / hosting.** Q33 is unclear about who holds the login.
