import { getClientLogos } from "@/services/clientLogos.service";
import { getPosts } from "@/services/blogs.service";
import { getPortfolioItems } from "@/services/portfolio.service";
import { getServicePageMeta } from "@/services/servicePageMeta.service";
import { getSiteImage } from "@/services/siteImages.service";
import { services } from "@/services/serviceItems.service";
import type { ServiceItem } from "@/types/service.types";
import type { ServicePageMetaSlug } from "@/types/servicePageMeta.types";
import type {
  ClientShowcaseItem,
  ClosingCta,
  HeroSlide,
  HomeIntro,
  InvoiceDemo,
  MarketingShowcase,
  SearchListing,
  ServiceLane,
  ServiceLaneId,
  ServiceScene,
  ServiceSceneKind,
  ServiceShowcaseItem,
} from "@/app/(home)/_types/home.types";

/*
 * Home page copy. The hero copy was rewritten for the new design; the service
 * list, client logos and closing text come from the live site snapshot.
 */

const CONTACT_HREF = "/contact";

const SITE = "https://stratedgesolutions.in";
/** The extra links on StratEdge's search ad. */
const AD_EXTENSIONS = ["Get a free consultation", "Our services", "Contact us"];
const LOGO_SRC = "/images/logo.png";
/** The handle the site's footer links to. */
const INSTAGRAM_HANDLE = "strat_edge_solutions";
/** The latest three posts on that Instagram page. */
const INSTAGRAM_POSTS = [
  "/images/home/instagram/build-brand-grow.webp",
  "/images/home/instagram/local-search.webp",
  "/images/home/instagram/social-impact-website.webp",
];

function getService(title: string): ServiceItem {
  const service = services.find((item) => item.title === title);
  if (!service) throw new Error(`Home page: no service titled "${title}"`);
  return service;
}

/** The services in each lane, in showcase order, with the scene drawn for each. */
const laneServices: Record<ServiceLaneId, { title: string; scene: ServiceSceneKind }[]> = {
  software: [
    { title: "Web Development", scene: "web" },
    { title: "Mobile App Development", scene: "app" },
    { title: "Billing Software", scene: "billing" },
    { title: "ERP Software", scene: "erp" },
  ],
  marketing: [
    { title: "Search Engine Optimization", scene: "seo" },
    { title: "Social Media Marketing", scene: "social" },
    { title: "Google Ads & Meta Ads", scene: "ads" },
    { title: "Video Editing", scene: "video" },
  ],
};

export function getHomeIntro(): HomeIntro {
  return {
    title: "StratEdge Solutions: software development and digital marketing",
    softwareLead: "We build",
    marketingLead: "We grow them with",
    softwareAll: { label: "All software services", href: "#software" },
    marketingAll: { label: "All marketing services", href: "#marketing" },
    softwarePhoto: { src: "/images/services/web-development/web.webp", alt: "" },
    marketingPhoto: { src: "/images/services/seoservices/seo-services.webp", alt: "" },
  };
}

const rupees = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });

/** A sample pharmacy bill for the billing scene (the live site names retail, medical and wholesale). */
function getSampleInvoice(): InvoiceDemo {
  const items = [
    { item: "Paracetamol 500mg", qty: 2, price: 30 },
    { item: "Vitamin C tablets", qty: 1, price: 120 },
    { item: "Hand sanitiser", qty: 1, price: 85 },
    { item: "Face masks (pack)", qty: 2, price: 50 },
  ];
  const subtotal = items.reduce((sum, { qty, price }) => sum + qty * price, 0);
  const gst = subtotal * 0.12;
  return {
    lines: items.map(({ item, qty, price }) => ({ item, qty, amount: rupees.format(qty * price) })),
    subtotal: rupees.format(subtotal),
    tax: { label: "GST 12%", amount: rupees.format(gst) },
    total: rupees.format(subtotal + gst),
  };
}

/**
 * What each scene shows: portfolio sites StratEdge built, its search listings
 * and Instagram posts, the site's own images, and a sample bill.
 */
