import { useEffect, useRef, useState } from "react";
import { m, useInView, useReducedMotion } from "framer-motion";
import usePhases from "../../hooks/usePhases";

// goal, plan, run, done
const DURATIONS = [800, 1500, 3600, 2600];
const RUN_SECONDS = [1.8, 2.6, 3.3];
const FALLBACK_AFTER_MS = 1500;

/** katalyst: goal → ranked plan → agents in parallel, one with model fallback. */
const AgentPipeline = ({ illustration }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const looped = usePhases(DURATIONS, inView && !reduce);
  const phase = reduce ? 3 : looped;
  const [fellBack, setFellBack] = useState(false);

  useEffect(() => {
    if (phase !== 2) {
      setFellBack(phase === 3);
      return undefined;
    }
    setFellBack(false);
    const timer = setTimeout(() => setFellBack(true), FALLBACK_AFTER_MS);
    return () => clearTimeout(timer);
  }, [phase]);

  const modelFor = (index) => {
    const base = illustration.models[index];
    if (index !== illustration.fallback.task || !fellBack) return base;
    return `${base} → ${illustration.fallback.to}`;
  };

  return (
    <div
      ref={ref}
      role="img"
      aria-label={illustration.alt}
      className="flex h-full w-full flex-col justify-center font-mono text-[14px]"
    >
      <div aria-hidden="true">
        <div className="flex items-center gap-2">
          <span className="chip rounded-pill px-2 text-ink">goal</span>
          <span className="truncate text-ink">{illustration.goal}</span>
        </div>

        <ol className="mt-4 space-y-3">
          {illustration.tasks.map((task, index) => {
            const done = phase === 3;
            return (
              <m.li
                key={task}
                initial={false}
                animate={{ opacity: phase >= 1 ? 1 : 0.15, x: phase >= 1 ? 0 : -8 }}
                transition={{ duration: 0.35, delay: phase === 1 ? index * 0.18 : 0 }}
              >
                <div className="flex items-center gap-2">
                  <span className="text-ink-2">#{index + 1}</span>
                  <span className="min-w-0 flex-1 truncate text-ink">{task}</span>
                  <span
                    className={`shrink-0 ${
                      fellBack && index === illustration.fallback.task
                        ? "text-accent"
                        : "text-ink-2"
                    }`}
                  >
                    {phase >= 2 ? modelFor(index) : ""}
                  </span>
                  <span className="w-4 shrink-0 text-right text-ink">
                    {done ? "✓" : ""}
                  </span>
                </div>
                <div className="track mt-1.5 h-1.5 overflow-hidden rounded-full">
                  <m.div
                    className="h-full rounded-full bg-accent-fill"
                    initial={false}
                    animate={{ width: phase >= 2 ? "100%" : "0%" }}
                    transition={{
                      duration: phase === 2 ? RUN_SECONDS[index] : 0.3,
                      ease: "easeInOut",
                    }}
                  />
                </div>
              </m.li>
            );
          })}
        </ol>

        <p className="mt-4 text-ink-2">
          <span className="text-ink">status</span> {illustration.status[phase]}
        </p>
      </div>
    </div>
  );
};

export default AgentPipeline;
