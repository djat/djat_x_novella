/**
 * add_witness.js - append TSA witness revision to each Pathways AquaTree (v3.2).
 */
const aqua = require("aqua-js-sdk");
const fs = require("node:fs");
const path = require("node:path");

const Aquafier = aqua.default || aqua.Aquafier;
const isErr = aqua.isErr;

const REPO = process.cwd();
const SNAP = process.env.BUNDLE_SNAP || "collaboration/20260603-120000";
const DIRS = [
  `${SNAP}/collaboration-pathways/pathways`,
  `${SNAP}/collaboration-pathways/patterns`,
  `${SNAP}/collaboration-pathways/terms`,
  `${SNAP}/novella-pathways/pathways`,
  `${SNAP}/mediabunny-pathways/pathways`,
];

function targets() {
  const out = [];
  for (const d of DIRS) {
    const abs = path.join(REPO, d);
    if (!fs.existsSync(abs)) continue;
    for (const f of fs.readdirSync(abs).sort()) {
      if (f.endsWith(".yaml") && !f.endsWith(".aqua.json")) out.push(path.join(d, f));
    }
  }
  return out;
}

(async () => {
  const aquafier = new Aquafier();
  const rows = [];
  let signer = null;

  for (const rel of targets()) {
    const abs = path.join(REPO, rel);
    const treePath = abs + ".aqua.json";
    const treeRel = rel + ".aqua.json";
    if (!fs.existsSync(treePath)) {
      console.error("missing tree (sign first):", treeRel);
      process.exit(1);
    }

    let tree = JSON.parse(fs.readFileSync(treePath, "utf-8"));
    const fileObject = {
      fileName: path.basename(rel),
      fileContent: fs.readFileSync(abs, "utf-8"),
      path: path.basename(rel),
    };

    const alreadyWitnessed = Object.values(tree.revisions).some((r) => r.revision_type === "witness");
    if (!alreadyWitnessed) {
      const w = await aquafier.witnessAquaTree(
        { aquaTree: tree, fileObject, revision: "" },
        "tsa",
        "sepolia",
        "cli",
        {},
        false
      );
      if (isErr(w)) {
        console.error("witness failed:", rel);
        (w.data || []).forEach((e) => console.error(JSON.stringify(e)));
        process.exit(1);
      }
      tree = w.data.aquaTree;
      fs.writeFileSync(treePath, JSON.stringify(tree, null, 2) + "\n");
    }

    const revs = Object.values(tree.revisions);
    const sig = revs.find((r) => r.revision_type === "signature");
    const wit = revs.find((r) => r.revision_type === "witness");
    if (sig && sig.signature_public_key) signer = sig.signature_public_key;
    rows.push({
      artifact: rel,
      tree: treeRel,
      revisions: revs.length,
      genesis: Object.keys(tree.revisions)[0],
      signer: sig && sig.signature_public_key,
      witness_ts: wit && wit.witness_timestamp,
    });
    console.log("witnessed:", treeRel, `(${revs.length} revisions)`);
  }

  const lines = [
    "# AquaTree attestation index - Aqua Protocol v3.2 (aqua-js-sdk)",
    "# genesis + did:key signature + TSA witness (RFC 3161) per artifact.",
    `aqua_protocol_version: "3.2"`,
    `sdk: "aqua-js-sdk@3.2.1-45"`,
    `sign_type: did_key`,
    `witness_type: tsa`,
    `signer_did: "${signer || ""}"`,
    `count: ${rows.length}`,
    "trees:",
  ];
  for (const r of rows) {
    lines.push(`  - artifact: ${r.artifact}`);
    lines.push(`    tree: ${r.tree}`);
    lines.push(`    revisions: ${r.revisions}`);
    lines.push(`    genesis_hash: ${r.genesis}`);
    lines.push(`    signer_did: "${r.signer || ""}"`);
    if (r.witness_ts) lines.push(`    witness_timestamp: "${r.witness_ts}"`);
  }
  fs.writeFileSync(path.join(REPO, `${SNAP}/aqua-trees-index.yaml`), lines.join("\n") + "\n");
  console.log(`witnessed: ${rows.length} tree(s); signer ${signer}`);
})();