async function getScenes(): Promise<Record<ServiceSceneKind, ServiceScene>> {
  const [projects, banner, seoListing, adsListing] = await Promise.all([
    getPortfolioItems(),
    getSiteImage("homeHeroBanner"),
    getListing("seo-services"),
    getListing("google-meta-ads"),
  ]);
  const sites = [2, 0, 1].map((i) => projects[i % projects.length]);
  return {
    web: {
      kind: "web",
      images: sites.map((site) => site.imageUrl),
      siteNames: sites.map((site) => site.companyName),
    },
    app: {
      kind: "app",
      images: [LOGO_SRC],
      appItems: laneServices.software.map(({ title }) => ({
        title,
        iconSrc: getService(title).iconSrc,
      })),
    },
    billing: { kind: "billing", images: [], invoice: getSampleInvoice() },
    erp: { kind: "erp", images: [LOGO_SRC] },
    seo: { kind: "seo", images: [LOGO_SRC], listing: seoListing },
    social: { kind: "social", images: [LOGO_SRC, ...INSTAGRAM_POSTS] },
    ads: {
      kind: "ads",
      images: [LOGO_SRC],
      listing: adsListing,
      extensions: AD_EXTENSIONS,
    },
    video: {
      kind: "video",
      // The reel being edited, then the clips in the media bin and on the timeline.
      images: [INSTAGRAM_POSTS[0], banner.imageUrl, INSTAGRAM_POSTS[1], INSTAGRAM_POSTS[2]],
    },
  };
}

function toShowcaseItem(
  { title, scene }: { title: string; scene: ServiceSceneKind },
  scenes: Record<ServiceSceneKind, ServiceScene>,
): ServiceShowcaseItem {
  return { ...getService(title), linkLabel: `Explore ${title}`, scene: scenes[scene] };
}

export async function getServiceLanes(): Promise<ServiceLane[]> {
  const scenes = await getScenes();
  return [
    {
      id: "software",
      title: "Software development",
      summary:
        "Websites, mobile apps, ERP, CRM, and healthcare & billing software that streamline your operations.",
      cta: { label: "Book a free demo", href: CONTACT_HREF },
      services: laneServices.software.map((item) => toShowcaseItem(item, scenes)),
    },
    {
      id: "marketing",
      title: "Digital marketing",
      summary:
        "Result-driven SEO, social media and paid ads that boost conversions and accelerate long-term growth.",
      cta: { label: "Get a free consultation", href: CONTACT_HREF },
      services: laneServices.marketing.map((item) => toShowcaseItem(item, scenes)),
    },
  ];
}

type SlideSource = {
  id: string;
  label: string;
  software: Omit<HeroSlide["software"], "link" | "showcase"> & { service: string; linkLabel: string };
  marketing: Omit<HeroSlide["marketing"], "link" | "showcase"> & {
    service: string;
    linkLabel: string;
    showcase: MarketingShowcase["kind"];
  };
};

/** Each slide pairs something we build with how we market it. */
const slideSources: SlideSource[] = [
  {
    id: "websites-seo",
    label: "Websites and SEO",
    software: {
      service: "Web Development",
      linkLabel: "Explore web development",
      word: "websites.",
      text: "Custom websites, e-commerce stores and WordPress builds that load fast on every screen.",
    },
    marketing: {
      service: "Search Engine Optimization",
      showcase: "search",
      linkLabel: "Explore SEO",
      word: "SEO.",
      text: "Keyword research, on-page, off-page and technical SEO that grows your organic traffic.",
    },
  },
  {
    id: "apps-social",
    label: "Mobile apps and social media",
    software: {
      service: "Mobile App Development",
      linkLabel: "Explore app development",
      word: "mobile apps.",
      text: "Android, iOS and cross-platform apps built around how your customers actually work.",
    },
    marketing: {
      service: "Social Media Marketing",
      showcase: "social",
      linkLabel: "Explore social media marketing",
      word: "social media.",
      text: "Content and campaigns on the platforms your buyers already scroll every day.",
    },
  },
  {
    id: "billing-ads",
    label: "Billing software and Google & Meta Ads",
    software: {
      service: "Billing Software",
      linkLabel: "Explore billing software",
      word: "GST billing.",
      text: "GST-ready billing for retail, medical and wholesale businesses. Free demo available.",
    },
    marketing: {
      service: "Google Ads & Meta Ads",
      showcase: "ads",
      linkLabel: "Explore Google & Meta Ads",
      word: "paid ads.",
      text: "Google Ads and Meta Ads campaigns that turn clicks into qualified enquiries.",
    },
  },
  {
    id: "erp-video",
    label: "ERP software and video",
    software: {
      service: "ERP Software",
      linkLabel: "Explore ERP software",
      word: "ERP systems.",
      text: "Sales, stock, accounts and people, managed through one connected system.",
    },
    marketing: {
      service: "Video Editing",
      showcase: "video",
      linkLabel: "Explore video editing",
      word: "video.",
      text: "Raw footage turned into engaging, professional videos people watch to the end.",
    },
  },
];

