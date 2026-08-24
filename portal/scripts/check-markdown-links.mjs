#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const collab = path.join(root, "collaboration");
const inst9 = path.join(collab, "20260803-ecosystem-portal");
const linkRe = /\]\(([^)]+)\)/g;
const broken = [];

function walk(dir, relDir = "") {
  for (const name of fs.readdirSync(dir)) {
    const rel = relDir ? `${relDir}/${name}` : name;
    const abs = path.join(dir, name);
    if (fs.statSync(abs).isDirectory()) {
      walk(abs, rel);
      continue;
    }
    if (!name.endsWith(".md")) continue;
    const text = fs.readFileSync(abs, "utf8");
    let m;
    while ((m = linkRe.exec(text))) {
      const href = m[1].split(/\s/)[0];
      if (/^(https?:\/\/|mailto:|#|\/$)/.test(href)) continue;
      const target = path.resolve(path.dirname(abs), href);
      const outside = path.relative(collab, target).startsWith("..");
      if (outside) {
        if (/^\.\.\/\.\.\/portal(\/|README\.md)?$/.test(href) || href === "../../README.md") continue;
        broken.push(`${rel}: ${href} (outside collaboration)`);
        continue;
      }
      if (!fs.existsSync(target)) broken.push(`${rel}: ${href} (missing)`);
    }
  }
}

walk(inst9);
if (broken.length) {
  console.error("Broken markdown links in instance 9:\n" + broken.join("\n"));
  process.exit(1);
}
console.log("check:links OK");
