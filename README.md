# AtomIQ website

Marketing and download site for [AtomIQ](https://github.com/rohith-baggam/atomiq-studio-backend) —
a native desktop SQL workbench for PostgreSQL, MySQL, SQL Server and Oracle.

Next.js 16 (App Router, React 19, Turbopack) + TypeScript.

## Running it

```bash
pnpm install
pnpm dev
```

<http://localhost:3000>. Two routes: `/` and `/download`.

```bash
pnpm build   # production build
pnpm lint    # see the note below
```

## Read this before changing any UI

**[`UI-PROGRESS.md`](UI-PROGRESS.md) is the real documentation.** It records the
design decisions, the patterns that were rejected and why, and the mistakes that
have already been made twice. Skimming it takes five minutes and will save more.

The two things that trip people up most:

1. **`public/assets/css/site.css` owns the design — Tailwind does not.** Tailwind
   and shadcn/ui are installed but vestigial. Build with the existing class names
   (`.wrap`, `.section__head`, `.feature`, `.specs`, `.reqs`, `.btn`). Before
   writing a new class, grep `site.css` for one that already does it — a
   hand-rolled heading is what got `/download` rejected for looking "cheap".
2. **Dark is the SSR default and `data-theme` lives on `<html>`.** Anything
   reading the theme must start at `"dark"` and correct in `useEffect`, or React
   throws a hydration mismatch. See `components/website/use-site-theme.ts`.

## Download data

`/download` is a server component that reads the current release from the GitHub
API, so file sizes, checksums, filenames and the version can never drift from
what is actually published. Editorial copy lives in `lib/downloads.ts`; **sizes
and checksums are never hand-written.**

Adding a new installer means adding one entry to `META` in `lib/downloads.ts`,
keyed by its published asset filename. Assets with no `META` entry (the `.sig`
files, the updater tarball) are filtered out automatically.

Full detail in [`UI-PROGRESS.md` §10](UI-PROGRESS.md).

## Known state

- `pnpm lint` exits non-zero on one pre-existing error in
  `components/website/use-site-theme.ts`. It is deliberate — see point 2 above —
  and predates the current work.
- The footer links `/terms`, `/privacy`, `/license` and `/security`. None of
  those routes exist yet.
- No `og:image` or `metadataBase`, so social shares render text-only. Both need a
  domain first.
