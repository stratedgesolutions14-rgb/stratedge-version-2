import type { ServicePageContent, ServicePageKey } from "@/types/servicePage.types";
/**
 * Content for the animated service landing pages.
 * Every string below is taken word-for-word from the StratEdge services content document.
 * (Website Development lives in its own page and is intentionally not included here.)
 */

/* ─────────────────────────── SEO ─────────────────────────── */
const seo: ServicePageContent = {
  slug: "seo-services",
  kind: "seo",
  name: "Search Engine Optimization",
  hero: {
    title: "Search Engine Optimization Services",
    lead: [
      "Improve your website's search visibility, organic traffic, and online presence with complete Search Engine Optimization Services from StratEdge Solutions.",
      "From technical website improvements to content optimization and off-page SEO, we manage the key activities required to strengthen your website's search performance.",
    ],
    cta: "Get an SEO Consultation",
  },
  intro: {
    title: "Build a Strong Search Presence Through Complete Website Optimization",
    paragraphs: [
      "A website needs more than keyword placement to perform well in search results. Its technical structure, page content, search relevance, and external presence all contribute to its visibility.",
      "StratEdge Solutions provides complete SEO services covering technical SEO, on-page SEO, off-page SEO, local SEO, and content optimization. We assess your website, identify improvement opportunities, and implement an SEO strategy based on your business objectives.",
    ],
  },
  services: {
    title: "Complete SEO Services for Your Website",
    items: [
      { title: "Technical SEO", body: "Improve your website's technical foundation through website audits, crawlability and indexing checks, Core Web Vitals, page speed, mobile optimization, sitemap, robots.txt, schema markup, redirects, and broken link corrections." },
      { title: "On-Page SEO", body: "Optimize website pages through keyword research, search intent analysis, SEO titles, meta descriptions, heading structure, content optimization, internal linking, image SEO, and URL improvements." },
      { title: "Off-Page SEO", body: "Strengthen your website's external presence through quality link building, guest posting, business listings, citations, relevant directory submissions, digital PR, and brand mentions." },
      { title: "Local SEO", body: "Improve your visibility in location-based searches through Google Business Profile optimization, local keyword targeting, business information, location pages, and local citations." },
      { title: "SEO Content Writing & Optimization", body: "Create and improve website content according to your target keywords, search intent, and business requirements. This includes service pages, product pages, industry pages, location pages, and SEO blogs." },
      { title: "SEO Audit & Competitor Analysis", body: "Evaluate your website's SEO condition, identify technical and content gaps, analyze competitor keywords and backlinks, and discover opportunities to improve search performance." },
    ],
  },
  benefits: {
    title: "Give Your Website a Stronger Search Engine Presence",
    items: [
      { title: "Improve Website Health", body: "Identify technical issues affecting crawling, indexing, website performance, and search accessibility." },
      { title: "Target Relevant Search Queries", body: "Research keywords and search intent to align your website pages with what potential customers are looking for." },
      { title: "Optimize Website Content", body: "Improve page structure, metadata, headings, internal links, and content relevance." },
      { title: "Build External Visibility", body: "Strengthen your website's authority and online presence through relevant off-page SEO activities." },
      { title: "Improve Local Discoverability", body: "Optimize your Google Business Profile and local business information to reach nearby customers." },
      { title: "Monitor SEO Performance", body: "Track keyword positions, organic traffic, and website performance to identify further improvement opportunities." },
    ],
  },
  process: {
    title: "How Our SEO Process Works",
    steps: [
      { title: "Analyze", body: "Review your website's current condition, existing search performance, and optimization requirements." },
      { title: "Research", body: "Conduct keyword research, understand search intent, and analyze relevant competitors." },
      { title: "Plan", body: "Develop an SEO strategy based on your website structure, target audience, industry, and business objectives." },
      { title: "Optimize", body: "Implement technical improvements, on-page changes, content updates, and relevant off-page activities." },
      { title: "Monitor & Improve", body: "Track performance using Google Search Console, Google Analytics, and keyword monitoring. Review progress through monthly reports and refine the strategy." },
    ],
    flow: ["Website Audit", "Keyword Research", "SEO Strategy", "Technical SEO", "On-Page SEO", "Off-Page SEO", "Performance Monitoring"],
  },
  industries: {
    title: "SEO Services for Different Business Requirements",
    subtitle: "Suitable for Different Industries",
    items: [
      { title: "Healthcare Businesses", body: "Improve the visibility of healthcare services, treatment pages, specialties, and relevant informational content." },
      { title: "Retail Businesses", body: "Optimize product categories, service pages, local visibility, and relevant customer search queries." },
      { title: "Startups", body: "Build an SEO foundation for new websites through keyword targeting, technical optimization, and relevant content." },
      { title: "Small & Medium-Sized Businesses (SMEs)", body: "Improve website visibility and reach potential customers through structured SEO activities." },
      { title: "Other Industries", body: "SEO strategies can also be planned for additional industries based on website requirements and target audiences." },
    ],
  },
  why: {
    title: "Why Choose StratEdge Solutions?",
    items: [
      { title: "Complete Website Optimization", body: "Manage technical, on-page, off-page, and local SEO activities as part of an overall website optimization strategy." },
      { title: "SEO Based on Your Business", body: "Plan keyword targeting and website improvements according to your services, industry, competition, and business objectives." },
      { title: "Content Alongside Optimization", body: "Get support with both creating new SEO content and improving existing website pages." },
      { title: "Ongoing SEO Implementation", body: "Continue optimization through planned monthly activities instead of relying only on a one-time website audit." },
      { title: "Performance Tracking & Reporting", body: "Monitor keyword rankings, organic traffic, and website performance through Google Search Console, Google Analytics, and monthly reports." },
    ],
  },
  final: {
    title: "Improve Your Website's Visibility With the Right SEO Strategy",
    paragraphs: [
      "Your website should be easy for search engines to understand and relevant to the people searching for your services.",
      "StratEdge Solutions provides complete SEO services to improve website health, optimize content, strengthen online visibility, and support long-term organic growth.",
      "Discuss your website's SEO requirements with our team and identify the right optimization approach for your business.",
    ],
    cta: "Get an SEO Consultation",
  },
  faq: {
    title: "Frequently Asked Questions About SEO Services",
    items: [
      { q: "What SEO services does StratEdge Solutions provide?", a: "StratEdge Solutions provides technical SEO, on-page SEO, off-page SEO, local SEO, SEO content writing, website audits, and competitor analysis." },
      { q: "Do you optimize the entire website?", a: "Yes. We work on the complete website, including technical performance, page structure, metadata, content, internal linking, and external SEO activities." },
      { q: "Can you provide SEO services for an existing website?", a: "Yes. We review the existing website, identify optimization gaps, and implement improvements based on its current condition and business goals." },
      { q: "Do you provide both SEO content writing and optimization?", a: "Yes. We create new SEO content and optimize existing website content depending on the website's requirements and SEO strategy." },
      { q: "Do you provide Local SEO and Google Business Profile optimization?", a: "Yes. Our local SEO services include Google Business Profile optimization, local keyword targeting, location-based website content, and business citations." },
      { q: "How do you measure SEO performance?", a: "We monitor keyword rankings, organic traffic, and website performance using Google Search Console, Google Analytics, and keyword tracking. Monthly reports help review progress and completed activities." },
      { q: "How long does it take to see SEO results?", a: "SEO results depend on website condition, competition, target keywords, and the consistency of optimization. Improvements generally take time and require ongoing monitoring." },
      { q: "Do you provide ongoing monthly SEO services?", a: "Yes. SEO implementation and monitoring can be planned monthly according to your website's requirements and optimization strategy." },
    ],
  },
};

