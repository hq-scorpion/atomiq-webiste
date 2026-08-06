"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/layout/navbar";
import CommandBlock from "@/components/download/command-block";
import DownloadMatrix from "@/components/download/download-matrix";
import DownloadFaq from "@/components/download/faq";
import FirstLaunch from "@/components/download/first-launch";
import {
  HOMEBREW_TAP,
  OS_LABEL,
  RELEASE_PAGE,
  RELEASES_URL,
  SOURCE_URL,
  formatBytes,
  formatDate,
  recommendedFor,
  type Os,
  type Release,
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

const OS_ICON: Record<Os, React.ReactElement> = {
  mac: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.3 12.7c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9-.7 0-1.8-.9-3-.8-1.5 0-2.9.9-3.7 2.3-1.6 2.7-.4 6.7 1.1 8.9.8 1.1 1.7 2.3 2.9 2.2 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.2 0 2-1.1 2.8-2.2.9-1.3 1.2-2.5 1.3-2.6-.1 0-2.5-1-2.5-3.4zM14 6c.6-.8 1-1.9.9-3-.9 0-2 .6-2.7 1.4-.6.7-1.1 1.8-.9 2.9 1 .1 2.1-.5 2.7-1.3z" />
    </svg>
  ),
  windows: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3 5.6 10.2 4.6v6.9H3V5.6zm0 12.8 7.2 1v-6.8H3v5.8zM11.1 4.4 21 3v8.5h-9.9V4.4zm0 8.1H21V21l-9.9-1.4v-7.1z" />
    </svg>
  ),
  linux: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2c-2.2 0-3.6 1.8-3.5 4.2.1 1.6-.2 2.3-.9 3.4C6.5 11.5 5.6 13 5.6 15c0 1 .3 1.7-.3 2.6-.4.6-.3 1.3.4 1.5 1 .3 1.7.6 2.3 1.2.6.6 1.4.9 2.2.7.7-.2 1.1-.7 1.8-.7s1.1.5 1.8.7c.8.2 1.6-.1 2.2-.7.6-.6 1.3-.9 2.3-1.2.7-.2.8-.9.4-1.5-.6-.9-.3-1.6-.3-2.6 0-2-.9-3.5-2-5.4-.7-1.1-1-1.8-.9-3.4C15.6 3.8 14.2 2 12 2zm-1.6 4.1c.4 0 .7.4.7 1s-.3 1-.7 1-.7-.4-.7-1 .3-1 .7-1zm3.2 0c.4 0 .7.4.7 1s-.3 1-.7 1-.7-.4-.7-1 .3-1 .7-1zM12 9.2c.9 0 1.9.5 1.9 1s-1 1.2-1.9 1.2-1.9-.7-1.9-1.2 1-1 1.9-1z" />
    </svg>
  ),
};

/** The install route for each OS. macOS leads with Homebrew because the cask
 *  clears the download quarantine flag, making it the only path with no security
 *  prompt at all — the .dmg always shows one. */
