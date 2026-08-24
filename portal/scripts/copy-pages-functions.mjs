import { cpSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const portalRoot = path.join(scriptDir, "..");
const functionsDir = path.join(portalRoot, "functions");
const dest = path.join(portalRoot, "dist", "functions");

if (!existsSync(functionsDir)) {
  console.warn("copy-pages-functions: no functions/ directory, skipping");
  process.exit(0);
}

cpSync(functionsDir, dest, { recursive: true });
console.log("copy-pages-functions: copied functions → dist/functions");
