# AtomIQ website — UI progress

Living notes on the state of the marketing site UI. Update this as things change.

**Last updated:** 2026-08-04

---

## 1. What this project is

A Next.js 16 (App Router, React 19, Turbopack) rebuild of a hand-written static
marketing site for **AtomIQ** — a Tauri desktop SQL workbench for PostgreSQL,
MySQL, SQL Server and Oracle.

The original static site lives at `C:\Users\User\Downloads\website\website`
(`index.html`, `download.html`, `assets/`). It is the **design source of
truth**: the brief was to reproduce its exact design and structure in Next.js.
Its `CONTENT.md` traces every product claim back to a real source file — read it
before writing new marketing copy, and do not invent capabilities or metrics.

---

## 2. The single most important architectural fact

**`public/assets/css/site.css` owns the design. Tailwind does not.**

That file (~2,250 lines) was copied verbatim from the static site and then
extended. It is loaded as a plain `<link>` in `app/layout.tsx`. Sections are
written with its class names (`.wrap`, `.section`, `.eyebrow`, `.btn`, `.specs`,
`.feature`, …), **not** Tailwind utilities.

Tailwind v4 and shadcn/ui are still installed and `app/globals.css` still loads
them, but they are essentially vestigial:

- Only `components/ui/button` + `card` are imported anywhere, and only by other
  unused files.
- `react-icons` is used in exactly one place (`cta-section.tsx`, OS icons).

**When adding UI, use site.css classes.** Mixing in Tailwind is what caused the
original theming bugs (see §7).

### Dead files, safe to delete
- `components/website/reusable-card.tsx` — unused
- `components/website/section.tsx` — unused
- `components/ui/*` except `button`/`card`/`sheet` — unused
- `public/{file,globe,next,vercel,window}.svg`, `public/atomiq-db.png` — unused

---

## 3. Theming

| Piece | Where |
|---|---|
| Palette tokens | `site.css` — `:root` (dark, default) and `:root[data-theme="light"]` |
| Anti-FOUC bootstrap | inline `<script>` in `app/layout.tsx` |
| Storage key | `localStorage["atomiq:site-theme"]` |
| Toggle | `components/website/theme-toggle.tsx` |
| Read current theme | `components/website/use-site-theme.ts` (MutationObserver on `data-theme`) |

