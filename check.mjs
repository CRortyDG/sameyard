// Run: node check.mjs   Checks the joke file for mistakes.
import fs from "node:fs";
import vm from "node:vm";
const box = { window: {} };
vm.createContext(box);
for (const f of ["phrases.js", "translate.js"]) vm.runInContext(fs.readFileSync(new URL("public/" + f, import.meta.url), "utf8"), box);
const { all, translate } = box.window.Translator;
const bad = [];
const ids = new Set();
for (const p of all) {
  if (!/^[a-z0-9-]+$/.test(p.id || "")) bad.push(`bad id: ${p.id}`);
  if (ids.has(p.id)) bad.push(`id used twice: ${p.id}`);
  ids.add(p.id);
  for (const k of ["lib", "con", "both"]) {
    if (!p[k]) bad.push(`${p.id}: missing ${k}`);
    else if (p[k].length > 110) bad.push(`${p.id}: ${k} is too long for the sign (${p[k].length})`);
  }
  for (const d of ["lib", "con"]) {
    const r = translate(p[d], d);
    if (r.pair?.id !== p.id) bad.push(`${p.id}: ${d} line does not translate to its own partner`);
  }
}
if (bad.length) { console.error(bad.join("\n")); process.exit(1); }
console.log(`${all.length} pairs, all good both ways.`);
if (process.argv[2]) for (const s of process.argv.slice(2)) for (const d of ["lib", "con"]) { const r = translate(s, d); console.log(`[${d}] ${s} -> (${r.kind}) ${r.text}`); }
