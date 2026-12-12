import type { Metadata } from "next";
import { getClientLogos, getUaeClientLogos } from "@/services/clientLogos.service";
import { services } from "@/services/serviceItems.service";
import { servicePages } from "@/services/servicePages.service";
import type {
  FaqItem,
  HomeAbout,
  HomeAdvantage,
  ClientLogo,
  HomeClients,
  HomeFaq,
  HomeFinalCta,
  HomeHero,
  HomeProcess,
  HomeService,
  HomeServiceIcon,
  HomeServices,
} from "@/app/(home)/_types/home.types";
import type { ClientLogoItem } from "@/types/clientLogo.types";

/*
 * Home page content. Copy comes from the "New Website content StratEdge"
 * brief, and nothing else is shown; client logos come from the live site snapshot.
 */

const CONTACT_HREF = "/contact";

export function getHomeMetadata(): Metadata {
  return {
    title: "StratEdge Solutions | Web, App, Software & Digital Marketing",
    description:
      "StratEdge Solutions brings technology, creativity and strategy together: websites, mobile apps, billing and ERP software, SEO, social media, Google & Meta Ads and video editing.",
    alternates: { canonical: "/" },
  };
}

export function getHomeHero(): HomeHero {
  return {
    labels: ["Technology", "Digital", "Innovation"],
    titleLines: ["From Imagination", "to Implementation."],
    paragraphs: [
      "We bring ideas to life through technology, creativity, and strategic thinking. Helping businesses transform their vision into powerful solutions that simplify operations, accelerate growth, and create lasting impact.",
      "From custom software and ERP solutions to websites, mobile applications, and digital marketing, we turn possibilities into meaningful business outcomes.",
    ],
    primary: { label: "Let's Talk Business", href: CONTACT_HREF },
    secondary: { label: "Explore Our Services", href: "#services" },
  };
}

function toClientLogos(logos: ClientLogoItem[]): ClientLogo[] {
  return logos.map((logo) => ({ name: logo.alt, logoSrc: logo.src }));
}

export async function getHomeClients(): Promise<HomeClients> {
  const [india, uae] = await Promise.all([getClientLogos(), getUaeClientLogos()]);
  return {
    title: "Trusted by Businesses Moving Forward",
    text: "Building digital experiences and technology solutions for businesses across different industries.",
    regions: [
      { name: "India", logos: toClientLogos(india), scroll: true },
      { name: "UAE", logos: toClientLogos(uae), scroll: false },
    ].filter((region) => region.logos.length > 0),
  };
}

/** Service copy from the brief, in its order; links go to each service page. */
const serviceCopy: { title: string; text: string; icon: HomeServiceIcon }[] = [
  {
    title: "Web Development",
    icon: "web",
    text: "Modern, responsive, and high-performance websites designed to elevate your brand and digital presence.",
  },
  {
    title: "Search Engine Optimization",
    icon: "seo",
    text: "Strategic SEO solutions that improve search visibility, attract relevant traffic, and strengthen organic growth.",
  },
  {
    title: "Mobile App Development",
    icon: "app",
    text: "User-focused mobile applications designed to deliver seamless experiences and support business needs.",
  },
  {
    title: "Billing Software",
    icon: "billing",
    text: "Simplify billing operations, manage transactions, and improve everyday business efficiency.",
  },
  {
    title: "ERP Software",
    icon: "erp",
    text: "Connect business operations through integrated software solutions that improve workflow and management.",
  },
  {
    title: "Social Media Marketing",
    icon: "social",
    text: "Build brand awareness, engage your audience, and create meaningful connections across social platforms.",
  },
  {
    title: "Google Ads & Meta Ads",
    icon: "ads",
    text: "Reach the right audience through targeted advertising campaigns designed to generate enquiries and conversions.",
  },
  {
    title: "Video Editing",
    icon: "video",
    text: "Transform ideas and raw footage into engaging visual content that communicates your brand effectively.",
  },
];

/*
 * Each service's picture is its service page's hero scene, with the same
 * three check chips: the first three "Why choose" titles of that page. The
 * website page has its own hero, so its chips are that page's three website
 * types, word for word.
 */
const WEBSITE_CHIPS = ["Static Websites", "Dynamic Websites", "E-commerce Websites"];

function toVisual(icon: HomeServiceIcon): HomeService["visual"] {
  if (icon === "web") return { kind: "web", chips: WEBSITE_CHIPS };
  const kind = icon === "app" ? "mobile" : icon;
  return { kind, chips: servicePages[kind].why.items.slice(0, 3).map((item) => item.title) };
}

