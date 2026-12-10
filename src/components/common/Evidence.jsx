import { FiCheckCircle } from "react-icons/fi";
import { hostsOf } from "../../utils/links";

/**
 * "Sources: github.com · cve.org". Shows where each claim can be checked,
 * so visitors see third-party evidence rather than only the page's word.
 */
const Evidence = ({ links, label = "Sources", className = "" }) => {
  const hosts = hostsOf(links);
  if (!hosts.length) return null;
  return (
    <p
      className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px] text-ink-2 ${className}`}
    >
      <FiCheckCircle aria-hidden="true" className="shrink-0 text-[var(--success)]" />
      <span>{label}:</span>
      <span className="font-mono text-[13px] text-ink">{hosts.join(" · ")}</span>
    </p>
  );
};

export default Evidence;
