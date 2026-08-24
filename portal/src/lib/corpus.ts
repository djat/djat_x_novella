import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { renderMarkdown } from "./markdown";
import {
  collaborationRoot,
  corpusUrl,
  resolveCorpusHref,
} from "./corpus-resolve";
import { ECOSYSTEM_BUNDLE_DIR } from "./bundle-labels";

export { collaborationRoot, corpusUrl, resolveCorpusHref } from "./corpus-resolve";

const TEXT_EXT = new Set(["yaml", "yml", "json", "otio", "txt", "md", "pdf"]);

function extname(rel: string): string {
  return path.extname(rel).replace(/^\./, "").toLowerCase();
}

function prettyPrint(content: string, ext: string): string {
  if (ext === "json" || ext === "otio") {
    try {
      return JSON.stringify(JSON.parse(content), null, 2);
    } catch {
      return content;
    }
  }
  return content;
}

export type CorpusAsset =
  | {
      kind: "markdown";
      relPath: string;
      title: string;
      html: string;
      language: "markdown";
    }
  | {
      kind: "code";
      relPath: string;
      title: string;
      text: string;
      language: string;
    }
  | {
      kind: "binary";
      relPath: string;
      title: string;
      language: string;
      note: string;
    };

export function loadCorpusAsset(relPathParam: string): CorpusAsset | null {
  const decoded = relPathParam
    .split("/")
    .map((s) => decodeURIComponent(s))
    .join("/");
  const normalized = path.normalize(decoded).replace(/^(\.\.(\/|\\|$))+/, "");
  if (normalized.includes("..")) return null;

  const collab = collaborationRoot();
  let abs = path.join(collab, normalized);
  if (!abs.startsWith(collab + path.sep) && abs !== collab) return null;

  if (!existsSync(abs) || !statSync(abs).isFile()) {
    const underEcosystem = path.join(collab, ECOSYSTEM_BUNDLE_DIR, normalized);
    if (
      underEcosystem.startsWith(collab + path.sep) &&
      existsSync(underEcosystem) &&
      statSync(underEcosystem).isFile()
    ) {
      abs = underEcosystem;
    } else {
      return null;
    }
  }

  const relPath = path.relative(collab, abs).split(path.sep).join("/");
  const ext = extname(relPath);
  const base = path.basename(relPath);

  if (ext === "pdf") {
    return {
      kind: "binary",
      relPath,
      title: base,
      language: "pdf",
      note: "Open the PDF in a new tab. Verification uses the sealed collaboration bundle, not this viewer.",
    };
  }

  const content = readFileSync(abs, "utf-8");

  if (ext === "md") {
    const html = renderMarkdown(content, relPath);
    return {
      kind: "markdown",
      relPath,
      title: base,
      html,
      language: "markdown",
    };
  }

  if (TEXT_EXT.has(ext) || ext === "") {
    return {
      kind: "code",
      relPath,
      title: base,
      text: prettyPrint(content, ext),
      language: ext || "text",
    };
  }

  return {
    kind: "code",
    relPath,
    title: base,
    text: content,
    language: ext,
  };
}

/** Map legacy site paths (e.g. `/partners/MEDIABUNNY_BOUNDARY_SPEC.md`) to corpus URLs. */
export function resolveLegacyPortalPath(portalPath: string): string | null {
  const cleaned = portalPath.replace(/^\/+/, "");
  if (!cleaned) return null;

  const collab = collaborationRoot();
  const direct = path.join(collab, "20260803-ecosystem-portal", cleaned);
  if (existsSync(direct) && statSync(direct).isFile()) {
    return corpusUrl(
      path.relative(collab, direct).split(path.sep).join("/"),
    );
  }

  const basename = path.basename(cleaned);
  const inst9 = path.join(collab, "20260803-ecosystem-portal");
  const matches: string[] = [];

  function walk(dir: string) {
    for (const name of readdirSync(dir)) {
      const abs = path.join(dir, name);
      if (statSync(abs).isDirectory()) {
        if (name === "attestations") continue;
        walk(abs);
      } else if (name === basename) {
        matches.push(path.relative(collab, abs).split(path.sep).join("/"));
      }
    }
  }

  if (existsSync(inst9)) walk(inst9);
  if (matches.length >= 1) return corpusUrl(matches[0]!);
  return null;
}

const CORPUS_REDIRECT_EXT = [".md", ".yaml", ".yml", ".json", ".otio", ".pdf"];

export function legacyRedirectStaticPaths(
  section: "partners" | "developers" | "legal",
): { params: { slug: string } }[] {
  const slugs = new Set<string>();
  const inst9 = path.join(collaborationRoot(), "20260803-ecosystem-portal");
  const sectionRoot = path.join(inst9, section);
  if (!existsSync(sectionRoot)) return [];

  function walk(dir: string, relPrefix: string) {
    for (const name of readdirSync(dir)) {
      const abs = path.join(dir, name);
      if (statSync(abs).isDirectory()) {
        walk(abs, relPrefix ? `${relPrefix}/${name}` : name);
      } else {
        const ext = path.extname(name).toLowerCase();
        if (!CORPUS_REDIRECT_EXT.includes(ext)) continue;
        const rel = relPrefix ? `${relPrefix}/${name}` : name;
        slugs.add(rel);
        slugs.add(name);
      }
    }
  }

  walk(sectionRoot, "");
  return [...slugs].map((slug) => ({ params: { slug } }));
}
