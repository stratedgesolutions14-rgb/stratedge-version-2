import { Check } from "lucide-react";

/** Floating glass check-chips (also used around the mobile phone). */
export function DeckChips({ chips }: { chips: string[] }) {
  return (
    <ul className="sv-deck__chips" aria-hidden="true">
      {chips.map((t, i) => (
        <li key={t} className={`sv-deck__chip sv-deck__chip--${i}`}>
          <span className="sv-tick">
            <Check />
          </span>
          <strong>{t}</strong>
        </li>
      ))}
    </ul>
  );
}
