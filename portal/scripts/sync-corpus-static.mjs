#!/usr/bin/env node
/** Copy collaboration PDFs into portal/public for static download links. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const collab = path.join(root, "collaboration");
const outRoot = path.join(root, "portal/public/corpus-static");

function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    const abs = path.join(dir, name);
    if (fs.statSync(abs).isDirectory()) {
      if (name === "attestations" || name === ".git") continue;
      walk(abs);
    } else if (name.endsWith(".pdf")) {
      const rel = path.relative(collab, abs);
      const dest = path.join(outRoot, rel);
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.copyFileSync(abs, dest);
      console.log("corpus-static:", rel);
    }
  }
}

fs.rmSync(outRoot, { recursive: true, force: true });
if (fs.existsSync(collab)) walk(collab);
