# AtomIQ website — UI progress

Living notes on the state of the marketing site UI. Update this as things change.

**Last updated:** 2026-08-06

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

### `/download` — rebuilt 2026-08-06
Split in two: `app/download/page.tsx` is an **async server component** that calls
`getRelease()`, and `app/download/download-client.tsx` holds everything
interactive (OS detection, tabs, copy buttons).

Order: hero with a single resolved download button for the detected OS → install
methods → first-launch → all-builds matrix → checksums → what-you-get → system
requirements → FAQ.

Supporting components in `components/download/`:

| File | Does |
|---|---|
| `command-block.tsx` | Copyable command block in terminal chrome. The **only** clipboard code in the repo. |
| `first-launch.tsx` | Draws the real Gatekeeper / SmartScreen dialog instead of describing it. |
| `download-matrix.tsx` | All builds for one OS as a `.reqs` table, with the "Coming soon" row for unbuilt arches. |
| `faq.tsx` | Two FAQ blocks: platform-specific (swaps with the tab) + general. |

**The per-OS FAQ entries are real failures from shipping v1.0.0, not invented
questions** — `brew trust` printing *"Already trusted tap"* and being read as an
error, `brew install` silently no-op-ing after the app was deleted via *Move to
Bin*, and `xattr -d` without `-r` leaving the bundled backend blocked. Keep new
entries grounded the same way; a FAQ of imagined questions is filler.

Layout rules this page follows — it was rejected once for breaking all three
(see §7):

- Every heading is a `.section__head` (eyebrow + `h2`) with the `.dl-sub` spacing
  modifier. **Never hand-roll a heading size here** — the site scale is
  `clamp(26px, 3.4vw, 36px)` and a bare `font-size` reads visibly cheaper.
- First launch uses the existing two-column `.feature` grid: steps left, dialog
  right (sticky above 900px). A lone centred panel left ~740px of dead space.
- Body copy is capped (`60ch` on `.steps`, `68ch` on `.dl-note`). Full-width
  1120px prose reads as a document, not a page.

**Release data is fetched, never typed.** See §10 — this is the important part.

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

`/download` patterns (same rule — each block a different shape):

| Block | Pattern | CSS |
|---|---|---|
| Hero | One resolved button for the detected OS + filename/size/arch caption. Tabs below, not above. | `.dl-primary` |
| Install methods | Stacked panels; the recommended one carries an accent border rather than being bigger. | `.dl-method*` |
| Commands | Terminal chrome with a copy button. Only clipboard code in the repo. | `.cmd__*` |
| First launch | Two-column `.feature`: steps left, dialog mock right (sticky). | `.dlg__*`, `.dl-launch*` |
| All builds | Comparison table, not repeated rows. | `.dl-matrix*` |
| Checksums | Mono definition rows, inline — not hidden in `<details>`. | `.sums*` |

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
6. **The first `/download` rebuild** — *"no interactions, cheap text, no
   information"*, then after the rebuild *"page looks clumsy and text font is so
   cheap"*. Both rounds were layout/typography failures, not content failures.
   See §7 for the three specific causes.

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

**Building a parallel style system instead of using `site.css`.** The first
`/download` rebuild was rejected — *"page looks clumsy and text font is so
cheap"*. Three causes, all self-inflicted, all avoidable by reading §2 first:

1. **Hand-rolled headings.** It defined `.dl-h2 { font-size: 22px }` while every
   other heading on the site is `clamp(26px, 3.4vw, 36px)` inside a
   `.section__head` with an `.eyebrow` above it. Smaller, flatter, no eyebrow —
   it read as a different, cheaper site. Fix: use `.section__head` everywhere.
2. **Everything in one column.** A 380px dialog mock sat alone in the 1120px
   `.wrap`, leaving ~740px of dead space and doubling the scroll height. The
   two-column `.feature` grid already existed and was not used. Fix: `.feature`
   with the visual in column two.
3. **Absolutely positioned captions.** The dialog's "Click this" / "Deletes the
   app" flags used `position: absolute; bottom: -26px`, which put them on top of
   the panel border. Fix: make button + caption a flex stack inside the padding.