/* ─────────────────────── SOCIAL MEDIA ─────────────────────── */
const social: ServicePageContent = {
  slug: "social-media-marketing",
  kind: "social",
  name: "Social Media Marketing",
  hero: {
    title: "Social Media Marketing Services",
    lead: [
      "Build your brand presence, reach potential customers, and drive business growth with Social Media Marketing Services from StratEdge Solutions.",
      "We manage social media marketing across LinkedIn, Facebook, Instagram, X, and YouTube to promote your business, increase audience engagement, strengthen brand visibility, and generate sales opportunities.",
    ],
    cta: "Get a Social Media Marketing Consultation",
  },
  intro: {
    title: "Turn Social Media Attention Into Business Opportunities",
    paragraphs: [
      "Social media gives businesses an opportunity to connect with their audience, communicate their offerings, and build lasting brand recognition. However, achieving meaningful results requires more than regularly publishing posts.",
      "Your business needs the right platforms, engaging content, consistent communication, and marketing activities that support your goals.",
      "StratEdge Solutions provides social media marketing services to help businesses build their online presence, promote products and services, reach relevant audiences, and turn social media engagement into potential enquiries and sales.",
    ],
  },
  services: {
    title: "Complete Social Media Marketing Services for Your Business",
    items: [
      { title: "Social Media Strategy & Planning", body: "Develop a social media marketing plan based on your business objectives, target audience, industry, platform selection, and promotional requirements." },
      { title: "Social Media Account Management", body: "Manage your business presence across LinkedIn, Facebook, Instagram, X, and YouTube through organized account activities, profile improvements, and consistent publishing." },
      { title: "Social Media Content Creation", body: "Create engaging posts, promotional creatives, captions, graphics, and video content that communicate your products, services, business updates, and brand identity." },
      { title: "Social Media Advertising", body: "Plan and manage paid campaigns to promote your business, reach targeted audiences, generate enquiries, and support product or service sales." },
      { title: "Brand Awareness & Promotion", body: "Increase your business exposure through planned social media campaigns, product promotions, company updates, announcements, and relevant brand content." },
      { title: "Audience Engagement & Community Management", body: "Encourage interaction with your audience through comments, messages, responses, and regular communication that helps build customer relationships." },
      { title: "Lead Generation & Sales Promotion", body: "Use platform-specific campaigns, promotional content, and enquiry-focused strategies to attract potential customers and support your sales objectives." },
      { title: "Performance Analysis & Reporting", body: "Review reach, impressions, engagement, audience growth, clicks, leads, and campaign performance to understand results and improve future activities." },
    ],
  },
  benefits: {
    title: "Reach More People and Create Better Business Opportunities",
    items: [
      { title: "Build Brand Recognition", body: "Increase awareness of your business through consistent social media communication and relevant promotional content." },
      { title: "Reach Your Target Audience", body: "Connect with potential customers through platform selection, audience targeting, and relevant campaigns." },
      { title: "Promote Products & Services", body: "Showcase your offerings, business updates, new launches, and special promotions through engaging content." },
      { title: "Generate Customer Enquiries", body: "Use social media campaigns and clear calls to action to encourage potential customers to contact your business." },
      { title: "Drive Website Visits & Sales", body: "Direct interested audiences to your website, product pages, landing pages, or enquiry channels to support conversions." },
      { title: "Measure Marketing Performance", body: "Track audience reach, engagement, clicks, leads, and campaign results to understand which activities contribute to your business goals." },
    ],
  },
  platforms: {
    title: "Social Media Marketing Across Different Platforms",
    groups: [
      {
        items: [
          { title: "LinkedIn Marketing", body: "Build your professional brand presence, connect with business audiences, share industry insights, promote services, and generate B2B opportunities." },
          { title: "Facebook Marketing", body: "Promote your business, reach relevant customer groups, share updates, manage audience engagement, and run targeted advertising campaigns." },
          { title: "Instagram Marketing", body: "Showcase products, services, and brand identity through visual posts, reels, stories, and promotional campaigns." },
          { title: "X Marketing", body: "Share business announcements, updates, industry conversations, and promotional messages while building visibility and audience interaction." },
          { title: "YouTube Marketing", body: "Promote your brand through video content, product demonstrations, service explanations, educational videos, and business promotions." },
        ],
      },
    ],
  },
  process: {
    title: "How Our Social Media Marketing Process Works",
    steps: [
      { title: "Understand", body: "Study your business, products, services, target audience, and marketing objectives." },
      { title: "Plan", body: "Select suitable social media platforms and develop a content and campaign strategy." },
      { title: "Create", body: "Prepare platform-specific creatives, captions, graphics, and video content." },
      { title: "Publish & Promote", body: "Manage scheduled content and execute relevant promotional and advertising campaigns." },
      { title: "Analyze & Improve", body: "Monitor engagement, reach, website traffic, leads, and campaign performance to improve future marketing activities." },
    ],
    flow: ["Business Analysis", "Social Media Strategy", "Content Creation", "Publishing & Promotion", "Campaign Management", "Performance Analysis"],
  },
  industries: {
    title: "Social Media Marketing for Different Business Requirements",
    subtitle: "Suitable for Different Industries",
    items: [
      { title: "Healthcare Businesses", body: "Promote healthcare services, specialties, facilities, educational content, and relevant business updates." },
      { title: "Retail Businesses", body: "Showcase products, new arrivals, offers, store updates, and promotional campaigns to attract customers." },
      { title: "Startups", body: "Build brand awareness, introduce products or services, and establish an audience across relevant platforms." },
      { title: "Small & Medium-Sized Businesses (SMEs)", body: "Improve online visibility, promote business offerings, and connect with potential customers." },
      { title: "Other Industries", body: "Social media marketing strategies can also be planned for additional industries according to business requirements." },
    ],
  },
  why: {
    title: "Why Choose StratEdge Solutions?",
    items: [
      { title: "Multi-Platform Marketing", body: "Manage your social media presence across LinkedIn, Facebook, Instagram, X, and YouTube." },
      { title: "Content & Campaign Management", body: "Bring content creation, publishing, promotional activities, and campaign execution together." },
      { title: "Business-Focused Strategies", body: "Plan social media activities around brand awareness, customer engagement, enquiries, and sales objectives." },
      { title: "Audience-Focused Promotion", body: "Reach relevant audiences through suitable platform strategies and targeted advertising." },
      { title: "Performance Tracking", body: "Review social media activity and campaign performance to understand reach, engagement, traffic, and lead generation." },
    ],
  },
  final: {
    title: "Turn Your Social Media Presence Into Business Growth",
    paragraphs: [
      "Your customers are discovering brands, exploring products, and making purchase decisions through social media. Make your business part of those conversations.",
      "StratEdge Solutions helps businesses build a consistent social media presence, promote their offerings, reach potential customers, and create opportunities for enquiries and sales.",
      "Discuss your marketing goals with our team and plan the right social media strategy for your business.",
    ],
    cta: "Get a Social Media Marketing Consultation",
  },
  faq: {
    title: "Frequently Asked Questions About Social Media Marketing Services",
    items: [
      { q: "Which social media platforms do you manage?", a: "We provide social media marketing services across LinkedIn, Facebook, Instagram, X, and YouTube, based on your business requirements and target audience." },
      { q: "Can social media marketing help generate sales?", a: "Yes. Through relevant content, promotional campaigns, audience targeting, and advertising, social media can attract potential customers and support sales generation." },
      { q: "Do you create social media posts and creatives?", a: "Yes. We create social media content such as graphics, captions, promotional posts, and video content according to your marketing requirements." },
      { q: "Do you provide paid social media advertising?", a: "Yes. We plan and manage paid social media campaigns to improve audience reach, promote offerings, generate enquiries, and support conversions." },
      { q: "Can you manage all our social media accounts?", a: "Yes. We can manage your business presence across multiple platforms, with activities planned according to your requirements and marketing strategy." },
      { q: "How do you measure social media marketing performance?", a: "We review metrics such as reach, impressions, engagement, followers, clicks, enquiries, and campaign performance to evaluate marketing activities." },
      { q: "Is social media marketing suitable for small businesses?", a: "Yes. Small businesses can use social media to introduce their offerings, build brand awareness, connect with customers, and promote their products or services." },
      { q: "How long does it take to see results from social media marketing?", a: "Results depend on your industry, audience, content, platform, campaign strategy, and advertising budget. Consistent marketing and performance analysis help improve results over time." },
    ],
  },
};

