export type PublicWebServicePayload = {
  name: string;
  slug: string;
  innerContent: string;
};

export type WebServiceNavItem = {
  name: string;
  slug: string;
};

export type WebServicePageMeta = {
  pageTitle: string;
  metaDescription: string;
};

export type WebServiceDetail = PublicWebServicePayload & WebServicePageMeta;
