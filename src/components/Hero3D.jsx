import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { hero } from "../data/profile";

const LAYERS = ["lid", "die", "substrate", "balls"];
// Where the CSS chip's labels sit when it is taken apart (share of the box).
const CSS_LABEL_TOP = { lid: "24%", die: "39%", substrate: "56%", balls: "71%" };

/**
 * Loads three.js only when it will not compete with the first paint:
 * idle time on desktops with a mouse, the first touch or key press elsewhere.
 */
const whenReady = (start) => {
  const desktop = window.matchMedia(
    "(min-width: 1024px) and (hover: hover) and (pointer: fine)"
  ).matches;
  if (desktop) {
    const idle = window.requestIdleCallback ?? ((fn) => setTimeout(fn, 1200));
    const cancelIdle = window.cancelIdleCallback ?? clearTimeout;
    const handle = idle(start, { timeout: 3000 });
    return () => cancelIdle(handle);
  }
  const events = ["pointerdown", "touchstart", "keydown"];
  const once = () => {
    events.forEach((name) => window.removeEventListener(name, once));
    start();
  };
  events.forEach((name) => window.addEventListener(name, once, { passive: true }));
  return () => events.forEach((name) => window.removeEventListener(name, once));
};

/**
 * Interactive processor in the hero. Starts as a CSS 3D chip, which also
 * works without WebGL, and becomes a three.js model once that has loaded.
 */
const Hero3D = () => {
  const { chip } = hero;
  const reduce = useReducedMotion();
  const [exploded, setExploded] = useState(false);
  const [ready, setReady] = useState(false);
  const [yaw, setYaw] = useState(-35);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const labelRefs = useRef({});
  const sceneRef = useRef(null);
  const drag = useRef(null);

  useEffect(() => {
    let cancelled = false;
    let observer = null;

    const start = () => {
      import("./three/chipScene")
        .then(({ createChipScene, readPalette }) => {
          if (cancelled || !canvasRef.current) return;
          const scene = createChipScene({
            canvas: canvasRef.current,
            container: stageRef.current,
            labels: labelRefs.current,
            lidText: chip.lidText,
            lidSub: chip.lidSub,
            reduced: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
            onToggle: setExploded,
          });
          sceneRef.current = scene;
          observer = new MutationObserver(() => scene.setTheme(readPalette()));
          observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ["class", "data-style"],
          });
          setReady(true);
        })
        // No WebGL, or the file failed to load: the CSS chip stays.
        .catch(() => {});
    };

    const cancelWait = whenReady(start);
    return () => {
      cancelled = true;
      cancelWait();
      observer?.disconnect();
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, [chip.lidText, chip.lidSub]);

  useEffect(() => {
    sceneRef.current?.setExploded(exploded);
  }, [exploded]);

  // Drag and click for the CSS chip. The three.js chip handles its own.
  const onPointerDown = (event) => {
    if (ready) return;
    drag.current = { x: event.clientX, moved: 0 };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };
  const onPointerMove = (event) => {
    if (ready || !drag.current) return;
    const dx = event.clientX - drag.current.x;
    drag.current.x = event.clientX;
    drag.current.moved += Math.abs(dx);
    setYaw((current) => current + dx * 0.6);
  };
  const onPointerUp = () => {
    if (ready || !drag.current) return;
    if (drag.current.moved < 6) setExploded((current) => !current);
    drag.current = null;
  };

  return (
    <figure className="mx-auto w-full max-w-[380px] lg:max-w-[540px]">
      <div
        ref={stageRef}
        role="img"
        aria-label={chip.alt}
        className="cursor-drag relative aspect-square w-full select-none"
        style={{ touchAction: "pan-y" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {/* CSS chip: shown until three.js is ready, and without WebGL. */}
        <div
          aria-hidden="true"
          className="chip-css"
          data-hidden={ready}
          data-exploded={exploded}
          data-still={reduce || undefined}
          style={{ "--yaw": `${yaw}deg` }}
        >
          <div className="chip-css-stack">
            <span className="chip-css-layer chip-css-balls" />
            <span className="chip-css-layer chip-css-substrate" />
            <span className="chip-css-layer chip-css-die" />
            <span className="chip-css-layer chip-css-lid">
              <b>{chip.lidText}</b>
              <small>{chip.lidSub}</small>
            </span>
          </div>
        </div>

        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full transition-opacity duration-700"
          style={{ opacity: ready ? 1 : 0 }}
        />

        {/* Layer names. Placed by the 3D scene, or by CSS for the fallback. */}
        {LAYERS.map((name) => (
          <span
            key={name}
            ref={(el) => {
              labelRefs.current[name] = el;
            }}
            aria-hidden="true"
            className="chip pointer-events-none absolute left-0 top-0 whitespace-nowrap rounded-pill px-2.5 py-1 font-mono text-[13px] text-ink transition-opacity duration-300"
            style={
              ready
                ? { opacity: 0 }
                : {
                    left: "auto",
                    right: 0,
                    top: CSS_LABEL_TOP[name],
                    opacity: exploded ? 1 : 0,
                  }
            }
          >
            {chip.labels[name]}
          </span>
        ))}
      </div>

      <figcaption className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[16px] text-ink-2 md:text-[14px]">
        <button
          type="button"
          aria-pressed={exploded}
          onClick={() => setExploded((current) => !current)}
          className="chip inline-flex min-h-[44px] items-center rounded-pill px-4 text-[15px] font-semibold text-ink"
        >
          {exploded ? chip.assemble : chip.explode}
        </button>
        <span>{chip.caption}</span>
      </figcaption>
    </figure>
  );
};

export default Hero3D;
