# anuj-portfolio

Personal portfolio of Anuj Bolewar, a software engineer. It is a single scrolling page: a 30-second summary for recruiters, then projects, open-source work (Linux kernel, vLLM, OpenClaw), skills, research, leadership and awards, about and contact. Every claim links to its proof. Live at https://bolewara.netlify.app/.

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
- **Design tokens and themes:** CSS variables in `src/index.css`, mapped to Tailwind in `tailwind.config.js`. Light/dark mode is the `.dark` class on `<html>`. Dark is the default for every visitor: pure black with one warm yellow accent (`#FFD84D`), set in the `.dark` blocks of `src/index.css`; the theme style is `data-style` on `<html>` (`brutal` by default, or `minimal`, `glass`, `neumorph`), and each style defines both modes. Visitors pick a style from the layers icon in the nav (or the command palette), and both choices are remembered. The style list is `STYLES` in `src/hooks/useTheme.js`. `/styleguide` shows every token and component in both modes for the current style.
- **Sections:** `src/components/`, in page order in `src/App.jsx`. Shared pieces are in `src/components/common/`.
- **Animations and demos:** the scroll-driven exploded view of the stack is `src/components/ExplodedStack.jsx` (text in `stack` in `profile.js`); the kernel-fix explainer is `src/components/KernelFix.jsx`; the FitQuest, katalyst and SecondBrain demos are in `src/components/illustrations/`. Their text lives in `profile.js` (`kernelFix` and each project's `illustration`). Every animation pauses off screen and is replaced by a static final state when the visitor's system asks for reduced motion.
- **Trust and recruiter features:** the 30-second summary is `src/components/Glance.jsx` (text in `glance`); the "Code merged into / Recognised by" strip is in `Highlights.jsx` (text in `trust`). Highlights with `verifiable: true` show "Verify on <host>"; only set it when the linked page itself confirms the claim. Open-source cards list their source hosts automatically. Update `site.updated` whenever the content changes, since it is shown on the page.
- **Contribution numbers:** merged PRs, reviews (`reviews`) and open PRs (`openPrs`) in `profile.js` are counts from GitHub search as of December 2026. Refresh them from the "All reviews" and "open pull requests" links when they change, and update `site.updated`.
- **3D chip and cursor:** the processor in the hero is drawn with three.js in `src/components/three/chipScene.js` and wrapped by `src/components/Hero3D.jsx` (text in `hero.chip` in `profile.js`). three.js loads on its own after the page is idle on desktop, and after the first touch on phones; until then, and on devices without WebGL, a CSS version of the chip is shown. Cursor effects (ring, click ripple, magnetic buttons) are in `src/components/CursorFX.jsx`; they run only for mouse users who have not asked for reduced motion. Add the class `tilt` (and optionally `data-tilt="8"` for strength) to any card to make it tilt toward the pointer, and `magnetic` to make an element lean toward it.
- **Project screenshots:** add `public/projects/fitquest.webp`, `katalyst.webp` and `secondbrain.webp` (1600 × 1000 px, 16:10). Each replaces that project's animated demo on the next build.
- **SEO:** meta tags and JSON-LD are in `index.html`; `public/og.png` is the social preview image.

Press Ctrl/Cmd+K for the command palette. The terminal opens from the footer link.

Old planning notes are kept in `docs/archive/`.
