import { Fragment, useEffect, useRef, useState } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { FiCheckCircle } from "react-icons/fi";
import { hero, person } from "../data/profile";
import { hostOf } from "../utils/links";
import Button from "./common/Button";
import Hero3D from "./Hero3D";

const EASE = [0.22, 1, 0.36, 1];
// Hidden states use 0.01 rather than 0: browsers skip fully transparent text
// when timing Largest Contentful Paint, which would delay it until the
// animation ends.
const column = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const rise = {
  hidden: { opacity: 0.01, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};
const words = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } };
const word = {
  hidden: { opacity: 0.01, y: "0.35em" },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const Hero = () => {
  const reduce = useReducedMotion();
  const headline = hero.headline.split(" ");
  const ref = useRef(null);

  // As the page scrolls, the hero sinks, shrinks a little and fades.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const sink = useTransform(scrollYProgress, [0, 1], [0, 260]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const shrink = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const cueFade = useTransform(scrollYProgress, [0, 0.12], [1, 0]);

  // Below lg the chip sits under the text, so a fade tied to the whole hero
  // would dim it before it is seen. Sink and fade on wide screens only.
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const update = () => setWide(media.matches);
    update();
    media.addEventListener?.("change", update);
    return () => media.removeEventListener?.("change", update);
  }, []);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[90vh] items-center overflow-hidden bg-bg px-6 pb-24 pt-[calc(52px+64px)] md:px-8"
    >
      <m.div
        className="mx-auto grid w-full max-w-text items-center gap-12 lg:max-w-grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10"
        style={reduce || !wide ? undefined : { y: sink, opacity: fade, scale: shrink }}
      >
        <m.div
          className="flex flex-col items-center text-center lg:items-start lg:text-left"
          variants={column}
          initial={reduce ? false : "hidden"}
          animate="show"
        >
          <m.img
            variants={rise}
            src={person.photo}
            alt={`Portrait of ${person.name}`}
            width={96}
            height={96}
            decoding="async"
            fetchpriority="high"
            className="mb-8 h-24 w-24 rounded-full object-cover"
          />
          <m.p variants={rise} className="t-caption mb-4 text-ink-2">
            {hero.eyebrow}
          </m.p>
          <m.h1 variants={words} className="t-display lg:text-[68px]">
            {headline.map((item, index) => (
              <Fragment key={index}>
                <m.span variants={word} className="inline-block">
                  {item}
                </m.span>
                {index < headline.length - 1 ? " " : null}
              </Fragment>
            ))}
          </m.h1>
          <m.div variants={rise} className="mt-8 w-full max-w-[560px] text-left">
            <h2 className="t-caption text-ink-2">{hero.proof.label}</h2>
            <ul className="mt-3 divide-y divide-hairline border-y border-hairline">
              {hero.proof.items.map((item) => {
                const host = hostOf(item.href);
                return (
                  <li key={item.fact}>
                    <a
                      href={item.href}
                      {...(host ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex min-h-[52px] items-center gap-3 py-2.5"
                    >
                      <FiCheckCircle
                        aria-hidden="true"
                        className="shrink-0 text-[var(--success)]"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold text-ink group-hover:text-accent">
                          {item.fact}
                        </span>
                        <span className="block font-mono text-[13px] text-ink-2">
                          {item.detail}
                        </span>
                      </span>
                      <span className="shrink-0 font-mono text-[13px] text-ink-2 group-hover:text-accent">
                        {host ? `${host} ↗` : "below ↓"}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </m.div>

          <m.div
            variants={rise}
            className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 lg:justify-start"
          >
            <Button href={`#${hero.primaryCta.target}`}>
              {hero.primaryCta.label}
            </Button>
            <Button variant="link" href={hero.secondaryCta.href} newTab>
              {hero.secondaryCta.label}
            </Button>
          </m.div>

          <m.p
            variants={rise}
            className="mt-10 flex items-start gap-2 text-left text-[16px] text-ink-2 md:items-center"
          >
            <span
              aria-hidden="true"
              className="pulse-dot mt-[9px] h-2 w-2 shrink-0 rounded-full bg-[#30d158] md:mt-0"
            />
            {person.status}
          </m.p>
          <m.p variants={rise} className="mt-2">
            <Button variant="link" href={`#${hero.recruiterLink.target}`} className="!text-[16px]">
              {hero.recruiterLink.label}
            </Button>
          </m.p>
        </m.div>

        <m.div
          initial={reduce ? false : { opacity: 0.01, scale: 0.92, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
        >
          <Hero3D />
        </m.div>
      </m.div>

      <m.a
        href="#highlights"
        aria-label="Scroll down"
        style={reduce ? undefined : { opacity: cueFade }}
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[14px] text-ink-2 sm:flex"
      >
        <span className="scroll-mouse" aria-hidden="true">
          <span className="scroll-wheel" />
        </span>
        Scroll
      </m.a>
    </section>
  );
};

export default Hero;
