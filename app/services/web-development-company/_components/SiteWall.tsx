import { MiniSite } from "@/app/services/web-development-company/_components/MiniSite";
import type { MiniKind } from "@/app/services/web-development-company/_types/webDevelopment.types";

const order: MiniKind[] = ["static", "ecommerce", "dynamic", "static", "dynamic", "ecommerce"];

/** Tilted wall of three endlessly scrolling columns of mini websites (pure CSS animation). */
export function SiteWall() {
  return (
    <div className="wd-wall" aria-hidden="true">
      <div className="wd-wall__plane">
        {[0, 1, 2].map((col) => {
          const items = order.map((k, i) => ({ k: order[(i + col * 2) % order.length] ?? k, tone: (i + col * 3) % 6 }));
          return (
            <div key={col} className={`wd-wall__col ${col === 1 ? "is-rev" : ""}`} style={{ "--dur": `${26 + col * 6}s` } as React.CSSProperties}>
              <div className="wd-wall__track">
                {[...items, ...items].map((it, i) => (
                  <div key={i} className="wd-wall__item">
                    <MiniSite kind={it.k} tone={it.tone} />
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
