import { existsSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { findRepoRootFromModule } from "./paths";

/** All collaboration snapshots under the repo (instance 8 + 9 cross-refs). */
export function collaborationRoot(): string {
  return path.join(findRepoRootFromModule(), "collaboration");
}

export function corpusUrl(relToCollaboration: string): string {
  const encoded = relToCollaboration
    .split("/")
    .filter(Boolean)
    .map((seg) => encodeURIComponent(seg))
    .join("/");
  return `/corpus/${encoded}`;
}

const PORTAL_SITE_ALIASES: Record<string, string> = {
  "../../portal/": "/",
  "../../portal/README.md": "/",
  "../portal/": "/",
  "../../README.md": "/",
};

const CORPUS_EXTENSIONS = new Set([
  "md",
  "yaml",
  "yml",
  "json",
  "otio",
  "txt",
  "pdf",
]);

function isCorpusFile(abs: string): boolean {
  if (!existsSync(abs) || !statSync(abs).isFile()) return false;
  const ext = path.extname(abs).replace(/^\./, "").toLowerCase();
  return CORPUS_EXTENSIONS.has(ext);
}

function tryResolve(fromAbs: string, href: string): string | null {
  const collab = collaborationRoot();
  const targetAbs = path.resolve(path.dirname(fromAbs), href);
  if (!targetAbs.startsWith(collab + path.sep) && targetAbs !== collab) {
    return null;
  }
  if (!isCorpusFile(targetAbs)) return null;
  const rel = path.relative(collab, targetAbs).split(path.sep).join("/");
  return corpusUrl(rel);
}

/** Resolve a markdown href relative to a file under `collaboration/` (posix). */
export function resolveCorpusHref(
  href: string,
  fromCollabRel: string,
): string | null {
  if (
    !href ||
    href.startsWith("#") ||
    href.startsWith("http:") ||
    href.startsWith("https:") ||
    href.startsWith("mailto:")
  ) {
    return null;
  }

  const portal = PORTAL_SITE_ALIASES[href];
  if (portal) return portal;

  const collab = collaborationRoot();
  const fromAbs = path.join(collab, fromCollabRel);

  const direct = tryResolve(fromAbs, href);
  if (direct) return direct;

  // Common mistake: instance-8 snapshot linked with one too few `../` segments.
  if (href.includes("20260603-120000") && href.startsWith("../")) {
    const extra = tryResolve(fromAbs, `../${href}`);
    if (extra) return extra;
  }

  // Bare filename: resolve beside source file (e.g. MEDIABUNNY_BOUNDARY_SPEC.md).
  if (!href.includes("/") && !href.startsWith(".")) {
    const sameDir = tryResolve(fromAbs, href);
    if (sameDir) return sameDir;
  }

  // Legacy portal paths like /partners/MEDIABUNNY_BOUNDARY_SPEC.md, map by basename search in instance 9.
  const base = path.basename(href);
  if (base === href && base.includes(".")) {
    const found = findInInstance9ByBasename(base);
    if (found) return corpusUrl(found);
  }

  return null;
}

function findInInstance9ByBasename(filename: string): string | null {
  const inst9 = path.join(collaborationRoot(), "20260803-ecosystem-portal");
  const matches: string[] = [];

  function walk(dir: string) {
    for (const name of readdirSync(dir)) {
      const abs = path.join(dir, name);
      if (statSync(abs).isDirectory()) {
        if (name === "attestations" || name === "node_modules") continue;
        walk(abs);
      } else if (name === filename) {
        matches.push(
          path.relative(collaborationRoot(), abs).split(path.sep).join("/"),
        );
      }
    }
  }

  if (existsSync(inst9)) walk(inst9);
  return matches.length === 1 ? matches[0]! : matches[0] ?? null;
}
