# anuj-portfolio

Personal portfolio of Anuj Bolewar, a backend and AI engineer. It is a single scrolling page that leads with open-source work (Linux kernel, vLLM, OpenClaw), then projects, research, leadership and awards, skills, about and contact. Every claim links to its proof. Live at https://bolewara.netlify.app/.

## Stack

React 18, Vite 5, Tailwind CSS 3, Framer Motion (scroll reveals) and Lenis (smooth scroll). Hosted on Netlify (`netlify.toml`).

## Run it

Needs Node 20 or newer.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # output in dist/
npm run preview  # serve the build
```

## Where things live

- **Content:** `src/data/profile.js` is the single source of truth. Sections, the terminal and the command palette all read from it. Edit text, links and lists there, not in components.
- **Resume:** `public/Anuj_Bolewar_Resume.pdf`. Replace the file to update it.
- **Design tokens:** CSS variables in `src/index.css` (light on `:root`, dark on `.dark`), mapped to Tailwind colours in `tailwind.config.js`. `/styleguide` shows every token and component in both themes.
- **Sections:** `src/components/`, in page order in `src/App.jsx`. Shared pieces are in `src/components/common/`.
- **Project screenshots:** add `public/projects/fitquest.webp`, `katalyst.webp` and `secondbrain.webp` (1600 × 1000 px, 16:10). Each replaces its placeholder frame on the next build.
- **SEO:** meta tags and JSON-LD are in `index.html`; `public/og.png` is the social preview image.

Press Ctrl/Cmd+K for the command palette. The terminal opens from the footer link.

Old planning notes are kept in `docs/archive/`.