`data-theme` lives on `<html>`. Dark is the SSR default; `use-site-theme` must
**start at `"dark"`** and correct itself in `useEffect`, or React hydration
mismatches (this was a real bug — don't "optimise" it back).

The toggle sets `data-theme-switching` on `<html>`, forces a reflow, then
removes it. `site.css` kills all transitions while that attribute is present, so
the palette swaps instantly instead of every element crossfading.

---

## 4. Page structure

### `app/page.tsx` (home)
| Order | Section | File | Anchor |
|---|---|---|---|
| — | Navbar | `components/layout/navbar.tsx` | — |
| 1 | Hero + `run-query` screenshot | `sections/hero-section.tsx` | — |
| 2 | Notebook spotlight | `sections/notebook-section.tsx` | `#notebook` |
| 3 | Engines + `connect` screenshot | `sections/engines-section.tsx` | — |
| 4 | Features | `sections/features-section.tsx` | `#features` |
| 5 | Safe by default | `sections/safety-section.tsx` | `#safety` |
| 6 | Under the hood | `sections/under-the-hood-section.tsx` | `#under-the-hood` |
| 7 | Roadmap | `sections/roadmap-section.tsx` | `#roadmap` |
| 8 | FAQ | `sections/faq-section.tsx` | `#faq` |
| 9 | Download CTA | `sections/cta-section.tsx` | `#download` |
| — | Footer (in `layout.tsx`, so it renders on every route) | `components/layout/footer.tsx` | — |

### `app/download/page.tsx`
OS tabs (auto-detects platform, deep-linked via `#windows` / `#mac` / `#linux`
from the homepage CTA), per-OS installer rows, first-launch instructions
(Gatekeeper / SmartScreen), a system-requirements table (`#requirements`), and a
download FAQ. **All download buttons are intentionally disabled "Coming soon"**
— no public release exists.

### Screenshots
`components/website/shot.tsx` renders `/assets/img/shots/<name>-<theme>.webp`
with the theme **inverted** on purpose (dark page → light app capture), so the
product reads as a lit object on the page. Six shots, light + dark each.

---

## 5. Section design patterns

Each section deliberately uses a *different* shape. The user rejected
"repetitive cards" more than once — **do not turn these back into a card grid.**

| Section | Pattern | CSS |
|---|---|---|
| Features | Numbered editorial index — hairline rules, accent bar wipes in on hover. Plus 3 big feature rows with real screenshots + tick lists. | `.idx__*` |
| Safe by default | Interactive guardrail terminal: click a SQL statement, see how a PROD connection reacts (blocked / paused / masked). | `.gp__*` |
| Under the hood | Minimal borderless `.specs` grid — 6 mono-labelled facts, nothing else. | `.specs` / `.spec` (original) |
| Roadmap | Changelog rail: vertical, solid spine through shipped work, **dashed** through unbuilt work; only the in-development node pulses. | `.rm__*` |
| FAQ | Native `<details>` accordion. | `.faq` / `.qa` |
| Footer | Oversized gradient-clipped wordmark bleeding off the bottom edge, asymmetric grid, engine logos. | `.footer__*` |

`site.css` map: original styles run to ~line 1805; everything after
`/* Interactive sections */` (~1806) is new work for this rebuild.

---

## 6. Design feedback history (read this before redesigning anything)

Things the user **rejected** — don't re-propose them:

1. **Bento grid of feature cards** (the original `what-we-do.tsx`) — replaced.
2. **Card grids generally** — "not just simple repetitive cards".
3. **Tabs-style timeline** for the roadmap (dots on a rail + a detail panel that
   swapped on click) — "the timeline thing looks too bad".
4. **Accordion stack + hover-reveal cards** for Under the hood.
5. **Architecture diagram** for Under the hood (app-bundle frame, animated
   loopback wire, database panel, facts strip) — "a lot of things happening
   inside one section". They explicitly asked for **minimal** here, which is why
   it is now just the plain `.specs` grid. Keep it that way.

Standing preferences:
- Wants it to feel like a **landing page, not a "text-o-pedia"** — favour
  interaction and visual hierarchy over paragraphs.
- But: **minimal where a section is just facts.** Interaction must earn its place.
- Liked the overall feel of the ported static design.

Status of each rebuild:
- **Approved / no complaints:** overall feel, footer, safety section.
- **Not yet visually reviewed by the user:** features (editorial index) and
  roadmap (changelog rail). These were built without the user seeing them —
  ask for a screenshot before iterating further.

---

## 7. Gotchas that have already bitten

**`min-width: auto` on grid/flex children.** The safety section overflowed the
viewport on mobile because `white-space: nowrap` SQL gave its grid children a
huge min-content width, inflating the column to 489px inside a 343px container.
Fixes: `min-width: 0` on the children, and `minmax(0, 1fr)` — never bare `1fr` —
in single-column media queries. **Check any new grid section for this.**

**Mobile disclosure placement.** In the safety section, statements and the
result panel are flat siblings in one grid. Each statement gets `order: i * 2`,
the panel gets `order: active * 2 + 1`, so on narrow screens the panel lands
directly under the tapped row instead of below all six. Desktop pins the panel
to column 2 via explicit placement, which ignores `order`. It uses
disclosure semantics (`aria-expanded` + `aria-controls`), **not** tabs — a
`tabpanel` may not live inside a `tablist`.

**Verifying visually is unreliable in this environment.** The Browser pane would
not display, so `computer{action:"screenshot"}` timed out every time and
`document.visibilityState` was `"hidden"` — meaning **CSS transitions never
advance** and any "stuck at start value" measurement is an artifact, not a bug.
Verify structure via DOM + computed styles; ask the user for a screenshot for
anything visual.

---

## 8. Outstanding TODO

| # | Item | Notes |
|---|---|---|
| 1 | ~~Page metadata is still the Next.js default~~ | **Done.** Title/description/OG/Twitter/theme-color ported verbatim from the static site's `<head>`. Root metadata in `app/layout.tsx` (title `template: "%s — AtomIQ"`); `/download` needs its own `app/download/layout.tsx` because `page.tsx` is a client component. Deleted the scaffold `app/favicon.ico` (was still the Next.js logo) so `icons` in metadata is the only tab icon. Note: Next **replaces** `openGraph`/`twitter` per route rather than merging — child routes must repeat `type`/`siteName`/`card`. |
| 2 | **Legal pages 404** | Footer links `/terms`, `/privacy`, `/license`, `/security`. User said they'd add these; nothing exists yet. |
| 3 | Get user review of **features** + **roadmap** sections | Built without visual confirmation. |
| 4 | Delete dead files | See §2. |
| 5 | Feature rows are still the wordiest part | Three rows × (paragraph + 3 ticks). Left deliberately — they're balanced by real screenshots — but flagged by the user once as text-heavy. |
| 6 | No `og:image`, no canonical URL / domain | OG/Twitter *tags* now exist, but there is still no image and no `metadataBase`, so shares render text-only. Needs a domain + a 1200×630 `public/assets/img/og.png` (the static site's `<head>` comment asks for the same). |
| 7 | ~~Wire up real downloads~~ | **Done and live.** All six installers wired via `lib/downloads.ts`. Verified end-to-end against GitHub: all six URLs return 200, published sizes match the manifest exactly, and the published `.exe` hashes byte-identical to the local copy — so the SHA-256 sums shown to users are correct. |
| 9 | **Updater points at the WRONG REPO** | `src-tauri/tauri.conf.json` still has endpoint `github.com/rohith-baggam/atomic-frontend/releases/latest/download/latest.json`, but releases now live on **`atomiq-studio-backend`**. Auto-update cannot work until that endpoint is repointed *and* a `latest.json` is published there. The site promises auto-updates in three places. |
| 10 | No macOS Intel build | Only `aarch64` exists (verified: Mach-O `cputype 0x0100000c`, not universal). Shown as a disabled "Coming soon" row rather than a broken link. |
| 8 | Comparison + old FAQ content | The vs-DataGrip/TablePlus/DBeaver comparison table was removed (it did not exist on the static site). Re-add in site.css styling if wanted. |

---

## 9. Releasing (what makes the download buttons work)

All GitHub links point at **`rohith-baggam/atomiq-studio-backend`** and nowhere
else. Binaries are never in `public/`; `/installers`, `/installers.zip` and the
artifact extensions are gitignored (a 528 MB `installers.zip` did once get
committed — GitHub hard-rejects any file over 100 MB).

**Buttons use the `/releases/latest/download/` URL, not the pinned tag.** Asset
names no longer carry a version (`AtomIQ_aarch64.dmg`, not
`AtomIQ_1.0.0_aarch64.dmg`), so `latest` always resolves to the newest release
and `lib/downloads.ts` needs no edit on a patch release. `pinnedUrl` is built
for each artifact but used nowhere — it is there for future changelog/archive
pages that must name a specific version.

Never `fetch()`/XHR these URLs: they 302 to `objects.githubusercontent.com`,
which sends no permissive CORS header. Plain `<a href download>` only.

`AtomIQ.app.tar.gz` and the six `.sig` files are Tauri auto-updater artifacts.
They live in the release but must never be rendered as download options.

On a new release, update `sizeBytes` and `sha256` in `lib/downloads.ts` — the
page publishes those sums as the way users verify a download, so a stale value
is worse than none.

`AtomIQ.app.tar.gz` must never be offered as a user download — it is the
updater payload, not something a person can install.

## 10. Running it

```bash
pnpm run dev
```

Dev server config for the preview tooling is in `.claude/launch.json` (name:
`dev`, port 3000, `autoPort` on — it will pick another port if 3000 is taken).
Not a git repository.