**The lesson:** before writing a new class, grep `site.css` for one that already
does it. `.section__head`, `.feature`, `.specs`, `.reqs`, `.gp__*` and `pre.code`
cover most of what a new page needs.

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
| 3 | Get user review of **features** + **roadmap** sections | Built without visual confirmation. `/download` was reviewed and rejected twice for exactly this reason — ask for a screenshot early. |
| 4 | Delete dead files | See §2. |
| 5 | Feature rows are still the wordiest part | Three rows × (paragraph + 3 ticks). Left deliberately — they're balanced by real screenshots — but flagged by the user once as text-heavy. |
| 6 | No `og:image`, no canonical URL / domain | OG/Twitter *tags* now exist, but there is still no image and no `metadataBase`, so shares render text-only. Needs a domain + a 1200×630 `public/assets/img/og.png` (the static site's `<head>` comment asks for the same). |
| 7 | ~~Wire up real downloads~~ | **Done and live.** All six installers wired. Sizes/checksums now come from the GitHub API (§10), so they cannot drift again. |
| 9 | **Updater points at the WRONG REPO** | `src-tauri/tauri.conf.json` still has endpoint `github.com/rohith-baggam/atomic-frontend/releases/latest/download/latest.json` (404 — that repo is gone), but releases live on **`atomiq-studio-backend`**, and no `latest.json` is published there either. Auto-update is dead until both are fixed. **The download page no longer claims otherwise** — the badges were removed and the updates FAQ now says in-app updates aren't live. Restore those claims only after the updater works. |
| 10 | No macOS Intel build | Only `aarch64` exists (verified: Mach-O `cputype 0x0100000c`, not universal). Shown as a disabled "Coming soon" row rather than a broken link. |
| 11 | macOS install docs must stay in sync with the Homebrew cask | The cask (`rohith-baggam/homebrew-atomiq`) clears the download quarantine in a `postflight`, which is why the brew route shows no Gatekeeper prompt. If that postflight is ever removed, the "No security prompt" affirmation on `/download` becomes a lie. |
| 12 | `xattr` guidance is easy to get wrong | Must be `/usr/bin/xattr -dr`. `-d` alone leaves the bundled backend quarantined and the app opens to "Cannot reach the AtomIQ backend"; a pip-installed `xattr` shadows Apple's and rejects `-r`. Both mistakes shipped once. |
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

**You no longer update sizes or checksums by hand — see §11.**

`AtomIQ.app.tar.gz` must never be offered as a user download — it is the
updater payload, not something a person can install.

## 10. Release data comes from the GitHub API (read before editing `lib/downloads.ts`)

Sizes and checksums used to be hand-copied constants. On 2026-08-06 the macOS dmg
was rebuilt twice and **both values went stale within hours** — the page kept
publishing `c46f5233…` while the release served `5d4cfc56…`. Because the page tells
users to verify their download, a *correct* download looked tampered with. Eleven
people had already taken that file.

`getRelease()` now reads `size`, `digest`, `name`, `tag_name` and `published_at`
straight from `api.github.com`, revalidating hourly (one request/hour, well inside
the unauthenticated 60/hr limit).

What stays hand-written in `lib/downloads.ts`:

- `META` — editorial copy per asset (title, description, `chooseIf`, `recommended`),
  keyed by **published filename**. An asset with no `META` entry never reaches the
  page, which is how the `.sig` files and `AtomIQ.app.tar.gz` stay hidden.
- `FALLBACK` — sizes only, for an offline build.
- `UNSUPPORTED` — arch/OS combinations with no build.

**Adding a new artifact means adding a `META` entry, nothing else.**

When the API is unreachable the page still renders from `FALLBACK`, but
`release.live` is `false` and **checksums are withheld rather than guessed** — an
unverifiable sum is worse than none. Don't "helpfully" fill them from `FALLBACK`.

---

## 11. Running it

```bash
pnpm run dev
```

Dev server config for the preview tooling is in `.claude/launch.json` (name:
`dev`, port 3000, `autoPort` on — it will pick another port if 3000 is taken).
Not a git repository.
