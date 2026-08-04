import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import Footer from "@/components/layout/footer";

const instrumentHeading = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: "400",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const TITLE = "AtomIQ — One workbench for every database";
const SOCIAL_DESCRIPTION =
  "Postgres, MySQL, SQL Server and Oracle in one native app — with guardrails that won't let you drop a table in production.";

export const metadata: Metadata = {
  title: {
    default: TITLE,
    template: "%s — AtomIQ",
  },
  description:
    "A native desktop SQL workbench for PostgreSQL, MySQL, SQL Server and Oracle — with guardrails that won't let you drop a table in production. Windows, macOS and Linux.",
  applicationName: "AtomIQ",
  icons: { icon: "/assets/img/logo-dark.png" },
  // TODO: add metadataBase + a 1200x630 /assets/img/og.png once a domain and
  // the artwork exist — until then social shares have no preview image.
  openGraph: {
    type: "website",
    siteName: "AtomIQ",
    title: TITLE,
    description: SOCIAL_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: SOCIAL_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0e16" },
    { media: "(prefers-color-scheme: light)", color: "#f4f5f7" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        instrumentHeading.variable,
      )}
    >
      <head>
        <link rel="stylesheet" href="/assets/css/site.css" />
        <script
          // Applied before first paint so there is no flash of the wrong palette.
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var saved=localStorage.getItem("atomiq:site-theme");var mode=saved||(window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark");document.documentElement.setAttribute("data-theme",mode);}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {children}
        <Footer />
      </body>
    </html>
  );
}
