import {
  formatBytes,
  UNSUPPORTED,
  type Artifact,
  type Os,
} from "@/lib/downloads";

/**
 * Every build for one OS as a single scannable table.
 *
 * Replaces the previous stack of near-identical rows: choosing between .deb, .rpm
 * and AppImage is a comparison, and a comparison wants columns. Uses the existing
 * `.reqs` table styling so it reads as part of the page rather than a new pattern.
 */
export default function DownloadMatrix({
  os,
  artifacts,
}: {
  os: Os;
  artifacts: Artifact[];
}) {
  const unavailable =
    os === "mac"
      ? { label: "Intel Mac", note: UNSUPPORTED.macIntel }
      : os === "linux"
        ? { label: "ARM (aarch64)", note: UNSUPPORTED.linuxArm }
        : { label: "ARM (aarch64)", note: UNSUPPORTED.windowsArm };

  return (
    <div className="table-scroll">
      <table className="reqs dl-matrix">
        <thead>
          <tr>
            <th scope="col">Build</th>
            <th scope="col">Take this if</th>
            <th scope="col">Size</th>
            <th scope="col">
              <span className="sr-only">Download</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {artifacts.map((a) => (
            <tr key={a.id}>
              <th scope="row">
                <span className="dl-matrix__name">
                  {a.title}
                  {a.recommended && (
                    <span className="badge badge--rec">Recommended</span>
                  )}
                </span>
                <span className="dl-matrix__file">{a.file}</span>
              </th>
              <td>{a.chooseIf}</td>
              <td className="mono">{formatBytes(a.sizeBytes)}</td>
              <td>
                {/* Plain link on purpose — these 302 to objects.githubusercontent.com,
                    which sends no permissive CORS header, so fetch()/XHR would fail. */}
                <a
                  className={`btn ${a.recommended ? "btn--primary" : "btn--secondary"}`}
                  href={a.url}
                  download
                >
                  Download
                </a>
              </td>
            </tr>
          ))}

          <tr className="dl-matrix__soon">
            <th scope="row">
              <span className="dl-matrix__name">{unavailable.label}</span>
            </th>
            <td colSpan={2}>{unavailable.note}</td>
            <td>
              <span className="btn btn--secondary" aria-disabled="true">
                Coming soon
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
