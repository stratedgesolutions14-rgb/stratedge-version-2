type SectionHeadProps = {
  id: string;
  label: string;
  title: string;
  text?: string;
  /** "split" puts the text beside the heading on wide screens. */
  layout?: "stack" | "split";
  tone?: "light" | "dark";
};

/** The small label, h2 and lead paragraph that open a home page section. */
export function SectionHead({ id, label, title, text, layout = "stack", tone = "light" }: SectionHeadProps) {
  return (
    <header className={`sh sh--${layout} sh--${tone}`} data-reveal>
      <div>
        <p className="sh__label">{label}</p>
        <h2 id={id} className="sh__title" data-perch="end">
          {title}
        </h2>
      </div>
      {text ? <p className="sh__text">{text}</p> : null}
    </header>
  );
}