/** StratEdge's own search listing for one of its service pages: its real title and description. */
async function getListing(slug: ServicePageMetaSlug): Promise<SearchListing> {
  const meta = await getServicePageMeta(slug);
  return {
    site: "StratEdge Solutions",
    logoSrc: LOGO_SRC,
    crumb: `${SITE} › services › ${slug}`,
    title: meta.metaTitle.trim(),
    description: meta.metaDescription.trim(),
    sitelinks: ["Web Development", "Social Media Marketing", "Billing Software", "Contact Us"],
  };
}

/**
 * The marketing frame for each kind of slide. Text comes from the live site
 * (service page titles and descriptions, the footer's Instagram handle and
 * description); pictures are the site's own images and its Instagram posts.
 */
async function getMarketingShowcases(): Promise<Record<MarketingShowcase["kind"], MarketingShowcase>> {
  const [seoListing, adsListing, videoMeta, banner, megaphone, posts] = await Promise.all([
    getListing("seo-services"),
    getListing("google-meta-ads"),
    getServicePageMeta("video-editing"),
    getSiteImage("homeHeroBanner"),
    getSiteImage("homeWhyChoose"),
    getPosts(),
  ]);
  const analytics = posts[0]?.imageSrc ?? megaphone.imageUrl;
  const seoImage = "/images/services/seoservices/seo-services.webp";

  return {
    search: {
      kind: "search",
      caption: "Our own listing on Google",
      address: "google.com/search?q=seo+services+stratedge",
      query: "seo services stratedge",
      listing: seoListing,
    },
    ads: {
      kind: "ads",
      caption: "A search ad on Google",
      address: "google.com/search?q=google+ads+services",
      query: "google ads services",
      listing: adsListing,
      extensions: AD_EXTENSIONS,
    },
    social: {
      kind: "social",
      caption: "Our Instagram",
      address: `instagram.com/${INSTAGRAM_HANDLE}`,
      handle: INSTAGRAM_HANDLE,
      name: "StratEdge Solutions",
      bio: "A trusted digital marketing company and web development company in Coimbatore.",
      logoSrc: LOGO_SRC,
      posts: INSTAGRAM_POSTS,
    },
    video: {
      kind: "video",
      caption: "Video editing",
      address: `stratedgesolutions.in/services/video-editing`,
      title: videoMeta.metaTitle.trim(),
      channel: "StratEdge Solutions",
      logoSrc: LOGO_SRC,
      imageSrc: megaphone.imageUrl,
      upNext: [banner.imageUrl, analytics, seoImage],
    },
  };
}

/** Each slide shows one real portfolio project (software) and one marketing page (marketing). */
export async function getHeroSlides(): Promise<HeroSlide[]> {
  const [projects, showcases] = await Promise.all([getPortfolioItems(), getMarketingShowcases()]);
  return slideSources.map(({ software, marketing, ...slide }, i) => {
    const project = projects[i % projects.length];
    const { service: softwareService, linkLabel: softwareLink, ...softwareCopy } = software;
    const { service: marketingService, linkLabel: marketingLink, showcase, ...marketingCopy } = marketing;
    return {
      ...slide,
      software: {
        ...softwareCopy,
        link: { label: softwareLink, href: getService(softwareService).href },
        showcase: {
          name: project.companyName,
          imageSrc: project.imageUrl,
          address: project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, ""),
        },
      },
      marketing: {
        ...marketingCopy,
        link: { label: marketingLink, href: getService(marketingService).href },
        showcase: showcases[showcase],
      },
    };
  });
}

/** Lower case, without spaces or a trailing "s", so "dm constructions" matches "DM Construction". */
const nameKey = (name: string) => name.toLowerCase().replace(/\s+/g, "").replace(/s$/, "");

/**
 * Client logos from the live snapshot. Where a client is also in the
 * portfolio, its name is spelt as there and its website is added.
 */
export async function getClientShowcase(): Promise<ClientShowcaseItem[]> {
  const [logos, projects] = await Promise.all([getClientLogos(), getPortfolioItems()]);
  return logos.map((logo) => {
    const project = projects.find((item) => nameKey(item.companyName) === nameKey(logo.alt));
    return {
      name: project?.companyName ?? logo.alt,
      logoSrc: logo.src,
      url: project?.liveUrl,
    };
  });
}

export function getClosingCta(): ClosingCta {
  return {
    title: "Get a free consultation",
    text:
      "We offer SEO, social media marketing, website development, and complete IT solutions.",
    primary: { label: "Book a free demo", href: CONTACT_HREF },
    secondary: { label: "See our portfolio", href: "/portfolio" },
    prompts: [
      "We need a new website",
      "Help us rank on Google",
      "Grow our Instagram",
      "Build our billing software",
    ],
  };
}
