import type { Founder, CrewMember } from "@/app/our-team/_types/ourTeam.types";


export const founders: Founder[] = [
  {
    first: "Premy",
    last: "Dhas",
    role: "Co-Founder",
    image: "/images/about/team/premy-dhas.png",
    blurb:
      "Turns bold ideas into digital experiences that look good, work hard and keep growing with the brands behind them.",
    tags: ["Strategy", "Leadership", "Client success"],
    email: "premydhas@stratedgesolutions.in",
  },
  {
    first: "Kathrine",
    last: "Rosina",
    role: "Co-Founder",
    image: "/images/about/team/kathrine-rosina.jpg",
    blurb:
      "Co-founded StratEdge with a simple belief: sharp strategy and great creative work, done together, can move any business forward.",
    tags: ["Operations", "Digital growth", "Execution"],
    email: "kathrinerosina@stratedgesolutions.in",
  },
];

/** Exactly 10 seats. Fill in name / role / image as each member is introduced. */
export const crew: CrewMember[] = Array.from({ length: 10 }, () => ({ name: "", role: "", image: "" }));

/** Services shown in the hero marquee. */
export const teamServices = [
  "ERP",
  "Mobile Application Development",
  "Web Development",
  "Google Ads",
  "Meta Ads",
  "SEO",
  "Digital Marketing",
  "Social Media Marketing",
  "Video Editing",
];
