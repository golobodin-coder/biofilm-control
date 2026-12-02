# Current Approaches to the Control of Foodborne Bacterial Biofilms

A reference site on the strategies used today to control foodborne bacterial biofilms —
conventional chemistry, matrix-degrading enzymes, bacteriophages, probiotics, predatory
bacteria, quorum-sensing interference, cold plasma and plasma-activated liquids, non-thermal
processing and anti-adhesive surface engineering — with a citation-verified reading list.

Published by **Bardia Hassanloo**.

---

## What is in this repository

| File | Purpose |
| --- | --- |
| `index.html` | The entire site: every section, card and citation |
| `styles.css` | All styling, layout, palette and animation |
| `app.js` | Scroll progress, reveal-on-scroll, library filter, back-to-top |

There is no build step, no package manager and no dependency. The three files are the whole
site. That is deliberate: nothing here can break because a package, a framework or a service
went away. Open `index.html` in any browser, on any device, and it works.

## Keeping it permanently

This is a plain static site, so "permanent" is simply a question of keeping a copy somewhere
that is not one machine. The repository itself is that copy — every commit is a snapshot you
can return to.

1. **A copy on GitHub** — this repository, `golobodin-coder/biofilm-control`. It survives this
   phone, this app, and any preview link expiring. Clone or download it anywhere:
   `git clone https://github.com/golobodin-coder/biofilm-control.git`
2. **A copy on your own machine** — download the repository as a ZIP from GitHub's green
   *Code* button, then double-click `index.html`. No server needed.
3. **A public address, if you want one** — GitHub Pages can serve this repository directly. On
   GitHub, open *Settings → Pages* and set the source to the `main` branch, root folder. A
   private repository needs a paid GitHub plan for Pages; a public one does not.
4. **A second backup elsewhere** — the three files are small enough to email to yourself or
   drop in any cloud drive. Three copies in two places is real permanence.

## Longevity of the content itself

The site cites published literature. Those papers do not disappear, and every entry links by
DOI, which is the permanent identifier — a DOI resolver will still find the article even if the
publisher reorganises its website. Nothing in the site depends on an external service, a font
CDN, an analytics script or an image host, so it renders identically years from now.

If you want to refresh the reading list later, add entries to the `.library` block in
`index.html` with a `data-tags` attribute listing the filters the paper belongs to
(`review`, `primary`, `chemical`, `enzymatic`, `biological`, `physical`, `detection`,
`industry`). The filter buttons pick them up automatically.

## A note on accuracy

Citation details — titles, complete author lists, journals, volumes, issues, page ranges and
DOIs — were verified against Crossref and Europe PMC records. The prose summaries reflect the
published abstracts of the two featured reviews. Any specific numerical claim drawn from a full
text should be checked against that text before being relied on.

This is reference material. It is not a substitute for primary literature, current regulatory
guidance, or the judgement of a qualified food safety professional.
