/**
 * The single source of truth for what ships and where it is hosted.
 *
 * Artifacts are published as GitHub Release assets on the backend repo.
 * They are deliberately NOT committed to `public/`: the six user-facing files
 * are ~467 MiB and have no business travelling through the site's build.
 *
 * Download buttons use `url` — the `/releases/latest/download/` form. Asset
 * names no longer carry the version, so that URL always resolves to the newest
 * release and this file never needs touching on a patch release. `pinnedUrl`
 * exists for changelog/archive links that must name v1.0.0 specifically.
 *
 * Do not fetch()/XHR these URLs: they 302 to objects.githubusercontent.com,
 * which sends no permissive CORS header. Plain `<a href download>` only.
 *
 * The release also carries `AtomIQ.app.tar.gz` and six `.sig` files. Those are
 * Tauri auto-updater artifacts, never user downloads, and are absent here by
 * design.
 */

export const APP_VERSION = "1.0.0";
export const RELEASE_TAG = `v${APP_VERSION}`;

const REPO = "rohith-baggam/atomiq-studio-backend";
const BASE = `https://github.com/${REPO}`;

/** The "all files" link — always the newest release. */
export const RELEASE_PAGE = `${BASE}/releases/latest`;

export type Os = "mac" | "windows" | "linux";

export type Artifact = {
  id: string;
  /** Short title for the row; the section heading already names the OS. */
  title: string;
  description: string;
  format: string;
  arch: string;
  recommended: boolean;
  /** True where the Tauri updater can update this format in place. */
  autoUpdates?: boolean;
  sizeBytes: number;
  /** Always-newest URL. Use this for buttons. */
  url: string;
  /** Version-pinned URL, for archive/changelog references only. */
  pinnedUrl: string;
  sha256: string;
};

function asset(file: string) {
  return {
    url: `${BASE}/releases/latest/download/${file}`,
    pinnedUrl: `${BASE}/releases/download/${RELEASE_TAG}/${file}`,
  };
}

export function formatBytes(bytes: number): string {
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

/** Hardware/OS combinations with no build, surfaced instead of quietly hidden. */
export const UNSUPPORTED = {
  macIntel:
    "No Intel Mac build yet — an Apple Silicon Mac is required for now.",
  linuxArm: "No Linux ARM build yet; the packages below are 64-bit x86 only.",
  windowsArm:
    "No native Windows ARM build — the x64 installer runs under emulation.",
} as const;

export const DOWNLOADS: Record<Os, Artifact[]> = {
  mac: [
    {
      id: "mac-arm64-dmg",
      title: "Apple Silicon",
      description: "M1, M2, M3 and M4 Macs.",
      format: "dmg",
      arch: "arm64",
      recommended: true,
      sizeBytes: 65109411,
      ...asset("AtomIQ_aarch64.dmg"),
      sha256:
        "c46f523300514d20894413cdefdfe3264474be24f724beeeef9cc34b8d4cb76b",
    },
  ],
  windows: [
    {
      id: "win-x64-exe",
      title: "Installer",
      description: "Standard setup wizard, adds a Start menu entry.",
      format: "exe",
      arch: "x64",
      recommended: true,
      autoUpdates: true,
      sizeBytes: 45257290,
      ...asset("AtomIQ_x64-setup.exe"),
      sha256:
        "06fb0ec4f58a9e30d989ef6b460793bb2d44de70509a33ca3f10915631db15d7",
    },
    {
      id: "win-x64-msi",
      title: "MSI package",
      description: "For managed rollouts and silent installation.",
      format: "msi",
      arch: "x64",
      recommended: false,
      sizeBytes: 64880640,
      ...asset("AtomIQ_x64_en-US.msi"),
      sha256:
        "b3c8ce68dfb6e27e5969f3fd40d630038ceaeb182ff3ccec37dc01922a4d41f3",
    },
  ],
  linux: [
    {
      id: "linux-x64-appimage",
      title: "AppImage",
      description: "Runs on any distribution, no installation needed.",
      format: "AppImage",
      arch: "x64",
      recommended: true,
      autoUpdates: true,
      sizeBytes: 148961784,
      ...asset("AtomIQ_amd64.AppImage"),
      sha256:
        "7f4a1c463ded504cc210afc5849906f57c8be9b5fd380dd5f145bc27b46a3d7c",
    },
    {
      id: "linux-x64-deb",
      title: "Debian / Ubuntu",
      description: "Installs system-wide with your package manager.",
      format: "deb",
      arch: "x64",
      recommended: false,
      sizeBytes: 82951838,
      ...asset("AtomIQ_amd64.deb"),
      sha256:
        "e0a9294fcdffeaf08a89d8f2514534c98a0fbd68a9b99d615df5ccdca6f0b230",
    },
    {
      id: "linux-x64-rpm",
      title: "Fedora / RHEL",
      description: "RPM package for dnf-based distributions.",
      format: "rpm",
      arch: "x64",
      recommended: false,
      sizeBytes: 82943431,
      ...asset("AtomIQ_x86_64.rpm"),
      sha256:
        "998340b328db5cfd51546248c3c76842bfa4e2c6634ccb42ee8ac6e75310268b",
    },
  ],
};

/** Filenames as published, for install snippets and checksum listings. */
export function assetName(a: Artifact): string {
  return a.url.split("/").pop()!;
}
