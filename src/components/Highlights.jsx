import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { highlights } from "../data/profile";
import Reveal from "./common/Reveal";
import Section from "./common/Section";

// "Top 50" counts down from 500; everything else counts up from 0.
const parse = (value) => {
  const match = value.match(/^(\D*?)(\d+)(.*)$/);
  if (!match) return null;
  const [, pre, digits, post] = match;
  const target = Number(digits);
  return { pre, post, target, from: /top/i.test(pre) ? target * 10 : 0 };
};

const CountUp = ({ value }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const [parts] = useState(() => parse(value));
  const [current, setCurrent] = useState(parts?.from);

  useEffect(() => {
    if (!parts || !inView || reduce) return undefined;
    let frame;
    const start = performance.now();
    const duration = 1400;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setCurrent(Math.round(parts.from + (parts.target - parts.from) * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [parts, inView, reduce]);

  if (!parts) return value;
  return (
    <span ref={ref}>
      {parts.pre}
      {reduce ? parts.target : current}
      {parts.post}
    </span>
  );
};

const Highlights = () => (
  <Section id="highlights" alt labelledBy="highlights-title">
    <div className="wrap-grid">
      <h2 id="highlights-title" className="sr-only">
        Highlights
      </h2>
      <ul className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
        {highlights.map((item, index) => (
          <Reveal as="li" key={item.value} delay={index * 0.05}>
            <a
              href={item.href}
              {...(/^https?:\/\//.test(item.href)
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="tilt group block text-center"
              data-tilt="14"
            >
              <span className="sr-only">{item.value}</span>
              <span
                aria-hidden="true"
                className="block whitespace-nowrap text-[26px] font-bold tabular-nums leading-[1.1] tracking-[-0.01em] text-ink transition-colors group-hover:text-accent md:text-[clamp(32px,3.6vw,48px)]"
              >
                <CountUp value={item.value} />
              </span>
              <span className="mt-2 block text-[16px] text-ink-2 md:text-[17px]">
                {item.label}
              </span>
            </a>
          </Reveal>
        ))}
      </ul>
    </div>
  </Section>
);

export default Highlights;
