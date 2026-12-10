import { skills } from "../data/profile";
import Badge from "./common/Badge";
import Section from "./common/Section";
import SectionHeader from "./common/SectionHeader";

const Skills = () => (
  <Section id="skills">
    <div className="wrap-text">
      <SectionHeader eyebrow="Skills" headline="Languages and tools." />
      <dl className="space-y-8">
        {skills.map((row) => (
          <div
            key={row.group}
            className="md:grid md:grid-cols-[180px_1fr] md:gap-6"
          >
            <dt className="t-caption mb-3 pt-1 text-ink-2 md:mb-0">
              {row.group}
            </dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {row.items.map((item) => (
                  <li key={item}>
                    <Badge>{item}</Badge>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </Section>
);

export default Skills;
