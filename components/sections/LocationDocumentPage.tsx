"use client";

import { useEffect, type CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BarChart3, CheckCircle2, Gauge, Link2, MapPin, Search, ShoppingBag, Sparkles } from "lucide-react";
import { WebServicesFaq } from "@/components/sections/WebServicesFaq";
import type { LocationDocumentPage, LocationDocumentSection } from "@/types/locationContent.types";

function splitMergedParagraph(value: string): string[] {
  return value
    .split(/(?=✔\s|📈\s|🥇\s|🎯\s|💰\s|📊\s|🚀\s|📞\s|On-Page SEO\s|Off-Page SEO\s|Technical SEO\s|Local SEO \(|E-commerce SEO\s|SEO Audit & Competitor Analysis\s|Website Audit\s+[–-]|Keyword Research\s+[–-]|Competitor Analysis\s+[–-]|On-Page Optimization\s+[–-]|Link Building\s+[–-]|Performance Tracking\s+[–-]|(?:What|How|Why|Do|Which|Can|Is|Are)\b[^?]*\?)/u)
    .map((part) => part.trim())
    .filter(Boolean);
}

function sectionLines(section: LocationDocumentSection): string[] {
  return section.paragraphs.flatMap(splitMergedParagraph);
}

function sectionFaqs(section: LocationDocumentSection) {
  const items: Array<{ question: string; answer: string }> = [];
  let current: { question: string; answer: string } | undefined;
  for (const line of sectionLines(section)) {
    const questionMatch = line.match(/^(What\b|How\b|Why\b|Do\b|Which\b|Can\b|Is\b|Are\b)[^?]*\?/i);
    if (questionMatch) {
      current = { question: questionMatch[0].trim(), answer: line.slice(questionMatch[0].length).trim() };
      items.push(current);
      continue;
    }
    if (current) current.answer = [current.answer, line].filter(Boolean).join(" ");
  }
  return items.filter((item) => item.question && item.answer);
}

function SeoServices({ section }: { section: LocationDocumentSection }) {
  const lines = sectionLines(section);
  const cards: Array<{ title: string; description: string }> = [];
  let lead = "";
  const serviceNames = [
    "On-Page SEO",
    "Off-Page SEO",
    "Technical SEO",
    "Local SEO (Google Business Profile Optimization)",
    "Local SEO",
    "E-commerce SEO",
    "SEO Audit & Competitor Analysis",
  ];

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    if (!cards.length && !serviceNames.some((name) => line.startsWith(name))) {
      lead = line;
      continue;
    }
    const serviceName = serviceNames.find((name) => line.startsWith(`${name} `) || line === name);
    if (serviceName) {
      const inlineDescription = line.slice(serviceName.length).trim();
      const nextLine = inlineDescription ? "" : lines[index + 1] ?? "";
      if (!inlineDescription && nextLine && !serviceNames.includes(nextLine)) index += 1;
      cards.push({ title: serviceName, description: inlineDescription || nextLine });
    } else if (cards.length) {
      cards[cards.length - 1].description = [cards[cards.length - 1].description, line].filter(Boolean).join(" ");
    }
  }

  return (
    <>
      {lead ? <p className="mb-6 text-center text-zinc-600">{lead}</p> : null}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {cards.map((card, index) => (
          <article key={`${card.title}-${index}`} className="location-service-card group relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#ef6680]/50 hover:shadow-[0_18px_44px_rgba(15,23,42,0.12)] md:p-7">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#f32e58] to-[#9d48aa] opacity-0 transition group-hover:opacity-100" />
            {(() => { const Icon = [Search, Link2, Gauge, MapPin, ShoppingBag, BarChart3][index % 6]; return <span className="mb-5 inline-flex size-12 items-center justify-center rounded-2xl bg-[#fff0f4] text-[#e93459] transition group-hover:bg-gradient-to-br group-hover:from-[#f32e58] group-hover:to-[#9d48aa] group-hover:text-white"><Icon className="size-5" /></span>; })()}
            <h3 className="text-xl font-bold tracking-tight text-zinc-900">{card.title}</h3>
            {card.description ? <p className="mt-3 text-sm leading-7 text-zinc-600 md:text-base">{card.description}</p> : null}
          </article>
        ))}
      </div>
    </>
  );
}

