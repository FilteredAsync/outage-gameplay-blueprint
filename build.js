// Build: inline fragment files into template.html -> index.html
// Markers: <!-- @include path/name --> pulls fragments/path/name.html
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const template = fs.readFileSync(path.join(ROOT, "template.html"), "utf8");

const out = template.replace(/<!--\s*@include\s+([\w\/-]+)\s*-->/g, (m, name) => {
  const file = path.join(ROOT, "fragments", name + ".html");
  if (!fs.existsSync(file)) {
    console.warn("MISSING FRAGMENT:", name);
    return `<div class="missing-fragment">[missing: ${name}]</div>`;
  }
  return fs.readFileSync(file, "utf8");
});

fs.writeFileSync(path.join(ROOT, "index.html"), out);
const kb = (Buffer.byteLength(out) / 1024).toFixed(1);
console.log(`built index.html (${kb} KB)`);
