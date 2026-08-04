import { FaApple, FaLinux, FaWindows } from "react-icons/fa6";

export default function CtaSection() {
  return (
    <section className="cta" id="download">
      <div className="wrap">
        <h2>Get AtomIQ, free.</h2>
        <p>One native app for Windows, macOS and Linux.</p>

        <div className="cta__row">
          <a className="btn btn--primary btn--lg" href="/download#windows">
            <FaWindows />
            Windows
          </a>
          <a className="btn btn--primary btn--lg" href="/download#mac">
            <FaApple />
            macOS
          </a>
          <a className="btn btn--primary btn--lg" href="/download#linux">
            <FaLinux />
            Linux
          </a>
        </div>

        <p style={{ marginTop: 22 }}>
          <a href="/download" className="mono" style={{ fontSize: 13 }}>
            All installers &amp; system requirements →
          </a>
        </p>
      </div>
    </section>
  );
}
