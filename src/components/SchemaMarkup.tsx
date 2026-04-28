import { absoluteUrl, SITE_URL } from "@/lib/site";

export function SchemaMarkup() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "D4 Digit",
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/logo.png"),
      width: 200,
      height: 60,
    },
    description:
      "D4 Digit is a free digital tools platform offering 50+ tools for SEO, text processing, image editing, coding, and productivity.",
    email: "contact@d4digit.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "123 Digital Ave",
      addressLocality: "San Francisco",
      addressRegion: "CA",
      postalCode: "94102",
      addressCountry: "US",
    },
    sameAs: [
      "https://twitter.com/d4digit",
      "https://github.com/d4digit",
      "https://linkedin.com/company/d4digit",
      "https://facebook.com/d4digit",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      email: "contact@d4digit.com",
      contactType: "customer support",
      availableLanguage: "English",
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "D4 Digit",
    url: SITE_URL,
    description:
      "Best free digital tools online — SEO, text, image, coding & productivity tools in 2026.",
    publisher: { "@id": `${SITE_URL}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${absoluteUrl("/tools")}?search={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  const siteNavSchema = {
    "@context": "https://schema.org",
    "@type": "SiteNavigationElement",
    name: [
      "Home",
      "Tools",
      "About",
      "Blog",
      "Contact",
      "Privacy Policy",
      "Terms of Use",
    ],
    url: [
      absoluteUrl("/"),
      absoluteUrl("/tools"),
      absoluteUrl("/about"),
      absoluteUrl("/blog"),
      absoluteUrl("/contact"),
      absoluteUrl("/privacy-policy"),
      absoluteUrl("/terms-of-use"),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(siteNavSchema) }}
      />
    </>
  );
}
