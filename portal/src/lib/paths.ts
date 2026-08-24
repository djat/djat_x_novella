import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

export const BUNDLE_REL = "collaboration/20260803-ecosystem-portal";

export function findRepoRootFromModule(): string {
  let dir = path.dirname(fileURLToPath(import.meta.url));
  for (let i = 0; i < 10; i++) {
    if (existsSync(path.join(dir, BUNDLE_REL))) return dir;
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  throw new Error(`Could not find ${BUNDLE_REL}`);
}

export const repoRoot = findRepoRootFromModule();
export const BUNDLE_ROOT = path.join(repoRoot, BUNDLE_REL);
