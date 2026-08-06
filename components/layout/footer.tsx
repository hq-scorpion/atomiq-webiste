import Link from "next/link";
import { APP_VERSION, RELEASES_URL, SOURCE_URL } from "@/lib/downloads";

type FooterLink = { label: string; href: string; external?: boolean };
type FooterColumn = { heading: string; links: FooterLink[] };

const ENGINES = [
  { src: "/assets/img/postgres.png", alt: "PostgreSQL" },
  { src: "/assets/img/mysql.png", alt: "MySQL" },
  { src: "/assets/img/MSSQL.png", alt: "SQL Server" },
  { src: "/assets/img/oracle.png", alt: "Oracle" },
];

const COLUMNS: FooterColumn[] = [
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
    heading: "GitHub",
    links: [
      { label: "Source code", href: SOURCE_URL, external: true },
      { label: "All releases", href: RELEASES_URL, external: true },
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
              {column.links.map((link) =>
                // next/link is for in-app routes; GitHub is a plain anchor so it
                // is not prefetched and can carry target/rel.
                link.external ? (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link key={link.href} href={link.href}>
                    {link.label}
                  </Link>
                ),
              )}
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
