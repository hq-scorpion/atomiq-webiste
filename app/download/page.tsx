"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/layout/navbar";
import {
  APP_VERSION,
  DOWNLOADS,
  RELEASE_PAGE,
  UNSUPPORTED,
  assetName,
  formatBytes,
  type Artifact,
  type Os,
} from "@/lib/downloads";

function detectOs(): Os | null {
  if (typeof navigator === "undefined") return null;
  const ua = navigator.userAgent.toLowerCase();
  if (/iphone|ipad|ipod|android/.test(ua)) return null;
  if (/mac/.test(ua)) return "mac";
  if (/win/.test(ua)) return "windows";
  if (/linux|x11|cros/.test(ua)) return "linux";
  return null;
}

function DownloadRow({ artifact }: { artifact: Artifact }) {
  const { title, description, recommended, autoUpdates, sizeBytes, url } =
    artifact;
  return (
    <div className="dl-row">
      <div className="dl-row__info">
        <h3>
          {title}
          {recommended && <span className="badge badge--rec">Recommended</span>}
          {autoUpdates && <span className="badge badge--ok">Auto-updates</span>}
        </h3>
        <p>{description}</p>
        <p className="file">
          {assetName(artifact)} · {formatBytes(sizeBytes)}
        </p>
      </div>
      {/* Plain link on purpose — these 302 to objects.githubusercontent.com,
          which sends no permissive CORS header, so fetch()/XHR would fail. */}
      <a
        className={`btn ${recommended ? "btn--primary" : "btn--secondary"}`}
        href={url}
        download
      >
        Download
      </a>
    </div>
  );
}

/** A build that does not exist yet — stated plainly rather than left as a broken link. */
function UnavailableRow({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="dl-row">
      <div className="dl-row__info">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <a className="btn btn--secondary" aria-disabled="true" tabIndex={-1}>
        Coming soon
      </a>
    </div>
  );
}

/** SHA-256 sums, so a download can be verified before it is run. */
function Checksums({ os }: { os: Os }) {
  return (
    <div className="faq" style={{ marginTop: 26 }}>
      <details className="qa">
        <summary>Verify your download</summary>
        <p>
          Compare the SHA-256 of the file you downloaded against the value
          below. On macOS and Linux run <code>shasum -a 256 &lt;file&gt;</code>;
          on Windows run <code>certutil -hashfile &lt;file&gt; SHA256</code>.
        </p>
        {DOWNLOADS[os].map((a) => (
          <p className="file" key={a.id} style={{ marginTop: 10 }}>
            {assetName(a)}
            <br />
            {a.sha256}
          </p>
        ))}
      </details>
    </div>
  );
}