function toHomeService(copy: (typeof serviceCopy)[number]): HomeService {
  const service = services.find((item) => item.title === copy.title);
  if (!service) throw new Error(`Home page: no service titled "${copy.title}"`);
  return { ...copy, href: service.href, visual: toVisual(copy.icon) };
}

export function getHomeServices(): HomeServices {
  return {
    label: "What we do",
    title: "Solutions Designed Around Your Business",
    text: "We combine technology and digital expertise to deliver practical solutions that strengthen your online presence, simplify operations, and create new opportunities for growth.",
    services: serviceCopy.map(toHomeService),
    cta: { label: "Explore All Services", href: "/services" },
  };
}

export function getHomeAbout(): HomeAbout {
  return {
    label: "Who we are",
    title: "Where Ideas Become Intelligent Solutions.",
    paragraphs: [
      "StratEdge Solutions is a technology and digital solutions company focused on helping businesses navigate their digital journey.",
      "We bring together technical expertise, creative thinking, and strategic execution to develop solutions that address real business needs.",
      "Our approach goes beyond delivering services. We focus on creating meaningful digital experiences, improving business processes, and supporting long-term growth.",
    ],
    // Word for word from the second paragraph.
    pillars: ["Technical expertise", "Creative thinking", "Strategic execution"],
    cta: { label: "Discover Our Story", href: "/about" },
  };
}

export function getHomeAdvantage(): HomeAdvantage {
  return {
    label: "The StratEdge advantage",
    title: "A Smarter Approach to Digital Progress",
    text: "We believe great solutions begin with understanding your business. Our focus is on combining the right technology, creative ideas, and practical strategies to deliver meaningful outcomes.",
    points: [
      {
        icon: "strategy",
        title: "Strategic Thinking",
        text: "Every solution starts with a clear understanding of your objectives.",
      },
      {
        icon: "integrated",
        title: "Integrated Expertise",
        text: "Technology and marketing capabilities working together.",
      },
      {
        icon: "tailored",
        title: "Tailored Solutions",
        text: "Approaches aligned with your unique business requirements.",
      },
      {
        icon: "quality",
        title: "Quality Execution",
        text: "A consistent focus on performance, usability, and reliability.",
      },
      {
        icon: "future",
        title: "Future-Ready Mindset",
        text: "Solutions designed to evolve with your business.",
      },
    ],
  };
}

export function getHomeProcess(): HomeProcess {
  return {
    label: "How we work",
    title: "From Vision to Execution",
    text: "A structured approach that turns business requirements into practical digital solutions.",
    steps: [
      { title: "Discover", text: "Understanding your business, objectives, and challenges." },
      { title: "Strategize", text: "Identifying the right approach, technology, and execution plan." },
      { title: "Develop", text: "Turning strategies into effective digital and technology solutions." },
      {
        title: "Deliver & Improve",
        text: "Delivering quality solutions and identifying opportunities for continuous improvement.",
      },
    ],
  };
}

const faqItems: FaqItem[] = [
  {
    question: "What services does StratEdge Solutions offer?",
    answer:
      "We provide web development, mobile app development, SEO, ERP software, billing software, social media marketing, paid advertising, and video editing.",
  },
  {
    question: "Do you develop customized business software?",
    answer: "Yes. We provide business software solutions based on specific operational requirements.",
  },
  {
    question: "Do you work with international clients?",
    answer: "Yes. We support businesses looking for technology and digital solutions across different markets.",
  },
  {
    question: "Can I choose multiple services?",
    answer:
      "Yes. You can combine our technology and digital marketing services based on your business requirements.",
  },
  {
    question: "How can I get started with StratEdge Solutions?",
    answer: "Contact our team to discuss your requirements and explore the right solution for your business.",
  },
];

export function getHomeFaq(): HomeFaq {
  return { label: "Got questions?", title: "Frequently Asked Questions", items: faqItems };
}

/** FAQPage structured data for the questions above. */
export function getHomeFaqJsonLd(): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  }).replace(/</g, "\\u003c");
}

export function getHomeFinalCta(): HomeFinalCta {
  return {
    title: "Your Next Business Milestone Starts Here.",
    journey: getHomeProcess().steps,
    text: "Have an idea, a challenge, or a project in mind? Let's bring the right technology and digital strategy together to make it happen.",
    primary: { label: "Start a Project", href: "/contact#ct-form" },
    secondary: { label: "Contact Our Team", href: CONTACT_HREF },
  };
}
