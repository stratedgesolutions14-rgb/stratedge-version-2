import Link from "next/link";

export function TeamCtaSection() {
  return (
    <section className="tw-cta">
      <div className="tw-cta__marquee font-heading" aria-hidden="true">
        <div className="tw-cta__track">
          {[0, 1].map((g) => (
            <span key={g}>
              Let&apos;s build something world-class <i>✦</i> Let&apos;s build something world-class <i>✦</i>{" "}
            </span>
          ))}
        </div>
      </div>
      <div className="tw-cta__center">
        <Link href="/contact" className="tw-magnet" data-magnetic>
          <span className="tw-magnet__inner">
            Say
            <br />
            hello
          </span>
        </Link>
        <p>Want the whole crew on your next project?</p>
      </div>
    </section>
  );
}
