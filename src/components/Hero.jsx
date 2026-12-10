import { hero, person } from "../data/profile";
import Badge from "./common/Badge";
import Button from "./common/Button";

const Hero = () => (
  <section
    id="top"
    className="flex min-h-[90vh] items-center bg-bg px-6 pb-20 pt-[calc(52px+64px)] md:px-8"
  >
    <div className="wrap-text flex flex-col items-center text-center">
      <img
        src={person.photo}
        alt={`Portrait of ${person.name}`}
        width={96}
        height={96}
        decoding="async"
        fetchpriority="high"
        className="mb-8 h-24 w-24 rounded-full object-cover"
      />
      <p className="t-caption mb-4 text-ink-2">{hero.eyebrow}</p>
      <h1 className="t-display">{hero.headline}</h1>
      <p className="t-body-lg mt-6 max-w-prose text-ink-2">{hero.sub}</p>

      <ul className="mt-8 flex flex-wrap justify-center gap-3">
        {hero.chips.map((chip) => (
          <li key={chip.label}>
            <Badge href={chip.href}>{chip.label}</Badge>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
        <Button href={`#${hero.primaryCta.target}`}>
          {hero.primaryCta.label}
        </Button>
        <Button variant="link" href={hero.secondaryCta.href} newTab>
          {hero.secondaryCta.label}
        </Button>
      </div>

      <p className="mt-10 flex items-start gap-2 text-left text-[16px] text-ink-2 md:items-center">
        <span
          aria-hidden="true"
          className="mt-[9px] h-2 w-2 shrink-0 rounded-full bg-[#30d158] md:mt-0"
        />
        {person.status}
      </p>
    </div>
  </section>
);

export default Hero;
