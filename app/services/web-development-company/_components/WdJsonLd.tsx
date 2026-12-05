import { buildWebDevelopmentJsonLd } from "@/app/services/web-development-company/_services/webDevelopmentSeo.service";

export function WdJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(buildWebDevelopmentJsonLd()) }}
    />
  );
}
