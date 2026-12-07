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
src/
  data/content.ts          ← profile, engineering sections, stack
  data/roles.ts            ← the five role pages (Product, Growth, Community, DevRel, Engineering)
  assets/logos/            ← official Lisk, Avalanche, Sonic, Alchemy logos
  components/
    Header.tsx             ← role nav + dark/light toggle
    Overview.tsx           ← home page: intro + a card per role
    RolePage.tsx           ← one role: intro, stats, logos, skills, work, quotes, tools
    EntrySection.tsx       ← one section: counter, "Show all", tag filter
    Stack.tsx              ← grouped skills
  hooks/useTheme.ts        ← theme state, saved to localStorage
  index.css                ← tokens (:root) + all styles
```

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
- GitHub activity from the GitHub API
- Wallet connect demo (wagmi + RainbowKit) to show Web3 frontend skills live

## Pages

Each role has its own address: `#product`, `#growth`, `#community`, `#devrel`, `#engineering`. Send recruiters the one that matches the job.