/* ───────────────────── GOOGLE & META ADS ───────────────────── */
const ads: ServicePageContent = {
  slug: "google-meta-ads",
  kind: "ads",
  name: "Google Ads & Meta Ads",
  hero: {
    title: "Google Ads & Meta Ads Services",
    lead: [
      "Reach potential customers, generate qualified enquiries, and increase sales with Google Ads and Meta Ads Services from StratEdge Solutions.",
      "We plan, create, manage, and optimize paid advertising campaigns to promote your products and services, connect with relevant audiences, and achieve your business marketing goals.",
    ],
    cta: "Get an Advertising Consultation",
  },
  intro: {
    title: "Turn Your Advertising Budget Into Measurable Business Opportunities",
    paragraphs: [
      "Online advertising helps businesses reach potential customers when they are searching for products and services or discovering brands across digital platforms. However, successful campaigns require the right audience targeting, advertising strategy, creative content, and continuous optimization.",
      "StratEdge Solutions provides Google Ads and Meta Ads management to help businesses improve online reach, attract relevant visitors, generate enquiries, promote products, and drive sales through paid campaigns.",
    ],
  },
  services: {
    title: "Complete Google Ads & Meta Ads Services for Your Business",
    items: [
      { title: "Google Search Ads", body: "Display your business in relevant Google search results when potential customers search for your products, services, or solutions. Target search queries with relevant ad copy and landing pages." },
      { title: "Google Display & YouTube Ads", body: "Promote your business through visual and video advertisements across Google's Display Network and YouTube to increase brand awareness and reach relevant audiences." },
      { title: "Meta Advertising Campaigns", body: "Create and manage paid campaigns across Facebook and Instagram to promote products, services, offers, and business activities to selected audience groups." },
      { title: "Campaign Strategy & Audience Targeting", body: "Plan advertising campaigns based on business objectives, target locations, audience interests, search intent, demographics, and campaign requirements." },
      { title: "Ad Creative & Copy Development", body: "Prepare compelling ad headlines, descriptions, promotional creatives, images, and videos that communicate your offerings and encourage potential customers to take action." },
      { title: "Lead Generation Campaigns", body: "Create campaigns designed to attract potential customers through website enquiry forms, lead forms, calls, and other suitable conversion channels." },
      { title: "Retargeting Campaigns", body: "Reconnect with relevant audiences who have previously interacted with your website, advertisements, or business, where suitable tracking and audience data are available." },
      { title: "Campaign Monitoring & Optimization", body: "Monitor advertising performance, review campaign data, manage budgets, and optimize targeting, bidding, keywords, and creatives to improve campaign effectiveness." },
    ],
  },
  benefits: {
    title: "Get More From Your Digital Advertising Campaigns",
    items: [
      { title: "Reach Potential Customers", body: "Connect with people searching for your products and services or discovering relevant offerings across Google, Facebook, and Instagram." },
      { title: "Generate Quality Enquiries", body: "Use targeted campaigns and relevant landing pages to attract people who are more likely to become customers." },
      { title: "Promote Products & Services", body: "Highlight your products, services, offers, launches, and business activities through search, display, and social media advertisements." },
      { title: "Increase Website Traffic", body: "Bring relevant visitors to your website, product pages, service pages, and enquiry forms through paid campaigns." },
      { title: "Drive Sales & Conversions", body: "Encourage actions such as purchases, enquiries, calls, registrations, and bookings through conversion-focused advertising." },
      { title: "Improve Advertising Performance", body: "Analyze clicks, impressions, cost, conversions, and campaign results to identify opportunities for better performance." },
    ],
  },
  platforms: {
    title: "How Google Ads & Meta Ads Work",
    groups: [
      {
        label: "Google Ads",
        items: [
          { title: "Search Advertising", body: "Reach customers actively searching for relevant products and services on Google." },
          { title: "Display Advertising", body: "Build brand awareness through visual advertisements across relevant websites and apps in Google's Display Network." },
          { title: "YouTube Advertising", body: "Promote your business through video advertisements and reach audiences on YouTube." },
        ],
      },
      {
        label: "Meta Ads",
        items: [
          { title: "Facebook Advertising", body: "Promote your business through targeted campaigns, feed advertisements, stories, and other available placements." },
          { title: "Instagram Advertising", body: "Showcase products and services through image, video, reels, and story advertisements." },
          { title: "Lead & Conversion Campaigns", body: "Encourage enquiries, website actions, and purchases through campaigns designed around your business objectives." },
        ],
      },
    ],
  },
  process: {
    title: "How Our Paid Advertising Process Works",
    steps: [
      { title: "Understand", body: "Analyze your business, products, services, target audience, advertising goals, and available budget." },
      { title: "Plan", body: "Select suitable advertising platforms, campaign types, audience segments, and targeting strategies." },
      { title: "Create", body: "Develop ad copy, headlines, creatives, videos, and relevant landing page recommendations." },
      { title: "Launch", body: "Set up campaigns, configure targeting, budgets, tracking, and conversion actions before publishing advertisements." },
      { title: "Monitor & Optimize", body: "Review campaign performance, adjust targeting and budgets, test advertisements, and improve campaign results." },
      { title: "Report", body: "Share campaign performance through relevant metrics such as impressions, clicks, enquiries, conversions, and advertising costs." },
    ],
    flow: ["Business Analysis", "Campaign Strategy", "Ad Creation", "Campaign Setup", "Launch", "Optimization & Reporting"],
  },
  industries: {
    title: "Google Ads & Meta Ads for Different Business Requirements",
    subtitle: "Suitable for Different Industries",
    items: [
      { title: "Healthcare Businesses", body: "Promote healthcare services, specialties, appointments, and relevant facilities through suitable advertising campaigns." },
      { title: "Retail Businesses", body: "Advertise products, new arrivals, offers, and promotions to attract shoppers and support online or store sales." },
      { title: "Startups", body: "Introduce new products and services, build brand awareness, and reach potential customers through targeted campaigns." },
      { title: "Small & Medium-Sized Businesses (SMEs)", body: "Generate enquiries, promote business offerings, and reach relevant audiences within advertising budgets." },
      { title: "Other Industries", body: "Advertising campaigns can also be planned for additional industries according to business goals and target audiences." },
    ],
  },
  why: {
    title: "Why Choose StratEdge Solutions?",
    items: [
      { title: "Google & Meta Advertising", body: "Manage paid advertising across Google, Facebook, and Instagram based on your business requirements." },
      { title: "Goal-Oriented Campaigns", body: "Plan campaigns around brand awareness, website traffic, lead generation, enquiries, and sales." },
      { title: "Audience-Focused Targeting", body: "Reach relevant customer groups through search keywords, demographics, interests, locations, and available audience data." },
      { title: "Creative & Campaign Management", body: "Bring ad copy, creative development, campaign setup, monitoring, and optimization together." },
      { title: "Performance-Based Optimization", body: "Use campaign data to review advertising effectiveness and identify opportunities to improve results." },
    ],
  },
  final: {
    title: "Make Your Advertising Campaigns Work Towards Business Growth",
    paragraphs: [
      "Reaching the right audience is important, but turning that reach into enquiries and sales is what makes advertising valuable.",
      "StratEdge Solutions helps businesses plan and manage Google Ads and Meta Ads campaigns to promote their offerings, attract potential customers, and support measurable marketing objectives.",
      "Discuss your advertising goals with our team and plan campaigns that suit your business and budget.",
    ],
    cta: "Get an Advertising Consultation",
  },
  faq: {
    title: "Frequently Asked Questions About Google Ads & Meta Ads Services",
    items: [
      { q: "What is the difference between Google Ads and Meta Ads?", a: "Google Ads helps businesses reach people actively searching for products and services, while Meta Ads helps businesses reach audiences across Facebook and Instagram based on targeting options such as interests, demographics, and behaviours." },
      { q: "Which platforms do you manage for paid advertising?", a: "We manage Google Ads, including Search, Display, and YouTube campaigns, along with Meta Ads across Facebook and Instagram." },
      { q: "Can Google Ads and Meta Ads generate business enquiries?", a: "Yes. Campaigns can be planned to generate enquiries through website forms, lead forms, phone calls, and other suitable conversion channels." },
      { q: "Do you create ad creatives and advertising content?", a: "Yes. We prepare advertising headlines, descriptions, images, promotional creatives, and video content based on campaign requirements." },
      { q: "Can you manage advertising campaigns within our budget?", a: "Yes. Campaign budgets and campaign structures can be planned according to your business objectives, audience, platform, and available advertising budget. Actual results depend on market competition and campaign performance." },
      { q: "Do you provide ongoing campaign optimization?", a: "Yes. We monitor campaign performance and make adjustments to targeting, keywords, bidding, budgets, and creatives where required." },
      { q: "How do you measure Google Ads and Meta Ads performance?", a: "We review metrics such as impressions, clicks, click-through rates, advertising costs, leads, conversions, and return on ad spend where reliable conversion and revenue tracking is available." },
      { q: "How long does it take to see results from paid advertising?", a: "Campaigns can start receiving impressions and clicks after approval and launch. Enquiry and sales results depend on targeting, competition, budget, advertisements, and landing page effectiveness." },
    ],
  },
};

