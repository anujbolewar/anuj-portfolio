export const isExternal = (href) => /^https?:\/\//.test(href ?? "");

/** "https://www.cve.org/CVERecord?id=…" → "cve.org". Empty for in-page links. */
export const hostOf = (href) => {
  if (!isExternal(href)) return "";
  try {
    return new URL(href).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
};

/** Unique hosts of a list of links, in order. */
export const hostsOf = (links) => [
  ...new Set(links.map((link) => hostOf(link.href)).filter(Boolean)),
];
