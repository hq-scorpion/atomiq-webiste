/**
 * The single source of truth for what ships and where it is hosted.
 *
 * Artifacts are published as GitHub Release assets on the backend repo. They are
 * deliberately NOT committed to `public/`: the six user-facing files are ~467 MiB
 * and have no business travelling through the site's build.
 *
 * VOLATILE DATA IS FETCHED, NOT TYPED.
 * Sizes and checksums used to be hand-copied constants here, and they went stale
 * within hours of a rebuild — the page publishes those sums as the way users verify
 * a download, so a stale value makes a *correct* download look tampered with.
 * `getRelease()` now reads them from the GitHub API instead. Only editorial copy
 * (titles, descriptions, which build is recommended) lives in this file.
 *
 * FALLBACK is a snapshot for when the API is unreachable — an offline `pnpm build`
 * still renders. Fallback checksums are never shown to users (see `sha256: null`),
 * because an unverifiable sum is worse than no sum.
 *
 * Download buttons use the `/releases/latest/download/` form. Asset names carry no
 * version, so that URL always resolves to the newest release. `pinnedUrl` exists for
 * changelog/archive links that must name a specific version.
 *
 * Do not fetch()/XHR the download URLs: they 302 to objects.githubusercontent.com,
 * which sends no permissive CORS header. Plain `<a href download>` only.
 *
 * The release also carries `AtomIQ.app.tar.gz` and six `.sig` files. Those are Tauri
 * auto-updater artifacts, never user downloads, and are filtered out by `META` simply
 * not having entries for them.
 */

export const REPO = "rohith-baggam/atomiq-studio-backend";
const BASE = `https://github.com/${REPO}`;
const API = `https://api.github.com/repos/${REPO}/releases/latest`;

/** The "all files" link — always the newest release. */
export const RELEASE_PAGE = `${BASE}/releases/latest`;

/** Every published release, newest first. */
export const RELEASES_URL = `${BASE}/releases`;

/** The public source repository. The desktop frontend is not public, so this —
 *  the backend repo that also hosts the release assets — is what the site links
 *  to for code. */
export const SOURCE_URL = BASE;

/** Homebrew tap. The cask clears the download quarantine flag on install, so this
 *  is the only macOS route with no Gatekeeper prompt at all. */
export const HOMEBREW_TAP = "rohith-baggam/atomiq";

export type Os = "mac" | "windows" | "linux";

export const OS_LABEL: Record<Os, string> = {
  mac: "macOS",
  windows: "Windows",
  linux: "Linux",
};

/** Editorial copy, keyed by the published asset filename. An asset with no entry
 *  here is not a user download and never reaches the page. */
type Meta = {
  id: string;
  os: Os;
  title: string;
  description: string;
  /** One line answering "should I take this one?" in the comparison matrix. */
  chooseIf: string;
  format: string;
  arch: string;
  recommended: boolean;
};

const META: Record<string, Meta> = {
  "AtomIQ_aarch64.dmg": {
    id: "mac-arm64-dmg",
    os: "mac",
    title: "Apple Silicon",
    description: "M1, M2, M3 and M4 Macs.",
    chooseIf: "You are not using Homebrew.",
    format: "dmg",
    arch: "arm64",
    recommended: true,
  },
  "AtomIQ_x64-setup.exe": {
    id: "win-x64-exe",
    os: "windows",
    title: "Installer",
    description: "Standard setup wizard, adds a Start menu entry.",
    chooseIf: "You are installing on your own machine.",
    format: "exe",
    arch: "x64",
    recommended: true,
  },
  "AtomIQ_x64_en-US.msi": {
    id: "win-x64-msi",
    os: "windows",
    title: "MSI package",
    description: "For managed rollouts and silent installation.",
    chooseIf: "You are deploying by group policy or Intune.",
    format: "msi",
    arch: "x64",
    recommended: false,
  },
  "AtomIQ_amd64.AppImage": {
    id: "linux-x64-appimage",
    os: "linux",
    title: "AppImage",
    description: "Runs on any distribution, no installation needed.",
    chooseIf: "You want to run it without installing anything.",
    format: "AppImage",
    arch: "x64",
    recommended: true,
  },
  "AtomIQ_amd64.deb": {
    id: "linux-x64-deb",
    os: "linux",
    title: "Debian / Ubuntu",
    description: "Installs system-wide with your package manager.",
    chooseIf: "You are on Debian, Ubuntu or Mint.",
    format: "deb",
    arch: "x64",
    recommended: false,
  },
  "AtomIQ_x86_64.rpm": {
    id: "linux-x64-rpm",
    os: "linux",
    title: "Fedora / RHEL",
    description: "RPM package for dnf-based distributions.",
    chooseIf: "You are on Fedora, RHEL or openSUSE.",
    format: "rpm",
    arch: "x64",
    recommended: false,
  },
};

