"use client";

import { useEffect, useState } from "react";

/** Events shared by the hero tags and the hero deck so they always show the same website type. */
export const DECK_SHOWN = "wd-deck-shown";
export const DECK_PICK = "wd-deck-pick";

/** Website-type tags: the active one lights up in step with the deck, and clicking one switches the deck. */
export function HeroTags({ tags }: { tags: string[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const on = (e: Event) => setActive((e as CustomEvent<number>).detail);
    window.addEventListener(DECK_SHOWN, on);
    return () => window.removeEventListener(DECK_SHOWN, on);
  }, []);

  return (
    <ul className="wd-hero__tags" aria-label="Website types">
      {tags.map((t, i) => (
        <li key={t} style={{ "--i": i } as React.CSSProperties}>
          <button
            type="button"
            className={i === active ? "is-on" : ""}
            aria-pressed={i === active}
            onClick={() => window.dispatchEvent(new CustomEvent(DECK_PICK, { detail: i }))}
          >
            {t}
          </button>
        </li>
      ))}
    </ul>
  );
}
