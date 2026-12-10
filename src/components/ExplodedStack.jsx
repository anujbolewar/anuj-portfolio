import { useEffect, useRef, useState } from "react";
import {
  m,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { stack } from "../data/profile";
import Button from "./common/Button";

const LAYERS = stack.layers; // bottom layer first
const COUNT = LAYERS.length;
const EXPLODE_END = 0.28; // share of the scroll spent pulling layers apart
const SEGMENT = (1 - EXPLODE_END) / COUNT;
const CLOSED_GAP = 8;
const TILT = 0.85; // how much of each z step shows as vertical offset at this tilt

const gapFor = (wide) => (wide ? 84 : 40);

const Slab = ({ layer, index, spread, staticGap, active, onHover }) => {
  const z = useTransform(spread, (gap) => index * gap);
  return (
    <m.div
      className="slab absolute inset-0"
      data-active={active}
      style={{ z: staticGap === null ? z : index * staticGap }}
      onPointerEnter={onHover}
    >
      <div className="slab-edge" />
      <div className="slab-face">
        <span className="slab-name">{layer.name}</span>
        <span className="slab-tag">{layer.tag}</span>
      </div>
    </m.div>
  );
};

/**
 * Exploded view of the stack AI runs on. While the section is pinned, scrolling
 * pulls the layers apart and then walks through them one by one. Visitors can
 * also pick a layer. Under reduced motion it is a static, fully opened view.
 */
const ExplodedStack = () => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const [wide, setWide] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(min-width: 768px)").matches
  );
  const maxGap = useRef(gapFor(wide));
  maxGap.current = gapFor(wide);

  const [scrollActive, setScrollActive] = useState(0);
  const [picked, setPicked] = useState(null);
  const lastSegment = useRef(0);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const onChange = () => setWide(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const spread = useTransform(scrollYProgress, (p) => {
    const t = Math.min(1, Math.max(0, p / EXPLODE_END));
    const eased = 1 - Math.pow(1 - t, 3);
    return CLOSED_GAP + (maxGap.current - CLOSED_GAP) * eased;
  });
  const lift = useTransform(spread, (gap) => ((COUNT - 1) * gap * TILT) / 2);
  const spin = useTransform(scrollYProgress, [0, 1], [-45, -28]);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (reduce) return;
    const segment =
      p < EXPLODE_END
        ? 0
        : Math.min(COUNT - 1, Math.floor((p - EXPLODE_END) / SEGMENT));
    if (segment !== lastSegment.current) {
      lastSegment.current = segment;
      setScrollActive(segment);
      setPicked(null); // scrolling takes over from a manual pick
    }
  });

  const active = picked ?? (reduce ? 1 : scrollActive);
  const layer = LAYERS[active];
  const staticGap = reduce ? maxGap.current : null;

  return (
    <section
      id="stack"
      ref={ref}
      tabIndex={-1}
      aria-labelledby="stack-title"
      className={`relative bg-bg ${reduce ? "" : "h-[340vh]"}`}
    >
      <div
        className={`overflow-hidden px-6 md:px-8 ${
          reduce
            ? "py-20 md:py-32"
            : "sticky top-[52px] flex h-[calc(100vh-52px)] items-center py-6"
        }`}
      >
        <div className="wrap-grid grid items-center gap-x-12 gap-y-4 md:grid-cols-2 md:grid-rows-[auto_auto]">
          <header className="md:col-start-2 md:self-end">
            <p className="t-caption mb-2 text-ink-2">{stack.eyebrow}</p>
            <h2 id="stack-title" className="t-headline">
              {stack.headline}
            </h2>
            <p className="t-body-lg mt-3 hidden max-w-prose text-ink-2 md:block">
              {stack.sub}
            </p>
          </header>

          {/* The 3D scene is decorative; the buttons and text carry the content. */}
          <div
            aria-hidden="true"
            className="relative flex h-[250px] max-h-[34vh] w-full items-center justify-center md:col-start-1 md:row-span-2 md:row-start-1 md:h-[560px] md:max-h-[72vh]"
            style={{ perspective: 1800 }}
          >
            <m.div
              className="stack-3d relative"
              style={{
                rotateX: 58,
                rotateZ: reduce ? -32 : spin,
                y: reduce ? ((COUNT - 1) * maxGap.current * TILT) / 2 : lift,
              }}
            >
              {LAYERS.map((item, index) => (
                <Slab
                  key={item.id}
                  layer={item}
                  index={index}
                  spread={spread}
                  staticGap={staticGap}
                  active={index === active}
                  onHover={() => setPicked(index)}
                />
              ))}
            </m.div>
          </div>

          <div className="md:col-start-2 md:self-start">
            <ol className="flex flex-wrap gap-2" aria-label="Layers, bottom to top">
              {LAYERS.map((item, index) => (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-pressed={index === active}
                    onClick={() => setPicked(index)}
                    className={`chip min-h-[44px] rounded-pill px-4 text-[16px] transition-colors md:text-[14px] ${
                      index === active ? "bg-accent-fill text-on-accent" : "text-ink"
                    }`}
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ol>

            <div aria-live="polite" className="mt-4 min-h-[200px] md:mt-6 md:min-h-[230px]">
              <m.div
                key={layer.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <p className="t-caption text-ink-2">
                  Layer {active + 1} of {COUNT} · {layer.tag}
                </p>
                <h3 className="t-title mt-1">{layer.name}</h3>
                <p className="mt-2 hidden text-ink-2 md:block">{layer.detail}</p>
                <p className="mt-2">
                  <span className="font-semibold">{stack.workLabel}</span> {layer.work}
                </p>
                <ul className="mt-1 flex flex-wrap gap-x-5">
                  {layer.links.map((link) => (
                    <li key={link.href}>
                      <Button variant="link" href={link.href}>
                        {link.label}
                      </Button>
                    </li>
                  ))}
                </ul>
              </m.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExplodedStack;
