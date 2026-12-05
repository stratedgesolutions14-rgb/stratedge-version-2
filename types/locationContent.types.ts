export type TextCard = { title: string; description: string };

export type IconCard = { title: string; description: string; icon: string };

export type IndustryItem = { label: string; icon: string };

export type FaqItem = { question: string; answer: string };

export type LocationDocumentSection = { heading: string; paragraphs: string[] };

export type LocationDocumentPage = {
  heroTitle: string;
  overviewParagraphs: string[];
  sections: LocationDocumentSection[];
};

export type LocationInnerPageContent = {
  documentPage?: LocationDocumentPage;
  intro: {
    heading: string;
    paragraphs: string[];
    imageSrc: string;
    imageAlt: string;
  };
  whyChoose: {
    heading: string;
    subtitle: string;
    points: string[];
  };
  services: {
    heading: string;
    subtitle: string;
    items: IconCard[];
  };
  technologies: {
    heading: string;
    subtitle: string;
    items: string[];
  };
  process: {
    heading: string;
    subtitle: string;
    steps: IconCard[];
  };
  industries: {
    heading: string;
    subtitle: string;
    items: IndustryItem[];
    footerText: string;
    footerHighlight: string;
  };
  benefits: {
    heading: string;
    subtitle: string;
    imageSrc: string;
    imageAlt: string;
    items: IconCard[];
  };
  compactBenefits: {
    heading: string;
    subtitle: string;
    items: IconCard[];
  };
  closingNote: {
    text: string;
    highlight: string;
  };
  faq: {
    heading: string;
    subtitle: string;
    items: FaqItem[];
  };
};
