import { highlights } from "../data/profile";
import Reveal from "./common/Reveal";
import Section from "./common/Section";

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
              className="group block text-center"
            >
              <span className="block whitespace-nowrap text-[26px] font-bold leading-[1.1] tracking-[-0.01em] text-ink transition-colors group-hover:text-accent md:text-[clamp(32px,3.6vw,48px)]">
                {item.value}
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
