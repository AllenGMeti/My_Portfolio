# Allen G Meti: portfolio

A plain HTML, CSS and JavaScript site. No build step and no packages.
Open `index.html` in a browser to see it.

## Files
| File | What it is |
|---|---|
| `index.html` | All the text and links: details card, about, projects, contact |
| `style.css` | Colours, fonts, spacing and the phone layout |
| `script.js` | Theme switch, copy button, command box, loads the portrait |
| `portrait.js` | The ASCII portrait (two SVG strings). Generated from a photo |
| `fonts/` | Maple Mono and Fraunces |

## Common edits
- **Change a detail** (OS, IDE, stats): edit the line in the card in `index.html`. Dots are drawn by CSS.
- **Add a detail line:** copy a `<div class="r">...</div>` line.
- **Add a project:** copy one `<article class="panel proj">` block inside the Projects section.
- **Change the colours:** edit the two colour blocks at the top of `style.css`.
- **Change the email the copy button uses:** `EMAIL` at the top of `script.js`.
- **Update GitHub numbers:** they are typed in by hand in the `github` part of the card.
- **Change the portrait:** replace the strings in `portrait.js`.
