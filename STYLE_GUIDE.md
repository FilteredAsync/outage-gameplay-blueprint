# Fragment Authoring Contract — Outage Gameplay Blueprint

You are writing ONE HTML fragment for a single-page documentation site with tabs. Your fragment is
injected into `<div data-pane="TAB/SUB">…</div>`. Write ONLY the inner HTML — no doctype/html/head/body,
no `<script>`, no `<style>`, no images. The page provides all CSS and behaviour.

**This is a design specification for an unbuilt game, not a research report.** You are writing the
design document itself, in its own confident voice. Read `DESIGN_BRIEF.md` first; it is canon.

## Page header — start every fragment with one

```html
<p class="eyebrow">THE CYCLE · POWER AND OUTAGES</p>
<h1>Power &amp; outages</h1>
<p class="kicker">One-sentence editorial summary of what this page specifies and why it matters.</p>
```

The eyebrow is `TAB NAME · short context phrase` (uppercase). The kicker is one italic sentence.

## Allowed elements & classes

- Section headings: `<h2 id="XX-slug">Title</h2>` (the page auto-prefixes "N ·" numbers per page).
  `<h3>`, `<h4>` for sub-structure (ids recommended on h3).
- Prose: `<p>`, `<ul>/<ol>/<li>`, `<strong>`, `<em>`, `<table>` (with a `<th>` header row; tables are
  auto-wrapped in a scrollable card — write plain tables), `<dl class="gloss">` for term lists.
- Optional furniture: `<ul class="toc">` two-column mini table of contents of your own h2 anchors, right
  after the kicker; `<p class="meta">…</p>` mono metadata line; `<div class="legend"><div>…</div><div>…</div></div>`
  legend cards (Start Here only).
- Callouts: `<div class="note"><span class="t">Note</span><p>…</p></div>`; variants `warn` (renders as
  "Watch out") and `tip` ("Tip"). Use `warn` for genuinely open/undecided design questions.
- Collapsibles: `<details><summary>…</summary>…</details>` for long digressions or big tables.
- Inline code for identifiers and tunables: `<code>bleedOut</code>, <code>90s</code>`.
- Block signatures for named tunables: `<span class="sig">bleedOutSeconds: number — tuned against medic traversal time</span>`.
- Code blocks: `<pre class="code"><code>…</code></pre>`, auto-highlighted as Luau, **HTML-escape the
  content** (`&` → `&amp;`, `<` → `&lt;`, `>` → `&gt;`). Use these sparingly — this is a design document,
  not an implementation guide. Pseudocode for a resolution order or a state machine is welcome; full
  system implementations are not.

## Citations — narrow scope

Most of this document is original design and carries **no citations**. Cite only:

- Factual claims about the competitor MAFIA (its timings, rules, roles, platform record)
- Only from the four sources listed in `DESIGN_BRIEF.md` §12

Format, Wikipedia-style, marker placed AFTER punctuation:

```html
…their night phase is cut to fifteen seconds the moment the Mafia attacks.<sup class="ref"><a href="#XX-note-1">[1]</a></sup>
```

End such a fragment with:

```html
<h2 id="XX-references">References</h2>
<ol class="references">
  <li id="XX-note-1"><a class="ext" href="https://wiki.toplinestudios.gg/wiki/Night_Phase">"Night Phase"</a>. Roblox MAFIA Wiki. Retrieved August 2026.</li>
</ol>
```

Rules: `li` ids MUST be `XX-note-N` where XX is your fragment prefix; number in order of first citation;
every reference cited at least once and every marker resolving to an entry (the validator enforces both).
**If your fragment makes no competitor claims, omit the References section entirely** — that is normal
and expected for most pages.

The flashlight/nameplate behaviour is first-hand playtest observation, **not** citable. Attribute it
in-text ("observed in play") with no footnote.

## Links

Cross-reference other pages: `<a class="x" data-go="systems/downed" href="#systems/downed">the bleed-out race</a>`.

Valid pane paths — use ONLY these:
`overview/{start,pillars,loop}`, `cycle/{power,dark,light}`,
`systems/{kill,downed,evidence,identity}`, `resolution/{voting}`,
`roles/{framework}`, `reference/{comparison,open}`.

Deep link to an anchor: `data-go="systems/kill//kl-escalation" href="#systems/kill//kl-escalation"` — only
to anchors in the registry in your task prompt, or h2 ids you define yourself.

## Anchors

Prefix ALL ids with your fragment's 2-letter code (given in your task prompt) for global uniqueness, e.g.
`systems/kill` uses `kl-`: `<h2 id="kl-escalation">`. References use `XX-note-N`; the heading is `XX-references`.

## Voice & content rules

- Write like a lead designer's specification crossed with a good Wikipedia article: precise, direct,
  confident about settled decisions, explicit about open ones. Explain **why** a mechanic exists and what
  failure mode it prevents — the reasoning is the most valuable part of this document.
- Flowing prose paragraphs. The body face is serif; do not write bullet-fragment walls. Bullets and
  tables only where enumeration genuinely beats prose.
- Give concrete numbers where the brief has them. Where a number is a starting point rather than a
  decision, say so plainly ("a starting point of roughly X, to be tuned against Y").
- **Never contradict `DESIGN_BRIEF.md`.** If you need a mechanic it does not cover, either derive it
  obviously from the thesis and flag it as a proposal, or raise it in a `warn` callout as an open question.
- Do not invent a definitive named role roster. The roster is being rebuilt; only the framework is settled.
- Do not describe Outage's systems as though they are already implemented. This is a design to be built.
  Present tense for the design ("the killer carries a knife"), not for the software.
- Never write "the brief says" or "as discussed" — you are writing the document itself.
- 900–1,600 words of prose per fragment unless your task prompt says otherwise. Depth over breadth,
  no filler, no marketing voice.
