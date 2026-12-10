import { moreContributions, openSource } from "../data/profile";
import Badge from "./common/Badge";
import Button from "./common/Button";
import Card from "./common/Card";
import Evidence from "./common/Evidence";
import KernelFix from "./KernelFix";
import Reveal from "./common/Reveal";
import Section from "./common/Section";
import SectionHeader from "./common/SectionHeader";

const ROWS = [
  { key: "problem", label: "Problem" },
  { key: "work", label: "What I did" },
  { key: "result", label: "Result" },
];

const OpenSource = () => (
  <Section id="open-source">
    <div className="wrap-text">
      <SectionHeader
        eyebrow="Open source"
        headline="Merged pull requests and patches."
      />

      <div className="space-y-6">
        {openSource.map((entry) => (
          <Reveal key={entry.id}>
            <Card as="article" className="spotlight p-6 md:p-12">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="t-title mr-1">{entry.name}</h3>
                {entry.languages.map((language) => (
                  <Badge key={language}>{language}</Badge>
                ))}
              </div>

              <dl className="mt-6 space-y-4">
                {ROWS.map((row) => (
                  <div
                    key={row.key}
                    className="md:grid md:grid-cols-[140px_1fr] md:gap-6"
                  >
                    <dt className="t-caption pt-[3px] text-ink-2">
                      {row.label}
                    </dt>
                    <dd>{entry[row.key]}</dd>
                  </div>
                ))}
              </dl>

              <ul className="mt-6 flex flex-wrap gap-x-6 md:pl-[164px]">
                {entry.links.map((link) => (
                  <li key={link.href}>
                    <Button variant="link" href={link.href}>
                      {link.label}
                    </Button>
                  </li>
                ))}
              </ul>
              <Evidence links={entry.links} className="mt-3 md:pl-[164px]" />
            </Card>
          </Reveal>
        ))}
        <Reveal>
          <KernelFix />
        </Reveal>
      </div>

      <p className="mt-10">
        <Button variant="link" href={moreContributions.href}>
          {moreContributions.label}
        </Button>
      </p>
    </div>
  </Section>
);

export default OpenSource;
