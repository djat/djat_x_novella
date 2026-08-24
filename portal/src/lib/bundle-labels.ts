/** User-facing names for collaboration snapshots (see `lineage.yaml` for signing metadata). */

export const NOVELLA_BUNDLE_DIR = "20260603-120000";
export const ECOSYSTEM_BUNDLE_DIR = "20260803-ecosystem-portal";

export const NOVELLA_CHANNEL = "djat-novella-20260603";
export const ECOSYSTEM_CHANNEL = "djat-novella-ecosystem-20260803";

export const NOVELLA_BUNDLE_LABEL = "Novella collaboration bundle";
export const ECOSYSTEM_BUNDLE_LABEL = "Open Media ecosystem portal bundle";

export function corpusPath(relToEcosystemBundle: string): string {
  const encoded = relToEcosystemBundle
    .split("/")
    .filter(Boolean)
    .map((seg) => encodeURIComponent(seg))
    .join("/");
  return `/corpus/${ECOSYSTEM_BUNDLE_DIR}/${encoded}`;
}

export function parentCorpusPath(relToNovellaBundle: string): string {
  const encoded = relToNovellaBundle
    .split("/")
    .filter(Boolean)
    .map((seg) => encodeURIComponent(seg))
    .join("/");
  return `/corpus/${NOVELLA_BUNDLE_DIR}/${encoded}`;
}
