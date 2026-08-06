import { getRelease } from "@/lib/downloads";
import DownloadClient from "./download-client";

/**
 * Server component: reads the release from GitHub so sizes, checksums, filenames
 * and the version can never drift from what is actually published. The
 * interactive shell (OS detection, tabs, copy buttons) is the client half.
 *
 * `getRelease()` revalidates hourly and falls back to a local snapshot rather than
 * throwing, so a GitHub outage degrades the page instead of breaking it.
 */
export default async function DownloadPage() {
  const release = await getRelease();
  return <DownloadClient release={release} />;
}
