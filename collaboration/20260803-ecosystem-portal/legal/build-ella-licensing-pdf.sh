#!/usr/bin/env bash
# Regenerate ELLA_LICENSING_ECOSYSTEM_ANALYSIS.pdf from markdown.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
cd "$ROOT"

pandoc ELLA_LICENSING_ECOSYSTEM_ANALYSIS.md \
  -o ELLA_LICENSING_ECOSYSTEM_ANALYSIS.pdf \
  --pdf-engine=xelatex \
  --include-in-header=pandoc-pdf-header.tex \
  -V geometry:"margin=1in" \
  -V fontsize=11pt \
  -V documentclass=report \
  -V papersize=letter \
  --toc \
  --toc-depth=2

echo "Wrote $ROOT/ELLA_LICENSING_ECOSYSTEM_ANALYSIS.pdf"
