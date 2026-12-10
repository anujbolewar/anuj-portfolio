import { person, site } from "../data/profile";
import Button from "./common/Button";

const Footer = ({ onOpenTerminal }) => (
  <footer className="border-t border-hairline bg-bg-alt px-6 py-6 md:px-8">
    <div className="wrap-grid flex flex-wrap items-center justify-between gap-x-6 text-[16px] text-ink-2">
      <p>
        © {new Date().getFullYear()} {person.name} · {site.footer}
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
  </footer>
);

export default Footer;