/* ───────────────────── MOBILE APP DEVELOPMENT ───────────────────── */
const mobile: ServicePageContent = {
  slug: "mobile-app-development",
  kind: "mobile",
  name: "Mobile App Development",
  hero: {
    title: "Mobile App Development Services",
    lead: [
      "Build powerful, user-friendly mobile applications with Mobile App Development Services from StratEdge Solutions.",
      "From Android and iOS applications to cross-platform and custom mobile app solutions, we develop applications designed around your business requirements, customer needs, and digital goals.",
    ],
    cta: "Get a Mobile App Consultation",
  },
  intro: {
    title: "Build Mobile Applications That Connect Your Business With Customers",
    paragraphs: [
      "Mobile applications help businesses provide services, engage customers, simplify daily activities, and create convenient digital experiences.",
      "StratEdge Solutions provides mobile app development services for businesses looking to launch a new application or expand their existing digital services. We develop applications based on your business model, target users, required features, and preferred platforms.",
    ],
  },
  services: {
    title: "Complete Mobile App Development Services for Your Business",
    items: [
      { title: "Android App Development", body: "Develop mobile applications for Android devices with user-friendly interfaces and business-specific functionality. Suitable for businesses targeting Android users through applications published on the Google Play Store." },
      { title: "iOS App Development", body: "Build applications for iPhone and other supported Apple devices with interfaces and functionality planned for the iOS platform. Suitable for businesses looking to serve customers within the Apple ecosystem." },
      { title: "Cross-Platform App Development", body: "Develop applications that work across Android and iOS using a shared development approach. This can help businesses manage application development across multiple platforms more efficiently." },
      { title: "Custom Mobile App Development", body: "Build applications around specific business workflows, customer requirements, and operational needs. Include customised features, user roles, integrations, and functionality based on the project scope." },
      { title: "E-commerce Mobile App Development", body: "Create mobile shopping applications that allow customers to browse products, explore categories, manage carts, place orders, and make payments through supported payment integrations." },
      { title: "Business & Enterprise App Development", body: "Develop applications that support business operations, employee activities, customer interactions, service requests, and internal workflows through organised mobile interfaces." },
      { title: "Mobile App UI/UX Design", body: "Plan application screens, navigation, layouts, and user interactions to create a clear and convenient experience. Design decisions are based on the intended users and application functionality." },
    ],
  },
  benefits: {
    title: "Give Your Business a Stronger Mobile Presence",
    items: [
      { title: "Reach Mobile Users", body: "Make your products and services accessible through applications designed for customers using smartphones and tablets." },
      { title: "Improve Customer Engagement", body: "Provide convenient ways for customers to interact with your business through application features, notifications, and service access." },
      { title: "Simplify Business Activities", body: "Organise selected business processes through mobile features for managing information, requests, transactions, and daily activities." },
      { title: "Provide Convenient Digital Services", body: "Allow users to access relevant services and information through an application without relying entirely on a website or manual communication." },
      { title: "Support Multiple Platforms", body: "Plan your application for Android, iOS, or both platforms according to your target audience and business requirements." },
      { title: "Build for Future Requirements", body: "Develop an application structure that can accommodate additional features and improvements as your business needs evolve." },
    ],
  },
  process: {
    title: "How Our Mobile App Development Process Works",
    steps: [
      { title: "Understand", body: "Discuss your application idea, business objectives, target users, preferred platforms, and required features." },
      { title: "Plan", body: "Define the application structure, user roles, screen flow, functionality, and technical requirements." },
      { title: "Design", body: "Create the application interface, screen layouts, navigation, and user experience based on the planned features." },
      { title: "Develop", body: "Build the mobile application for the selected platforms and implement the required functionality, integrations, and backend components." },
      { title: "Test & Launch", body: "Test application functionality, compatibility, navigation, and performance before preparing it for deployment to the relevant app stores." },
    ],
    flow: ["Requirement Analysis", "App Planning", "UI/UX Design", "Development", "Testing", "App Store Deployment"],
  },
  industries: {
    title: "Mobile App Development for Different Business Requirements",
    subtitle: "Suitable for Different Industries",
    items: [
      { title: "Healthcare Businesses", body: "Develop applications for appointment requests, patient communication, healthcare information, and other agreed digital services." },
      { title: "Retail & E-commerce Businesses", body: "Build shopping applications that help customers explore products, place orders, and access purchasing services." },
      { title: "Education & Training Institutions", body: "Create applications for course information, learning resources, student communication, and educational activities." },
      { title: "Manufacturing Businesses", body: "Develop applications to support selected operational activities, production updates, inventory information, and employee workflows." },
      { title: "Logistics & Transportation Businesses", body: "Build applications for delivery updates, service requests, order information, and coordination between relevant users." },
      { title: "Startups & SMEs", body: "Turn business ideas into mobile applications with features planned around their target audience, services, and growth requirements." },
      { title: "Other Industries", body: "Mobile application features and workflows can also be customised for additional industries based on business needs." },
    ],
  },
  pricing: {
    title: "Mobile App Development Pricing",
    intro: "Mobile app development costs depend on the selected platform, number of screens, application complexity, backend requirements, integrations, and functionality.",
    items: [
      { title: "Basic Mobile App Development", body: "Suitable for simple applications with essential screens, basic navigation, and limited functionality." },
      { title: "Android App Development", body: "Suitable for Android applications with user registration, profile management, core app features, and backend connectivity where required." },
      { title: "iOS App Development", body: "Suitable for iOS applications with platform-specific interface requirements, essential features, and backend connectivity where required." },
      { title: "Cross-Platform App Development", body: "Suitable for applications planned for both Android and iOS through a shared development approach." },
      { title: "E-commerce Mobile App Development", body: "Suitable for shopping applications with product listings, categories, cart management, order placement, and payment integration." },
      { title: "Custom & Enterprise Mobile App Development", body: "Suitable for applications requiring customised workflows, multiple user roles, advanced features, third-party integrations, and backend systems." },
    ],
  },
  why: {
    title: "Why Choose StratEdge Solutions?",
    items: [
      { title: "Mobile Solutions Based on Your Business", body: "Develop applications according to your business objectives, target audience, workflows, and required functionality." },
      { title: "Android, iOS & Cross-Platform Options", body: "Choose a development approach based on your users, preferred platforms, application requirements, and project budget." },
      { title: "User-Friendly Application Design", body: "Create clear application layouts, organised navigation, and convenient interactions for your intended users." },
      { title: "Custom Features & Integrations", body: "Include the required features, backend connectivity, APIs, and third-party integrations based on the agreed project scope." },
      { title: "Development Through to Deployment", body: "Manage the development process from requirement analysis and design to testing and app store deployment preparation." },
    ],
  },
  final: {
    title: "Turn Your Mobile App Idea Into a Working Digital Solution",
    paragraphs: [
      "A mobile application can help your business deliver services, connect with customers, and simplify activities through a convenient digital platform.",
      "StratEdge Solutions provides mobile app development services for Android, iOS, cross-platform, e-commerce, and custom business applications.",
      "Discuss your application idea with our team and identify the right development approach for your business.",
    ],
    cta: "Get a Mobile App Consultation",
  },
  faq: {
    title: "Frequently Asked Questions About Mobile App Development Services",
    items: [
      { q: "What types of mobile applications does StratEdge Solutions develop?", a: "StratEdge Solutions develops Android applications, iOS applications, cross-platform applications, e-commerce apps, business applications, and custom mobile app solutions." },
      { q: "How much does mobile app development cost?", a: "Mobile app development pricing depends on the platform, features, design, and project complexity. Indicative starting prices range from ₹40,000 for basic applications to ₹2,00,000 and above for custom and enterprise applications." },
      { q: "Should I choose Android, iOS, or cross-platform development?", a: "Android development is suitable when your target audience primarily uses Android devices. iOS development is intended for Apple device users. Cross-platform development can be suitable when you want to support both platforms through a shared development approach." },
      { q: "Can you develop a mobile app for my existing business?", a: "Yes. A mobile application can be developed around your existing business services, customer requirements, and operational workflows. The required features can be planned after reviewing your business needs." },
      { q: "Can you integrate payment gateways into a mobile application?", a: "Yes. Payment gateway integration can be included for applications that require online payments, subject to the selected payment provider and its integration requirements." },
      { q: "Do you provide backend development for mobile applications?", a: "Yes. Backend development can be included when the application requires user accounts, databases, data management, APIs, admin functionality, or server-side processing." },
      { q: "Can you publish my application on Google Play Store and Apple App Store?", a: "We can prepare the application for deployment and assist with the app store submission process. Publishing requirements, developer accounts, review procedures, and store policies apply." },
      { q: "How long does it take to develop a mobile application?", a: "The development timeline depends on the number of features, supported platforms, design complexity, backend requirements, and integrations. A project-specific timeline can be discussed after reviewing your requirements." },
    ],
  },
};

