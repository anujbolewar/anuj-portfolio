import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { domAnimation, LazyMotion, MotionConfig } from "framer-motion";
import About from "./components/About";
import Contact from "./components/Contact";
import CursorFX from "./components/CursorFX";
import ExplodedStack from "./components/ExplodedStack";
import Footer from "./components/Footer";
import Glance from "./components/Glance";
import Hero from "./components/Hero";
import Highlights from "./components/Highlights";
import Leadership from "./components/Leadership";
import Navigation from "./components/Navigation";
import OpenSource from "./components/OpenSource";
import Projects from "./components/Projects";
import Research from "./components/Research";
import ScrollProgress from "./components/ScrollProgress";
import Skills from "./components/Skills";
import useLenis from "./hooks/useLenis";
import useTheme from "./hooks/useTheme";

const Terminal = lazy(() => import("./components/Terminal"));
const CommandPalette = lazy(() => import("./components/CommandPalette"));

const App = () => {
  const { scrollToSection, stopScroll, startScroll } = useLenis();
  const { theme, toggle, style, setStyle } = useTheme();
  const [overlay, setOverlay] = useState(null); // "palette" | "terminal" | null
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollLocked = useRef(false);
  const pendingScroll = useRef(null);

  // In-page links (#id) scroll smoothly through Lenis.
  useEffect(() => {
    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target.closest?.('a[href^="#"]');
      const id = anchor?.getAttribute("href").slice(1);
      if (!id || !document.getElementById(id)) return;
      event.preventDefault();
      window.history.replaceState(null, "", `#${id}`);
      // If a menu or overlay still holds the scroll lock, scroll once it is
      // released: unlocking resets Lenis and would cancel the animation.
      if (scrollLocked.current) pendingScroll.current = id;
      else scrollToSection(id);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [scrollToSection]);

  // Cards with .spotlight get a soft glow that follows the pointer.
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return undefined;
    }
    const onMove = (event) => {
      const card = event.target.closest?.(".spotlight");
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - box.left}px`);
      card.style.setProperty("--my", `${event.clientY - box.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  // Cmd/Ctrl+K toggles the command palette.
  useEffect(() => {
    const onKey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOverlay((current) => (current === "palette" ? null : "palette"));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Lock page scrolling while an overlay or the mobile menu is open.
  const locked = overlay !== null || menuOpen;
  useEffect(() => {
    if (!locked) return undefined;
    scrollLocked.current = true;
    stopScroll();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      startScroll();
      scrollLocked.current = false;
      if (pendingScroll.current) {
        scrollToSection(pendingScroll.current);
        pendingScroll.current = null;
      }
    };
  }, [locked, stopScroll, startScroll, scrollToSection]);

  const closeOverlay = useCallback(() => setOverlay(null), []);
  const openTerminal = useCallback(() => setOverlay("terminal"), []);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <Navigation
        theme={theme}
        onToggleTheme={toggle}
        style={style}
        onSelectStyle={setStyle}
        onLockScroll={setMenuOpen}
      />
      <ScrollProgress />
      <CursorFX />

      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Highlights />
        <Glance />
        <Projects />
        <OpenSource />
        <ExplodedStack />
        <Skills />
        <Research />
        <Leadership />
        <About />
        <Contact />
      </main>

      <Footer onOpenTerminal={openTerminal} />

      <Suspense fallback={null}>
        {overlay === "palette" && (
          <CommandPalette
            onClose={closeOverlay}
            onNavigate={scrollToSection}
            onToggleTheme={toggle}
            onSetStyle={setStyle}
            onOpenTerminal={openTerminal}
          />
        )}
        {overlay === "terminal" && <Terminal onClose={closeOverlay} />}
      </Suspense>
      </MotionConfig>
    </LazyMotion>
  );
};

export default App;
