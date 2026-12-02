// Refreshes src/lib/pageLastmod.json from Git so hosting builds without history keep page-specific <lastmod>.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
const src = readFileSync("src/lib/publicRoutes.ts", "utf8");
const out = {};
for (const [, file] of src.matchAll(/source: "([^"]+)"/g)) {
  const d = execFileSync("git", ["log", "-1", "--format=%cs", "--", file], { encoding: "utf8" }).trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(d)) out[file] = d;
}
writeFileSync("src/lib/pageLastmod.json", JSON.stringify(out, null, 2) + "\n");
console.log(Object.keys(out).length, "dates");
