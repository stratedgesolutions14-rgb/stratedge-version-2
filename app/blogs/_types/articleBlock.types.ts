export type ListStyle = "default" | "disc" | "number" | "numerical";

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

export type ArticleBlock =
  | { type: "heading"; text: string; level: HeadingLevel }
  | { type: "paragraph"; text: string }
  | { type: "image"; url: string; alt: string }
  | { type: "list"; items: string[]; listStyle: ListStyle };

export type BlockV1 =
  | { v: 1; type: "h"; t: string; lvl?: HeadingLevel }
  | { v: 1; type: "p"; t: string }
  | { v: 1; type: "i"; u: string; a: string }
  | { v: 1; type: "l"; items: string[]; listStyle?: ListStyle };
