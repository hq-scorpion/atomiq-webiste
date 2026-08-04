import Shot from "../website/shot";
import { APP_VERSION } from "@/lib/downloads";

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="wrap hero__inner">
        <span className="pill">
          <span className="dot" />
          Version <strong>{APP_VERSION}</strong> · Windows · macOS · Linux
        </span>

        <h1>
          One workbench for
          <br />
          <span className="serif">every</span> database.
        </h1>

        <p className="hero__sub">
          Postgres, MySQL, SQL Server and Oracle in one native app — with
          guardrails that won&apos;t let you drop a table in production.
        </p>

        <div className="hero__cta">
          <a className="btn btn--primary btn--lg" href="/download">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3v12" />
              <path d="m7 12 5 5 5-5" />
              <path d="M5 21h14" />
            </svg>
            <span>Download AtomIQ</span>
          </a>
          <a className="btn btn--secondary btn--lg" href="#features">
            See it working
          </a>
        </div>

        <p className="hero__meta">
          No JVM <span className="sep">·</span> no Node{" "}
          <span className="sep">·</span> no bundled Chromium{" "}
          <span className="sep">·</span> one native binary per OS
        </p>
      </div>

      <div className="wrap shot">
        <div className="shot-frame">
          <Shot
            name="run-query"
            loading="eager"
            width={1440}
            height={900}
            alt="The AtomIQ Run Query view: a multi-tab SQL editor with schema-aware autocomplete above a result grid showing revenue grouped by category."
          />
        </div>
      </div>
    </section>
  );
}