/* ───────────────────────── VIDEO EDITING ───────────────────────── */
const video: ServicePageContent = {
  slug: "video-editing",
  kind: "video",
  name: "Video Editing",
  hero: {
    title: "Professional Video Editing Services",
    lead: [
      "Turn your raw footage into engaging, professional videos with Video Editing Services from StratEdge Solutions.",
      "From promotional videos and social media reels to corporate videos, product videos, and YouTube content, we edit videos that communicate your message, capture attention, and support your marketing goals.",
    ],
    cta: "Get a Video Editing Consultation",
  },
  intro: {
    title: "Create Engaging Videos That Communicate Your Brand",
    paragraphs: [
      "Video content helps businesses showcase their products, explain their services, connect with audiences, and communicate ideas visually. However, effective video content requires more than combining clips. It needs the right sequence, transitions, sound, visuals, and storytelling.",
      "StratEdge Solutions provides video editing services for businesses, brands, creators, and organisations. We work with your raw footage, creative direction, and content requirements to produce videos suitable for different platforms and marketing purposes.",
    ],
  },
  services: {
    title: "Complete Video Editing Services for Your Business",
    items: [
      { title: "Social Media Video Editing", body: "Edit short-form videos for Instagram Reels, Facebook, YouTube Shorts, and other social platforms. Include engaging cuts, captions, transitions, music, and visual elements suited to each platform." },
      { title: "Promotional Video Editing", body: "Create promotional videos to introduce your business, highlight services, showcase offers, and communicate marketing messages through engaging visuals and structured storytelling." },
      { title: "Corporate Video Editing", body: "Present your company, team, operations, achievements, and business activities through professionally edited corporate videos suitable for websites, presentations, and business communication." },
      { title: "Product Video Editing", body: "Showcase product features, demonstrations, benefits, and usage through clear and visually engaging videos that help potential customers understand your offerings." },
      { title: "YouTube Video Editing", body: "Edit long-form videos, tutorials, interviews, educational content, and business videos with organised sequences, audio adjustments, captions, and suitable visual enhancements." },
      { title: "Advertisement Video Editing", body: "Create video advertisements for digital marketing campaigns across platforms such as YouTube, Instagram, and Facebook. Structure the video around your campaign message and intended audience." },
      { title: "Motion Graphics & Animation", body: "Add animated text, titles, icons, graphic elements, and visual effects to make information easier to understand and improve the overall presentation of your videos." },
      { title: "Event & Testimonial Video Editing", body: "Combine event footage, interviews, customer testimonials, and important moments into well-organised videos that communicate experiences and build brand credibility." },
    ],
  },
  benefits: {
    title: "Make Your Video Content More Engaging",
    items: [
      { title: "Improve Visual Presentation", body: "Turn raw footage into polished videos with organised scenes, clean cuts, suitable transitions, and consistent visual presentation." },
      { title: "Communicate Your Message Clearly", body: "Arrange video clips and supporting visuals to make your message easier for viewers to understand." },
      { title: "Capture Audience Attention", body: "Use engaging openings, appropriate pacing, captions, and visual elements to make your videos more interesting." },
      { title: "Strengthen Brand Identity", body: "Maintain consistent branding through logos, colours, typography, and other visual elements." },
      { title: "Prepare Videos for Different Platforms", body: "Adapt video formats, dimensions, and durations for social media, websites, advertisements, and other publishing requirements." },
      { title: "Improve Audio and Overall Quality", body: "Refine audio levels, include suitable background music, and make visual adjustments to create a more professional final video." },
    ],
  },
  process: {
    title: "How Our Video Editing Process Works",
    steps: [
      { title: "Understand", body: "Discuss your video objective, target audience, content type, preferred style, and intended publishing platform." },
      { title: "Review", body: "Examine the raw footage, images, audio files, scripts, brand assets, and other materials provided for the project." },
      { title: "Plan", body: "Organise the clips, video sequence, storytelling approach, editing style, and visual elements required for the final output." },
      { title: "Edit", body: "Work on cuts, transitions, captions, audio, colour adjustments, motion graphics, and other agreed editing requirements." },
      { title: "Review & Deliver", body: "Share the edited video for review, incorporate agreed revisions, and deliver the final video in the required format." },
    ],
    flow: ["Content Review", "Editing Plan", "Video Editing", "Review & Revisions", "Final Delivery"],
  },
  industries: {
    title: "Video Editing Services for Different Business Requirements",
    subtitle: "Suitable for Different Industries",
    items: [
      { title: "Healthcare Businesses", body: "Create healthcare awareness videos, doctor introductions, service explainers, and promotional content for clinics and hospitals." },
      { title: "Retail & E-commerce Businesses", body: "Edit product showcases, promotional videos, product demonstrations, and campaign videos to present products effectively." },
      { title: "Education & Training Institutions", body: "Create educational videos, tutorials, course introductions, training content, and institutional promotional videos." },
      { title: "Manufacturing Businesses", body: "Showcase manufacturing processes, machinery, products, facilities, and company capabilities through informative videos." },
      { title: "Real Estate & Construction Businesses", body: "Edit property walkthroughs, project showcases, site progress videos, and promotional videos for residential and commercial developments." },
      { title: "Startups & SMEs", body: "Create brand introduction videos, service explainers, social media content, and promotional videos to communicate business offerings." },
      { title: "Other Industries", body: "Video editing styles and formats can also be planned for additional industries based on their content and marketing requirements." },
    ],
  },
  why: {
    title: "Why Choose StratEdge Solutions?",
    items: [
      { title: "Video Editing Based on Your Goals", body: "Plan video editing around your intended audience, content purpose, brand identity, and publishing platform." },
      { title: "Multiple Video Content Formats", body: "Get support for social media reels, promotional videos, corporate videos, advertisements, product videos, and YouTube content." },
      { title: "Consistent Brand Presentation", body: "Maintain a consistent visual identity through appropriate use of brand assets, colours, logos, and typography." },
      { title: "Platform-Ready Video Formats", body: "Prepare videos according to the required dimensions, aspect ratios, and formats for different digital platforms." },
      { title: "Editing From Start to Final Delivery", body: "Manage the editing process from reviewing raw footage and organising content to revisions and final video delivery." },
    ],
  },
  final: {
    title: "Make Your Video Content More Effective With Professional Editing",
    paragraphs: [
      "Your video content should do more than display footage. It should tell a story, communicate your message, and give viewers a reason to engage with your brand.",
      "StratEdge Solutions provides video editing services for social media, promotional campaigns, corporate communication, product showcases, advertisements, and other business requirements.",
      "Discuss your video editing requirements with our team and create content that supports your business goals.",
    ],
    cta: "Get a Video Editing Consultation",
  },
  faq: {
    title: "Frequently Asked Questions About Video Editing Services",
    items: [
      { q: "What types of videos does StratEdge Solutions edit?", a: "StratEdge Solutions provides editing for social media reels, YouTube videos, promotional videos, corporate videos, product videos, advertisements, event videos, and testimonial videos." },
      { q: "Do you provide video editing for Instagram Reels and YouTube Shorts?", a: "Yes. We edit short-form videos for platforms such as Instagram Reels, Facebook Reels, and YouTube Shorts, with suitable dimensions, captions, transitions, and pacing." },
      { q: "Can you edit videos using footage provided by my business?", a: "Yes. You can provide raw video clips, images, audio files, logos, and other relevant materials. We use the supplied assets to create the edited video according to the agreed requirements." },
      { q: "Do you provide captions, subtitles, and background music?", a: "Yes. Captions, subtitles, background music, sound adjustments, and other supporting elements can be included based on the video requirements." },
      { q: "Can you create promotional videos for digital advertisements?", a: "Yes. We can edit promotional videos for advertising campaigns on platforms such as Instagram, Facebook, and YouTube, based on the campaign objective and required format." },
      { q: "Do you provide motion graphics and animated text?", a: "Yes. Motion graphics, animated titles, text effects, and other visual elements can be included when required for the video." },
      { q: "How much do video editing services cost?", a: "Video editing costs depend on video duration, raw footage length, editing complexity, motion graphics, subtitles, and revision requirements. A quotation can be provided after reviewing the project scope." },
      { q: "How long does it take to complete a video editing project?", a: "The timeline depends on the video duration, amount of raw footage, editing requirements, and number of revisions. The expected delivery schedule can be discussed before starting the project." },
    ],
  },
};

