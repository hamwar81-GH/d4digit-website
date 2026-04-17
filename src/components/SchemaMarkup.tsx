export function SchemaMarkup() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://d4digit.com/#organization",
    name: "D4 Digit",
    url: "https://d4digit.com",
    logo: {
      "@type": "ImageObject",
      url: "https://d4digit.com/logo.png",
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
    "@id": "https://d4digit.com/#website",
    name: "D4 Digit",
    url: "https://d4digit.com",
    description:
      "Best free digital tools online — SEO, text, image, coding & productivity tools in 2026.",
    publisher: { "@id": "https://d4digit.com/#organization" },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://d4digit.com/tools?search={search_term_string}",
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
      "https://d4digit.com/",
      "https://d4digit.com/tools",
      "https://d4digit.com/about",
      "https://d4digit.com/blog",
      "https://d4digit.com/contact",
      "https://d4digit.com/privacy-policy",
      "https://d4digit.com/terms-of-use",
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
