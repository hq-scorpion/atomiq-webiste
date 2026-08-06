import type { ReactNode } from "react";
import { HOMEBREW_TAP, OS_LABEL, REPO, type Os } from "@/lib/downloads";

/**
 * Download-page FAQ: the platform-specific half swaps with the active OS tab, the
 * general half is always shown.
 *
 * Most of the per-OS entries are real failures hit while shipping v1.0.0 rather
 * than invented questions — "Already trusted tap" being mistaken for an error,
 * `brew install` silently doing nothing after the app was deleted, and `xattr -d`
 * without `-r` leaving the bundled backend blocked. Keep it that way: a FAQ of
 * imagined questions is filler.
 */

type Qa = { q: string; a: ReactNode };

const MAC: Qa[] = [
  {
    q: "Should I use Homebrew or the .dmg?",
    a: (
      <>
        Homebrew, if you have it. The cask clears the download quarantine flag for
        you, so AtomIQ opens with no security prompt at all — the <code>.dmg</code>{" "}
        always shows one. Homebrew also handles updates and clean removal.
      </>
    ),
  },
  {
    q: "brew trust says “Already trusted tap” — did it fail?",
    a: (
      <>
        No, that is a success message. It means you trusted the tap earlier and
        there is nothing to do. Carry on to{" "}
        <code>brew reinstall --cask atomiq</code>.
      </>
    ),
  },
  {
    q: "brew says it is already installed, but AtomIQ isn’t in Applications",
    a: (
      <>
        That happens if the app was deleted outside Homebrew — for example by
        clicking <i>Move to Bin</i> in the security dialog. Homebrew still has it
        on record, so <code>brew install</code> does nothing. Use{" "}
        <code>brew reinstall --cask atomiq</code>, which works for a first install
        and repairs a missing one.
      </>
    ),
  },
  {
    q: "I clicked “Move to Bin” — is AtomIQ gone?",
    a: (
      <>
        Yes, that button deletes the app. Either restore it from the Bin, or run{" "}
        <code>brew reinstall --cask atomiq</code>. Next time click <b>Done</b>, then
        approve it in System Settings → Privacy &amp; Security.
      </>
    ),
  },
  {
    q: "The window opens but says “Cannot reach the AtomIQ backend”",
    a: (
      <>
        The app runs a local engine bundled inside it, and macOS is still blocking
        that part. Clear the quarantine flag <b>recursively</b>:
        <br />
        <code>/usr/bin/xattr -dr com.apple.quarantine /Applications/AtomIQ.app</code>
        <br />
        The <code>-r</code> is essential — without it only the outer app is
        cleared and the engine stays blocked. Use the full{" "}
        <code>/usr/bin/xattr</code> path too: a <code>pip</code>-installed{" "}
        <code>xattr</code> can shadow Apple&apos;s and reject <code>-r</code>.
      </>
    ),
  },
  {
    q: "Will it run on an Intel Mac?",
    a: (
      <>
        Not yet. The only macOS build is Apple Silicon (M1 and newer). An Intel
        build isn&apos;t available, and the Apple Silicon one will not run under
        Rosetta.
      </>
    ),
  },
  {
    q: "Why isn’t AtomIQ notarized by Apple?",
    a: (
      <>
        Notarization requires a paid Apple Developer account. Until that is in
        place macOS cannot verify the app automatically, which is what the
        first-launch prompt is. The app is signed — just not by a certificate
        Apple recognises.
      </>
    ),
  },
  {
    q: "How do I remove it completely?",
    a: (
      <>
        <code>brew uninstall --cask --zap atomiq</code> removes the app and its
        settings. By hand: delete <code>/Applications/AtomIQ.app</code> and{" "}
        <code>~/Library/Application Support/com.rohithbaggam.atomiq</code>.
      </>
    ),
  },
];

const WINDOWS: Qa[] = [
  {
    q: "Should I take the .exe or the .msi?",
    a: (
      <>
        The <code>.exe</code> for a normal install on your own machine. The{" "}
        <code>.msi</code> is for IT deployment — group policy, Intune, or silent
        installation across a fleet.
      </>
    ),
  },
  {
    q: "SmartScreen won’t let me run it and I can’t find “Run anyway”",
    a: (
      <>
        The <b>More info</b> link is easy to miss — it sits under the message text,
        not next to the buttons. Click it and <b>Run anyway</b> appears. If the
        dialog offers no such option at all, the file was likely blocked on
        download: right-click it → Properties → tick <b>Unblock</b> → Apply.
      </>
    ),
  },
  {
    q: "Can I deploy it silently across several machines?",
    a: (
      <>
        Yes, use the MSI: <code>msiexec /i AtomIQ_x64_en-US.msi /qn</code>. Add{" "}
        <code>/l*v install.log</code> if you need a log.
      </>
    ),
  },
  {
    q: "Does it work on Windows on ARM?",
    a: (
      <>
        There is no native ARM build. The x64 installer runs under Windows&apos;
        built-in emulation, which works but is slower than native.
      </>
    ),
  },
  {
    q: "Do I need administrator rights?",
    a: (
      <>
        The <code>.exe</code> installs per-user and does not need admin. The MSI
        installs machine-wide and does.
      </>
    ),
  },
];

