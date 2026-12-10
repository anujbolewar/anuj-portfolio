import { FaXTwitter } from "react-icons/fa6";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import { contact, person } from "../data/profile";
import Button from "./common/Button";
import Section from "./common/Section";

const SOCIALS = [
  { label: "LinkedIn", href: person.linkedin, Icon: FiLinkedin },
  { label: "GitHub", href: person.github, Icon: FiGithub },
  { label: "X", href: person.x, Icon: FaXTwitter },
];

const Contact = () => (
  <Section id="contact">
    <div className="wrap-text text-center">
      <h2 className="t-headline">{contact.headline}</h2>
      <p className="t-body-lg mt-4 text-ink-2">{person.status}</p>

      <div className="mt-8">
        <Button href={`mailto:${person.email}`}>{contact.cta}</Button>
      </div>

      <ul className="mt-6 flex justify-center gap-2">
        {SOCIALS.map(({ label, href, Icon }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${person.name} on ${label}`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink-2 transition-colors hover:text-ink"
            >
              <Icon size={20} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  </Section>
);

export default Contact;