/* ───────────────────────── BILLING SOFTWARE ───────────────────────── */
const billing: ServicePageContent = {
  slug: "billing-software",
  kind: "billing",
  name: "Billing Software",
  hero: {
    title: "Billing Software for Businesses",
    lead: [
      "Simplify your daily billing operations with Billing Software from StratEdge Solutions.",
      "From invoice generation and sales billing to payment tracking, tax calculations, and transaction management, manage your billing activities through a structured digital system designed around your business requirements.",
    ],
    cta: "Get a Billing Software Demo",
  },
  intro: {
    title: "Manage Your Business Billing Through One Connected System",
    paragraphs: [
      "Handling daily bills, invoices, payments, and transaction records manually can make business operations difficult to manage. Separate records and repetitive calculations can also create delays when tracking sales and outstanding payments.",
      "StratEdge Solutions provides billing software to help businesses manage their billing activities, generate invoices, record payments, and maintain transaction information in one system. Whether you manage a retail store, wholesale business, service company, or distribution operation, the software can be configured according to your billing requirements.",
    ],
  },
  services: {
    title: "Complete Billing Software Features for Your Business",
    items: [
      { title: "Sales Billing & Invoice Generation", body: "Create customer bills and sales invoices with product or service details, quantities, rates, discounts, and applicable taxes. Generate structured billing records for daily transactions." },
      { title: "GST Billing & Tax Calculation", body: "Manage GST-related billing requirements with applicable tax rates, CGST, SGST, and IGST calculations. Generate tax-inclusive invoices and maintain transaction details for accounting purposes." },
      { title: "Product & Service Management", body: "Maintain product and service information, including names, descriptions, pricing, units, and applicable tax details. Use organised records while preparing bills and invoices." },
      { title: "Customer Management", body: "Maintain customer information, contact details, billing history, and transaction records. Access relevant customer details while creating invoices and reviewing previous transactions." },
      { title: "Payment & Outstanding Tracking", body: "Record payments received through different payment methods and monitor pending amounts. Track paid, partially paid, and outstanding invoices for better payment visibility." },
      { title: "Purchase & Expense Billing", body: "Maintain purchase bills and expense-related transaction records to support business financial tracking and documentation." },
      { title: "Returns, Discounts & Credit Notes", body: "Manage applicable sales returns, discounts, adjustments, and credit-related transactions through organised billing records." },
      { title: "Billing Reports & Analytics", body: "Review sales summaries, invoice records, tax information, payment collections, and outstanding balances through structured reports that support business decisions." },
    ],
  },
  benefits: {
    title: "Make Your Daily Billing Operations More Efficient",
    items: [
      { title: "Generate Bills Faster", body: "Create customer invoices using organised product, service, pricing, and tax information instead of preparing every bill manually." },
      { title: "Improve Billing Accuracy", body: "Reduce repetitive calculations through automated totals, discounts, and applicable tax calculations." },
      { title: "Keep Transaction Records Organised", body: "Maintain sales invoices, purchase bills, customer details, and payment records in a centralised system." },
      { title: "Track Pending Payments", body: "Identify unpaid and partially paid invoices to understand outstanding customer balances." },
      { title: "Improve Sales Visibility", body: "Review billing activity, sales summaries, and transaction reports to understand business performance." },
      { title: "Simplify Billing Management", body: "Bring essential billing activities into one connected system and reduce dependence on scattered spreadsheets and manual registers." },
    ],
  },
  process: {
    title: "How Our Billing Software Works",
    steps: [
      { title: "Set Up", body: "Configure business details, invoice formats, products, services, pricing, tax rates, and other billing requirements." },
      { title: "Create Bills", body: "Select products or services, enter quantities, apply discounts and taxes, and generate customer invoices." },
      { title: "Record Payments", body: "Update received payments, payment methods, partial payments, and outstanding invoice amounts." },
      { title: "Manage Transactions", body: "Maintain sales, purchases, returns, adjustments, and customer billing information in an organised system." },
      { title: "Review Reports", body: "Access billing summaries, sales records, tax details, and payment reports to monitor daily business transactions." },
    ],
    flow: ["Business Setup", "Product & Service Management", "Billing", "Payment Recording", "Transaction Management", "Reports"],
  },
  industries: {
    title: "Billing Software for Different Business Requirements",
    subtitle: "Suitable for Different Industries",
    items: [
      { title: "Retail Businesses", body: "Manage counter billing, product sales, discounts, customer transactions, and daily sales records for retail operations." },
      { title: "Wholesale Businesses", body: "Generate bulk sales invoices, manage customer billing, record payments, and track outstanding amounts across business transactions." },
      { title: "Manufacturing Businesses", body: "Prepare invoices for finished products, manage customer billing records, and track sales transactions." },
      { title: "Distribution Businesses", body: "Manage product invoices, customer transactions, payment collections, and billing records across distribution activities." },
      { title: "Service-Based Businesses", body: "Generate invoices for services, record customer payments, manage outstanding amounts, and maintain service billing history." },
      { title: "Small & Medium-Sized Businesses (SMEs)", body: "Organise everyday billing activities, maintain transaction records, and simplify invoice management through a centralised system." },
      { title: "Other Industries", body: "Billing workflows and features can also be configured for additional industries based on their business requirements." },
    ],
  },
  why: {
    title: "Why Choose StratEdge Solutions?",
    items: [
      { title: "Billing Based on Your Business Requirements", body: "Configure billing workflows according to your products, services, pricing structure, tax requirements, and transaction processes." },
      { title: "Complete Billing Management", body: "Manage invoice generation, sales transactions, customer records, payments, and billing reports through one system." },
      { title: "GST Billing Support", body: "Handle applicable GST calculations and tax-related invoice details based on your business requirements." },
      { title: "Better Financial Visibility", body: "Track sales, collections, outstanding invoices, and transaction summaries to understand your billing activities." },
      { title: "Flexible Business Software", body: "Adapt the billing system to your operational needs and explore additional functionality as your business requirements grow." },
    ],
  },
  final: {
    title: "Simplify Your Business Billing With the Right Software",
    paragraphs: [
      "Your billing process should be organised, accurate, and easy to manage. From generating customer invoices to tracking payments and reviewing sales records, a structured billing system helps keep everyday transactions under control.",
      "StratEdge Solutions provides billing software designed to support different business billing requirements, with features for invoicing, GST calculations, customer management, payment tracking, and reporting.",
      "Discuss your billing requirements with our team and explore a suitable software solution for your business.",
    ],
    cta: "Get a Billing Software Demo",
  },
  faq: {
    title: "Frequently Asked Questions About Billing Software",
    items: [
      { q: "What is billing software used for?", a: "Billing software helps businesses create invoices, calculate applicable taxes, record sales transactions, manage customer billing details, track payments, and maintain billing reports." },
      { q: "Does the billing software support GST invoices?", a: "Yes. GST-related billing features can include applicable CGST, SGST, and IGST calculations and tax details on invoices, depending on the business configuration and requirements." },
      { q: "Can I manage both cash and online payments?", a: "The software can be configured to record different payment methods, such as cash, UPI, bank transfers, and card payments, according to the required workflow." },
      { q: "Can I track pending customer payments?", a: "Yes. Payment tracking features help identify paid, partially paid, and unpaid invoices so that businesses can monitor outstanding customer balances." },
      { q: "Is billing software suitable for retail and wholesale businesses?", a: "Yes. Billing workflows can support retail counter sales as well as wholesale transactions, including product billing, customer records, discounts, and payment tracking." },
      { q: "Can I generate sales and billing reports?", a: "Yes. Reports can provide information about sales transactions, invoices, collections, outstanding amounts, and other billing activities." },
      { q: "Can billing software be customised for my business?", a: "Yes. Billing workflows, invoice formats, fields, reports, and additional features can be planned according to your business processes and requirements." },
      { q: "Can billing software manage inventory along with billing?", a: "Inventory functionality can be included or integrated when required. This can help businesses connect product sales with stock movement and inventory records." },
      { q: "How can I get a demo of the billing software?", a: "Contact StratEdge Solutions and share your business type and billing requirements. Our team can discuss the relevant features and arrange a suitable software demonstration." },
    ],
  },
};

