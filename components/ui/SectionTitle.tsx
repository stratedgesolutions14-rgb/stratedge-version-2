import { cn } from "@/lib/cn";

type SectionTitleProps = {
  title: string;
  subtitle?: string;
  className?: string;
  titleClassName?: string;
};

export function SectionTitle({
  title,
  subtitle,
  className,
  titleClassName,
}: SectionTitleProps) {
  return (
    <div className={cn("mb-10 text-center", className)}>
      {subtitle ? <span className="sub-title">{subtitle}</span> : null}
      <h2
        className={cn("text-[40px] leading-tight font-bold text-[#2f2f3c]", titleClassName)}
        style={{ fontFamily: "var(--primary-font), sans-serif" }}
      >
        {title}
      </h2>
    </div>
  );
}
