# larakawasme.github.io

My portfolio site, hosted on GitHub Pages.

## How the site is put together

The page is built from **sections**. Each section lives in its own folder and
brings its own HTML, styles (CSS) and behaviour (JavaScript). `index.html` just
lists the sections in order and a small loader puts them together.

```
index.html            ← the page, top to bottom: one line per section
data.js               ← ALL the words and content (jobs, projects, clubs, runs, books)
preview.command       ← double-click to preview the site on your Mac
shared/
  colours.css         ← the colour palette (every colour on the site)
  base.css            ← fonts, buttons, cards (used by every section)
  loader.js           ← puts the sections into the page (no need to edit)
sections/
  nav/                ← the bar at the top + dark mode button
  banner/             ← window seat / Fair Isle knit banner
  jobs/               ← 01 · North Shore 3D map of road climbs
  projects/           ← 02 · activity feed of projects (Strava-style)
  extras/             ← 03 · the Sea-to-Sky ride
  hobbies/            ← 04 · run log + bookshelf
  contact/            ← contact links
  footer/             ← the line at the very bottom
```

Inside each section folder:

| File | What it is |
|------|------------|
| `name.html` | The section's structure: headings, text, empty boxes the script fills |
| `name.css`  | How that section looks |
| `name.js`   | What that section does (animations, clicking, drawing) |

## Common changes

| I want to… | Edit this |
|---|---|
| Change my jobs, projects, clubs, runs or books | `data.js` |
| Add a project video | put the `.mp4` in a `videos` folder, then set `video` for that project in `data.js` |
| Write more about a project (paragraphs and pictures) | `more` for that project in `data.js`; put pictures in an `images` folder |
| Change a section's heading or intro text | that section's `.html` file |
| Change my email / GitHub / LinkedIn links | `sections/contact/contact.html` |
| Change my name and intro at the top | `sections/banner/banner.html` |
| Switch the banner (window ↔ knit) | `BANNER` at the top of `data.js` |
| Change the site's colours | `shared/colours.css` |
| Reorder or hide a section | move or delete its line in `index.html` |
| Add a new section | copy a folder in `sections/`, rename it, add a line in `index.html` |

## Previewing on my Mac

Double-click **`preview.command`**. It opens the site at `http://localhost:8000`.
Keep that Terminal window open while you look; close it when you're done.

(Double-clicking `index.html` directly won't work, because browsers block a page
from loading its section files that way. The page tells you this if you try.)

The first time, macOS may ask whether to open it. If it refuses, right-click
`preview.command` → **Open** → **Open**.

To compare banners: `http://localhost:8000/?banner=knit` or `?banner=window`.

## Publishing

Commit and push to `main`. GitHub Pages serves the site at
https://larakawasme.github.io a minute or two later.

## Credits

- Elevation data: AWS Terrain Tiles (Mapzen / Tilezen, open data)
- Road climbs: © OpenStreetMap contributors (Open Database License)
- 3D map: three.js
