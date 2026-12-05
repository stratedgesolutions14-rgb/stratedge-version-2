/** Huge outlined words that drift with scroll and skew with scroll speed. */
export function Kinetic({ words, tone = "dark" }: { words: string[]; tone?: "dark" | "light" }) {
  const line = [...words, ...words, ...words];
  return (
    <div className={`wd-kin wd-kin--${tone}`} aria-hidden="true">
      <div className="wd-kin__row" data-velo>
        {line.map((w, i) => (
          <span key={i} className={i % 2 ? "is-solid" : ""}>
            {w}
            <i>✦</i>
          </span>
        ))}
      </div>
      <div className="wd-kin__row wd-kin__row--rev" data-velo>
        {line.map((w, i) => (
          <span key={i} className={i % 2 ? "" : "is-solid"}>
            {w}
            <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  );
}
