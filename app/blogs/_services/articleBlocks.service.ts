import type { ListStyle, HeadingLevel, ArticleBlock, BlockV1 } from "@/app/blogs/_types/articleBlock.types";
/**
 * Article content as ordered blocks, stored in BlogPost.body (string[]).
 * Each array entry is a single-line JSON object (v1) or legacy plain text (treated as a paragraph).
 */

/** How the list is presented on the public post. */

const LIST_STYLES: readonly ListStyle[] = ["default", "disc", "number", "numerical"];

function parseListStyle(x: unknown): ListStyle {
  if (typeof x === "string" && (LIST_STYLES as readonly string[]).includes(x)) {
    return x as ListStyle;
  }
  return "default";
}

function parseHeadingLevel(x: unknown): HeadingLevel {
  if (x === 1 || x === 2 || x === 3 || x === 4 || x === 5 || x === 6) return x;
  return 1;
}

export function parseBlockString(s: string): ArticleBlock {
  const t = s.trim();
  if (t.startsWith("{")) {
    try {
      const j = JSON.parse(t) as BlockV1 & { v?: number };
      if (j.v === 1) {
        if (j.type === "h" && typeof j.t === "string") {
          return { type: "heading", text: j.t, level: parseHeadingLevel((j as { lvl?: unknown }).lvl) };
        }
        if (j.type === "p" && typeof j.t === "string") return { type: "paragraph", text: j.t };
        if (j.type === "i" && typeof j.u === "string" && typeof j.a === "string") {
          return { type: "image", url: j.u, alt: j.a };
        }
        if (j.type === "l" && Array.isArray(j.items) && j.items.every((x) => typeof x === "string")) {
          return {
            type: "list",
            items: j.items,
            listStyle: parseListStyle((j as { listStyle?: unknown }).listStyle),
          };
        }
      }
    } catch {
      // legacy plain text
    }
  }
  return { type: "paragraph", text: s };
}

export function blocksFromBodyParagraphs(paragraphs: string[]): ArticleBlock[] {
  return paragraphs.map(parseBlockString);
}

export function serializeBlock(b: ArticleBlock): string {
  const j: BlockV1 =
    b.type === "heading"
      ? { v: 1, type: "h", t: b.text, lvl: b.level }
      : b.type === "paragraph"
        ? { v: 1, type: "p", t: b.text }
        : b.type === "image"
          ? { v: 1, type: "i", u: b.url, a: b.alt }
          : { v: 1, type: "l", items: b.items, listStyle: b.listStyle };
  return JSON.stringify(j);
}

export function bodyStringFromBlocks(blocks: ArticleBlock[]): string {
  if (blocks.length === 0) return "";
  return blocks.map(serializeBlock).join("\n\n");
}

export function isDraftPlaceholderBlock(blocks: ArticleBlock[], draft: string): boolean {
  if (blocks.length !== 1) return false;
  const b = blocks[0];
  return b.type === "paragraph" && b.text.trim() === draft.trim();
}
