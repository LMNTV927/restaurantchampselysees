// Dev-server plugin: whenever a public page file or its metadata entry changes,
// stamp today's Paris date in src/lib/pageLastmod.json (committed, read by the sitemap).
import type { Plugin } from "vite";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { PUBLIC_PAGES } from "../src/lib/publicRoutes";

const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris" }).format(new Date());

function metadataBlocks(text: string): Map<string, string> {
  const blocks = new Map<string, string>();
  for (const m of text.matchAll(/\n  "(\/[^"]*)": \{([\s\S]*?)\n  \}/g)) blocks.set(m[1], m[2]);
  return blocks;
}

export function lastmodPlugin(root: string): Plugin {
  const jsonPath = path.join(root, "src/lib/pageLastmod.json");
  const metaPath = path.join(root, "src/lib/seoMetadata.ts");
  const bySource = new Map(PUBLIC_PAGES.map((p) => [path.join(root, p.source), p.source]));
  const sourceByPath = new Map(PUBLIC_PAGES.map((p) => [p.path, p.source]));
  const contents = new Map<string, string>();
  const read = (f: string) => { try { return readFileSync(f, "utf8"); } catch { return ""; } };
  for (const f of [...bySource.keys(), metaPath]) contents.set(f, read(f));

  const stamp = (sources: string[]) => {
    if (!sources.length) return;
    const data = JSON.parse(read(jsonPath) || "{}");
    const d = today();
    let changed = false;
    for (const s of sources) if (data[s] !== d) { data[s] = d; changed = true; }
    if (changed) writeFileSync(jsonPath, JSON.stringify(data, null, 2) + "\n");
  };

  return {
    name: "page-lastmod",
    apply: "serve",
    configureServer(server) {
      server.watcher.on("change", (file) => {
        const abs = path.resolve(file);
        if (!contents.has(abs)) return;
        const before = contents.get(abs)!;
        const after = read(abs);
        if (after === before) return;
        contents.set(abs, after);
        if (abs === metaPath) {
          const a = metadataBlocks(before), b = metadataBlocks(after);
          stamp([...b].filter(([k, v]) => a.get(k) !== v && sourceByPath.has(k)).map(([k]) => sourceByPath.get(k)!));
        } else {
          stamp([bySource.get(abs)!]);
        }
      });
    },
  };
}
