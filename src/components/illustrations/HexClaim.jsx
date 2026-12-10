import { useEffect, useMemo, useRef, useState } from "react";
import { m, useInView, useReducedMotion } from "framer-motion";

// Pointy-top hex grid, offset rows.
const R = 14;
const W = Math.sqrt(3) * R;
const COLS = 13;
const ROWS = 8;
const VIEW_W = Math.ceil(W * COLS + W / 2 + 4);
const VIEW_H = Math.ceil(2 * R + (ROWS - 1) * 1.5 * R + 4);

const centre = (c, r) => [W * c + (r % 2 ? W / 2 : 0) + W / 2 + 2, R + r * 1.5 * R + 2];

const hexPath = (cx, cy) => {
  const points = [];
  for (let i = 0; i < 6; i += 1) {
    const angle = (Math.PI / 180) * (60 * i - 30);
    points.push(
      `${(cx + (R - 1) * Math.cos(angle)).toFixed(1)},${(cy + (R - 1) * Math.sin(angle)).toFixed(1)}`
    );
  }
  return `M${points.join("L")}Z`;
};

const CELLS = [];
for (let r = 0; r < ROWS; r += 1) {
  for (let c = 0; c < COLS; c += 1) {
    const [cx, cy] = centre(c, r);
    CELLS.push({ id: `${c}-${r}`, cx, cy, d: hexPath(cx, cy) });
  }
}
const BY_ID = Object.fromEntries(CELLS.map((cell) => [cell.id, cell]));

// A winding run across the map.
const ROUTE = (() => {
  const route = [];
  let previous = null;
  for (let c = 0; c < COLS; c += 1) {
    const row = Math.round(3.5 + 2.6 * Math.sin(c / 1.9));
    if (previous !== null && previous !== row) {
      const step = row > previous ? 1 : -1;
      for (let r = previous + step; r !== row; r += step) route.push(`${c}-${r}`);
    }
    route.push(`${c}-${row}`);
    previous = row;
  }
  return route;
})();

const STEP_MS = 170;
const HOLD_MS = 2200;

/** FitQuest: a runner's path claims hex cells. Visitors can claim cells too. */
const HexClaim = ({ illustration }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);
  const [mine, setMine] = useState(() => new Set());
  const running = inView && !reduce;

  useEffect(() => {
    if (!running) return undefined;
    const done = count >= ROUTE.length;
    const timer = setTimeout(
      () => setCount((value) => (value >= ROUTE.length ? 0 : value + 1)),
      done ? HOLD_MS : STEP_MS
    );
    return () => clearTimeout(timer);
  }, [count, running]);

  const shown = reduce ? ROUTE.length : count;
  const claimed = useMemo(() => new Set(ROUTE.slice(0, shown)), [shown]);
  const head = shown > 0 ? BY_ID[ROUTE[shown - 1]] : null;
  const total = new Set([...claimed, ...mine]).size;

  const toggle = (id) =>
    setMine((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div ref={ref} className="flex h-full w-full flex-col justify-center">
      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        className="h-auto w-full"
        role="img"
        aria-label={illustration.alt}
      >
        {CELLS.map((cell) => {
          const onRoute = claimed.has(cell.id);
          const isMine = mine.has(cell.id);
          let fill = "color-mix(in srgb, var(--text) 6%, transparent)";
          if (isMine) fill = "color-mix(in srgb, var(--success) 50%, transparent)";
          if (onRoute) fill = "color-mix(in srgb, var(--accent) 55%, transparent)";
          return (
            <path
              key={cell.id}
              d={cell.d}
              onClick={() => toggle(cell.id)}
              style={{
                fill,
                stroke: "var(--hairline)",
                transition: "fill 0.3s ease",
                cursor: "pointer",
              }}
            />
          );
        })}
        {head && (
          <m.circle
            r="5"
            initial={false}
            animate={{ cx: head.cx, cy: head.cy }}
            transition={{ duration: STEP_MS / 1000, ease: "linear" }}
            style={{ fill: "var(--accent-fill)", stroke: "var(--card)", strokeWidth: 2 }}
          />
        )}
      </svg>
      <div
        aria-hidden="true"
        className="mt-3 flex justify-between font-mono text-[14px] text-ink-2"
      >
        <span>{illustration.counterLabel}</span>
        <span className="tabular-nums text-ink">{total}</span>
      </div>
    </div>
  );
};

export default HexClaim;
