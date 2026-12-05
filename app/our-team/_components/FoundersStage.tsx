"use client";

import Image from "next/image";
import { useState } from "react";
import { Mail } from "lucide-react";
import type { Founder } from "@/app/our-team/_types/ourTeam.types";

/** Two equal founder portraits; hovering (or tapping) lifts the photo and slides their details up from below. */
export function FoundersStage({ founders }: { founders: Founder[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="tw-stage" data-reveal>
      {founders.map((f, i) => (
        <div key={f.first} className="tw-founder">
        <article
          className={`tw-panel ${open === i ? "is-open" : ""}`}
          onClick={() => setOpen(open === i ? null : i)}
          onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(null)}
          tabIndex={0}
          aria-label={`${f.first} ${f.last}, ${f.role}`}
        >
          <div className="tw-panel__photo">
            <Image
              src={f.image}
              alt={`${f.first} ${f.last}`}
              fill
              quality={100}
              priority={i === 0}
              sizes="(min-width: 768px) 520px, 100vw"
              className="tw-panel__img"
            />
          </div>

          <div className="tw-panel__info">
            <span className="tw-panel__role">
              <span className="tw-panel__dot" /> {f.role}
            </span>
            <h3 className="tw-panel__name font-heading">
              <span>{f.first}</span> <span className="tw-panel__last">{f.last}</span>
            </h3>
            <p className="tw-panel__blurb">{f.blurb}</p>
            <ul className="tw-panel__tags">
              {f.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </article>
        {f.email ? (
          <a className="tw-mail" href={`mailto:${f.email}`}>
            <Mail aria-hidden />
            {f.email}
          </a>
        ) : null}
        </div>
      ))}
    </div>
  );
}
