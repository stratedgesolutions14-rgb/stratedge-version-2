import type { LocationInnerPageContent } from "@/types/locationContent.types";


export const DEFAULT_LOCATION_INNER_PAGE_CONTENT: LocationInnerPageContent = {
  intro: {
    heading: "Introduction",
    paragraphs: ["", ""],
    imageSrc: "",
    imageAlt: "Location introduction image",
  },
  whyChoose: {
    heading: "Why Choose StratEdge for SEO in {Location Name}",
    subtitle: "Partner with a team that delivers real results and understands the local market dynamics",
    points: ["", ""],
  },
  services: {
    heading: "Our SEO Services in {Location Name}",
    subtitle:
      "As a full-scale SEO Company in {Location Name}, we offer comprehensive solutions designed to cover every aspect of search engine optimization.",
    items: [{ title: "", description: "", icon: "" }],
  },
  technologies: {
    heading: "Technologies We Use",
    subtitle: "We leverage the latest technologies to build robust websites",
    items: [""],
  },
  process: {
    heading: "Our SEO Process",
    subtitle: "Our structured approach ensures that every campaign is data-driven and performance-oriented",
    steps: [{ title: "", description: "", icon: "" }],
  },
  industries: {
    heading: "Industries We Serve in {Location Name}",
    subtitle: "StratEdge caters to a wide range of industries with tailored SEO strategies",
    items: [{ label: "", icon: "" }],
    footerText:
      "Our experience across multiple domains positions us as a versatile Digital Marketing Company in {Location Name} capable of delivering consistent results.",
    footerHighlight: "Digital Marketing Company in {Location Name}",
  },
  benefits: {
    heading: "Benefits of Hiring an SEO Company in {Location Name}",
    subtitle:
      "Partnering with a professional SEO Company in {Location Name} like StratEdge offers multiple advantages",
    imageSrc: "",
    imageAlt: "Benefits section image",
    items: [{ title: "", description: "", icon: "" }],
  },
  compactBenefits: {
    heading: "Benefits of Hiring a Web Development Company for {Location Name}",
    subtitle: "Local SEO plays a critical role in business growth.",
    items: [{ title: "", description: "", icon: "" }],
  },
  closingNote: {
    text: "By leveraging Affordable SEO {Location Name} strategies, businesses can gain a competitive edge and attract local customers consistently.",
    highlight: "Affordable SEO Coimbatore",
  },
  faq: {
    heading: "Frequently Asked Questions",
    subtitle: "Everything you need to know about our services",
    items: [],
  },
};

