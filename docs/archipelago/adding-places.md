# Adding Places to the Archipelago

Instructions for adding a new place to the directory and the bespoke map.

## Overview

Adding a place involves two things:

1. **Create a place markdown file** in `archipelago/` with structured frontmatter
2. **Add an island entry** to the `archipelagoPlaces` array in `archipelago/assets/archipelago-map.js`, 

All paths below are relative to the `archipelago/` folder of this repo. The site lives at `/archipelago` (moved from archipelago.place on 2026-12-10), so links start with `/archipelago/`.

## Step 1: Create the place file

Create `archipelago/<slug>.md` where `<slug>` is a URL-friendly version of the name (lowercase, hyphens for spaces).

```markdown
---
title: "Place Name"
url: "https://example.com"
location: "City/Region, Country"
country: "Country"
lat: 0.0000          # optional, latitude
lng: 0.0000          # optional, longitude
type: community / residency   # free-text descriptive (not a fixed enum)
rating: 7            # 1-10, Tucker's metamodern-center rating (not displayed publicly)
video: ""            # optional YouTube/Vimeo URL
image: "https://screenshotit.app/example.com"  # screenshotit URL (see below)
---

![](https://screenshotit.app/example.com)

- **Location:** City/Region, Country
- **Type:** Community / Residency
- **Website:** https://example.com

[← Back to the map](/archipelago)

Free-text description of the place. Include ethos, vibe, what it's like to visit or stay.

https://youtube.com/watch?v=VIDEO_ID
```

### Page body structure

The body follows a consistent layout:

1. **Screenshot image** — `![](screenshotit-url)` (see Images section below)
2. **Info card** — bullet list with Location, Type, and Website (plain URL, not a markdown link)
3. **Back to map link** — `[← Back to the map](/archipelago)`
4. **Description** — free-text about the place
5. **Video** — bare YouTube/Vimeo URL on its own line (Flowershow auto-embeds it)

### Images

We use [screenshotit.app](https://screenshotit.app/) to generate images from each place's website. The URL format is:

```
https://screenshotit.app/{domain-and-path}
```

Strip the protocol (`https://`) and any trailing slash. Examples:
- `https://www.braveearth.com/` → `https://screenshotit.app/www.braveearth.com`
- `https://futurethinkers.org/village/` → `https://screenshotit.app/futurethinkers.org/village`

Set this URL in both:
- The `image` frontmatter field
- An `![](url)` on the first line of the body (before the info card)

If a place has no website URL, leave `image` empty and omit the screenshot line.

### Notes on `type`

The `type` field is free-text descriptive, not a fixed enum. Use whatever best describes the place:
- community / residency
- retreat centre
- intentional community
- festival
- pop-up gathering
- monastery
- regenerative community
- etc.

Keep it short and lowercase. This appears both in frontmatter and in the body info card.

## Step 2: Add an island to the map

Edit `assets/archipelago-map.js`. The map is a 1200 x 800 sea and everything is placed by hand. There are four lists at the top of the file.

**`archipelagoPlaces`**: one entry per island.

```javascript
{ id: "place-slug", title: "Short Name", location: "Region, Country", x: 716, y: 398, shape: "02", w: 24 },
```

- `id` is the place file's slug; the island links to `/archipelago/<id>`.
- `x`, `y`: position. Roughly geographic, with Europe stretched wide and the oceans squeezed: the Americas sit at x 60 to 400, Europe at 550 to 1000, Asia beyond. Keep y between 120 and 720 so nothing is cropped on wide screens. Leave about 60 units to the nearest island so labels do not collide.
- `shape`: which cut-out to use, `01` to `16`, in `assets/islands/`. They are specimens cut from two Anna Atkins cyanotype plates (`docs/archipelago/reference/`), kept as transparent images so the fronds and holes survive. Prefer one no neighbour uses.
- `w`: width on the map, 13 to 26. Keep islands small: Rufus wants them fragile in a big sea (2026-12-10).

**`archipelagoCentres`**: places with energy but no island yet (Asheville, Stockholm). Drawn as a dotted shoal with an italic name. Not clickable.

**`archipelagoWaters`**: region names written on the water.

**`archipelagoPassages`**: dotted lines between two islands or centres, by `id` or centre `title`.

To make more shapes, cut more specimens from other plates of Atkins's *Photographs of British Algae* (public domain, Met Museum): crop one specimen, set opacity from the red channel (low in the blue ground, high in the specimen), tint it `#f0e9da`, save as webp about 220px on the long side.

The picture shown when the page is shared (`assets/og-map.jpg`, set as `image:` in `index.md`) is a fixed 1200 x 630 screenshot of `map.html`. Flowershow only uses a page's own share image when it is a file in the repo; a remote one falls back to the site's default card. Re-take it after the map changes.

Check the result at desktop width and at phone width (where the sea scrolls sideways) before publishing.

## Step 3: Rebuild the derived files

```bash
node docs/archipelago/build.js
```

This reads `archipelago/*.md` and writes two things: the details shown in the card that opens when an island is clicked (`assets/archipelago-data.js`) and the table of places on the main page (`index.md`). Do not edit those by hand. Place pages live directly in `archipelago/` (moved up from `archipelago/places/` on 2026-12-10; `config.json` redirects the old addresses, so add a redirect there for any new place only if it ever had an old address). A place whose `type` contains "festival" goes under Gatherings and should not be given an island. **Only vouched places go on the map** (Rufus, 2026-12-10): someone we know must have been there and stand behind it. A place we have only heard of gets `vouched: false` in its frontmatter, is listed under "Heard of, not yet vouched for" and gets no island. Optional frontmatter `founded: 1995` shows as "since 1995".

## Step 4: Commit

```bash
git add archipelago
git commit -m "feat: add <Place Name> to directory and map"
```
