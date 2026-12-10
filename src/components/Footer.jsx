import { person, site } from "../data/profile";

const isMac =
  typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);
import Button from "./common/Button";

const Footer = ({ onOpenTerminal }) => (
  <footer className="border-t border-hairline bg-bg px-6 py-6 md:px-8">
    <div className="wrap-grid flex flex-wrap items-center justify-between gap-x-6 text-[16px] text-ink-2">
      <p>
        © {new Date().getFullYear()} {person.name} · {site.footer} · Updated{" "}
        {site.updated}
      </p>
      <div className="flex items-center gap-6">
        <p className="hidden items-center gap-1.5 text-[14px] lg:flex">
          Press <kbd>{isMac ? "⌘" : "Ctrl"}</kbd>
          <kbd>K</kbd> for commands
        </p>
        <Button
          variant="link"
          className="!text-[16px]"
          onClick={onOpenTerminal}
          aria-haspopup="dialog"
        >
          Try the terminal
        </Button>
      </div>
    </div>
  </footer>
);

export default Footer;
