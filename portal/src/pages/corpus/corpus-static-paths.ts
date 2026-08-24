import { readdirSync, statSync } from "node:fs";
import path from "node:path";
import { collaborationRoot } from "../../lib/corpus";

const SKIP_DIRS = new Set(["node_modules", ".git", "dist", "attestations"]);
const CORPUS_EXT = new Set(["md", "yaml", "yml", "json", "otio", "txt"]);

function listCorpusFiles(dir: string, root: string, out: string[]): void {
  for (const name of readdirSync(dir)) {
    if (SKIP_DIRS.has(name)) continue;
    const abs = path.join(dir, name);
    const st = statSync(abs);
    if (st.isDirectory()) {
      listCorpusFiles(abs, root, out);
      continue;
    }
    const ext = path.extname(name).replace(/^\./, "").toLowerCase();
    if (!CORPUS_EXT.has(ext)) continue;
    out.push(path.relative(root, abs).split(path.sep).join("/"));
  }
}

export function getStaticPaths() {
  const root = collaborationRoot();
  const files: string[] = [];
  listCorpusFiles(root, root, files);
  const params = files.map((rel) => ({
    params: { path: rel },
  }));

  const ecosystemPrefix = "20260803-ecosystem-portal/";
  for (const rel of files) {
    if (!rel.startsWith(ecosystemPrefix)) continue;
    const short = rel.slice(ecosystemPrefix.length);
    if (!short) continue;
    params.push({ params: { path: short } });
  }

  return params;
}
