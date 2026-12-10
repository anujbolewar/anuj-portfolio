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
- **Design tokens and themes:** CSS variables in `src/index.css`, mapped to Tailwind in `tailwind.config.js`. Light/dark mode is the `.dark` class on `<html>`; the theme style is `data-style` on `<html>` (`brutal` by default, or `minimal`, `glass`, `neumorph`), and each style defines both modes. Visitors pick a style from the layers icon in the nav (or the command palette), and both choices are remembered. The style list is `STYLES` in `src/hooks/useTheme.js`. `/styleguide` shows every token and component in both modes for the current style.
- **Sections:** `src/components/`, in page order in `src/App.jsx`. Shared pieces are in `src/components/common/`.
- **Animations and demos:** the scroll-driven exploded view of the stack is `src/components/ExplodedStack.jsx` (text in `stack` in `profile.js`); the kernel-fix explainer is `src/components/KernelFix.jsx`; the FitQuest, katalyst and SecondBrain demos are in `src/components/illustrations/`. Their text lives in `profile.js` (`kernelFix` and each project's `illustration`). Every animation pauses off screen and is replaced by a static final state when the visitor's system asks for reduced motion.
- **Project screenshots:** add `public/projects/fitquest.webp`, `katalyst.webp` and `secondbrain.webp` (1600 × 1000 px, 16:10). Each replaces that project's animated demo on the next build.
- **SEO:** meta tags and JSON-LD are in `index.html`; `public/og.png` is the social preview image.

Press Ctrl/Cmd+K for the command palette. The terminal opens from the footer link.

Old planning notes are kept in `docs/archive/`.
