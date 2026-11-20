# amitdave.net

Personal site for Amit Dave. Next.js 16 (App Router), React 19, TypeScript, plain CSS. Libraries are the ones from Emil Kowalski's pick-ui-library list: Base UI, Vaul, Sonner, Motion, Satori (via `next/og`). Design rules and what was deliberately removed are in `DESIGN.md`.

```powershell
npm install
npm run dev      # http://localhost:3310
npm run build    # every page prerenders statically
npm run start
```

## Where things are

| You want to change | Edit |
| --- | --- |
| Name, intro line, email, location, nav, portrait file, motto | `src/content/site.ts` |
| The five ways of working (home index) | `src/content/identities.ts` |
| Roles (Work, Journalism, "Now / Before") | `src/content/roles.ts` |
| My story page | `src/content/story.ts` |
| School, foundation, committee | `src/content/initiatives.ts` |
| **Projects** (shown on Home, Work, Journalism once non-empty) | `src/content/projects.ts`, empty on purpose |
| **Articles** (shown on Home and Writing once non-empty) | `src/content/articles.ts`, empty on purpose |
| Colours, type scale, motion curves | `src/app/styles.css` |

Types are in `src/content/types.ts`. Adding a project or article needs no component changes.

## Pages

`/` · `/story` · `/work` · `/journalism-media` · `/education-initiatives` · `/writing` · `/contact`, plus `sitemap.xml`, `robots.txt`, Person and WebSite structured data, per-page metadata and a generated share image (`/opengraph-image`, from the portrait).

## Components (`src/components`)

EditorialHeader (Motion hide/show), NavLinks (shared-layout underline), MobileNavigation (Vaul), HeroComposition, Portrait (spring drift), OrgLogo, Journey (scroll-driven career stages), IconTiles (lucide-react icons), Statement (scroll-read sentence), ProjectIndex, ArticlePreview, ContactForm (Base UI Form/Field + Sonner), EditorialFooter, ExtIcon, JsonLd, Providers.

## Before launch

1. **Voice.** Copy is first person. The questionnaire (Q26) says third person. Confirm with Amit.
2. **Content approval.** See `CONTENT-INVENTORY.md`.
3. **Photography.** One portrait so far. See `ASSETS.md`.
4. **Contact form.** It composes an email in the visitor's mail app and confirms with a toast. A hosted form handler needs a mail service and credentials.
5. **Real-device test.** Checked in emulation only.
6. **Domain / hosting.** Q33 is unclear about who holds the login.
