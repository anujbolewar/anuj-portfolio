import { research } from "../data/profile";
import Button from "./common/Button";
import Section from "./common/Section";
import SectionHeader from "./common/SectionHeader";

const Research = () => (
  <Section id="research">
    <div className="wrap-text">
      <SectionHeader eyebrow="Research" headline="Papers." />
      <ul className="border-t border-hairline">
        {research.map((item) => (
          <li
            key={item.href}
            className="flex flex-wrap items-center justify-between gap-x-6 border-b border-hairline py-4"
          >
            <div>
              <h3 className="text-[19px] font-semibold md:text-[21px]">
                {item.title}
              </h3>
              <p className="text-ink-2">{item.venue}</p>
            </div>
            <Button
              variant="link"
              href={item.href}
              aria-label={`${item.title} ${item.link.toLowerCase()} (${item.venue})`}
            >
              {item.link}
            </Button>
          </li>
        ))}
      </ul>
    </div>
  </Section>
);

export default Research;
