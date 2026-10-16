# From101 Website

The From101 marketing site. Its job: get a buyer to book a 30-minute call, or, if they aren't ready, download the "Spot Your First Automation" worksheet.

- **Live (GitHub Pages):** https://luissacouto.github.io/from101-website/ (deploys from `main`, repo root)
- **Custom domain:** not set yet. When it is, add a `CNAME` file and update the contact URL in the sales deck and worksheet.

## Source of truth for copy

`From101 Website Copy.md` in the From101 folder (one level up). The site follows it section by section. Change copy there first, then here.

## Structure

| Path | Page |
| --- | --- |
| `index.html` | Home: the full story, ending in "Book a call" |
| `method/` | The 5S method in depth |
| `program/` | What a company buys: timeline, weekly support, showcase |
| `about/` | Guido and Luis |
| `faq/` | Objections from IT, L&D and managers |
| `contact/` | Call-request form (the deck's "[website]/contact") |
| `worksheet/` | Email-gated download of the worksheet PDF |
| `assets/style.css` | All styles; tokens at the top |
| `assets/site.js` | Mobile menu and Formspree form handling |
| `assets/spot-your-first-automation.pdf` | The lead-magnet worksheet |

Every page repeats the same header and footer. Links are relative (`../method/`) so the site works under the `/from101-website/` path and on a custom domain.

## Design

Matches the sales deck: navy `#14213D`, warm paper `#F7F5F0`, sand `#ECE6DA`, orange accent `#E07A3F` (use `#B85A24` for orange text on light backgrounds). Headings in Source Serif 4, body in IBM Plex Sans. Solve, the one technical step, is always highlighted in navy.

## Forms

Both forms post to Formspree endpoint `xbdeqwop` via fetch, and a hidden `form` field ("Call request" or "Worksheet download") tells them apart. To split them into two Formspree forms, create a second form and change the `action` on `worksheet/index.html`.

The worksheet gate is soft: the PDF sits at a public URL. That's fine for a lead magnet.

## Not on the site

No pricing, no logins, no payments, no blog. From101Office is not named; the follow-on is described only as "a dedicated engagement and platform."