function ContentSection({ section }: { section: LocationDocumentSection }) {
  const lines = sectionLines(section);
  if (section.heading === "Introduction") {
    return (
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto grid w-full max-w-[1180px] items-center gap-10 px-4 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 className="text-4xl font-extrabold tracking-tight text-zinc-900 md:text-5xl">Introduction</h2>
            <div className="mt-7 space-y-5 text-base leading-8 text-zinc-800 md:text-lg">
              {lines.map((line, index) => <p key={index}>{line}</p>)}
            </div>
          </div>
          <div className="relative min-h-[300px] overflow-hidden rounded-2xl lg:min-h-[430px]">
            <Image src="/images/services/seoservices/seoservices.webp" alt="SEO analytics and search performance" fill unoptimized className="rounded-2xl object-cover shadow-xl" sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
        </div>
      </section>
    );
  }
  if (section.heading.startsWith("Why Choose") || section.heading.startsWith("Why ")) {
    return (
      <section className="bg-[var(--clients-section-bg)] py-14 md:py-16">
        <div className="mx-auto w-full max-w-[1180px] px-4">
          <h2 className="text-center text-3xl font-extrabold tracking-tight text-zinc-900 md:text-4xl">{section.heading}</h2>
          <p className="mt-4 text-center text-lg leading-7 text-zinc-600">Partner with a team that delivers real results and understands the local market dynamics</p>
          <div className="mt-10 grid gap-x-12 gap-y-8 rounded-2xl bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.08)] md:grid-cols-2 md:p-10">
            {lines.map((line, index) => (
              <div key={index} className="flex items-start gap-4 text-lg leading-7 text-zinc-800 md:text-xl">
                <CheckCircle2 className="mt-1 size-7 shrink-0 text-[#ff405b]" strokeWidth={2} />
                <p>{line.replace(/^[✔✓]\s*/, "")}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  if (section.heading.startsWith("Our SEO Services")) {
    return <section className="bg-white py-14 md:py-16"><div className="mx-auto w-full max-w-[1180px] px-4"><h2 className="text-center text-3xl font-extrabold tracking-tight text-zinc-900 md:text-4xl">{section.heading}</h2><div className="mt-4 text-center text-lg leading-7 text-zinc-600">{lines[0] ? <p>{lines[0]}</p> : null}</div><div className="mt-12"><SeoServices section={{ ...section, paragraphs: section.paragraphs.slice(1) }} /></div></div></section>;
  }
  if (section.heading.startsWith("FAQs")) {
    return <WebServicesFaq title={section.heading} subtitle="" items={sectionFaqs(section)} sectionClassName="bg-white" />;
  }

  const isBulletSection =
    section.heading.startsWith("Why Choose") ||
    section.heading.startsWith("Industries We Serve") ||
    section.heading.startsWith("Why ") ||
    section.heading.startsWith("Benefits of Hiring");
  const lead = isBulletSection && lines.length > 1 ? lines[0] : "";
  const items = lead ? lines.slice(1) : lines;

  if (section.heading.startsWith("Contact")) {
    return (
      <section className="bg-gradient-to-r from-[var(--primary)] to-[var(--tertiary-color)] py-10 text-white">
        <div className="mx-auto max-w-5xl px-4 text-center">
          <h2 className="text-2xl font-bold md:text-3xl">{section.heading}</h2>
          <div className="mt-4 space-y-2 text-base leading-7">
            {lines.map((line, index) => <p key={index}>{line}</p>)}
          </div>
          <Link href="/contact" className="mt-6 inline-flex rounded-md bg-white px-5 py-3 font-semibold text-zinc-900 no-underline">
            Contact StratEdge Solutions
          </Link>
        </div>
      </section>
    );
  }

  const numbered = section.heading === "Our SEO Process";
  const listed = isBulletSection || numbered;
  return (
    <section className="py-10 md:py-12">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-center text-2xl font-extrabold tracking-tight text-zinc-900 md:text-3xl">{section.heading}</h2>
        {lead ? <p className="mt-3 text-center text-zinc-600">{lead}</p> : null}
        {listed ? (
          numbered ? (
            <ol className="mt-7 grid gap-3 md:grid-cols-2">
              {items.map((item, index) => <li key={index} className="rounded-lg border bg-white p-4 text-zinc-700"><span className="mr-2 font-bold text-[var(--primary)]">{index + 1}.</span>{item}</li>)}
            </ol>
          ) : (
            <ul className="mt-7 grid gap-3 md:grid-cols-2">
              {items.map((item, index) => <li key={index} className="rounded-lg border bg-white p-4 text-zinc-700">{item}</li>)}
            </ul>
          )
        ) : (
          <div className="mx-auto mt-6 max-w-4xl space-y-4 text-base leading-8 text-zinc-700">
            {lines.map((line, index) => <p key={index}>{line}</p>)}
          </div>
        )}
      </div>
    </section>
  );
}

export function LocationDocumentPage({ locationName, page }: { locationName: string; page: LocationDocumentPage }) {
  const overview = page.overviewParagraphs.map((paragraph) => paragraph.replaceAll("Elevate Digitech", "StratEdge Solutions"));
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".location-document-page");
    if (!root) return;
    const targets = root.querySelectorAll<HTMLElement>("[data-location-reveal]");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return;
    }
    root.classList.add("motion-ready");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    targets.forEach((target) => observer.observe(target));
    return () => {
      observer.disconnect();
      root.classList.remove("motion-ready");
    };
  }, [locationName, page]);

  const cityStart = page.heroTitle.indexOf(locationName);
  const beforeCity = cityStart < 0 ? page.heroTitle : page.heroTitle.slice(0, cityStart);
  const city = cityStart < 0 ? "" : page.heroTitle.slice(cityStart, cityStart + locationName.length);
  const afterCity = cityStart < 0 ? "" : page.heroTitle.slice(cityStart + locationName.length);
  return (
    <main className="location-document-page overflow-hidden bg-[#fbfbfe]">
      <section className="location-hero relative isolate overflow-hidden bg-[#080f2b] text-white">
        <div className="location-hero-grid absolute inset-0 -z-10" />
        <div className="location-hero-glow location-hero-glow--one absolute -right-24 -top-40 -z-10 size-[32rem] rounded-full" />
        <div className="location-hero-glow location-hero-glow--two absolute -bottom-56 -left-40 -z-10 size-[32rem] rounded-full" />
        <div className="mx-auto grid min-h-[560px] w-full max-w-[1180px] items-center gap-8 px-4 py-14 lg:grid-cols-[1.05fr_.95fr] lg:py-20">
          <div className="location-hero-copy relative z-10">
            <nav className="mb-9 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/65" aria-label="Breadcrumb">
              <Link href="/" className="transition hover:text-white">Home</Link><span>/</span><Link href="/locations" className="transition hover:text-white">Locations</Link><span>/</span><span className="text-white">{locationName}</span>
            </nav>
            <span className="location-kicker inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/85"><MapPin className="size-4 text-[#ff7791]" /> SEO &amp; digital growth in {locationName}</span>
            <h1 className="mt-6 max-w-2xl text-5xl font-extrabold leading-[1.06] tracking-tight md:text-6xl">{beforeCity}<span className="location-title-accent">{city}</span>{afterCity}</h1>
            <div className="mt-6 max-w-xl space-y-4 text-lg leading-8 text-white/75">{overview.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="location-hero-cta inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#f32e58] to-[#9d48aa] px-6 py-3.5 font-semibold text-white shadow-lg shadow-fuchsia-950/30 transition hover:-translate-y-1 hover:shadow-xl">Plan my SEO growth <ArrowRight className="size-4" /></Link>
              <a href="#location-introduction" className="rounded-full border border-white/20 px-6 py-3.5 font-semibold text-white/90 transition hover:bg-white/10">Explore our approach</a>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-white/65">
              <span className="inline-flex items-center gap-2"><Sparkles className="size-4 text-[#ff738d]" /> Built around your market</span>
              <span className="inline-flex items-center gap-2"><CheckCircle2 className="size-4 text-[#c78cfa]" /> Clear, measurable work</span>
            </div>
          </div>
          <div className="location-hero-art relative mx-auto aspect-square w-full max-w-[510px]">
            <div className="location-orbit location-orbit--outer absolute inset-[4%] rounded-full border border-dashed border-white/15" />
            <div className="location-orbit location-orbit--inner absolute inset-[13%] rounded-full border border-white/10" />
            <div className="absolute inset-[14%] rounded-full bg-gradient-to-br from-[#fa4269]/30 to-[#8b4aab]/35 blur-3xl" />
            <Image src="/images/services/seoservices/seo-services.webp" alt={`SEO growth analytics for businesses in ${locationName}`} fill unoptimized priority className="relative z-10 object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.28)]" sizes="(min-width: 1024px) 42vw, 90vw" />
            <div className="location-float-card location-float-card--top absolute right-0 top-[15%] z-20 rounded-2xl border border-white/10 bg-[#111a3a]/90 px-4 py-3 shadow-xl backdrop-blur"><span className="block text-xs uppercase tracking-wider text-white/55">Local reach</span><span className="mt-1 flex items-center gap-2 font-semibold"><MapPin className="size-4 text-[#ff738d]" /> {locationName}</span></div>
            <div className="location-float-card location-float-card--bottom absolute bottom-[12%] left-0 z-20 rounded-2xl border border-white/10 bg-[#111a3a]/90 px-4 py-3 shadow-xl backdrop-blur"><span className="block text-xs uppercase tracking-wider text-white/55">Focus</span><span className="mt-1 block font-semibold">Visibility → qualified leads</span></div>
          </div>
        </div>
      </section>
      <div className="location-content-wrap">
        {page.sections.map((section, index) => <div data-location-reveal style={{ "--reveal-delay": `${Math.min(index % 3, 2) * 90}ms` } as CSSProperties} id={section.heading === "Introduction" ? "location-introduction" : undefined} key={`${section.heading}-${index}`}><ContentSection section={{ ...section, heading: section.heading.replaceAll("Elevate Digitech", "StratEdge Solutions"), paragraphs: section.paragraphs.map((p) => p.replaceAll("Elevate Digitech", "StratEdge Solutions")) }} /></div>)}
      </div>
    </main>
  );
}
