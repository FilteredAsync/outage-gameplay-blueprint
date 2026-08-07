# Outage — Gameplay Blueprint (site)

A single-page tabbed static site documenting the overhauled gameplay design for **Outage**, a Roblox
murder-mystery social deduction game. Built for GitHub Pages.

## Layout

```
index.html           build output — this is what Pages serves
template.html        all CSS + JS, the NAV config, and <!-- @include tab/sub --> markers
fragments/<tab>/<sub>.html   one page each, inner HTML only
fragments/footer.html
build.js             inlines fragments into template.html -> index.html
check.js             validates ids, citations, cross-links, code escaping
DESIGN_BRIEF.md      canonical design decisions + verified competitor facts (source of truth)
STYLE_GUIDE.md       the authoring contract every fragment obeys
notes/               research dossiers behind the competitor claims
.nojekyll            stops GitHub Pages from running Jekyll over it
```

## Build

```bash
node build.js && node check.js
```

`build.js` writes `index.html`. `check.js` exits non-zero on errors and prints warnings; it enforces
globally unique ids, that every inline `[N]` citation resolves to a `XX-note-N` entry in the same
fragment, that every `data-go` target is a real pane and anchor, that code blocks are HTML-escaped, and
that no fragment smuggles in `<script>`, `<style>` or `<img>`.

References sections are **optional** — most pages are original design and cite nothing. A page is only
required to carry one if it makes competitor claims.

## Information architecture

| Tab | Pages |
|---|---|
| Overview | Start Here · Design Pillars · The Round Loop |
| The Cycle | Power & Outages · Dark Phase · Light Phase |
| Systems | The Kill · Downed & Rescue · Evidence & Testimony · Identity & Light |
| Resolution | Voting & Win Conditions |
| Roles | Role Framework |
| Reference | Versus MAFIA · Open Questions |

`All` renders every pane at once for printing or full-text search.

## Sources

Competitor facts are cited Wikipedia-style to the Roblox MAFIA Wiki and the MAFIA place page. The full
research dossier — 84 claims that survived adversarial verification out of 99, plus an explicit list of
what could not be established — lives at `notes/mafia-competitive-briefing.md`.

Everything about Outage itself is original design and carries no citation.

## Publishing

Pages serves this repo root on the `main` branch. `index.html` is committed build output — rerun `node build.js` and commit it after editing any fragment. The site is fully
self-contained — no build step runs on GitHub, no external assets, no network requests at view time.
