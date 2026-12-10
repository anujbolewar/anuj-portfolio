import useTheme from "../hooks/useTheme";
import ThemeMenu from "./ThemeMenu";
import Badge from "./common/Badge";
import Button from "./common/Button";
import Card from "./common/Card";
import SectionHeader from "./common/SectionHeader";

const COLOURS = [
  ["bg", "--bg"],
  ["bg-alt", "--bg-alt"],
  ["card", "--card"],
  ["ink", "--text"],
  ["ink-2", "--text-2"],
  ["hairline", "--hairline"],
  ["accent", "--accent"],
  ["accent-fill", "--accent-fill"],
  ["on-accent", "--on-accent"],
  ["sheet", "--sheet"],
  ["chip", "--chip"],
  ["glass", "--glass"],
];

const TYPE = [
  ["t-display", "Display 80 / 48"],
  ["t-headline", "Headline 56 / 36"],
  ["t-title", "Card title 28 / 22"],
  ["t-body-lg", "Body large 21 / 19"],
  ["", "Body 17"],
  ["t-caption", "Caption 14"],
];

const Samples = () => (
  <div
    className="bg-bg p-6 text-ink md:p-12"
    style={{ backgroundImage: "var(--page-image)" }}
  >
    <SectionHeader
      eyebrow="Eyebrow"
      headline="Section headline"
      sub="Optional sub line in secondary text."
    />

    <h3 className="t-caption mb-4 text-ink-2">Colours</h3>
    <ul className="mb-12 grid grid-cols-2 gap-4 md:grid-cols-5">
      {COLOURS.map(([name, variable]) => (
        <li key={name}>
          <div
            className="h-16 rounded-xl border border-hairline"
            style={{ background: `var(${variable})` }}
          />
          <p className="mt-2 text-[14px]">{name}</p>
          <p className="font-mono text-[14px] text-ink-2">{variable}</p>
        </li>
      ))}
    </ul>

    <h3 className="t-caption mb-4 text-ink-2">Type</h3>
    <div className="mb-12 space-y-4">
      {TYPE.map(([className, label]) => (
        <p key={label} className={className}>
          {label}
        </p>
      ))}
      <p className="font-mono text-[14px]">JetBrains Mono 14 for code</p>
    </div>

    <h3 className="t-caption mb-4 text-ink-2">Buttons</h3>
    <div className="mb-12 flex flex-wrap items-center gap-6">
      <Button>Filled</Button>
      <Button variant="filled-sm">Filled small</Button>
      <Button variant="link">Text link</Button>
    </div>

    <h3 className="t-caption mb-4 text-ink-2">Chips</h3>
    <div className="mb-12 flex flex-wrap items-center gap-3">
      <Badge>Plain chip</Badge>
      <Badge href="#chip">Linked chip</Badge>
    </div>

    <h3 className="t-caption mb-4 text-ink-2">Card</h3>
    <div className="mb-12 rounded-card bg-bg-alt p-6">
      <Card className="max-w-md p-6">
        <h4 className="t-title">Card title</h4>
        <p className="mt-2 text-ink-2">
          Card background, 18px radius, soft shadow in light mode.
        </p>
      </Card>
    </div>

    <h3 className="t-caption mb-4 text-ink-2">Nav bar</h3>
    <div className="glass-nav flex h-[52px] items-center rounded-xl px-6">
      <span className="font-semibold">Nav bar</span>
    </div>
  </div>
);

/** Renders every token and component in both themes, side by side. */
const Styleguide = () => {
  const { theme, toggle, style, setStyle } = useTheme();
  return (
    <main className="bg-bg text-ink">
      <div className="flex items-center justify-between p-6 md:px-12">
        <h1 className="t-title">Styleguide</h1>
        <div className="flex items-center gap-4">
          <ThemeMenu style={style} onSelect={setStyle} />
          <Button variant="link" href="/">
            Back to site
          </Button>
          <Button variant="filled-sm" onClick={toggle}>
            Page theme: {theme}
          </Button>
        </div>
      </div>
      <div className="grid xl:grid-cols-2">
        <div className="light">
          <Samples />
        </div>
        <div className="dark">
          <Samples />
        </div>
      </div>
    </main>
  );
};

export default Styleguide;
