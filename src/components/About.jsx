import { about } from "../data/profile";
import Section from "./common/Section";
import SectionHeader from "./common/SectionHeader";

const About = () => (
  <Section id="about" alt>
    <div className="wrap-text">
      <SectionHeader eyebrow="About" headline="What I'm looking for." />
      <div className="max-w-prose space-y-5">
        {about.map((paragraph, index) => (
          <p key={paragraph} className={index === 0 ? "t-body-lg" : ""}>
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  </Section>
);

export default About;
