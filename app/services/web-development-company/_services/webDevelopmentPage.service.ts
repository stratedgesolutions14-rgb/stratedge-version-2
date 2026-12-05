import type { WdServiceType } from "@/app/services/web-development-company/_types/webDevelopment.types";
/** Website Development page content — sourced verbatim from "Website Development Page – Content" (Nov 12, 2026). */

export const wdSeo = {
  title: "Website Development Company | Static, Dynamic & E-commerce | StratEdge Solutions",
  description:
    "StratEdge Solutions is a website development company building fast, responsive static, dynamic and e-commerce websites. Get a free consultation with our website developers.",
  keywords: [
    "Website Development Company",
    "Website Development Services",
    "Website Developers",
    "Static Website Development",
    "Dynamic Website Development",
    "E-commerce Website Development",
    "Business Website Development",
    "Custom Website Development",
    "Responsive Website Design",
  ],
};

export const wdHero = {
  eyebrow: "Website Development Company",
  h1: "Websites that load fast, rank well and bring in business",
  description:
    "StratEdge Solutions plans, designs and builds websites around what your business actually needs to do online — show your work, manage content, or sell products. Our website developers handle everything from the first wireframe to launch day.",
  tags: ["Static Websites", "Dynamic Websites", "E-commerce Websites"],
  primaryCta: "Get a Free Consultation",
  secondaryCta: "Explore Services",
  trust: [
    { strong: "Mobile-first", rest: "on every build" },
    { strong: "SEO-ready", rest: "from day one" },
    { strong: "Post-launch", rest: "support included" },
  ],
  illustrationAlt:
    "Illustration of a website being built in a browser, with floating static, dynamic and e-commerce website elements",
};

export const wdServices = {
  eyebrow: "Our Website Development Services",
  h2: "Three ways to build your website — pick the one that fits your goals",
  intro:
    "Every business needs something different from its website. We'll help you choose the right type, then build it properly.",
  items: [
    {
      key: "static",
      title: "Static Website Development",
      tagline: ["Simple", "Fast", "Cost-effective"],
      body: "Fixed-content websites that load almost instantly and need very little upkeep. Ideal when you want a credible, professional presence that tells customers who you are and how to reach you.",
      points: ["Business websites", "Portfolio websites", "Landing pages", "Company profile websites"],
      bestFor: "startups, consultants, professionals and small businesses with content that rarely changes.",
      imageAlt: "Illustration of a static business website page layout",
    },
    {
      key: "dynamic",
      title: "Dynamic Website Development",
      tagline: ["Manageable", "Interactive", "Scalable"],
      body: "Websites powered by a database and an admin panel, so content can change without touching code. Built for businesses that publish often, collect data or need features made around their own workflow.",
      points: ["Custom business websites", "CMS-based websites", "Database-driven websites", "Custom web applications"],
      bestFor: "growing companies, institutions, service portals and anyone updating content every week.",
      imageAlt: "Illustration of a dynamic website connected to a database and admin dashboard",
    },
    {
      key: "ecommerce",
      title: "E-commerce Website Development",
      tagline: ["Sell online", "Secure", "Conversion-focused"],
      body: "Online stores that make it easy for customers to browse, buy and pay — and easy for you to manage stock, orders and pricing from one dashboard. Designed to turn visitors into paying customers.",
      points: ["Online shopping websites", "Product and inventory management", "Shopping cart and checkout", "Payment gateway integration"],
      bestFor: "retailers, D2C brands, wholesalers and businesses taking orders or bookings online.",
      imageAlt: "Illustration of an e-commerce website with product grid, shopping cart and secure payment",
    },
  ] satisfies WdServiceType[],
  cta: "Not sure which one you need? Ask us",
};

