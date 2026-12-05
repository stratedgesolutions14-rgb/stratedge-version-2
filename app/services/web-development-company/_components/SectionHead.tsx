export function SectionHead({ eyebrow, title, intro, light = false, center = true }: { eyebrow: string; title: string; intro: string; light?: boolean; center?: boolean }) {
  return (
    <header className={`wd-head ${center ? "wd-head--center" : ""} ${light ? "wd-head--light" : ""}`} data-reveal>
      <span className="wd-eyebrow">{eyebrow}</span>
      <h2 className="wd-h2 font-heading">{title}</h2>
      <p className="wd-intro">{intro}</p>
    </header>
  );
}
