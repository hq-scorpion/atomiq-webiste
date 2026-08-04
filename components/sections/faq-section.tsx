const FAQS = [
  {
    question: "Which databases does AtomIQ support?",
    answer:
      "PostgreSQL, MySQL, SQL Server and Oracle — each with saved connection profiles, the schema explorer, SQL editor and safety features. One app instead of a different client per engine.",
  },
  {
    question: "Is AtomIQ a web app or an Electron app?",
    answer:
      "Neither. It is a native desktop application built with Tauri 2 — a small, fast binary per OS, without a bundled Chromium runtime. It ships for Windows, macOS and Linux from one codebase.",
  },
  {
    question: "How does AtomIQ stop me breaking production?",
    answer:
      "Connections can be marked read-only (write statements are blocked client-side). PROD-tagged connections get a non-overridable hard block on destructive statements, plus confirm-before-write prompts and typed confirmation for account-level actions like dropping a database.",
  },
  {
    question: "Does the notebook lock me into a proprietary format?",
    answer:
      "No. Notebooks save and open as a plain .sql file using -- %% cell markers, so the document round-trips through any text editor.",
  },
  {
    question: "Is AtomIQ ready for production use?",
    answer:
      "It is early-stage — currently version 1.0.0 and actively developed. It is best treated as new and emerging rather than a mature, long-track-record product. Session data persists locally; hardening credential storage via a secure store is on the roadmap.",
  },
];

export default function FaqSection() {
  return (
    <section className="section section--alt" id="faq">
      <div className="wrap">
        <div className="section__head">
          <span className="eyebrow">FAQ</span>
          <h2>Questions, answered honestly.</h2>
        </div>

        <div className="faq">
          {FAQS.map((item) => (
            <details className="qa" key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
