import Image from "next/image";
import { blocksFromBodyParagraphs } from "@/app/blogs/_services/articleBlocks.service";
import type { ArticleBlock } from "@/app/blogs/_types/articleBlock.types";

type Props = {
  /** Raw DB paragraphs (each row may be v1 JSON or legacy plain text). */
  paragraphs: string[];
};

function BlockView({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "heading": {
      const HeadingTag = `h${block.level}` as "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
      const headingClass =
        block.level === 1
          ? "text-4xl md:text-[2.6rem]"
          : block.level === 2
            ? "text-3xl md:text-[2.2rem]"
            : block.level === 3
              ? "text-2xl md:text-[1.8rem]"
              : block.level === 4
                ? "text-xl md:text-[1.5rem]"
                : block.level === 5
                  ? "text-lg md:text-[1.25rem]"
                  : "text-base md:text-lg";
      return (
        <HeadingTag
          className={`${headingClass} font-semibold tracking-tight text-zinc-900`}
          style={{ fontFamily: "var(--primary-font), sans-serif" }}
        >
          {block.text}
        </HeadingTag>
      );
    }
    case "paragraph":
      return <p className="whitespace-pre-wrap">{block.text}</p>;
    case "image":
      return (
        <div className="relative my-2 aspect-[16/9] w-full overflow-hidden rounded-[10px] shadow-[0_8px_28px_rgba(15,23,42,0.06)]">
          <Image
            src={block.url}
            alt={block.alt || ""}
            fill
            className="object-contain"
            sizes="(max-width: 800px) 100vw, 800px"
          />
        </div>
      );
    case "list": {
      const { items, listStyle } = block;
      if (listStyle === "default") {
        return (
          <div className="space-y-2">
            {items.map((item, i) => (
              <p key={i} className="whitespace-pre-wrap [overflow-wrap:anywhere]">
                {item}
              </p>
            ))}
          </div>
        );
      }
      const itemNodes = items.map((item, i) => (
        <li key={i} className="pl-0.5">
          {item}
        </li>
      ));
      if (listStyle === "number") {
        return (
          <ol className="list-decimal space-y-1.5 pl-6 [list-style-position:outside] marker:font-medium marker:text-zinc-800">
            {itemNodes}
          </ol>
        );
      }
      if (listStyle === "numerical") {
        return (
          <ol className="space-y-1.5 pl-8 [list-style-type:lower-roman] [list-style-position:outside] marker:text-zinc-800">
            {itemNodes}
          </ol>
        );
      }
      if (listStyle === "disc") {
        return (
          <ul className="list-disc space-y-1.5 pl-6 marker:text-zinc-800 marker:font-bold">{itemNodes}</ul>
        );
      }
      return null;
    }
    default:
      return null;
  }
}

export function ArticleBody({ paragraphs }: Props) {
  const blocks = blocksFromBodyParagraphs(paragraphs);
  return (
    <div
      className="mt-10 space-y-5 text-[17px] leading-8 text-zinc-600"
      style={{ fontFamily: "var(--secondary-font), sans-serif" }}
    >
      {blocks.map((block, i) => (
        <div key={i}>
          <BlockView block={block} />
        </div>
      ))}
    </div>
  );
}
