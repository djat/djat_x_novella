import { Marked } from "marked";
import { resolveCorpusHref } from "./corpus-resolve";

const PREAMBLE_LABEL =
  /^\*\*(Prepared for|Channel|Parent bundle|Sources|Addressed to|Created|Status|Purpose|type|title|addressed_to):\*\*/i;

/** Drop bundle cover sheet (title, metadata rows, YAML-ish frontmatter, rules) from the document head. */
export function stripBundleDocumentPreamble(source: string): string {
  const lines = source.split("\n");
  let i = 0;
  const zone = 40;
  while (i < lines.length && i < zone) {
    const raw = lines[i]!;
    const t = raw.trim();
    if (t === "" || t === "---") {
      i++;
      continue;
    }
    if (PREAMBLE_LABEL.test(raw) || /^\*\*[^*]+:\*\*/.test(raw)) {
      i++;
      continue;
    }
    if (/^#\s[^#]/.test(t)) {
      i++;
      continue;
    }
    if (/^type:\s|^title:\s|^purpose:\s|^created:\s|^status:\s|^addressed_to:/i.test(t)) {
      i++;
      continue;
    }
    break;
  }
  while (i < lines.length && lines[i]!.trim() === "") i++;
  return lines.slice(i).join("\n");
}

/** Ensure inline links and code do not swallow adjacent prose (Astro/HTML compaction). */
export function padInlineMarkup(html: string): string {
  return html
    .replace(/<\/a>(?=[A-Za-z0-9(])/g, "</a> ")
    .replace(/<\/code>(?=[A-Za-z0-9(])/g, "</code> ");
}

/** Render markdown and rewrite in-repo links to the corpus reader. */
export function renderMarkdown(source: string, fromCollabRel: string): string {
  const marked = new Marked({ gfm: true, breaks: false });

  marked.use({
    renderer: {
      link({ href, title, text }) {
        const raw = href ?? "";
        const corpus = raw ? resolveCorpusHref(raw, fromCollabRel) : null;
        const finalHref = corpus ?? raw;
        const titleAttr = title ? ` title="${title}"` : "";
        const inner = text ?? "";
        const corpusAttr = corpus ? ' data-corpus="1"' : "";
        return `<a href="${finalHref}"${titleAttr}${corpusAttr}>${inner}</a>`;
      },
    },
  });

  const body = stripBundleDocumentPreamble(source);
  const raw = marked.parse(body, { async: false }) as string;
  return padInlineMarkup(raw);
}
