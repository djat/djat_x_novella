import { readFileSync } from "node:fs";
import path from "node:path";
import { BUNDLE_ROOT } from "./paths";
import { corpusPath } from "./bundle-labels";

export type PathwayTemplate = {
  id: string;
  description: string;
  corpusHref: string;
};

export type PathwayPackage = {
  id: string;
  title: string;
  narrative: string;
  indexRel: string;
  indexYaml: string;
  templates: PathwayTemplate[];
  relatedLinks?: { href: string; label: string }[];
};

function readBundleFile(rel: string): string {
  return readFileSync(path.join(BUNDLE_ROOT, rel), "utf-8");
}

/** Pull `description: |` block or single-line description from a pathway YAML file. */
export function parsePathwayDescription(yaml: string): string {
  const block = yaml.match(/^\s*description:\s*\|\s*\n((?:[ \t]+.+\n?)+)/m);
  if (block) {
    const lines = block[1]!.split("\n");
    const indent = Math.min(
      ...lines
        .filter((l) => l.trim())
        .map((l) => l.match(/^([ \t]+)/)?.[1]?.length ?? 0),
    );
    return lines
      .map((l) => (l.length >= indent ? l.slice(indent) : l))
      .join("\n")
      .trim();
  }
  const inline = yaml.match(/^\s*description:\s*(.+)$/m);
  return inline?.[1]?.trim() ?? "";
}

function templateIdToFilename(templateId: string): string {
  return `${templateId.replace("@v", ".v")}.yaml`;
}

function loadTemplatesFromIndex(
  packageDir: string,
  templateIds: string[],
): PathwayTemplate[] {
  return templateIds.map((id) => {
    const rel = `${packageDir}/pathways/${templateIdToFilename(id)}`;
    const yaml = readBundleFile(rel);
    return {
      id,
      description: parsePathwayDescription(yaml),
      corpusHref: corpusPath(rel),
    };
  });
}