const LINUX: Qa[] = [
  {
    q: "Which package should I take?",
    a: (
      <>
        The <b>AppImage</b> if you want to run it without installing anything, the{" "}
        <code>.deb</code> on Debian/Ubuntu/Mint, or the <code>.rpm</code> on
        Fedora/RHEL/openSUSE. The packages integrate with your application menu;
        the AppImage is a single self-contained file.
      </>
    ),
  },
  {
    q: "The AppImage says “Permission denied”",
    a: (
      <>
        It needs the execute bit: <code>chmod +x AtomIQ_amd64.AppImage</code>, then
        run it with <code>./AtomIQ_amd64.AppImage</code>.
      </>
    ),
  },
  {
    q: "The AppImage still won’t start",
    a: (
      <>
        AppImages need FUSE, which recent Ubuntu releases no longer install by
        default. Either <code>sudo apt install libfuse2</code>, or skip FUSE
        entirely with{" "}
        <code>./AtomIQ_amd64.AppImage --appimage-extract-and-run</code>.
      </>
    ),
  },
  {
    q: "It complains about libwebkit2gtk-4.1",
    a: (
      <>
        AtomIQ uses your system webview rather than bundling one, so that library
        is required. On Debian/Ubuntu:{" "}
        <code>sudo apt install libwebkit2gtk-4.1-0</code>. On Fedora:{" "}
        <code>sudo dnf install webkit2gtk4.1</code>.
      </>
    ),
  },
  {
    q: "dpkg reports missing dependencies",
    a: (
      <>
        <code>dpkg</code> does not resolve dependencies itself. Run{" "}
        <code>sudo apt-get install -f</code> straight afterwards and it will pull
        in whatever is missing.
      </>
    ),
  },
  {
    q: "Is there a build for ARM (Raspberry Pi, ARM servers)?",
    a: <>Not yet — the Linux packages are 64-bit x86 only.</>,
  },
];

const GENERAL: Qa[] = [
  {
    q: "Is AtomIQ really free?",
    a: (
      <>
        Yes — free to download and use, with no account to create and no sign-in.
        There is no trial period and no paid tier at the moment.
      </>
    ),
  },
  {
    q: "Which databases can I connect to?",
    a: (
      <>
        PostgreSQL, MySQL, SQL Server and Oracle. Each gets saved connection
        profiles, the schema explorer, the SQL editor and the full safety
        features — one app rather than a different client per engine.
      </>
    ),
  },
  {
    q: "How do I update AtomIQ?",
    a: (
      <>
        On macOS with Homebrew, <code>brew upgrade --cask atomiq</code>. Otherwise
        download the current installer from this page and run it over your existing
        install — your saved connection profiles are kept. In-app automatic updates
        are being wired up and are not live yet.
      </>
    ),
  },
  {
    q: "Where are my connection details stored?",
    a: (
      <>
        In a local database file in your user account&apos;s application-data
        folder, on your machine. AtomIQ has no server component and no account to
        sign into — nothing about your connections is transmitted anywhere.
      </>
    ),
  },
  {
    q: "Does it work offline? Does it send telemetry?",
    a: (
      <>
        It works offline, and there is no telemetry or usage tracking. Everything
        happens between your machine and the databases you point it at.
      </>
    ),
  },
  {
    q: "Why is the download around 60 MB?",
    a: (
      <>
        The database engine ships inside the app, compiled ahead of time. That is
        why there is no Java runtime, Node.js or driver to install separately, and
        why the interface and engine can never end up on mismatched versions.
      </>
    ),
  },
  {
    q: "How do I check the download isn’t corrupted?",
    a: (
      <>
        Compare its SHA-256 against the value shown in the <b>Verify your
        download</b> section above. Those are read live from the published release,
        so they always describe the exact file you just downloaded.
      </>
    ),
  },
  {
    q: "Where do I report a bug or ask for a feature?",
    a: (
      <>
        On GitHub:{" "}
        <a
          href={`https://github.com/${REPO}/issues`}
          target="_blank"
          rel="noopener noreferrer"
        >
          {REPO}/issues
        </a>
        . AtomIQ is early software — bug reports are genuinely useful.
      </>
    ),
  },
];

const BY_OS: Record<Os, Qa[]> = { mac: MAC, windows: WINDOWS, linux: LINUX };

function List({ items }: { items: Qa[] }) {
  return (
    <div className="faq">
      {items.map((item) => (
        <details className="qa" key={item.q}>
          <summary>{item.q}</summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export default function DownloadFaq({ os }: { os: Os }) {
  return (
    <>
      <div className="section__head dl-sub">
        <span className="eyebrow">FAQ</span>
        <h2>{OS_LABEL[os]} questions</h2>
      </div>
      <List items={BY_OS[os]} />

      <div className="section__head dl-sub">
        <span className="eyebrow">FAQ</span>
        <h2>General questions</h2>
      </div>
      <List items={GENERAL} />

      <p className="dl-aside">
        Installing with Homebrew? The tap lives at{" "}
        <a
          href={`https://github.com/${HOMEBREW_TAP.split("/")[0]}/homebrew-${HOMEBREW_TAP.split("/")[1]}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          {HOMEBREW_TAP}
        </a>
        .
      </p>
    </>
  );
}
