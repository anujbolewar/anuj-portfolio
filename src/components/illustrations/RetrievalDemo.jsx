import { useEffect, useRef, useState } from "react";
import { m, useInView, useReducedMotion } from "framer-motion";
import usePhases from "../../hooks/usePhases";

// type query, search, results, answer
const DURATIONS = [1900, 800, 1500, 3200];
const TYPE_MS = 42;

/** SecondBrain: a question retrieves scored chunks, then a cited answer. */
const RetrievalDemo = ({ illustration }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const looped = usePhases(DURATIONS, inView && !reduce);
  const phase = reduce ? 3 : looped;
  const [typed, setTyped] = useState("");

  useEffect(() => {
    if (phase !== 0) {
      setTyped(illustration.query);
      return undefined;
    }
    setTyped("");
    let length = 0;
    const timer = setInterval(() => {
      length += 1;
      setTyped(illustration.query.slice(0, length));
      if (length >= illustration.query.length) clearInterval(timer);
    }, TYPE_MS);
    return () => clearInterval(timer);
  }, [phase, illustration.query]);

  let status = " ";
  if (phase === 1) status = illustration.searching;
  if (phase >= 2) status = `${illustration.results.length} chunks · ${illustration.latency}`;

  return (
    <div
      ref={ref}
      role="img"
      aria-label={illustration.alt}
      className="flex h-full w-full flex-col justify-center font-mono text-[14px]"
    >
      <div aria-hidden="true">
        <div className="rounded-lg border border-hairline bg-card px-3 py-2 text-ink">
          <span className="font-semibold text-ink">›</span> {typed}
          {phase === 0 && <span className="caret" />}
        </div>
        <p className="mt-2 text-ink-2">{status}</p>

        <ul className="mt-2 space-y-1">
          {illustration.results.map((result, index) => (
            <m.li
              key={result.source}
              initial={false}
              animate={{ opacity: phase >= 2 ? 1 : 0, y: phase >= 2 ? 0 : 6 }}
              transition={{ duration: 0.3, delay: phase === 2 ? index * 0.15 : 0 }}
              className={`flex items-center gap-2 rounded-lg border px-2 py-1 ${
                phase === 3 && index === 0
                  ? "border-[color:var(--accent)]"
                  : "border-transparent"
              }`}
            >
              <span className="text-accent">[{index + 1}]</span>
              <span className="min-w-0 flex-1 truncate text-ink">{result.source}</span>
              <span className="track hidden h-1.5 w-14 overflow-hidden rounded-full sm:block">
                <m.span
                  className="block h-full rounded-full bg-accent-fill"
                  initial={false}
                  animate={{ width: phase >= 2 ? `${result.score * 100}%` : "0%" }}
                  transition={{ duration: 0.5, delay: phase === 2 ? index * 0.15 : 0 }}
                />
              </span>
              <span className="tabular-nums text-ink-2">{result.score.toFixed(2)}</span>
            </m.li>
          ))}
        </ul>

        <m.p
          initial={false}
          animate={{ opacity: phase === 3 ? 1 : 0 }}
          transition={{ duration: 0.4 }}
          className="mt-3 text-ink"
        >
          {illustration.answer} <span className="text-accent">[1]</span>
        </m.p>
      </div>
    </div>
  );
};

export default RetrievalDemo;
