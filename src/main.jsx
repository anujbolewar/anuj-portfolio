import React, { lazy, Suspense } from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { person } from "./data/profile";
import "./index.css";

const Styleguide = lazy(() => import("./components/Styleguide"));

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error, info) {
    console.error(error, info);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-bg px-6 text-center text-ink">
        <h1 className="t-title">Something went wrong.</h1>
        <p className="text-ink-2">
          Reload the page, or email{" "}
          <a className="text-accent" href={`mailto:${person.email}`}>
            {person.email}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="inline-flex min-h-[44px] items-center rounded-pill bg-accent-fill px-[22px] text-white"
        >
          Reload
        </button>
      </div>
    );
  }
}

const isStyleguide = window.location.pathname.replace(/\/$/, "") === "/styleguide";

console.log(`${person.name} · ${person.role}`);
console.log(`Source: ${person.github}/anuj-portfolio · press Ctrl/Cmd+K for the command palette`);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ErrorBoundary>
      {isStyleguide ? (
        <Suspense fallback={null}>
          <Styleguide />
        </Suspense>
      ) : (
        <App />
      )}
    </ErrorBoundary>
  </React.StrictMode>
);
