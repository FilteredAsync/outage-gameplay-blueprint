// Validator for fragment files: citations, anchors, cross-links, code escaping.
// Usage: node check.js            -> report + exit 1 on errors
//        node check.js --json     -> machine-readable report
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const FRAG = path.join(ROOT, "fragments");

const PANES = [
  "overview/start", "overview/pillars", "overview/loop",
  "cycle/power", "cycle/dark", "cycle/seeing", "cycle/light",
  "systems/kill", "systems/downed", "systems/evidence", "systems/identity",
  "resolution/voting",
  "roles/framework",
  "reference/comparison", "reference/open",
];

const errors = [];
const warnings = [];
const err = (f, msg) => errors.push(`[${f}] ${msg}`);
const warn = (f, msg) => warnings.push(`[${f}] ${msg}`);

const frags = {}; // pane -> html
for (const pane of PANES) {
  const file = path.join(FRAG, pane + ".html");
  if (!fs.existsSync(file)) { err(pane, "fragment file missing"); continue; }
  frags[pane] = fs.readFileSync(file, "utf8");
}
if (fs.existsSync(path.join(FRAG, "footer.html"))) {
  frags["footer"] = fs.readFileSync(path.join(FRAG, "footer.html"), "utf8");
} else {
  warn("footer", "fragments/footer.html missing");
}

// ---- collect all ids per pane and globally ----
const idsByPane = {};
const idOwner = {};
for (const [pane, html] of Object.entries(frags)) {
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  idsByPane[pane] = new Set(ids);
  for (const id of ids) {
    if (idOwner[id]) err(pane, `duplicate id "${id}" (also in ${idOwner[id]})`);
    else idOwner[id] = pane;
  }
}

for (const [pane, html] of Object.entries(frags)) {
  if (pane === "footer") continue;

  // forbidden content
  if (/<script\b/i.test(html)) err(pane, "contains <script>");
  if (/<style\b/i.test(html)) err(pane, "contains <style>");
  if (/<img\b/i.test(html)) err(pane, "contains <img>");

  // unescaped angle brackets inside code blocks (runtime highlighter needs plain text)
  for (const m of html.matchAll(/<pre class="code"><code>([\s\S]*?)<\/code><\/pre>/g)) {
    if (/<[a-zA-Z\/!]/.test(m[1])) err(pane, "code block contains raw '<' — HTML-escape all code");
  }

  // citations: every sup.ref -> local reference li; every reference li cited
  const cited = new Set();
  for (const m of html.matchAll(/<sup class="ref"><a href="#([^"]+)">\[(\d+)\]<\/a><\/sup>/g)) {
    cited.add(m[1]);
    if (!idsByPane[pane].has(m[1])) err(pane, `citation target "#${m[1]}" not found in this fragment`);
  }
  // malformed sup.ref (catch variants that won't get backlinks/popups)
  for (const m of html.matchAll(/<sup class="ref">(?!<a href="#[^"]+">\[\d+\]<\/a><\/sup>)/g)) {
    warn(pane, `possibly malformed citation near: ${html.slice(m.index, m.index + 80).replace(/\s+/g, " ")}`);
  }
  const refListMatch = html.match(/<ol class="references">([\s\S]*?)<\/ol>/);
  if (!refListMatch) {
    // References are optional: most pages are original design with no competitor claims.
    // Only an error if the fragment cites something it then fails to define.
    if (cited.size > 0) err(pane, "has inline citations but no <ol class=\"references\"> section");
  } else {
    const refIds = [...refListMatch[1].matchAll(/<li id="([^"]+)"/g)].map(m => m[1]);
    if (refIds.length === 0) err(pane, "references list is empty");
    for (const rid of refIds) {
      if (!cited.has(rid)) warn(pane, `reference "${rid}" is never cited inline`);
    }
    // numbering sanity: li order should be XX-note-1..N
    refIds.forEach((rid, i) => {
      const n = rid.match(/-note-(\d+)$/);
      if (!n) err(pane, `reference id "${rid}" doesn't match XX-note-N`);
      else if (parseInt(n[1], 10) !== i + 1) warn(pane, `reference "${rid}" out of order (position ${i + 1})`);
    });
    // visible [N] should match target -note-N
    for (const m of html.matchAll(/<sup class="ref"><a href="#[^"]*-note-(\d+)">\[(\d+)\]<\/a><\/sup>/g)) {
      if (m[1] !== m[2]) err(pane, `citation label [${m[2]}] points at note ${m[1]}`);
    }
    // references must carry URLs
    if (!/href="https?:\/\//.test(refListMatch[1])) err(pane, "references contain no external URLs");
  }

  // cross links
  for (const m of html.matchAll(/data-go="([^"]+)"/g)) {
    const [pathPart, anchor] = m[1].split("//");
    if (!PANES.includes(pathPart)) { err(pane, `data-go to unknown pane "${pathPart}"`); continue; }
    if (anchor && !(idsByPane[pathPart] && idsByPane[pathPart].has(anchor)))
      err(pane, `data-go anchor "${anchor}" not found in ${pathPart}`);
  }

  // h2 present
  if (!/<h2\b/.test(html)) err(pane, "no <h2> sections");
}

const report = { errors, warnings, panes: Object.keys(frags).length };
if (process.argv.includes("--json")) {
  console.log(JSON.stringify(report, null, 2));
} else {
  for (const e of errors) console.error("ERROR  ", e);
  for (const w of warnings) console.warn("warn   ", w);
  console.log(`\n${Object.keys(frags).length} fragments checked — ${errors.length} errors, ${warnings.length} warnings`);
}
process.exit(errors.length ? 1 : 0);
