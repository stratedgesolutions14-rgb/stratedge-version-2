import { Fragment } from "react";

export function SplitWords({ text, start = 0, className = "" }: { text: string; start?: number; className?: string }) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <Fragment key={i}>
          <span className="tw-word">
            <span className={className} style={{ "--i": start + i } as React.CSSProperties}>
              {word}
            </span>
          </span>{" "}
        </Fragment>
      ))}
    </>
  );
}