export type Artifact = Meta & {
  /** Published filename, e.g. `AtomIQ_aarch64.dmg`. */
  file: string;
  sizeBytes: number;
  /** Live checksum, or null when we are on fallback data and cannot vouch for it. */
  sha256: string | null;
  /** Always-newest URL. Use this for buttons. */
  url: string;
  /** Version-pinned URL, for archive/changelog references only. */
  pinnedUrl: string;
};

export type Release = {
  version: string;
  tag: string;
  publishedAt: string | null;
  /** False when the API could not be reached and FALLBACK is in use. */
  live: boolean;
  artifacts: Record<Os, Artifact[]>;
};

/** Last known-good snapshot. Sizes are real; checksums are deliberately withheld
 *  when serving fallback data, so the page never publishes a sum it cannot confirm. */
const FALLBACK = {
  version: "1.0.0",
  sizes: {
    "AtomIQ_aarch64.dmg": 64011951,
    "AtomIQ_x64-setup.exe": 45257290,
    "AtomIQ_x64_en-US.msi": 64880640,
    "AtomIQ_amd64.AppImage": 148961784,
    "AtomIQ_amd64.deb": 82951838,
    "AtomIQ_x86_64.rpm": 82943431,
  } as Record<string, number>,
};

function urls(file: string, tag: string) {
  return {
    url: `${BASE}/releases/latest/download/${file}`,
    pinnedUrl: `${BASE}/releases/download/${tag}/${file}`,
  };
}

function empty(): Record<Os, Artifact[]> {
  return { mac: [], windows: [], linux: [] };
}

/** Recommended build first, then largest-to-smallest for a stable order. */
function order(list: Artifact[]): Artifact[] {
  return [...list].sort(
    (a, b) => Number(b.recommended) - Number(a.recommended) || a.title.localeCompare(b.title),
  );
}

function fallbackRelease(): Release {
  const tag = `v${FALLBACK.version}`;
  const artifacts = empty();
  for (const [file, meta] of Object.entries(META)) {
    artifacts[meta.os].push({
      ...meta,
      file,
      sizeBytes: FALLBACK.sizes[file] ?? 0,
      sha256: null,
      ...urls(file, tag),
    });
  }
  (Object.keys(artifacts) as Os[]).forEach((os) => {
    artifacts[os] = order(artifacts[os]);
  });
  return {
    version: FALLBACK.version,
    tag,
    publishedAt: null,
    live: false,
    artifacts,
  };
}

type GhAsset = { name: string; size: number; digest?: string | null };
type GhRelease = {
  tag_name: string;
  published_at: string | null;
  assets: GhAsset[];
};

/**
 * Read the current release straight from GitHub.
 *
 * Revalidated hourly, so this costs one request per hour against the
 * unauthenticated 60/hr limit. Any failure falls back rather than throwing — a
 * download page that renders slightly stale sizes beats one that 500s.
 */
export async function getRelease(): Promise<Release> {
  let data: GhRelease;
  try {
    const res = await fetch(API, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 3600 },
    });
    if (!res.ok) return fallbackRelease();
    data = (await res.json()) as GhRelease;
  } catch {
    return fallbackRelease();
  }

  if (!data?.assets?.length) return fallbackRelease();

  const tag = data.tag_name || `v${FALLBACK.version}`;
  const artifacts = empty();

  for (const asset of data.assets) {
    const meta = META[asset.name];
    if (!meta) continue; // .sig files and the updater tarball land here
    artifacts[meta.os].push({
      ...meta,
      file: asset.name,
      sizeBytes: asset.size,
      sha256: asset.digest?.replace(/^sha256:/, "") ?? null,
      ...urls(asset.name, tag),
    });
  }

  // A release missing every user-facing asset means something is wrong upstream;
  // showing last-known-good beats showing an empty page.
  const total = Object.values(artifacts).reduce((n, l) => n + l.length, 0);
  if (total === 0) return fallbackRelease();

  (Object.keys(artifacts) as Os[]).forEach((os) => {
    artifacts[os] = order(artifacts[os]);
  });

  return {
    version: tag.replace(/^v/, ""),
    tag,
    publishedAt: data.published_at,
    live: true,
    artifacts,
  };
}

/** Version shown in the nav, hero and footer without paying for a fetch. */
export const APP_VERSION = FALLBACK.version;

export function formatBytes(bytes: number): string {
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export function formatDate(iso: string | null): string | null {
  if (!iso) return null;
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** Hardware/OS combinations with no build, surfaced instead of quietly hidden. */
export const UNSUPPORTED = {
  macIntel: "No Intel Mac build yet — an Apple Silicon Mac is required for now.",
  linuxArm: "No Linux ARM build yet; the packages below are 64-bit x86 only.",
  windowsArm:
    "No native Windows ARM build — the x64 installer runs under emulation.",
} as const;

export function recommendedFor(release: Release, os: Os): Artifact | null {
  return release.artifacts[os].find((a) => a.recommended) ?? release.artifacts[os][0] ?? null;
}