export const wdWhy = {
  eyebrow: "Why StratEdge",
  h2: "Why choose our website development services?",
  intro:
    "A good-looking website is only the start. We build the parts visitors and search engines notice — speed, structure, security and ease of use.",
  items: [
    { key: "responsive", title: "Responsive Website Design", body: "Layouts that adapt cleanly to phones, tablets and desktops, so every visitor gets a smooth experience." },
    { key: "seo", title: "SEO-Friendly Structure", body: "Clean code, proper heading hierarchy, schema markup and readable URLs that give your pages a head start in Google." },
    { key: "speed", title: "Fast Loading Performance", body: "Optimised images, lean code and caching to keep load times low and Core Web Vitals in the green." },
    { key: "nav", title: "User-Friendly Navigation", body: "Clear menus and logical page flow so visitors find what they need — and your enquiry button — in a few clicks." },
    { key: "secure", title: "Secure Development", body: "SSL, validated forms, protected admin areas and secure coding practices that keep your site and customer data safe." },
    { key: "scale", title: "Scalable Solutions", body: "A foundation that grows with you — add pages, products, features or integrations without starting over." },
  ],
};

export const wdProcess = {
  eyebrow: "How We Work",
  h2: "Our website development process",
  intro: "A clear five-step path, with your approval at every stage — so there are no surprises at launch.",
  steps: [
    { title: "Requirement Analysis", body: "We learn your goals, audience, competitors and must-have features." },
    { title: "Planning & UI/UX Design", body: "Sitemap, wireframes and visual design, shared for your feedback." },
    { title: "Website Development", body: "Our developers build the approved design into a working, responsive site." },
    { title: "Testing & Quality Check", body: "Cross-device, speed, form, security and SEO checks before go-live." },
    { title: "Website Launch", body: "We deploy, connect your domain, submit to Google and train your team." },
  ],
};

export const wdTech = {
  eyebrow: "Technologies & Features",
  h2: "The tools behind our custom website development",
  intro: "We choose the stack based on your project — not the other way round.",
  groups: [
    { label: "Front-end", items: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "React"] },
    { label: "Back-end & Database", items: ["PHP", "Laravel", "Node.js", "MySQL"] },
    { label: "CMS & E-commerce", items: ["WordPress", "WooCommerce", "Shopify"] },
    { label: "Integrations", items: ["Razorpay", "PayPal", "Google Analytics", "WhatsApp Chat", "Google Maps", "CRM & Billing"] },
  ],
};

export const wdFaq = {
  eyebrow: "FAQ",
  h2: "Questions businesses ask before starting a website",
  intro: "Can't find your answer here? Talk to our team — we'll give you a straight recommendation.",
  cta: "Ask a Question",
  items: [
    {
      q: "What is the difference between a static and a dynamic website?",
      a: "A static website shows the same fixed content to every visitor and is built from pre-written pages, which makes it fast, secure and economical. A dynamic website pulls content from a database and can change based on the user, time or input — suited to sites with frequent updates, logins, search or forms that store data.",
    },
    {
      q: "Which type of website is right for my business?",
      a: "If you need a professional presence with a few pages that rarely change, a static website is usually enough. If you publish content often, need user accounts or want to manage data, choose a dynamic website. If you want to sell products or services online and accept payments, you need an e-commerce website. We'll recommend the right option during your free consultation.",
    },
    {
      q: "Do you provide e-commerce website development?",
      a: "Yes. We build complete online stores with product catalogues, inventory management, shopping cart, checkout, order management and payment gateway integration.",
    },
    {
      q: "Are your websites mobile-friendly?",
      a: "Yes. Every website we build is fully responsive and tested on mobiles, tablets and desktops so it looks right and loads quickly on every screen size.",
    },
    {
      q: "Can I update the website content myself?",
      a: "Yes, if you choose a dynamic or CMS-based website. We set up an easy admin panel so you can edit text, images, blog posts and products without coding, and we walk your team through it at handover.",
    },
    {
      q: "Do you provide website maintenance after launch?",
      a: "Yes. We offer ongoing maintenance covering updates, security monitoring, backups, bug fixes and content changes, so your website stays secure and up to date.",
    },
  ],
};

export const wdFinal = {
  h2: "Ready to build a website that works as hard as you do?",
  description:
    "Tell us about your business and goals. We'll suggest the right website type, a realistic timeline and a clear quote — no obligation.",
  primaryCta: "Get a Free Consultation",
  secondaryCta: "Compare Website Types",
  highlights: [
    "Free requirement discussion",
    "Transparent, fixed-scope quotation",
    "Design approval before development",
    "Support after launch",
  ],
};

export const wdLocations = {
  h2: "Explore our web development offerings",
  intro: "Detailed pages for each solution—same rich layout as our location pages",
};
