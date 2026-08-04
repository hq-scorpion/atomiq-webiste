import type { Metadata } from "next";

// page.tsx is a client component (it detects the visitor's OS), so its metadata
// has to live here.
const TITLE = "Download AtomIQ — Windows, macOS and Linux";
const DESCRIPTION =
  "Download AtomIQ for Windows, macOS (Apple Silicon and Intel) and Linux (.deb, .AppImage, .rpm), with first-launch instructions for each platform.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  // Next replaces these objects wholesale rather than merging them into the
  // root layout's, so type/siteName/card have to be repeated here.
  openGraph: {
    type: "website",
    siteName: "AtomIQ",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function DownloadLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