/* ───────────────────────── ERP SOFTWARE ───────────────────────── */
const erp: ServicePageContent = {
  slug: "erp-software",
  kind: "erp",
  name: "ERP Software",
  hero: {
    title: "ERP Software for Businesses",
    lead: [
      "Manage your entire business through one connected system with ERP Software from StratEdge Solutions.",
      "From finance and inventory to sales, purchases, production, HR, and daily operations, streamline business activities with a centralised ERP solution designed around your organisation's requirements.",
    ],
    cta: "Get an ERP Software Demo",
  },
  intro: {
    title: "Bring Your Business Operations Together With One ERP System",
    paragraphs: [
      "Managing different departments through separate software, spreadsheets, registers, and manual processes can make it difficult to maintain a clear view of your business. Information gets scattered, coordination becomes time-consuming, and tracking daily operations can become challenging.",
      "StratEdge Solutions provides ERP software to connect essential business functions through one structured system. Manage information across departments, coordinate workflows, monitor transactions, and access business reports from a centralised platform.",
      "Whether you operate a manufacturing company, trading business, retail organisation, or service-based enterprise, ERP functionality can be planned according to your business processes and operational requirements.",
    ],
  },
  services: {
    title: "Complete ERP Software Modules for Your Business",
    items: [
      { title: "Finance & Accounting Management", body: "Manage financial transactions, income, expenses, accounts payable, accounts receivable, cash flow, and financial records. Maintain better visibility into your business finances through organised accounting information." },
      { title: "Inventory & Warehouse Management", body: "Track stock levels, product movement, material availability, warehouse records, and stock adjustments. Maintain organised inventory information across your business locations." },
      { title: "Sales & Customer Management", body: "Manage customer details, enquiries, quotations, sales orders, invoices, and payment records. Connect customer-related activities with your sales and billing workflows." },
      { title: "Purchase & Supplier Management", body: "Organise purchase requests, supplier information, quotations, purchase orders, goods receipts, and supplier payments. Maintain visibility over procurement activities and purchasing records." },
      { title: "Production & Manufacturing Management", body: "Coordinate production planning, material requirements, work orders, production tracking, and finished goods information. Connect manufacturing activities with inventory and purchase operations." },
      { title: "HR & Employee Management", body: "Maintain employee records, attendance, leave information, department details, and other workforce-related activities through an organised system." },
      { title: "Project & Operations Management", body: "Manage project information, task assignments, operational activities, resource requirements, and progress updates. Improve coordination across teams and business functions." },
      { title: "Reports & Business Analytics", body: "Access reports covering sales, purchases, inventory, finance, production, and other business activities. Use organised business information to monitor performance and support decisions." },
    ],
  },
  benefits: {
    title: "Make Your Business Operations More Connected and Efficient",
    items: [
      { title: "Centralise Business Information", body: "Bring essential business data into one system instead of maintaining disconnected records across multiple tools and departments." },
      { title: "Improve Department Coordination", body: "Connect activities across finance, sales, inventory, purchases, production, and other departments through structured workflows." },
      { title: "Improve Operational Visibility", body: "Monitor business activities, transaction records, stock information, and operational progress from a centralised system." },
      { title: "Reduce Manual Work", body: "Simplify repetitive activities through organised processes, automated calculations, and connected business workflows." },
      { title: "Make Better Business Decisions", body: "Access relevant reports and business information to understand performance, identify operational gaps, and plan improvements." },
      { title: "Support Business Growth", body: "Choose ERP modules and workflows based on your current requirements, with the flexibility to expand the system as your operations evolve." },
    ],
  },
  process: {
    title: "How Our ERP Software Works",
    steps: [
      { title: "Understand", body: "Study your business structure, departments, existing processes, operational challenges, and software requirements." },
      { title: "Plan", body: "Identify the required ERP modules, user roles, workflows, data structure, and integrations based on your business operations." },
      { title: "Configure & Develop", body: "Set up the required modules and customise workflows, fields, reports, and functionality according to the agreed requirements." },
      { title: "Implement", body: "Prepare business data, configure user access, test workflows, and support the implementation of the ERP system." },
      { title: "Monitor & Improve", body: "Review system usage, gather feedback, and identify opportunities for improvements as your business requirements change." },
    ],
    flow: ["Business Analysis", "ERP Planning", "Module Configuration", "Customisation", "Implementation", "Ongoing Improvement"],
  },
  industries: {
    title: "ERP Software for Different Business Requirements",
    subtitle: "Suitable for Different Industries",
    items: [
      { title: "Manufacturing Businesses", body: "Manage production planning, raw materials, inventory, purchase orders, quality activities, finished goods, and sales operations through connected workflows." },
      { title: "Construction Businesses", body: "Coordinate project information, material requirements, site activities, expenses, procurement, project progress, and financial records." },
      { title: "Retail Businesses", body: "Manage product inventory, sales billing, purchases, customer records, stock movement, and store operations." },
      { title: "Healthcare Businesses", body: "Organise administrative activities, billing, inventory, finance, employee information, and other business processes according to healthcare operations." },
      { title: "Textile Businesses", body: "Manage yarn and fabric inventory, production planning, dyeing and processing, purchases, quality, costing, and dispatch activities." },
      { title: "Logistics & Distribution Businesses", body: "Coordinate inventory, order processing, procurement, dispatch, customer information, and distribution-related activities." },
      { title: "Other Industries", body: "ERP modules and workflows can also be planned for additional industries based on their specific operational requirements." },
    ],
  },
  why: {
    title: "Why Choose StratEdge Solutions?",
    items: [
      { title: "ERP Based on Your Business Processes", body: "Plan the ERP system around your existing operations, department structure, industry requirements, and business objectives." },
      { title: "Connected Business Modules", body: "Bring essential functions such as finance, inventory, sales, purchases, production, and HR together through one system." },
      { title: "Customisable ERP Workflows", body: "Configure modules, approval processes, fields, reports, and business workflows according to your operational needs." },
      { title: "Centralised Business Visibility", body: "Access organised information across departments and improve visibility into business activities and transactions." },
      { title: "Flexible ERP Implementation", body: "Start with the modules your business requires and plan additional functionality as your operations and requirements evolve." },
    ],
  },
  final: {
    title: "Connect Your Entire Business With the Right ERP Software",
    paragraphs: [
      "Your business should not have to depend on disconnected systems to manage everyday operations. Finance, inventory, sales, purchases, production, and other departments need a structured way to share information and coordinate activities.",
      "StratEdge Solutions provides ERP software designed to bring your business functions together, simplify workflows, improve operational visibility, and support business growth.",
      "Discuss your business requirements with our team and explore an ERP solution that fits your organisation.",
    ],
    cta: "Get an ERP Software Demo",
  },
  faq: {
    title: "Frequently Asked Questions About ERP Software",
    items: [
      { q: "What is ERP software used for?", a: "ERP software helps businesses manage and connect different functions such as finance, accounting, inventory, sales, purchases, production, HR, and operations through one integrated system." },
      { q: "Which industries can use ERP software?", a: "ERP software can support manufacturing, construction, retail, healthcare, textiles, logistics, distribution, and other industries. The modules and workflows can be selected according to each industry's requirements." },
      { q: "Can ERP software be customised for my business?", a: "Yes. ERP modules, workflows, fields, reports, approval processes, and integrations can be customised based on your business operations and requirements." },
      { q: "What modules are included in ERP software?", a: "ERP modules can include finance and accounting, inventory, sales, purchases, production, HR, project management, customer management, and reporting. The exact modules depend on the business requirements." },
      { q: "Can ERP software manage multiple departments?", a: "Yes. ERP software connects different departments through shared business information and structured workflows, helping teams coordinate their activities more effectively." },
      { q: "Can I start with only a few ERP modules?", a: "Yes. The ERP implementation can begin with the modules your business currently needs. Additional modules and functionality can be considered as your requirements expand." },
      { q: "Does ERP software support inventory and billing management?", a: "Yes. ERP systems can connect inventory management with sales billing, purchases, stock movement, and transaction records to provide better operational visibility." },
      { q: "How long does ERP software implementation take?", a: "Implementation time depends on the number of modules, business complexity, customisation requirements, data migration, integrations, and user training. A project-specific timeline can be discussed after understanding your requirements." },
      { q: "How much does ERP software cost?", a: "ERP software pricing depends on the required modules, number of users, customisation, integrations, implementation scope, and support requirements. Contact StratEdge Solutions for a quotation based on your business needs." },
      { q: "How can I get an ERP software demo?", a: "Contact StratEdge Solutions and share your industry, business processes, and operational challenges. Our team can discuss the relevant ERP modules and arrange a suitable demonstration." },
    ],
  },
};

export const servicePages: Record<ServicePageKey, ServicePageContent> = { seo, social, ads, mobile, video, billing, erp };
export const servicePageList: ServicePageContent[] = [seo, social, ads, mobile, video, billing, erp];
