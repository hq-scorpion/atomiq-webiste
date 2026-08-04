"use client";

import { useState } from "react";
import type { CSSProperties } from "react";

type Verdict = "danger" | "warn" | "ok" | "info";

const CASES: {
  tag: string;
  sql: string;
  headline: string;
  title: string;
  note: string;
  verdict: Verdict;
}[] = [
  {
    tag: "PROD guard",
    sql: "DELETE FROM orders;",
    verdict: "danger",
    headline: "Blocked — connection is tagged PROD",
    title: 'No "just this once"',
    note: "Destructive statements are blocked outright, with no per-query override — because that's the one you'd click at 2am.",
  },
  {
    tag: "Read-only",
    sql: "WITH gone AS (DELETE FROM logs RETURNING *) SELECT * FROM gone;",
    verdict: "warn",
    headline: "Blocked — data-modifying CTE detected",
    title: "Catches the sneaky writes",
    note: "A read-only profile blocks more than UPDATE: a data-modifying CTE and SELECT … INTO are writes too, and both are stopped before they're sent.",
  },
  {
    tag: "Confirm",
    sql: "UPDATE customers SET tier = 'gold';",
    verdict: "info",
    headline: "Paused — confirm before write",
    title: "A beat before every write",
    note: "Writes and DDL pause and name the statement that triggered the prompt. Switch it off in Settings if you'd rather not be asked.",
  },
  {
    tag: "Masking",
    sql: "SELECT email, password_hash FROM users;",
    verdict: "ok",
    headline: "Ran — password_hash returned as ••••••••",
    title: "Secrets stay covered",
    note: "Columns that look like credentials render masked and refuse to copy — so a screen-share doesn't leak a password hash.",
  },
  {
    tag: "Type to confirm",
    sql: "DROP DATABASE analytics;",
    verdict: "danger",
    headline: 'Type "analytics" in full to proceed',
    title: "No accidental drops",
    note: "Dropping a database means typing its name out in full. A misplaced click can't do it.",
  },
  {
    tag: "Environments",
    sql: "-- which box am I actually on?",
    verdict: "info",
    headline: "PROD — shown in the header of every view",
    title: "Always know where you are",
    note: "Local, Dev, Staging or Prod, colour-coded across the app rather than buried in a settings dialog.",
  },
];

function VerdictIcon({ verdict }: { verdict: Verdict }) {
  if (verdict === "ok") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 6 9 17l-5-5" />
      </svg>
    );
  }
  if (verdict === "info") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8h.01M11 12h1v4h1" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3 4 6v6c0 4.4 3.4 8.3 8 9 4.6-.7 8-4.6 8-9V6l-8-3z" />
      <path d="m9.5 9.5 5 5M14.5 9.5l-5 5" />
    </svg>
  );
}

export default function SafetySection() {
  const [active, setActive] = useState(0);
  const current = CASES[active];

  return (
    <section className="section safety" id="safety">
      <div className="wrap">
        <div className="section__head">
          <span className="eyebrow">Safe by default</span>
          <h2>Built by someone who has run the wrong query in prod.</h2>
          <p>
            Pick a statement and watch what a PROD-tagged connection does with
            it. Every guardrail below is on before you think to ask for it.
          </p>
        </div>

        {/* Statements and panel are flat siblings so the mobile layout can slot
            the panel straight after the tapped row. Disclosure semantics, not
            tabs — a tabpanel may not sit inside a tablist. */}
        <div className="gp" style={{ "--n": CASES.length } as CSSProperties}>
          {CASES.map((item, i) => (
            <button
              key={item.tag}
              type="button"
              id={`gp-item-${i}`}
              aria-controls="gp-panel"
              aria-expanded={i === active}
              className="gp__item"
              style={{ order: i * 2 }}
              onClick={() => setActive(i)}
            >
              <span
                className={`guard__tag guard__tag--${
                  item.verdict === "ok"
                    ? "ok"
                    : item.verdict === "warn"
                      ? "warn"
                      : item.verdict === "info"
                        ? "info"
                        : "danger"
                }`}
              >
                {item.tag}
              </span>
              <span className="gp__sql">{item.sql}</span>
            </button>
          ))}

          <div
            className="gp__screen"
            id="gp-panel"
            role="region"
            aria-labelledby={`gp-item-${active}`}
            // Lands immediately after the open statement on narrow screens.
            style={{ order: active * 2 + 1 }}
          >
            <div className="gp__bar">
              <span>run query</span>
              <span className="gp__env">PROD</span>
            </div>

            <div className="gp__body" key={active}>
              <p className="gp__code">
                <b>&gt;</b> {current.sql}
              </p>

              <p className={`gp__verdict gp__verdict--${current.verdict}`}>
                <VerdictIcon verdict={current.verdict} />
                {current.headline}
              </p>

              <div>
                <h3 style={{ fontSize: 15, marginBottom: 6 }}>
                  {current.title}
                </h3>
                <p className="gp__note">{current.note}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
