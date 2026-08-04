import Link from "next/link";
import { APP_VERSION } from "@/lib/downloads";

const ENGINES = [
  { src: "/assets/img/postgres.png", alt: "PostgreSQL" },
  { src: "/assets/img/mysql.png", alt: "MySQL" },
  { src: "/assets/img/MSSQL.png", alt: "SQL Server" },
  { src: "/assets/img/oracle.png", alt: "Oracle" },
];

const COLUMNS = [
  {
    heading: "Product",
    links: [
      { label: "Notebook", href: "/#notebook" },
      { label: "Features", href: "/#features" },
      { label: "Safety", href: "/#safety" },
      { label: "Under the hood", href: "/#under-the-hood" },
      { label: "Roadmap", href: "/#roadmap" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  {
    heading: "Download",
    links: [
      { label: "Windows", href: "/download#windows" },
      { label: "macOS", href: "/download#mac" },
      { label: "Linux", href: "/download#linux" },
      { label: "Requirements", href: "/download#requirements" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Terms of Service", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "License", href: "/license" },
      { label: "Security", href: "/security" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <div className="footer__grid">
          <div className="footer__brand-col">
            <Link className="brand" href="/">
              <span className="brand__mark">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="logo-dark"
                  src="/assets/img/logo-dark.png"
                  alt=""
                  width={30}
                  height={30}
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="logo-light"
                  src="/assets/img/logo-light.png"
                  alt=""
                  width={30}
                  height={30}
                />
              </span>
              AtomIQ
            </Link>

            <p className="footer__tagline">
              One workbench for every database — with guardrails that
              won&apos;t let you drop a table in production.
            </p>

            <span className="pill">
              <span className="dot" />
              Local-first · no telemetry
            </span>

            <div className="footer__engines">
              {ENGINES.map((engine) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={engine.alt} src={engine.src} alt={engine.alt} />
              ))}
            </div>
          </div>

          {COLUMNS.map((column) => (
            <nav
              className="footer__col"
              key={column.heading}
              aria-label={column.heading}
            >
              <span className="footer__heading">{column.heading}</span>
              {column.links.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </nav>
          ))}
        </div>

        <div className="footer__bottom">
          <div className="footer__copy">
            <span>© {new Date().getFullYear()} AtomIQ</span>
            <span className="badge">v{APP_VERSION}</span>
          </div>

          <a className="footer__totop" href="#top">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 19V5" />
              <path d="m5 12 7-7 7 7" />
            </svg>
            Back to top
          </a>
        </div>
      </div>

      <div className="footer__wordmark" aria-hidden="true">
        Atom<span className="serif">IQ</span>
      </div>
    </footer>
  );
}
