import { useEffect, useRef, useState } from "react";

const QUERY =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const LABELS = { external: "↗", drag: "Drag" };

/** What the ring should look like over a given element. */
const stateFor = (target) => {
  if (!target?.closest) return "default";
  if (target.closest(".cursor-drag")) return "drag";
  if (target.closest("input, textarea, select, [contenteditable='true']")) return "text";
  if (target.closest("a[target='_blank']")) return "external";
  if (target.closest("a, button, [role='button'], summary, label")) return "link";
  return "default";
};

/**
 * Cursor effects for mouse users who have not asked for reduced motion:
 * a dot on the pointer, a ring that follows with a little lag and changes
 * over links and the 3D chip, a ripple on click, buttons that lean toward
 * the pointer (.magnetic) and cards that tilt in 3D (.tilt).
 * The system cursor stays visible.
 */
const CursorFX = () => {
  const [enabled, setEnabled] = useState(false);
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const media = window.matchMedia(QUERY);
    const update = () => setEnabled(media.matches);
    update();
    media.addEventListener?.("change", update);
    return () => media.removeEventListener?.("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;
    const root = document.documentElement;
    root.classList.add("has-cursor-fx");
    const ring = ringRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;

    const pointer = { x: -100, y: -100 };
    const trail = { x: -100, y: -100 };
    let frame = 0;
    let current = "default";
    let magnet = null;
    let tilt = null;
    let shown = false;

    const loop = () => {
      trail.x += (pointer.x - trail.x) * 0.2;
      trail.y += (pointer.y - trail.y) * 0.2;
      ring.style.transform = `translate3d(${trail.x}px, ${trail.y}px, 0) translate(-50%, -50%)`;
      const still = Math.abs(pointer.x - trail.x) < 0.1 && Math.abs(pointer.y - trail.y) < 0.1;
      frame = still ? 0 : requestAnimationFrame(loop);
    };

    const release = (el, kind) => {
      if (!el) return;
      if (kind === "magnet") el.style.translate = "";
      else {
        el.style.removeProperty("--rx");
        el.style.removeProperty("--ry");
      }
    };

    const onMove = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      dot.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0) translate(-50%, -50%)`;
      if (!shown) {
        shown = true;
        trail.x = pointer.x;
        trail.y = pointer.y;
        root.classList.add("cursor-shown");
      }
      if (!frame) frame = requestAnimationFrame(loop);

      const next = stateFor(event.target);
      if (next !== current) {
        current = next;
        ring.dataset.state = next;
        label.textContent = LABELS[next] ?? "";
      }

      // Buttons lean toward the pointer, up to 8px.
      const nextMagnet = event.target.closest?.(".magnetic") ?? null;
      if (nextMagnet !== magnet) {
        release(magnet, "magnet");
        magnet = nextMagnet;
      }
      if (magnet) {
        const box = magnet.getBoundingClientRect();
        const dx = (pointer.x - (box.left + box.width / 2)) * 0.25;
        const dy = (pointer.y - (box.top + box.height / 2)) * 0.35;
        const clamp = (value) => Math.max(-8, Math.min(8, value));
        magnet.style.translate = `${clamp(dx)}px ${clamp(dy)}px`;
      }

      // Cards tilt toward the pointer.
      const nextTilt = event.target.closest?.(".tilt") ?? null;
      if (nextTilt !== tilt) {
        release(tilt, "tilt");
        tilt = nextTilt;
      }
      if (tilt) {
        const box = tilt.getBoundingClientRect();
        const nx = (pointer.x - box.left) / box.width - 0.5;
        const ny = (pointer.y - box.top) / box.height - 0.5;
        const strength = Number(tilt.dataset.tilt ?? 6);
        tilt.style.setProperty("--rx", `${(-ny * strength).toFixed(2)}deg`);
        tilt.style.setProperty("--ry", `${(nx * strength * 1.3).toFixed(2)}deg`);
      }
    };

    const onDown = () => ring.classList.add("is-down");
    const onUp = () => ring.classList.remove("is-down");
    const onClick = (event) => {
      if (!event.isTrusted || event.detail === 0) return; // keyboard "clicks"
      const ripple = document.createElement("span");
      ripple.className = "cursor-ripple";
      ripple.style.left = `${event.clientX}px`;
      ripple.style.top = `${event.clientY}px`;
      ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
      document.body.appendChild(ripple);
    };
    const onLeave = (event) => {
      if (event.relatedTarget) return;
      shown = false;
      root.classList.remove("cursor-shown");
      release(magnet, "magnet");
      release(tilt, "tilt");
      magnet = null;
      tilt = null;
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("click", onClick, { passive: true });
    document.addEventListener("mouseout", onLeave, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      release(magnet, "magnet");
      release(tilt, "tilt");
      root.classList.remove("has-cursor-fx", "cursor-shown");
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
      document.removeEventListener("click", onClick);
      document.removeEventListener("mouseout", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <>
      <div ref={ringRef} className="cursor-ring" data-state="default" aria-hidden="true">
        <span ref={labelRef} className="cursor-label" />
      </div>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
};

export default CursorFX;