function InstallPath({ os, release }: { os: Os; release: Release }) {
  const rec = recommendedFor(release, os);

  if (os === "mac") {
    return (
      <>
        <div className="dl-method dl-method--primary">
          <div className="dl-method__head">
            <h3>Homebrew</h3>
            <span className="badge badge--rec">Recommended</span>
          </div>
          <p>
            Installs, updates and uninstalls cleanly — and skips the macOS
            security prompt entirely.
          </p>
          <CommandBlock
            label="Terminal"
            affirm="No security prompt — AtomIQ opens straight away"
            lines={[
              `brew tap ${HOMEBREW_TAP}`,
              `brew trust ${HOMEBREW_TAP}`,
              "brew reinstall --cask atomiq",
              "open -a AtomIQ",
            ]}
          />
          <p className="dl-aside">
            <code>reinstall</code> is used rather than <code>install</code>: it
            works for a first install <b>and</b> repairs things if the app was
            ever deleted. Update later with{" "}
            <code>brew upgrade --cask atomiq</code>.
          </p>
        </div>

        <div className="dl-method">
          <div className="dl-method__head">
            <h3>Direct download</h3>
          </div>
          <p>
            No terminal needed, but macOS will ask you to approve it once — see{" "}
            <a href="#first-launch">First launch</a> below.
          </p>
          {rec && (
            <a className="btn btn--secondary btn--lg" href={rec.url} download>
              Download {rec.file}
            </a>
          )}
        </div>
      </>
    );
  }

  if (os === "windows") {
    return (
      <div className="dl-method dl-method--primary">
        <div className="dl-method__head">
          <h3>Installer</h3>
          <span className="badge badge--rec">Recommended</span>
        </div>
        <p>
          Download and run it. SmartScreen will warn you once — see{" "}
          <a href="#first-launch">First launch</a> below.
        </p>
        {rec && (
          <a className="btn btn--primary btn--lg" href={rec.url} download>
            Download {rec.file}
          </a>
        )}
        <p className="dl-aside">
          Deploying across a fleet? Take the <b>MSI</b> from the table below — it
          supports silent installation.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="dl-method dl-method--primary">
        <div className="dl-method__head">
          <h3>AppImage</h3>
          <span className="badge badge--rec">Recommended</span>
        </div>
        <p>Runs on any distribution. Nothing to install, no root needed.</p>
        <CommandBlock
          label="Terminal"
          lines={[
            "chmod +x AtomIQ_amd64.AppImage",
            "./AtomIQ_amd64.AppImage",
          ]}
        />
      </div>

      <div className="dl-method">
        <div className="dl-method__head">
          <h3>Debian / Ubuntu</h3>
        </div>
        <CommandBlock
          label="Terminal"
          lines={[
            "sudo dpkg -i AtomIQ_amd64.deb",
            "sudo apt-get install -f      # only if dependencies are missing",
          ]}
        />
      </div>

      <div className="dl-method">
        <div className="dl-method__head">
          <h3>Fedora / RHEL</h3>
        </div>
        <CommandBlock
          label="Terminal"
          lines={["sudo dnf install ./AtomIQ_x86_64.rpm"]}
        />
      </div>
    </>
  );
}

export default function DownloadClient({ release }: { release: Release }) {
  const [active, setActive] = useState<Os>("mac");
  const [detected, setDetected] = useState<Os | null>(null);

  useEffect(() => {
    // Must run after mount, not during render: the server cannot know the
    // visitor's OS, so resolving it earlier would render different HTML on the
    // client and trip a hydration mismatch. Same reasoning as
    // `use-site-theme.ts` — see UI-PROGRESS.md §3.
    const os = detectOs();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDetected(os);

    const hash = window.location.hash.replace("#", "");
    if (hash === "mac" || hash === "windows" || hash === "linux") {
      setActive(hash);
    } else if (os) {
      setActive(os);
    }
  }, []);

  const rec = recommendedFor(release, active);
  const published = formatDate(release.publishedAt);

  return (
    <div className="min-h-screen flex flex-col w-full">
      <Navbar />
      <main>
        <section className="dl-head">
          <div className="wrap">
            <span className="eyebrow">Download</span>
            <h1>Get AtomIQ</h1>
            <p>
              Version <strong>{release.version}</strong> · free ·{" "}
              {published ? `released ${published}` : "one installer, nothing else to set up"}
            </p>

            {/* One button for the platform you're on. Choosing is opt-in. */}
            {rec && (
              <div className="dl-primary">
                <a className="btn btn--primary btn--lg" href={rec.url} download>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3v12" />
                    <path d="m7 12 5 5 5-5" />
                    <path d="M5 21h14" />
                  </svg>
                  <span>
                    Download for {OS_LABEL[active]}
                    {detected === active && " "}
                  </span>
                </a>
                <span className="dl-primary__meta">
                  {rec.file} · {formatBytes(rec.sizeBytes)} · {rec.arch}
                </span>
              </div>
            )}

            <div className="os-tabs" role="tablist" aria-label="Choose your operating system">
              {(["windows", "linux", "mac"] as Os[]).map((os) => (
                <button
                  key={os}
                  className="os-tab"
                  type="button"
                  role="tab"
                  aria-selected={active === os}
                  onClick={() => setActive(os)}
                >
                  {OS_ICON[os]}
                  {OS_LABEL[os]}
                  {detected === os && <span className="you">Your OS</span>}
                </button>
              ))}
            </div>

            {/* The desktop frontend is not a public repo, so both links point at
                the backend — which is also where the release assets live. */}
            <p className="dl-allfiles">
              <a className="mono" href={RELEASES_URL} target="_blank" rel="noopener noreferrer">
                All releases &amp; notes →
              </a>
              <a className="mono" href={SOURCE_URL} target="_blank" rel="noopener noreferrer">
                Source code →
              </a>
            </p>
          </div>
        </section>

        <section className="section" id={active}>
          <div className="wrap">
            <div className="section__head">
              <h2>Install on {OS_LABEL[active]}</h2>
              {active === "mac" && (
                <p>
                  macOS 11 Big Sur or later, Apple Silicon. Not sure which chip
                  you have? Apple menu ▸ About This Mac — if it says{" "}
                  <b>Apple M1/M2/M3/M4</b>, this is the build for you.
                </p>
              )}
              {active === "windows" && <p>Windows 10 or 11, 64-bit.</p>}
              {active === "linux" && (
                <p>
                  64-bit x86. Needs <code>libwebkit2gtk-4.1</code> and GTK 3,
                  which ship with current Ubuntu, Debian, Fedora and their
                  derivatives.
                </p>
              )}
            </div>

            <div className="dl-methods">
              <InstallPath os={active} release={release} />
            </div>

            <div className="section__head dl-sub" id="first-launch">
              <span className="eyebrow">First launch</span>
              <h2>
                {active === "linux"
                  ? "Nothing stands in your way."
                  : "One prompt, once."}
              </h2>
              <p>
                {active === "linux"
                  ? "No Gatekeeper, no SmartScreen — install it and run it."
                  : "AtomIQ isn't signed with a paid vendor certificate, so your OS asks for confirmation the first time. Here is exactly what you will see."}
              </p>
            </div>
            <FirstLaunch os={active} />

            <div className="section__head dl-sub">
              <span className="eyebrow">Every build</span>
              <h2>All downloads for {OS_LABEL[active]}</h2>
            </div>
            <DownloadMatrix os={active} artifacts={release.artifacts[active]} />

            <div className="section__head dl-sub">
              <span className="eyebrow">Integrity</span>
              <h2>Verify your download</h2>
            </div>
            {release.live ? (
              <>
                <p className="dl-note dl-text">
                  Compare the checksum of your file against the value published
                  with the release. These are read live from GitHub, so they always
                  match what you just downloaded.
                </p>
                <CommandBlock
                  label={active === "windows" ? "Command Prompt" : "Terminal"}
                  lines={[
                    active === "windows"
                      ? `certutil -hashfile ${rec?.file ?? ""} SHA256`
                      : `shasum -a 256 ${rec?.file ?? ""}`,
                  ]}
                />
                <dl className="sums">
                  {release.artifacts[active].map((a) => (
                    <div className="sums__row" key={a.id}>
                      <dt>{a.file}</dt>
                      <dd>{a.sha256 ?? "—"}</dd>
                    </div>
                  ))}
                </dl>
              </>
            ) : (
              <p className="dl-note dl-text">
                Checksums are published on the{" "}
                <a href={RELEASE_PAGE} target="_blank" rel="noopener noreferrer">
                  release page
                </a>
                . They are not shown here right now because this page could not
                reach GitHub to confirm them — and a checksum you cannot trust is
                worse than none.
              </p>
            )}
          </div>
        </section>

        <section className="section section--alt" id="requirements">
          <div className="wrap">
            <div className="section__head">
              <span className="eyebrow">Good to know</span>
              <h2>What you get</h2>
            </div>

            <div className="specs">
              <div className="spec">
                <span className="k">Size</span>
                <h3>{rec ? formatBytes(rec.sizeBytes) : "~64 MB"}</h3>
                <p>One download. The interface and the database engine ship together.</p>
              </div>
              <div className="spec">
                <span className="k">Dependencies</span>
                <h3>None</h3>
                <p>No Java, no Node.js, no separate database drivers to install.</p>
              </div>
              <div className="spec">
                <span className="k">Engines</span>
                <h3>Four, out of the box</h3>
                <p>PostgreSQL, MySQL, SQL Server and Oracle.</p>
              </div>
              <div className="spec">
                <span className="k">Network</span>
                <h3>Local only</h3>
                <p>The engine binds to loopback and is never reachable from the network.</p>
              </div>
            </div>

            <div className="section__head dl-sub">
              <span className="eyebrow">Requirements</span>
              <h2>What you need to run it</h2>
            </div>

            <div className="table-scroll">
              <table className="reqs">
                <tbody>
                  <tr>
                    <th scope="row">macOS</th>
                    <td>11 Big Sur or later, Apple Silicon (M1 and newer). No Intel build yet.</td>
                  </tr>
                  <tr>
                    <th scope="row">Windows</th>
                    <td>Windows 10 or 11, 64-bit (x64).</td>
                  </tr>
                  <tr>
                    <th scope="row">Linux</th>
                    <td>
                      64-bit x86 with <code>libwebkit2gtk-4.1</code> and GTK 3.
                      Tested against Ubuntu 22.04 and newer.
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Databases</th>
                    <td>PostgreSQL, MySQL, SQL Server and Oracle.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <DownloadFaq os={active} />
          </div>
        </section>
      </main>
    </div>
  );
}
