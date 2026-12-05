import { Fragment } from "react";

export function Words({ text, accentFrom = Infinity }: { text: string; accentFrom?: number }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <Fragment key={i}>
          <span className="wd-word">
            <span className={i >= accentFrom ? "wd-grad" : undefined} style={{ "--i": i } as React.CSSProperties}>
              {w}
            </span>
          </span>{" "}
        </Fragment>
      ))}
    </>
  );
}
