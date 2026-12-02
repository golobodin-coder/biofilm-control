# Current Approaches to the Control of Foodborne Bacterial Biofilms

A reference site on the strategies used today to control foodborne bacterial biofilms —
conventional chemistry, matrix-degrading enzymes, bacteriophages, probiotics, predatory
bacteria, quorum-sensing interference, cold plasma and plasma-activated liquids, non-thermal
processing and anti-adhesive surface engineering — with a citation-verified reading list.

Published by **Bardia Hassanloo** — Pharmacist from Iran, **Ankara Medipol University**.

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
3. **A public address on GitHub Pages** — see *Putting it on the public internet* below. Once
   switched on, the site lives at **https://golobodin-coder.github.io/biofilm-control/** and
   needs nothing from this app or this phone.
4. **A second backup elsewhere** — the three files are small enough to email to yourself or
   drop in any cloud drive. Three copies in two places is real permanence.

## Putting it on the public internet

GitHub Pages serves a repository directly. It is free for public repositories, needs no build
step, and keeps working as long as GitHub does. Two steps, both on github.com:

**Step 1 — make the repository public.**
The repository is currently private. Open it, go to *Settings*, scroll to the *Danger Zone* at
the bottom, choose *Change repository visibility → Change to public*, and confirm by typing the
repository name. Everything in it is already public information — published papers, their
citations, and your name as publisher — and it contains no keys, tokens or private data.

**Step 2 — turn on Pages.**
Still in *Settings*, open *Pages* in the left sidebar. Under *Build and deployment*, set
*Source* to **Deploy from a branch**, then set *Branch* to **`main`** and the folder to
**`/ (root)`**, and press *Save*.

GitHub publishes within a minute or two, then tells you the address at the top of that same
Pages screen. It will be:

> **https://golobodin-coder.github.io/biofilm-control/**

The `.nojekyll` file in this repository tells GitHub Pages to serve the files exactly as they
are, without running them through Jekyll first.

**Every future change is live automatically.** Edit a file, commit, push — the public site
updates within a minute. Nothing to rebuild, nothing to re-upload.

**Custom domain: https://biofilm.app.** The `CNAME` file in this repository names it, so
GitHub Pages serves the site on that address once two things are in place: the domain is
registered to the owner, and its DNS records point at GitHub Pages. The DNS records are four
`A` records on `@` (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153) and a
`CNAME` on `www` pointing to `golobodin-coder.github.io`. The `.app` domain is served only over
HTTPS, which GitHub Pages provides. The domain stays yours for as long as you renew it, and the
site can move to any other host later without the address changing.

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
