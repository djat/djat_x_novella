import { readFileSync } from "node:fs";
import path from "node:path";
import { BUNDLE_ROOT } from "./paths";
import { renderMarkdown } from "./markdown";

const INSTANCE_DIR = "20260803-ecosystem-portal";

export { BUNDLE_ROOT, BUNDLE_REL, repoRoot } from "./paths";

export type DocKey =
  | "strategy"
  | "license-layering"
  | "polyform"
  | "media-resolver"
  | "otio-bridge"
  | "peering-interop"
  | "media-bundle-technique"
  | "mediabunny-invitation"
  | "mediabunny-boundary"
  | "artcraft-invitation"
  | "artcraft-boundary"
  | "hypotheses"
  | "companion";

const DOC_PATHS: Record<DocKey, string> = {
  strategy: "executive-summaries/OPEN_MEDIA_ECOSYSTEM_STRATEGY.md",
  "license-layering": "legal/license-layering.md",
  polyform: "legal/polyform-decision-guide.md",
  "media-resolver": "developers/media-resolver-contract.md",
  "otio-bridge": "developers/otio-pathway-bridge.md",
  "peering-interop": "developers/open-media-peering-interop.md",
  "media-bundle-technique":
    "collaboration-pathways/canon/MEDIA_BUNDLE_TECHNIQUE.md",
  "mediabunny-invitation": "partners/mediabunny/INVITATION.md",
  "mediabunny-boundary": "partners/mediabunny/MEDIABUNNY_BOUNDARY_SPEC.md",
  "artcraft-invitation": "partners/artcraft/INVITATION.md",
  "artcraft-boundary": "partners/artcraft/ARTCRAFT_BOUNDARY_SPEC.md",
  hypotheses: "collaboration-pathways/test/HYPOTHESES.md",
  companion: "companion-bundle-index.md",
};

export function loadMarkdown(key: DocKey): {
  html: string;
  sourcePath: string;
} {
  const rel = DOC_PATHS[key];
  const sourcePath = path.join(BUNDLE_ROOT, rel);
  const md = readFileSync(sourcePath, "utf-8");
  const html = renderMarkdown(md, `${INSTANCE_DIR}/${rel}`);
  return { html, sourcePath: rel };
}

export const VERIFY_CMD =
  "python3 tools/collaboration-bundle/sign_bundle.py verify collaboration/20260803-ecosystem-portal";

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/strategy", label: "Strategy" },
  { href: "/compare/openreel", label: "OpenReel" },
  { href: "/partners/mediabunny", label: "Mediabunny" },
  { href: "/partners/artcraft", label: "ArtCraft" },
  { href: "/legal", label: "Legal" },
  { href: "/developers", label: "Developers" },
  { href: "/interop", label: "Interop" },
  { href: "/pathways", label: "Pathways" },
  { href: "/experiments", label: "Experiments" },
] as const;
