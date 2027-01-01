# Godswill Akpan — Developer Portfolio

React 19 + TypeScript + Vite. No UI libraries; plain CSS with theme tokens.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # static site in dist/
npm run preview   # serve the production build
```

Deploy `dist/` anywhere. On Vercel: import the repo, framework preset **Vite**, no extra config.

## Where things live

```
api/github.ts              ← Vercel function: live GitHub contribution graph, cached for 5 minutes
api/score.ts, share.ts     ← the banner and link people share after a game (geeakpan.co/s/darts/120)
supabase/                  ← call booking: the database tables and the `calls` function
src/
  data/games.ts            ← names and instructions for the Games page; the games are in games/
  data/services.ts         ← services people can add on the Book page
  data/content.ts          ← profile, engineering sections, stack
  data/roles.ts            ← the five role pages (Product, Growth, Community, DevRel, Engineering)
  data/home.ts             ← home page: ring cards, headline number per role, tool folders
  data/github-snapshot.json ← shown until the live graph loads, or if it can't
  home/                    ← home page sections (.tsx) and their motion (.ts): 3D ring, tool folders
  components/
    Header.tsx, Footer.tsx ← nav + dark/light toggle; full-screen footer
    Overview.tsx           ← home page: puts the sections in order
    RolePage.tsx           ← one role: colour panel, stats, logos, skills, work, quotes, tools
    EntrySection.tsx       ← one section: counter, "Show all", tag filter
  hooks/useRoute.ts        ← page changes and the card-to-page transition
  hooks/useTheme.ts        ← theme state, saved to localStorage
  index.css                ← tokens (:root) + inner pages
  home.css                 ← header, footer, home page
```

## Call booking

`/book/` is our own booking system: services go in a cart, the visitor picks a time, and a receipt prints. Bookings live in the `calls` table of the `geeakpan-co` Supabase project.

- **Change the hours:** edit `call_slots()` in Supabase, and `booking.hours` in `content.ts`.
- **Block time off:** add a row to `call_blocks` (start and end). Those times disappear from the page.
- **Emails:** sent from `calls@geeakpan.co` with Resend. The key is the `RESEND_API_KEY` secret of the `calls` function. Without it bookings are saved but nobody is emailed.
- **Change how the emails look:** `supabase/functions/calls/email.ts`. The wording is in `send()` in `index.ts` beside it. Deploy the function again after a change.
- **Video room:** `meet_link` in the `call_settings` table.

## Games

`/games/` has ten games. The four action games and 9-ball are drawn on a canvas (`src/games`); chess, checkers, mancala and the word games are React screens in `src/components/play` with their rules in `src/games`. Five games have a public top 10 kept in the `game_scores` table of the `geeakpan-co` Supabase project. **To remove an entry, delete its row.** The name filter is in `supabase/functions/scores/names.ts`. A new game with a score also needs a line in the `scores` function, the table's check, `api/_score.ts` and `api/score.ts`.

Shared results live at `/s/<game>/<score or level>/`; the banner is drawn by `api/score.ts`.

## Speaking requests

`/speaking/` is the form for booking a talk (`src/components/Speaking.tsx`, options in `src/data/speaking.ts`). Requests go through the `speaking` function in Supabase into the `speaking_requests` table, and by email to Godswill with a copy to the organiser. If you change the formats, topics or sizes, change them in `supabase/functions/speaking/index.ts` too. That function also uses `supabase/functions/calls/email.ts`.

## Common changes

- **Add a project:** add an object to the right section's `items` in `content.ts`. Fields: `when`, `name`, `role?`, `link?`, `text`, `bullets?`, `tags?`.
- **Add a section:** add a new `Section` to `sections`. It appears in the nav and page automatically.
- **Make a section filterable by tag:** set `filterable: true`.
- **Change how many rows show before "Show all":** the section's `show` value.
- **Change colours:** the tokens at the top of `index.css` (light) and the two dark blocks under it.

## Ideas for next features

- Project detail pages (add `react-router-dom` and a `slug` per entry)
- Contact form posting to a Vercel function or Formspree
- Screenshots per project (put images in `public/` and add an `image` field)
- Blog/articles section pulled from Markdown files
- Wallet connect demo (wagmi + RainbowKit) to show Web3 frontend skills live

## Pages

Each role has its own address: `/product/`, `/growth/`, `/community/`, `/devrel/`, `/engineering/` (old `#product` links still work). Send recruiters the one that matches the job.