export default function DownloadPage() {
  const [active, setActive] = useState<Os>("mac");
  const [detected, setDetected] = useState<Os | null>(null);

  useEffect(() => {
    const os = detectOs();
    setDetected(os);

    const hash = window.location.hash.replace("#", "");
    if (hash === "mac" || hash === "windows" || hash === "linux") {
      setActive(hash);
    } else if (os) {
      setActive(os);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col w-full">
      <Navbar />
      <main>
        <section className="dl-head">
          <div className="wrap">
            <span className="eyebrow">Download</span>
            <h1>Get AtomIQ</h1>
            <p>
              Version <strong>{APP_VERSION}</strong> · free · one installer,
              nothing else to set up.{" "}
              <a
                className="mono"
                style={{ fontSize: 13 }}
                href={RELEASE_PAGE}
                target="_blank"
                rel="noopener noreferrer"
              >
                All files →
              </a>
            </p>

            <div
              className="os-tabs"
              role="tablist"
              aria-label="Choose your operating system"
            >
              <button
                className="os-tab"
                type="button"
                role="tab"
                aria-selected={active === "mac"}
                onClick={() => setActive("mac")}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M16.3 12.7c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9-.7 0-1.8-.9-3-.8-1.5 0-2.9.9-3.7 2.3-1.6 2.7-.4 6.7 1.1 8.9.8 1.1 1.7 2.3 2.9 2.2 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.2 0 2-1.1 2.8-2.2.9-1.3 1.2-2.5 1.3-2.6-.1 0-2.5-1-2.5-3.4zM14 6c.6-.8 1-1.9.9-3-.9 0-2 .6-2.7 1.4-.6.7-1.1 1.8-.9 2.9 1 .1 2.1-.5 2.7-1.3z" />
                </svg>
                macOS
                {detected === "mac" && <span className="you">Your OS</span>}
              </button>

              <button
                className="os-tab"
                type="button"
                role="tab"
                aria-selected={active === "windows"}
                onClick={() => setActive("windows")}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M3 5.6 10.2 4.6v6.9H3V5.6zm0 12.8 7.2 1v-6.8H3v5.8zM11.1 4.4 21 3v8.5h-9.9V4.4zm0 8.1H21V21l-9.9-1.4v-7.1z" />
                </svg>
                Windows
                {detected === "windows" && (
                  <span className="you">Your OS</span>
                )}
              </button>

              <button
                className="os-tab"
                type="button"
                role="tab"
                aria-selected={active === "linux"}
                onClick={() => setActive("linux")}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2c-2.2 0-3.6 1.8-3.5 4.2.1 1.6-.2 2.3-.9 3.4C6.5 11.5 5.6 13 5.6 15c0 1 .3 1.7-.3 2.6-.4.6-.3 1.3.4 1.5 1 .3 1.7.6 2.3 1.2.6.6 1.4.9 2.2.7.7-.2 1.1-.7 1.8-.7s1.1.5 1.8.7c.8.2 1.6-.1 2.2-.7.6-.6 1.3-.9 2.3-1.2.7-.2.8-.9.4-1.5-.6-.9-.3-1.6-.3-2.6 0-2-.9-3.5-2-5.4-.7-1.1-1-1.8-.9-3.4C15.6 3.8 14.2 2 12 2zm-1.6 4.1c.4 0 .7.4.7 1s-.3 1-.7 1-.7-.4-.7-1 .3-1 .7-1zm3.2 0c.4 0 .7.4.7 1s-.3 1-.7 1-.7-.4-.7-1 .3-1 .7-1zM12 9.2c.9 0 1.9.5 1.9 1s-1 1.2-1.9 1.2-1.9-.7-1.9-1.2 1-1 1.9-1z" />
                </svg>
                Linux
                {detected === "linux" && <span className="you">Your OS</span>}
              </button>
            </div>
          </div>
        </section>

        {active === "mac" && (
          <section className="section" id="mac">
            <div className="wrap">
              <div className="section__head">
                <h2>AtomIQ for macOS</h2>
                <p>
                  macOS 11 Big Sur or later, on Apple Silicon. Not sure which
                  chip you have? Click the Apple menu ▸ About This Mac — if it
                  says <b>Apple M1/M2/M3/M4</b>, this is the build for you.
                </p>
              </div>

              <div className="dl-list">
                {DOWNLOADS.mac.map((a) => (
                  <DownloadRow key={a.id} artifact={a} />
                ))}
                <UnavailableRow
                  title="Intel"
                  description={UNSUPPORTED.macIntel}
                />
              </div>

              <h2 style={{ marginTop: 48, fontSize: 22 }}>
                First launch on macOS
              </h2>
              <p
                style={{
                  color: "var(--color-muted)",
                  margin: "10px 0 22px",
                }}
              >
                AtomIQ isn&apos;t notarized by Apple yet, so macOS will refuse
                to open it on the first try. This is a one-time step.
              </p>

              <ol className="steps">
                <li>
                  <b>Open the .dmg</b> and drag AtomIQ into your Applications
                  folder.
                </li>
                <li>
                  <b>Right-click (or Control-click) AtomIQ</b> in
                  Applications and choose <b>Open</b> — don&apos;t
                  double-click it. Then confirm <b>Open</b> in the dialog.
                </li>
                <li>
                  If macOS says the app is <b>damaged</b> or{" "}
                  <b>can&apos;t be opened</b>, clear the download quarantine
                  flag and try again:
                  <pre className="code">
                    xattr -dr com.apple.quarantine /Applications/AtomIQ.app
                  </pre>
                </li>
                <li>
                  <b>Done.</b> Every launch after this is a normal
                  double-click.
                </li>
              </ol>

              <div className="note note--warn" style={{ marginTop: 26 }}>
                <b>Why the warning?</b> Apple notarization requires a paid
                Apple Developer account. The app itself is signed for
                updates — every update is cryptographically verified before
                it installs — but macOS only recognises Apple&apos;s own
                notarization, hence the prompt.
              </div>

              <Checksums os="mac" />
            </div>
          </section>
        )}

        {active === "windows" && (
          <section className="section" id="windows">
            <div className="wrap">
              <div className="section__head">
                <h2>AtomIQ for Windows</h2>
                <p>Windows 10 or 11, 64-bit. {UNSUPPORTED.windowsArm}</p>
              </div>

              <div className="dl-list">
                {DOWNLOADS.windows.map((a) => (
                  <DownloadRow key={a.id} artifact={a} />
                ))}
              </div>

              <h2 style={{ marginTop: 48, fontSize: 22 }}>
                First launch on Windows
              </h2>
              <p
                style={{
                  color: "var(--color-muted)",
                  margin: "10px 0 22px",
                }}
              >
                The installer isn&apos;t signed with a commercial
                code-signing certificate, so SmartScreen will warn you the
                first time.
              </p>

              <ol className="steps">
                <li>
                  <b>Run the downloaded .exe.</b>
                </li>
                <li>
                  When <b>&ldquo;Windows protected your PC&rdquo;</b>{" "}
                  appears, click <b>More info</b>, then <b>Run anyway</b>.
                </li>
                <li>
                  <b>Follow the installer</b> and launch AtomIQ from the
                  Start menu.
                </li>
              </ol>

              <div className="note note--warn" style={{ marginTop: 26 }}>
                <b>Why the warning?</b> SmartScreen flags any installer
                without an Extended Validation certificate until it has
                built up download reputation. Updates inside the app are
                signature-verified regardless.
              </div>

              <Checksums os="windows" />
            </div>
          </section>
        )}

        {active === "linux" && (
          <section className="section" id="linux">
            <div className="wrap">
              <div className="section__head">
                <h2>AtomIQ for Linux</h2>
                <p>
                  64-bit x86. Needs <code>libwebkit2gtk-4.1</code> and GTK 3,
                  which ship with current Ubuntu, Debian, Fedora and their
                  derivatives. {UNSUPPORTED.linuxArm}
                </p>
              </div>

              <div className="dl-list">
                {DOWNLOADS.linux.map((a) => (
                  <DownloadRow key={a.id} artifact={a} />
                ))}
              </div>

              <h2 style={{ marginTop: 48, fontSize: 22 }}>
                Installing on Linux
              </h2>

              <ol className="steps" style={{ marginTop: 20 }}>
                <li>
                  <b>Debian / Ubuntu</b> — install the package, then launch
                  AtomIQ from your application menu:
                  <pre className="code">
                    {`sudo dpkg -i AtomIQ_amd64.deb
sudo apt-get install -f      # only if dependencies are missing`}
                  </pre>
                </li>
                <li>
                  <b>AppImage</b> — make it executable and run it:
                  <pre className="code">
                    {`chmod +x AtomIQ_amd64.AppImage
./AtomIQ_amd64.AppImage`}
                  </pre>
                </li>
                <li>
                  <b>Fedora / RHEL</b> —
                  <pre className="code">
                    {`sudo dnf install ./AtomIQ_x86_64.rpm`}
                  </pre>
                </li>
              </ol>

              <div className="note" style={{ marginTop: 26 }}>
                <b>Which one should I take?</b> The <code>.deb</code> and{" "}
                <code>.rpm</code> integrate with your desktop properly but
                must be updated by re-downloading. The{" "}
                <b>AppImage updates itself</b> from inside the app.
              </div>

              <Checksums os="linux" />
            </div>
          </section>
        )}

        <section className="section section--alt" id="requirements">
          <div className="wrap">
            <div className="section__head">
              <span className="eyebrow">Good to know</span>
              <h2>System requirements</h2>
            </div>

            <div className="table-scroll">
              <table className="reqs">
                <tbody>
                  <tr>
                    <th scope="row">macOS</th>
                    <td>
                      11 Big Sur or later, Apple Silicon (M1 and newer). No
                      Intel build yet.
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Windows</th>
                    <td>Windows 10 or 11, 64-bit (x64).</td>
                  </tr>
                  <tr>
                    <th scope="row">Linux</th>
                    <td>
                      64-bit x86 with <code>libwebkit2gtk-4.1</code> and GTK
                      3. Tested against Ubuntu 22.04 and newer.
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Runtime</th>
                    <td>
                      Nothing to install — no Java, no Node.js, no separate
                      database driver. Everything ships inside the app.
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Databases</th>
                    <td>PostgreSQL, MySQL, SQL Server and Oracle.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="section__head" style={{ marginTop: 56 }}>
              <h2>Updates &amp; questions</h2>
            </div>

            <div className="faq">
              <details className="qa">
                <summary>How do updates work?</summary>
                <p>
                  AtomIQ checks for a new version when it starts. If one
                  exists it downloads the update, verifies its cryptographic
                  signature against a key baked into the app, installs it
                  and relaunches. Because the interface and the database
                  engine ship together, one update replaces both — there is
                  never a version mismatch. Your saved connection profiles
                  are kept.
                </p>
              </details>

              <details className="qa">
                <summary>Where are my connection details stored?</summary>
                <p>
                  In a local database file in your user account&apos;s
                  application-data folder, on your machine. AtomIQ has no
                  server component and no account to sign into — nothing
                  about your connections is transmitted anywhere.
                </p>
              </details>

              <details className="qa">
                <summary>Does it work offline?</summary>
                <p>
                  Yes. The only outbound request AtomIQ makes is the update
                  check. Everything else happens between your machine and
                  the databases you point it at.
                </p>
              </details>

              <details className="qa">
                <summary>Why does my OS warn me about the installer?</summary>
                <p>
                  AtomIQ isn&apos;t yet notarized by Apple or signed with a
                  commercial Windows certificate — both are paid vendor
                  programmes. The one-time steps for each platform are on
                  this page. Updates are signature-verified inside the app
                  either way.
                </p>
              </details>

              <details className="qa">
                <summary>Can I uninstall it cleanly?</summary>
                <p>
                  Yes. On macOS drag AtomIQ from Applications to the Trash;
                  on Windows use Add or Remove Programs; on Linux{" "}
                  <code>sudo apt remove atomiq</code> (or delete the
                  AppImage). Your saved profiles live in the application-data
                  folder and can be deleted separately.
                </p>
              </details>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
