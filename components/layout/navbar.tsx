import Link from "next/link";
import ThemeToggle from "../website/theme-toggle";

export default function Navbar() {
  return (
    <header className="nav">
      <div className="nav__inner">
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

        <nav className="nav__links" aria-label="Primary">
          <Link href="/#notebook">Notebook</Link>
          <Link href="/#features">Features</Link>
          <Link href="/#safety">Safety</Link>
          <Link href="/#under-the-hood">Under the hood</Link>
          <Link href="/download">Download</Link>
        </nav>

        <span className="nav__spacer" />

        <div className="nav__actions">
          <ThemeToggle />
          <Link className="btn btn--primary" href="/download">
            Download
          </Link>
        </div>
      </div>
    </header>
  );
}
