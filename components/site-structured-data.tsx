import { siteConfig } from "@/lib/site";

export function SiteStructuredData() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "AlAinI",
    alternateName: "AlAinI Arabic Knowledge Infrastructure",
    url: siteConfig.url,
    logo: `${siteConfig.url}/images/logo.png`,
    email: siteConfig.contactEmail,
    description: "Arabic knowledge infrastructure connecting AI projects with academic and specialist content through publishers and rights holders.",
    parentOrganization: {
      "@type": "Organization",
      name: "University Book House",
      description: "UAE-based academic publisher and distributor serving the GCC since 1986.",
    },
  };
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "AlAinI",
    url: siteConfig.url,
    inLanguage: ["en", "ar"],
  };
  const safeJson = (value: object) => JSON.stringify(value).replace(/</g, "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson(organization) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson(website) }} />
    </>
  );
}
