export type WdServiceType = {
  key: "static" | "dynamic" | "ecommerce";
  title: string;
  tagline: string[];
  body: string;
  points: string[];
  bestFor: string;
  imageAlt: string;
};

export type MiniKind = "static" | "dynamic" | "ecommerce";
