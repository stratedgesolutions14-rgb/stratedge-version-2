"use client";

import { useRef, type CSSProperties } from "react";
import { useLetterFlight } from "@/app/(home)/_hooks/useLetterFlight";

type Letter = { char: string; key: number; from?: number };

/**
 * Pairs the letters two strings share, in order (their longest common
 * subsequence), so each shared letter of `b` knows which letter of `a` it
 * comes from and no two paths cross.
 */
function shareLetters(a: string[], b: string[]) {
  const table = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      table[i][j] = a[i] === b[j] ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1]);
    }
  }
  const from = new Map<number, number>();
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      from.set(j, i);
      i += 1;
      j += 1;
    } else if (table[i + 1][j] >= table[i][j + 1]) i += 1;
    else j += 1;
  }
  return from;
}

/** Splits a line into words of letters, numbered from 0 across the line. */
function toWords(line: string, from?: Map<number, number>) {
  const words = line.split(" ");
  const starts = words.map((_, w) => words.slice(0, w).join("").length);
  return words.map((word, w) =>
    Array.from(word).map((char, c): Letter => {
      const index = starts[w] + c;
      return { char, key: index, from: from?.get(index) };
    }),
  );
}

/**
 * The hero headline acting itself out: "Imagination" becomes
 * "Implementation". Line one swings up into place; then the letters the two
 * lines share lift off line one and fly down into line two, and the letters
 * it still needs drop in to finish it (useLetterFlight). The colours stay
 * still; only the letters move.
 */
export function HeroTitle({ lines }: { lines: [string, string] }) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  useLetterFlight(titleRef);

  const [one, two] = lines.map((line) => Array.from(line.replace(/ /g, "")));
  const first = toWords(lines[0]);
  const second = toWords(lines[1], shareLetters(one, two));

  return (
    <h1 ref={titleRef} id="hero-title" className="hero__title">
      <span className="sr-only">{lines.join(" ")}</span>

      <span className="hero__line hero__line--1" aria-hidden="true">
        {first.map((word, w) => (
          <span key={w} className="hero__word">
            {word.map(({ char, key }) => (
              <span key={key} className="hero__char" data-k={key} style={{ "--i": key } as CSSProperties}>
                {char}
              </span>
            ))}
          </span>
        ))}
      </span>

      <span
        className="hero__line hero__line--2"
        aria-hidden="true"
        style={{ "--start": 0, "--len": two.length } as CSSProperties}
      >
        {second.map((word, w) => (
          <span key={w} className="hero__word">
            {word.map(({ char, key, from }) => (
              <span
                key={key}
                className="hero__char"
                data-from={from}
                style={{ "--i": key } as CSSProperties}
              >
                {char}
              </span>
            ))}
          </span>
        ))}
      </span>
    </h1>
  );
}