export function parseLocationInnerContent(raw?: string): LocationInnerPageContent {
  if (!raw?.trim()) return DEFAULT_LOCATION_INNER_PAGE_CONTENT;
  try {
    const parsed = JSON.parse(raw) as Partial<LocationInnerPageContent>;
    return {
      documentPage: parsed.documentPage,
      intro: {
        heading: parsed.intro?.heading ?? DEFAULT_LOCATION_INNER_PAGE_CONTENT.intro.heading,
        paragraphs: [
          parsed.intro?.paragraphs?.[0] ?? DEFAULT_LOCATION_INNER_PAGE_CONTENT.intro.paragraphs[0],
          parsed.intro?.paragraphs?.[1] ?? DEFAULT_LOCATION_INNER_PAGE_CONTENT.intro.paragraphs[1],
        ],
        imageSrc: parsed.intro?.imageSrc ?? DEFAULT_LOCATION_INNER_PAGE_CONTENT.intro.imageSrc,
        imageAlt: parsed.intro?.imageAlt ?? DEFAULT_LOCATION_INNER_PAGE_CONTENT.intro.imageAlt,
      },
      whyChoose: {
        heading: parsed.whyChoose?.heading ?? DEFAULT_LOCATION_INNER_PAGE_CONTENT.whyChoose.heading,
        subtitle: parsed.whyChoose?.subtitle ?? DEFAULT_LOCATION_INNER_PAGE_CONTENT.whyChoose.subtitle,
        points: parsed.whyChoose?.points?.length
          ? parsed.whyChoose.points
          : DEFAULT_LOCATION_INNER_PAGE_CONTENT.whyChoose.points,
      },
      services: {
        heading: parsed.services?.heading ?? DEFAULT_LOCATION_INNER_PAGE_CONTENT.services.heading,
        subtitle: parsed.services?.subtitle ?? DEFAULT_LOCATION_INNER_PAGE_CONTENT.services.subtitle,
        items: parsed.services?.items?.length
          ? parsed.services.items.map((item) => ({
              title: item.title ?? "",
              description: item.description ?? "",
              icon: (item as { icon?: string }).icon ?? "",
            }))
          : DEFAULT_LOCATION_INNER_PAGE_CONTENT.services.items,
      },
      technologies: {
        heading: parsed.technologies?.heading ?? DEFAULT_LOCATION_INNER_PAGE_CONTENT.technologies.heading,
        subtitle:
          parsed.technologies?.subtitle ?? DEFAULT_LOCATION_INNER_PAGE_CONTENT.technologies.subtitle,
        items: parsed.technologies?.items?.length
          ? parsed.technologies.items
          : DEFAULT_LOCATION_INNER_PAGE_CONTENT.technologies.items,
      },
      process: {
        heading: parsed.process?.heading ?? DEFAULT_LOCATION_INNER_PAGE_CONTENT.process.heading,
        subtitle: parsed.process?.subtitle ?? DEFAULT_LOCATION_INNER_PAGE_CONTENT.process.subtitle,
        steps: parsed.process?.steps?.length
          ? parsed.process.steps.map((step) => ({
              title: step.title ?? "",
              description: step.description ?? "",
              icon: (step as { icon?: string }).icon ?? "",
            }))
          : DEFAULT_LOCATION_INNER_PAGE_CONTENT.process.steps,
      },
      industries: {
        heading: parsed.industries?.heading ?? DEFAULT_LOCATION_INNER_PAGE_CONTENT.industries.heading,
        subtitle:
          parsed.industries?.subtitle ?? DEFAULT_LOCATION_INNER_PAGE_CONTENT.industries.subtitle,
        items: parsed.industries?.items?.length
          ? parsed.industries.items.map((item) => {
              if (typeof item === "string") return { label: item, icon: "" };
              return {
                label: (item as { label?: string }).label ?? "",
                icon: (item as { icon?: string }).icon ?? "",
              };
            })
          : DEFAULT_LOCATION_INNER_PAGE_CONTENT.industries.items,
        footerText:
          parsed.industries?.footerText ?? DEFAULT_LOCATION_INNER_PAGE_CONTENT.industries.footerText,
        footerHighlight:
          parsed.industries?.footerHighlight ??
          DEFAULT_LOCATION_INNER_PAGE_CONTENT.industries.footerHighlight,
      },
      benefits: {
        heading: parsed.benefits?.heading ?? DEFAULT_LOCATION_INNER_PAGE_CONTENT.benefits.heading,
        subtitle: parsed.benefits?.subtitle ?? DEFAULT_LOCATION_INNER_PAGE_CONTENT.benefits.subtitle,
        imageSrc: parsed.benefits?.imageSrc ?? DEFAULT_LOCATION_INNER_PAGE_CONTENT.benefits.imageSrc,
        imageAlt: parsed.benefits?.imageAlt ?? DEFAULT_LOCATION_INNER_PAGE_CONTENT.benefits.imageAlt,
        items: parsed.benefits?.items?.length
          ? parsed.benefits.items.map((item) => ({
              title: item.title ?? "",
              description: item.description ?? "",
              icon: (item as { icon?: string }).icon ?? "",
            }))
          : DEFAULT_LOCATION_INNER_PAGE_CONTENT.benefits.items,
      },
      compactBenefits: {
        heading:
          parsed.compactBenefits?.heading ??
          parsed.benefits?.heading ??
          DEFAULT_LOCATION_INNER_PAGE_CONTENT.compactBenefits.heading,
        subtitle:
          parsed.compactBenefits?.subtitle ??
          parsed.benefits?.subtitle ??
          DEFAULT_LOCATION_INNER_PAGE_CONTENT.compactBenefits.subtitle,
        items: parsed.compactBenefits?.items?.length
          ? parsed.compactBenefits.items.map((item) => ({
              title: item.title ?? "",
              description: item.description ?? "",
              icon: (item as { icon?: string }).icon ?? "",
            }))
          : parsed.benefits?.items?.length
            ? parsed.benefits.items.map((item) => ({
                title: item.title ?? "",
                description: item.description ?? "",
                icon: (item as { icon?: string }).icon ?? "",
              }))
            : DEFAULT_LOCATION_INNER_PAGE_CONTENT.compactBenefits.items,
      },
      closingNote: {
        text: parsed.closingNote?.text ?? DEFAULT_LOCATION_INNER_PAGE_CONTENT.closingNote.text,
        highlight: parsed.closingNote?.highlight ?? DEFAULT_LOCATION_INNER_PAGE_CONTENT.closingNote.highlight,
      },
      faq: {
        heading: parsed.faq?.heading ?? DEFAULT_LOCATION_INNER_PAGE_CONTENT.faq.heading,
        subtitle: parsed.faq?.subtitle ?? DEFAULT_LOCATION_INNER_PAGE_CONTENT.faq.subtitle,
        items: parsed.faq?.items?.length
          ? parsed.faq.items
              .map((item) => {
                if (!item || typeof item !== "object") return { question: "", answer: "" };
                return {
                  question: (item as { question?: string }).question ?? "",
                  answer: (item as { answer?: string }).answer ?? "",
                };
              })
              .filter((item) => item.question.trim() && item.answer.trim())
          : DEFAULT_LOCATION_INNER_PAGE_CONTENT.faq.items,
      },
    };
  } catch {
    return DEFAULT_LOCATION_INNER_PAGE_CONTENT;
  }
}
