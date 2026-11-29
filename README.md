# amitdave.net

Personal site for Amit Dave. Next.js 16 (App Router), React 19, TypeScript, plain CSS. Libraries are the ones from Emil Kowalski's pick-ui-library list: Base UI, Vaul, Sonner, Motion, Satori (via `next/og`). Design rules and what was deliberately removed are in `DESIGN.md`.

```powershell
npm install
npm run dev      # http://localhost:3310
npm run build    # every page prerenders statically
npm run start
```

## Admin panel and database

Content is edited at **`/admin`** and stored in **Neon Postgres**.

| Variable | What it is |
| --- | --- |
| `DATABASE_URL` | The *pooled* connection string from the Neon dashboard |
| `ADMIN_EMAIL` | The admin's email: the login at `/admin` needs this **and** the password |
| `ADMIN_PASSWORD` | The admin password, at least 10 characters (the sign-in form has an eye icon to check it) |
| `ADMIN_SESSION_SECRET` | Optional long random string for signing sessions |

Set them in Vercel (Project → Settings → Environment Variables) and redeploy; copy `.env.example` to `.env.local` for local work. The tables are created automatically on first use (`db/schema.sql` is the same thing for reference).

- **How it works.** `src/content/*.ts` holds the default content. Saving a section in the admin panel stores an edited copy in `site_content`; `getDoc()` (`src/lib/content.ts`) returns that copy when it exists. Pages are prerendered and refreshed the moment a section is saved. If the database is unreachable the site serves the defaults.
- **Sections:** Home, Pictures, Story, Journalism & Media, Education, Culture & Community, Recognition/press/testimonials, Writing, Site details. Lists can be added to, reordered and trimmed. "Restore original" discards the saved copy.
- **Status tags** are editable. `CONFIRM` items stay hidden on the live site; new list entries start as `CONFIRM`.
- **Pictures** upload from the panel, are shrunk in the browser (max 2400px), stored in `site_images` and served at `/uploads/<id>`.
- **Messages.** The contact form stores enquiries in `messages`; read them at `/admin/messages`. No email is sent.
- **Not editable in the panel:** navigation, organisation logos, page titles for search engines on inner pages, layout.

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
2. **Database and admin.** Create the Neon project, set the three variables above, sign in at `/admin`. Without a database the contact form falls back to opening the visitor's mail app.
3. **Photography.** One small portrait so far. See `ASSETS.md`.
4. **Logo rights.** ETV and TV9 logos are shown at the owner's request; they are third-party marks, so confirm usage is fine.
5. **Real-device test.** Checked in emulation only.
6. **Domain / hosting.** Q33 is unclear about who holds the login.
