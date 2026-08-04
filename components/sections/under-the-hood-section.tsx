const SPECS = [
  {
    k: "Native shell",
    t: "Tauri, not Electron",
    d: "Uses the OS webview instead of shipping its own Chromium.",
  },
  {
    k: "Bundled engine",
    t: "No JVM to install",
    d: "The Java backend is compiled ahead of time to a native binary and bundled inside the app.",
  },
  {
    k: "Local only",
    t: "Nothing phones home",
    d: "The engine binds to loopback on a random port and is never reachable from the network.",
  },
  {
    k: "Updates",
    t: "Signed and atomic",
    d: "Verified before install, and the interface and engine are replaced together under one version.",
  },
  {
    k: "Design",
    t: "Light, dark, your accent",
    d: "Follows the system theme, with an accent colour you pick.",
  },
  {
    k: "Keyboard",
    t: "Dense by choice",
    d: "An IDE-style interface with no onboarding tour — it assumes you know what a foreign key is.",
  },
];

export default function UnderTheHoodSection() {
  return (
    <section className="section" id="under-the-hood">
      <div className="wrap">
        <div className="section__head">
          <span className="eyebrow">Under the hood</span>
          <h2>A real desktop app, not a web page in a wrapper.</h2>
        </div>

        <div className="specs">
          {SPECS.map((spec) => (
            <div className="spec" key={spec.k}>
              <span className="k">{spec.k}</span>
              <h3>{spec.t}</h3>
              <p>{spec.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
