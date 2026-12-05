export function Marquee({ words }: { words: string[] }) {
  const items = [...words, ...words];
  return (
    <div className="tw-marquee" aria-hidden="true">
      <div className="tw-marquee__track">
        {[0, 1].map((g) => (
          <div key={g} className="tw-marquee__group">
            {items.map((w, i) => (
              <span key={i}>
                {w}
                <i />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
