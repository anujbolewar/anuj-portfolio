/**
 * GitHub API configuration values.
 * @type {{username: string, contributionsApi: string, profileUrl: string}}
 */
export const GITHUB_API = {
  username: "anujbolewar",
  contributionsApi:
    "https://github-contributions-api.jogruber.de/v4/anujbolewar",
  profileUrl: "https://github.com/anujbolewar",
};

/**
 * EmailJS configuration populated from environment variables.
 * @type {{serviceId: string | undefined, templateId: string | undefined, publicKey: string | undefined}}
 */
export const EMAILJS_CONFIG = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};
