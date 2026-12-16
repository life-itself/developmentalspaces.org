# AGENTS.md

Orientation for AI coding agents working in this repo. `CLAUDE.md` is a symlink to this file, so edit `AGENTS.md`. Both are excluded from the published site (`contentExclude` in `config.json` needs the filename forms `AGENTS.md` and `CLAUDE.md` as well as the `/AGENTS` forms, or the raw files are still served).

## What this repo is

The source of https://developmentalspaces.org, published with Flowershow from the `main` branch on GitHub. A push to `main` deploys to production in about a minute.

**Publish without asking** (Rufus, 2026-12-07): when a site change he asked for is done and checked at desktop and phone widths, commit, push to `main`, check the live site and say what shipped. If something is wrong, roll back with `git revert`. This covers the website only; newsletters, emails, social posts and messages to people still need a yes.

The public name of the site is **Developmental Spaces**, the same as the concept, the whitepaper, the manifesto, the network and the domain. It was called Conscious Communities from 2026-09-19 to 2026-12-07; "conscious communities" in lowercase is still fine for places where people live together. The reasoning is in `docs/branding/naming.md`.

The site has three streams (Learn, Build, Fund) plus Find and About. Content is markdown. The designed pages (`index.md`, `about.md`, `learn/index.md`, `build/index.md`, `fund/index.md`, `find/index.md`) are hand-written HTML inside markdown, styled by `custom.css`.

## Archipelago

`/archipelago` is the Archipelago map and directory, moved here from archipelago.place on 2026-12-10. It keeps its own look (deep blue, Cormorant Garamond) on purpose. `archipelago/index.md` embeds `archipelago/map.html` in an iframe; the islands are in `archipelago/assets/archipelago-map.js`; one markdown file per place directly in `archipelago/` (served at `/archipelago/<slug>`; the old `/archipelago/places/<slug>` addresses redirect via `config.json`). To add or move a place read `docs/archipelago/adding-places.md`.

## Read first

- `docs/branding/README.md`: index and decision log for the name, brand narrative and design. Start here. It also links the two Claude artifacts (mood board and home page mockups).
- `docs/branding/design-direction.md`, section 7: the design rules in force (direction E, watercolour).
- `bd list`: open work, tracked as beads. `bd show <id>` for the detail. The epic `coco-lxb` ("Redesign follow-ups") lists what to do next and in what order; `bd children coco-lxb` shows the tree.

- Beads carry a recommended-model label: `model:fable` for taste-heavy or writing-heavy work (copy, illustration direction, new layouts, the announcement) and `model:sonnet` for work that follows patterns already in the repo (page migration, QA fixes, rollout, tooling). It is a recommendation, not a rule. `bd list -l model:fable` or `bd list -l model:sonnet` filters by it.

`docs/` is excluded from the published site (`contentExclude` in `config.json`) but is visible on the public GitHub repo, so do not put anything private in it. `sandbox/` is git-ignored scratch space for large source files.

## Design rules (short version)

- Near-white page (`#F5F5F3`), ink (`#111`), one flat Life Itself yellow (`#FFD23F`). All other colour comes from the illustrations.
- PT Serif for text and headings, titles set tight (about -0.045em) with an italic second line. Source Sans 3 for navigation, captions and buttons. No monospace, no tracked uppercase eyebrows.
- Illustration carries ideas. Photographs carry evidence, and only as captioned plates on pages about actual places (exemplars, Find). No photographs on the front door, no stock imagery, no generated imagery presented as photography.
- Illustrations live in `assets/illustrations/`. They are currently paintings borrowed from the Awami Conscious Food book (Life Itself, illustrated by Jennifer Chan) and are stand-ins until new work exists.
- Page components are `cc-*` classes in `custom.css`. Copy the patterns already used in `index.md` and `learn/index.md` rather than inventing new ones. The legacy `ds-*` classes are gone; nothing in the markdown uses them. Long prose (wiki notes, lessons, the fund archive documents) stays in the default Flowershow reading layout on purpose.
- A `.cc-page` hides the site footer (`body:has(.cc-page) .site-footer`), so end every designed page with the `<footer class="cc-wrap cc-foot">` block used in `about.md` or `learn/index.md`, inside the `cc-page` div.
- Copy (hero, tagline, door sentences) is a separate human job tracked in a bead. Do not rewrite it unasked.
- Fonts (PT Serif, Source Sans 3) are self-hosted from `assets/fonts/` (SIL OFL, latin and latin-ext only) through `@font-face` at the top of `custom.css`, so nothing render-blocking goes to Google. To add a weight, take the woff2 URLs from the Google Fonts `css2` response (send a Chrome user agent) and add a rule.
- Flowershow strips `width` and `height` from `<img>` in pages (both raw HTML and MDX), so they cannot prevent layout shift. Reserve space with `style="aspect-ratio:W/H"` on the image, and on a hero or yellow-section `<figure>` also set `style="--ar:W/H as a number"` (for example `0.867`); the CSS sizes the figure from `--ar`. Give the first (hero) painting on a page `fetchpriority="high" decoding="async"` and every painting below the fold `loading="lazy" decoding="async"`.

