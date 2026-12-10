import "server-only";

import { siteConfig } from "@/lib/site";

function jsonLd(data: unknown) {
  return {
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  };
}

export function SiteJsonLd() {
  const base = siteConfig.siteUrl.replace(/\/$/, "");

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: base,
    email: siteConfig.contactEmail,
    logo: `${base}/odoo-bangladesh-Primary-brand-kit/odoo-bd-brand/assets/logo/lockup-primary.svg`,
    image: `${base}/odoo-bangladesh-Primary-brand-kit/logo-primary-1200.png`,
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: base,
    description: siteConfig.description,
    inLanguage: "en",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(organization)}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(website)} />
    </>
  );
}