export function loadPathwaysCatalog(): {
  packages: PathwayPackage[];
  patternYaml: string;
  patternDescription: string;
  pathwayRunsYaml: string;
} {
  const mediabunnyIndex = readBundleFile("mediabunny-pathways/pathways-index.yaml");
  const artcraftIndex = readBundleFile("artcraft-pathways/pathways-index.yaml");
  const novellaAppIndex = readBundleFile("novella-applications/pathways-index.yaml");
  const ideCoreIndex = readBundleFile("ide-core-pathways/pathways-index.yaml");
  const ecosystemIndex = readBundleFile("ecosystem-pathways/pathways-index.yaml");
  const collabIndex = readBundleFile("collaboration-pathways/pathways-index.yaml");
  const patternRel = "collaboration-pathways/patterns/Pattern.MediaBundle.OTIOCompleteness.yaml";
  const patternYaml = readBundleFile(patternRel);
  const pathwayRunsYaml = readBundleFile("pathway-runs/index.yaml");

  const artcraftIds = [
    "Ecosystem.Generation.ModelRoutingContract@v1",
    "Partnership.ArtCraft.AttestedBoundary@v1",
    "Experience.Partnership.ArtCraftOpenInvitation@v1",
  ];

  const mediabunnyIds = [
    "Ecosystem.Media.SegmentUrlContract@v1",
    "Partnership.Mediabunny.AttestedBoundary@v1",
    "Experience.Partnership.MediabunnyOpenInvitation@v1",
  ];

  const ecosystemIds = [
    "Ecosystem.Media.Bundle.ExtendCollaboration@v1",
    "Ecosystem.Media.Timeline.AnchorAllPathways@v1",
    "Ecosystem.Media.Substrate.Declare@v1",
    "Ecosystem.Peering.CrossBundleLink@v1",
    "Ecosystem.IDE.TrackVendorSnapshot@v1",
  ];

  const novellaAppIds = [
    "Experience.Novella.StudioApplicationPlaybook@v1",
    "Experience.Ella.ApplicationPlaybook@v1",
    "Ecosystem.Application.PackagePlaybooks@v1",
  ];

  const packages: PathwayPackage[] = [
    {
      id: "collaboration-pathways-media-extension",
      title: "Collaboration pathways (media extension)",
      narrative:
        "Technique canon and OTIO completeness pattern for this bundle. It does not replace the parent bundle’s full collaboration-pathways tree; it extends sealing rules so every claimed Pathways asset appears on the project OTIO anchor before the Media Bundle is attested.",
      indexRel: "collaboration-pathways/pathways-index.yaml",
      indexYaml: collabIndex,
      templates: [],
      relatedLinks: [
        {
          href: corpusPath("collaboration-pathways/canon/MEDIA_BUNDLE_TECHNIQUE.md"),
          label: "Media Bundle technique canon",
        },
        { href: corpusPath(patternRel), label: "OTIO completeness pattern (YAML)" },
        {
          href: corpusPath("collaboration-pathways/test/HYPOTHESES.md"),
          label: "H-MEDIA / H-TPEER hypotheses",
        },
      ],
    },
    {
      id: "ecosystem-pathways",
      title: "Ecosystem pathways",
      narrative:
        "Cross-cutting templates for declaring a Media Bundle on top of the Novella collaboration snapshot, anchoring all pathway inventory on OpenTimelineIO (OTIO), naming editorial substrate for peering overlays, and signing the cross-bundle anchor that pins Novella, this portal bundle, and Pathways Trusted Peering (PTP) protocol genesis in djat_x_ptp.",
      indexRel: "ecosystem-pathways/pathways-index.yaml",
      indexYaml: ecosystemIndex,
      templates: loadTemplatesFromIndex("ecosystem-pathways", ecosystemIds),
      relatedLinks: [
        {
          href: corpusPath("interop/cross-bundle-anchor.yaml"),
          label: "Signed cross-bundle anchor",
        },
        { href: "/interop", label: "Peering interop guide (portal)" },
        { href: corpusPath("timeline/otio/project.otio"), label: "Project OTIO anchor" },
      ],
    },
    {
      id: "novella-applications",
      title: "Novella Studio + Ella Application Playbooks",
      narrative:
        "Packages Novella Studio (browser NLE + time-machine) and Ella (in-product agent orchestration) as Application Bundle artifacts, co-installed with vendored IDE core pathways for longitudinal tracking.",
      indexRel: "novella-applications/pathways-index.yaml",
      indexYaml: novellaAppIndex,
      templates: loadTemplatesFromIndex("novella-applications", novellaAppIds),
      relatedLinks: [
        {
          href: corpusPath("novella-applications/APPLICATION_PLAYBOOK_NOVELLA_STUDIO.md"),
          label: "Novella Studio Application Playbook",
        },
        {
          href: corpusPath("novella-applications/APPLICATION_PLAYBOOK_ELLA.md"),
          label: "Ella Application Playbook",
        },
        { href: "/experiments", label: "H-NOV-APP-* / H-IDE-LONGITUDINAL experiments" },
      ],
    },
    {
      id: "ide-core-pathways",
      title: "IDE core pathways (vendored)",
      narrative:
        "Pinned copy from legal-services-crew: application bundle install/verify, outside-in multi-agent anti-slop pipeline, Bros marketing longitudinal reports, and ZTP synthesis boundaries. See upstream-manifest.json and longitudinal-registry.json for SHA-256 tracking.",
      indexRel: "ide-core-pathways/pathways-index.yaml",
      indexYaml: ideCoreIndex,
      templates: [],
      relatedLinks: [
        { href: corpusPath("ide-core-pathways/README.md"), label: "Vendor README + verify command" },
        {
          href: corpusPath("ide-core-pathways/upstream-manifest.json"),
          label: "Upstream manifest (JSON)",
        },
        {
          href: corpusPath("ide-core-pathways/longitudinal-registry.json"),
          label: "Longitudinal registry (JSON)",
        },
      ],
    },
    {
      id: "artcraft-pathways",
      title: "ArtCraft partnership pathways",
      narrative:
        "Partner-domain templates for a sovereign ArtCraft invitation: generation routing contract, attested boundary between open desktop AI video/images and Novella’s time-machine + Render ports, and an experience journey that assembles the invitation without merging product repos.",
      indexRel: "artcraft-pathways/pathways-index.yaml",
      indexYaml: artcraftIndex,
      templates: loadTemplatesFromIndex("artcraft-pathways", artcraftIds),
      relatedLinks: [
        { href: "/partners/artcraft", label: "Invitation + boundary spec (portal)" },
        {
          href: corpusPath("executive-summaries/OPEN_MEDIA_ECOSYSTEM_STRATEGY.md"),
          label: "Strategy (open-standard Pathways + training substrate)",
        },
      ],
    },
    {
      id: "mediabunny-pathways",
      title: "Mediabunny partnership pathways",
      narrative:
        "Partner-domain templates for a sovereign Mediabunny invitation: attested MPL boundary, segment URL contract aligned with Novella’s MediaResolver, and an experience journey that assembles the invitation bundle without merging product repos.",
      indexRel: "mediabunny-pathways/pathways-index.yaml",
      indexYaml: mediabunnyIndex,
      templates: loadTemplatesFromIndex("mediabunny-pathways", mediabunnyIds),
      relatedLinks: [
        { href: "/partners/mediabunny", label: "Invitation + boundary spec (portal)" },
        {
          href: corpusPath("developers/media-resolver-contract.md"),
          label: "MediaResolver contract",
        },
      ],
    },
  ];

  return {
    packages,
    patternYaml,
    patternDescription: parsePathwayDescription(patternYaml),
    pathwayRunsYaml,
  };
}