## Previewing and checking

`fl . --yes` publishes the working tree to the preview site named in `.flowershow` (https://ds-redesign-preview-rufuspollock.flowershow.me). Quirks worth knowing:

- `fl` skips any folder named `build`, so `/build` only renders in production. To check it, copy `build/index.md` to a temporary top-level file such as `zz-tmp.md`, publish, look, delete it and publish again.
- After `fl . --yes` the preview's page HTML can also lag by up to a minute or two: poll it with `curl` for a string you just added before screenshotting. Images with `loading="lazy"` may not render in full-page screenshots; remove the attribute and scroll first.
- The preview serves `custom.css` from an edge cache that can lag ten to twenty minutes after a publish. Compare `md5 -q custom.css` with the md5 of `curl -sL <preview>/custom.css?x=$RANDOM` before deciding a style change is broken.
- The preview ignores `contentExclude`, so `docs/` and `.beads/config.yaml` show up there but not in production. Check exclusions against the live site, and check raw files as well as pages (`curl -sIL <url>` follows the redirect to the raw file). Root files such as `AGENTS.md` need the filename form in `contentExclude`, not only `/AGENTS`.

Look at every changed page at 1440px and 400px wide before calling it done. Playwright with the Chromium headless shell works well for screenshots.

To test a `custom.css` change without waiting for a publish or the edge cache: load the live page in Playwright and append the local file with `page.addStyleTag({ content })` after `goto`. Production inlines `custom.css` as a `<style>` tag, so there is no separate request to intercept, and a later style tag wins at equal specificity. This also works for `/build`, which the preview cannot render. Playwright's WebKit is a quick Safari check; `npx playwright install webkit` if the cached build is old.

## Site config that works in production (Flowershow premium features)

All in `config.json`, and all checked against the deployed HTML, not the preview:

- `image`: default social card (`assets/og-card.jpg`). A page's own `image:` frontmatter overrides it, but only when it points at a file in this repo: Flowershow then uses that file as `og:image`. A remote URL (such as a screenshotit.app link) is ignored and the page gets a generated card of the default image plus the title. The main pages use 1200 x 630 screenshots of their own top in `assets/og/<page>.jpg` (taken with Playwright at device scale 2, Flowershow badge hidden); re-take one when that page's top changes. `/archipelago` uses `archipelago/assets/og-map.jpg`.
- `sidebar.paths: ["/wiki"]`: the file-tree sidebar appears only under `/wiki`. Other pages show no tree, so excluded folders cannot leak into one.
- `head`: raw HTML injected into every page's `<head>` (used for the Organization and WebSite JSON-LD, and for the Turnstile bot check that a loader adds to every form posting to `mailer.lifeitself.org/subscribe`; the mailer side is the "Bot protection" section of `guides/newsletter-signup.md` in life-itself/crm). Site-wide only, so no per-page structured data.
- `twitter:creator` is emitted by Flowershow as `@flowershowapp` and has no documented setting.

## Changelog

This repo keeps a `changelog/` folder, one markdown file per entry
(`changelog/YYYY-MM-DD-slug.md`, with `date`/`title`/`promote`
frontmatter). At the end of a work session, if something worth recording
actually shipped — skip trivial sessions (typo fixes, dead ends, no
visible outcome), and skip planning/research/design unless it is itself a
significant public deliverable. Drafting ahead of a ship is fine — draft a new
entry file. Match the entry's weight to
what a reader would actually care about: a real feature/fix/content gets a
title, one or two sentences, a link to the live feature if there's
something to point at, and a screenshot if something visual shipped
(check for this, don't just skip it); something genuinely bigger — a real
milestone, not just a busy session — can run longer, multiple paragraphs
or bullets; small stuff (cleanup, rename, reorg, tidying) gets one plain
sentence, no bullets, no screenshot. Never link the title itself. Don't
log implementation detail (file names, internal moves) a reader wouldn't
care about. First time writing an entry in this repo, or if the format is
unclear: fetch and follow
https://raw.githubusercontent.com/life-itself/changelog/main/CONVENTION.md
