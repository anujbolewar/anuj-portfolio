import { awards, certifications, leadership } from "../data/profile";
import Section from "./common/Section";
import SectionHeader from "./common/SectionHeader";

const DotList = ({ items }) => (
  <ul className="space-y-3">
    {items.map((item) => (
      <li key={item} className="flex gap-3">
        <span
          aria-hidden="true"
          className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-ink-2"
        />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const Leadership = () => (
  <Section id="about-leadership" alt>
    <div className="wrap-text">
      <SectionHeader
        eyebrow="Leadership & awards"
        headline="Roles, awards and certifications."
      />

      <div className="grid gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <h3 className="t-title">{leadership.role}</h3>
          <p className="mb-5 mt-1 text-ink-2">{leadership.org}</p>
          <DotList items={leadership.bullets} />
        </div>

        <div>
          <h3 className="t-title mb-5">Awards</h3>
          <DotList items={awards} />
        </div>
      </div>

      <div className="mt-12 border-t border-hairline pt-8">
        <h3 className="t-caption mb-3 text-ink-2">Certifications</h3>
        <ul className="space-y-1 text-ink-2">
          {certifications.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  </Section>
);

export default Leadership;
