import { useEffect, useRef, useState } from "react";
import { m, useInView, useReducedMotion } from "framer-motion";
import { FiChevronLeft, FiChevronRight, FiPause, FiPlay } from "react-icons/fi";
import { kernelFix } from "../data/profile";
import Button from "./common/Button";
import Card from "./common/Card";

const URBS = [0, 1, 2, 3];
const STEP_MS = 3400;

const BOX = {
  alloc: "border-solid border-[color:var(--accent)] bg-card",
  freed: "border-dashed border-[color:var(--text-2)] bg-transparent",
  double: "border-solid border-[color:var(--danger)] bg-[color:var(--danger-tint)]",
  fixed: "border-solid border-[color:var(--success)] bg-card",
};

const DOT = {
  alloc: "var(--accent)",
  freed: "var(--text-2)",
  double: "var(--danger)",
  fixed: "var(--success)",
};

const Pointer = ({ state }) => {
  const colour = state === "alloc" ? "var(--accent)" : "var(--danger)";
  return (
    <svg
      width="12"
      height="30"
      viewBox="0 0 12 30"
      aria-hidden="true"
      className="mx-auto transition-opacity duration-300"
      style={{ opacity: state === "fixed" ? 0 : 1 }}
    >
      <line
        x1="6"
        y1="0"
        x2="6"
        y2="24"
        stroke={colour}
        strokeWidth="2"
        strokeDasharray={state === "alloc" ? undefined : "4 3"}
      />
      <path d="M1 21 L6 29 L11 21" fill="none" stroke={colour} strokeWidth="2" />
    </svg>
  );
};

const Diagram = ({ step }) => {
  const current = kernelFix.steps[step];
  const state = current.state;

  return (
    <div
      role="img"
      aria-label={`Diagram: ${current.diagram}`}
      className="rounded-xl border border-hairline bg-bg-alt p-4 md:p-5"
    >
      <div aria-hidden="true">
        <div className="rounded-lg border border-hairline bg-card px-3 py-2 text-center font-mono text-[14px] text-ink">
          {kernelFix.pointerLabel}
        </div>
        <div className="mt-1 grid grid-cols-2 gap-x-3 gap-y-1 md:grid-cols-4">
          {URBS.map((index) => (
            <div key={index}>
              <Pointer state={state} />
              <m.div
                key={`${index}-${state}`}
                initial={{ opacity: 0.4, y: -4 }}
                animate={{
                  opacity: state === "freed" ? 0.8 : 1,
                  y: 0,
                  x: state === "double" ? [0, -6, 6, -4, 4, 0] : 0,
                }}
                transition={{
                  duration: state === "double" ? 0.5 : 0.35,
                  delay: index * 0.06,
                }}
                className={`rounded-lg border-2 px-1 py-3 text-center font-mono ${BOX[state]}`}
              >
                <span className="flex items-center justify-center gap-1.5 text-[14px] text-ink">
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ background: DOT[state] }}
                  />
                  urb {index}
                </span>
                <span className="mt-1 block whitespace-nowrap text-[14px] text-ink md:text-[13px]">
                  {kernelFix.status[state]}
                </span>
              </m.div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-center font-mono text-[14px] text-ink-2">
          {current.diagram}
        </p>
      </div>
    </div>
  );
};

/**
 * Step-through explainer of the HackRF use-after-free. Plays once when it
 * first scrolls into view (not under reduced motion); any control stops it.
 */
const KernelFix = () => {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const ref = useRef(null);
  const started = useRef(false);
  const inView = useInView(ref, { amount: 0.5 });
  const reduce = useReducedMotion();
  const last = kernelFix.steps.length - 1;
  const current = kernelFix.steps[step];

  useEffect(() => {
    if (inView && reduce === false && !started.current) {
      started.current = true;
      setPlaying(true);
    }
  }, [inView, reduce]);

  useEffect(() => {
    if (!playing || !inView) return undefined;
    if (step >= last) {
      setPlaying(false);
      return undefined;
    }
    const timer = setTimeout(() => setStep((value) => value + 1), STEP_MS);
    return () => clearTimeout(timer);
  }, [playing, inView, step, last]);

  const go = (next) => {
    setPlaying(false);
    setStep(Math.max(0, Math.min(last, next)));
  };

  const togglePlay = () => {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (step >= last) setStep(0);
    setPlaying(true);
  };

  const control =
    "inline-flex min-h-[44px] items-center gap-1 text-[17px] text-accent disabled:opacity-40";

  return (
    <Card as="article" className="spotlight p-6 md:p-12">
      <div ref={ref}>
        <p className="t-caption text-ink-2">{kernelFix.eyebrow}</p>
        <h3 className="t-title mt-1">{kernelFix.title}</h3>
        <p className="mt-2 text-ink-2">{kernelFix.intro}</p>

        <div className="mt-8 grid items-start gap-8 md:grid-cols-2">
          <div>
            <ol className="flex flex-wrap gap-2" aria-label="Steps">
              {kernelFix.steps.map((item, index) => (
                <li key={item.label}>
                  <button
                    type="button"
                    aria-pressed={index === step}
                    aria-label={`Step ${index + 1}: ${item.label}`}
                    onClick={() => go(index)}
                    className={`chip min-h-[44px] rounded-pill px-4 text-[16px] transition-colors md:text-[14px] ${
                      index === step ? "bg-accent-fill text-on-accent" : "text-ink"
                    }`}
                  >
                    {index + 1}. {item.label}
                  </button>
                </li>
              ))}
            </ol>

            <div aria-live="polite" className="mt-6 min-h-[170px] md:min-h-[150px]">
              <p className="t-caption text-ink-2">
                Step {step + 1} of {last + 1}
              </p>
              <m.p
                key={step}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="mt-2"
              >
                {current.text}
              </m.p>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-x-6">
              <button
                type="button"
                className={control}
                onClick={() => go(step - 1)}
                disabled={step === 0}
              >
                <FiChevronLeft aria-hidden="true" /> Back
              </button>
              <button type="button" className={control} onClick={togglePlay}>
                {playing ? (
                  <>
                    <FiPause aria-hidden="true" /> Pause
                  </>
                ) : (
                  <>
                    <FiPlay aria-hidden="true" /> {step >= last ? "Replay" : "Play"}
                  </>
                )}
              </button>
              <button
                type="button"
                className={control}
                onClick={() => go(step + 1)}
                disabled={step === last}
              >
                Next <FiChevronRight aria-hidden="true" />
              </button>
            </div>
          </div>

          <Diagram step={step} />
        </div>

        <p className="mt-8">
          <Button variant="link" href={kernelFix.link.href}>
            {kernelFix.link.label}
          </Button>
        </p>
      </div>
    </Card>
  );
};

export default KernelFix;
