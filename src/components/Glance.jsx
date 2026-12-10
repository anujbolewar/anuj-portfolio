import { useEffect, useRef, useState } from "react";
import { FiCheck, FiCopy, FiDownload } from "react-icons/fi";
import { glance, person, site } from "../data/profile";
import Button from "./common/Button";
import Card from "./common/Card";
import Reveal from "./common/Reveal";
import Section from "./common/Section";
import SectionHeader from "./common/SectionHeader";

/** Copies the email address; falls back to opening the mail app. */
const CopyEmail = () => {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${person.email}`;
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="chip inline-flex min-h-[44px] items-center gap-2 rounded-pill px-4 text-[16px] font-semibold text-ink"
      >
        {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
        {copied ? glance.copied : glance.copy}
      </button>
      <span className="font-mono text-[15px] text-ink-2">{person.email}</span>
      <span role="status" className="sr-only">
        {copied ? glance.copied : ""}
      </span>
    </>
  );
};

/**
 * The 30-second summary: what a recruiter or hiring manager needs to decide,
 * as label/value rows they can scan down, with the resume and email at hand.
 */
const Glance = () => (
  <Section id="glance">
    <div className="wrap-text">
      <SectionHeader eyebrow={glance.eyebrow} headline={glance.headline} />
      <Reveal>
        <Card className="p-6 md:p-10">
          <dl className="divide-y divide-hairline">
            {glance.facts.map((fact) => (
              <div
                key={fact.label}
                className="py-4 first:pt-0 md:grid md:grid-cols-[160px_1fr] md:gap-6"
              >
                <dt className="t-caption pt-[3px] text-ink-2">{fact.label}</dt>
                <dd className="mt-1 text-[17px] md:mt-0">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
            <Button href={person.resume} newTab>
              <FiDownload aria-hidden="true" className="mr-2" />
              {glance.resume}
            </Button>
            <CopyEmail />
          </div>

          <p className="mt-6 text-[14px] text-ink-2">
            {glance.updated} {site.updated}
          </p>
        </Card>
      </Reveal>
    </div>
  </Section>
);

export default Glance;
