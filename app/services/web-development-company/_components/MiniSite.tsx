import type { MiniKind } from "@/app/services/web-development-company/_types/webDevelopment.types";
/** Pure-CSS miniature website used by the hero deck and the CTA wall (no images, no JS). */

const palettes = [
  ["#fb315c", "#9744a6"],
  ["#38d6ff", "#5b2a8f"],
  ["#ffc857", "#fb315c"],
  ["#7ef0a6", "#1d6b8f"],
  ["#c78cfa", "#fb315c"],
  ["#ff7a3d", "#9744a6"],
];

export function MiniSite({ kind, tone = 0, label, dark = true }: { kind: MiniKind; tone?: number; label?: string; dark?: boolean }) {
  const [a, b] = palettes[tone % palettes.length];
  return (
    <div className={`wd-mini wd-mini--${kind} ${dark ? "" : "wd-mini--light"}`} style={{ "--a": a, "--b": b } as React.CSSProperties}>
      <div className="wd-mini__bar">
        <i />
        <i />
        <i />
        <span className="wd-mini__url" />
      </div>
      <div className="wd-mini__body">
        {kind === "static" && (
          <>
            <span className="wd-mini__nav">
              <b />
              <em />
              <em />
              <em />
            </span>
            <span className="wd-mini__hero">
              <b />
              <em />
              <u />
            </span>
            <span className="wd-mini__row">
              <i />
              <i />
              <i />
            </span>
          </>
        )}
        {kind === "dynamic" && (
          <span className="wd-mini__dash">
            <span className="wd-mini__side">
              <b />
              <em />
              <em />
              <em />
              <em />
            </span>
            <span className="wd-mini__main">
              <span className="wd-mini__kpis">
                <i />
                <i />
                <i />
              </span>
              <span className="wd-mini__chart">
                {[50, 72, 40, 88, 64, 95, 58].map((h, k) => (
                  <b key={k} style={{ "--h": `${h}%`, "--k": k } as React.CSSProperties} />
                ))}
              </span>
            </span>
          </span>
        )}
        {kind === "ecommerce" && (
          <>
            <span className="wd-mini__nav">
              <b />
              <em />
              <em />
              <s className="wd-mini__cart" />
            </span>
            <span className="wd-mini__grid">
              {[0, 1, 2, 3, 4, 5].map((k) => (
                <i key={k} style={{ "--k": k } as React.CSSProperties} />
              ))}
            </span>
          </>
        )}
      </div>
      {label ? <span className="wd-mini__label">{label}</span> : null}
    </div>
  );
}
