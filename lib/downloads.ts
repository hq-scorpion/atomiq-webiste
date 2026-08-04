/**
 * The single source of truth for what ships and where it is hosted.
 *
 * Artifacts are published as GitHub Release assets on the app repo — the same
 * repo the in-app updater points at (see `src-tauri/tauri.conf.json`, whose
 * updater endpoint is `<REPO>/releases/latest/download/latest.json`). They are
 * deliberately NOT committed to `public/`: the six user-facing files are ~467
 * MiB and have no business travelling through the site's build.
 *
 * To publish a new version: bump APP_VERSION, tag the release, upload the
 * assets under that tag, and refresh `bytes`/`sha256` below.
 *
 * Note the release must ALSO carry `AtomIQ.app.tar.gz`, its `.sig`, and a
 * `latest.json` — those feed the auto-updater. They are not listed here
 * because they are not things a human should ever click.
 */

export const APP_VERSION = "1.0.0";
export const RELEASE_TAG = `v${APP_VERSION}`;

const REPO = "https://github.com/rohith-baggam/atomic-frontend";

export const RELEASE_URL = `${REPO}/releases/tag/${RELEASE_TAG}`;

/** Pinned to the tag, not `/latest/`, because asset names carry the version. */
export function assetUrl(file: string): string {
  return `${REPO}/releases/download/${RELEASE_TAG}/${file}`;
}

export type Os = "mac" | "windows" | "linux";

export type Artifact = {
  title: string;
  badges?: string[];
  description: string;
  file: string;
  bytes: number;
  sha256: string;
};

export function formatBytes(bytes: number): string {
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export const DOWNLOADS: Record<Os, Artifact[]> = {
  mac: [
    {
      title: "Apple Silicon",
      badges: ["Recommended"],
      description: "M1, M2, M3 and M4 Macs.",
      file: "AtomIQ_1.0.0_aarch64.dmg",
      bytes: 65109411,
      sha256:
        "c46f523300514d20894413cdefdfe3264474be24f724beeeef9cc34b8d4cb76b",
    },
  ],
  windows: [
    {
      title: "Installer",
      badges: ["Recommended", "Auto-updates"],
      description: "Standard setup wizard, adds a Start menu entry.",
      file: "AtomIQ_1.0.0_x64-setup.exe",
      bytes: 45257290,
      sha256:
        "06fb0ec4f58a9e30d989ef6b460793bb2d44de70509a33ca3f10915631db15d7",
    },
    {
      title: "MSI package",
      description: "For managed rollouts and silent installation.",
      file: "AtomIQ_1.0.0_x64_en-US.msi",
      bytes: 64880640,
      sha256:
        "b3c8ce68dfb6e27e5969f3fd40d630038ceaeb182ff3ccec37dc01922a4d41f3",
    },
  ],
  linux: [
    {
      title: "Debian / Ubuntu",
      badges: ["Recommended"],
      description: "Installs system-wide with your package manager.",
      file: "AtomIQ_1.0.0_amd64.deb",
      bytes: 82951838,
      sha256:
        "e0a9294fcdffeaf08a89d8f2514534c98a0fbd68a9b99d615df5ccdca6f0b230",
    },
    {
      title: "AppImage",
      badges: ["Auto-updates"],
      description: "Runs on any distribution, no installation needed.",
      file: "AtomIQ_1.0.0_amd64.AppImage",
      bytes: 148961784,
      sha256:
        "7f4a1c463ded504cc210afc5849906f57c8be9b5fd380dd5f145bc27b46a3d7c",
    },
    {
      title: "Fedora / RHEL",
      description: "RPM package for dnf-based distributions.",
      file: "AtomIQ-1.0.0-1.x86_64.rpm",
      bytes: 82943431,
      sha256:
        "998340b328db5cfd51546248c3c76842bfa4e2c6634ccb42ee8ac6e75310268b",
    },
  ],
};
