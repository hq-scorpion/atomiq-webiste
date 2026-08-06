import type { Os } from "@/lib/downloads";
import CommandBlock from "./command-block";

/**
 * What the OS does the first time you open AtomIQ.
 *
 * Rendered as the site's standard two-column `.feature` grid — steps on the left,
 * the dialog on the right — rather than a lone centred panel, which left most of
 * the page empty.
 *
 * The dialog is drawn rather than described on purpose. macOS puts its destructive
 * action ("Move to Bin", which deletes the app) in the highlighted default
 * position, and people press it — it cost three installs during testing by someone
 * who knew exactly what it did. A paragraph saying "don't click that" loses to a
 * blue button; a picture of the button does not.
 */

function MacDialog() {
  return (
    <div
      className="dlg"
      role="img"
      aria-label="Mock of the macOS dialog: AtomIQ Not Opened — Apple could not verify AtomIQ is free of malware. Buttons: Done, and Move to Bin which deletes the app."
    >
      <div className="dlg__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3 4 6v6c0 4.4 3.4 8.3 8 9 4.6-.7 8-4.6 8-9V6l-8-3z" />
          <path d="M12 9v4M12 16h.01" />
        </svg>
      </div>
      <h4 className="dlg__title">&ldquo;AtomIQ&rdquo; Not Opened</h4>
      <p className="dlg__body">
        Apple could not verify &ldquo;AtomIQ&rdquo; is free of malware that may
        harm your Mac or compromise your privacy.
      </p>
      <div className="dlg__actions">
        <span className="dlg__action">
          <span className="dlg__btn dlg__btn--go">Done</span>
          <span className="dlg__flag dlg__flag--go">Click this</span>
        </span>
        <span className="dlg__action">
          <span className="dlg__btn">Move to Bin</span>
          <span className="dlg__flag dlg__flag--danger">Deletes the app</span>
        </span>
      </div>
    </div>
  );
}

function WinDialog() {
  return (
    <div
      className="dlg dlg--win"
      role="img"
      aria-label="Mock of the Windows SmartScreen warning: Windows protected your PC, with More info and Don't run buttons."
    >
      <h4 className="dlg__title dlg__title--win">Windows protected your PC</h4>
      <p className="dlg__body">
        Microsoft Defender SmartScreen prevented an unrecognised app from
        starting. Running this app might put your PC at risk.
      </p>
      <div className="dlg__actions">
        <span className="dlg__action">
          <span className="dlg__btn dlg__btn--go">More info</span>
          <span className="dlg__flag dlg__flag--go">Click this</span>
        </span>
        <span className="dlg__action">
          <span className="dlg__btn">Don&apos;t run</span>
        </span>
      </div>
    </div>
  );
}

export default function FirstLaunch({ os }: { os: Os }) {
  if (os === "linux") {
    return (
      <div className="note dl-note">
        <b>Nothing to approve.</b> Linux has no equivalent of Gatekeeper or
        SmartScreen — once the package is installed, or the AppImage is
        executable, it just runs.
      </div>
    );
  }

  const isMac = os === "mac";

  return (
    <div className="feature dl-launch">
      <div className="feature__text">
        <ol className="steps">
          {isMac ? (
            <>
              <li>
                <b>Click Done.</b> Not <i>Move to Bin</i> — despite being the
                highlighted button, it deletes AtomIQ and you would have to
                download it again.
              </li>
              <li>
                Open <b>System Settings → Privacy &amp; Security</b> and scroll
                to the Security section.
              </li>
              <li>
                Click <b>Open Anyway</b> next to the AtomIQ message, then confirm
                with Touch ID or your password.
              </li>
              <li>
                <b>That&apos;s it.</b> macOS remembers the decision — every launch
                after this is a normal double-click.
              </li>
            </>
          ) : (
            <>
              <li>
                <b>Run the downloaded installer.</b>
              </li>
              <li>
                When SmartScreen appears, click <b>More info</b> — the link is
                easy to miss — then <b>Run anyway</b>.
              </li>
              <li>
                <b>Follow the installer</b> and launch AtomIQ from the Start
                menu. You will not see this warning again.
              </li>
            </>
          )}
        </ol>

        <div className="note note--warn dl-note">
          {isMac ? (
            <>
              <b>Right-click → Open no longer works.</b> Apple removed that
              shortcut in macOS 15 (Sequoia). Older guides still recommend it;
              use the System Settings route above.
            </>
          ) : (
            <>
              <b>Why the warning?</b> SmartScreen flags any installer without an
              Extended Validation certificate until it has built download
              reputation. It is not a judgement about this file.
            </>
          )}
        </div>

        {isMac && (
          <>
            <p className="dl-aside">
              Prefer the terminal? This does the same thing in one step:
            </p>
            <CommandBlock
              label="Terminal"
              lines={[
                "/usr/bin/xattr -dr com.apple.quarantine /Applications/AtomIQ.app",
              ]}
            />
            <p className="dl-aside">
              The <code>-r</code> matters: without it only the outer app is
              cleared, the backend bundled inside stays blocked, and AtomIQ opens
              to &ldquo;Cannot reach the AtomIQ backend&rdquo;.
            </p>
          </>
        )}
      </div>

      <div className="dl-launch__visual">{isMac ? <MacDialog /> : <WinDialog />}</div>
    </div>
  );
}
