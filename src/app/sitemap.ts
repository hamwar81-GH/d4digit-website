import type { MetadataRoute } from "next";

const BASE_URL = "https://d4digit.com";

const toolSlugs = [
  // SEO Tools
  "meta-tag-analyzer","keyword-density-checker","sitemap-generator","robots-txt-generator",
  "page-speed-checker","backlink-checker","domain-authority-checker","schema-markup-generator",
  "open-graph-checker","canonical-tag-checker","alt-text-checker","heading-tag-extractor",
  // Text Tools
  "word-counter","case-converter","text-diff","lorem-ipsum-generator","text-reverser",
  "duplicate-line-remover","text-sorter","sentence-counter","reading-time-estimator",
  "slug-generator","text-encoder","find-replace","whitespace-remover","character-frequency","text-to-binary",
  // Image Tools
  "image-compressor","image-converter","image-resizer","base64-image-encoder","image-to-text",
  "color-picker","favicon-generator","image-cropper","svg-optimizer","image-metadata",
  // Coding Tools
  "json-validator","html-formatter","css-minifier","js-minifier","regex-tester",
  "sql-formatter","markdown-editor","code-diff",
  // Converter Tools
  "unit-converter","color-converter","base-converter","temperature-converter",
  "currency-converter","timezone-converter","file-size-converter",
  // Productivity Tools
  "password-generator","uuid-generator","qr-code-generator","timestamp-converter",
  "random-number-generator","ip-lookup",
];

const blogSlugs = [
  "best-free-seo-tools-2026",
  "keyword-density-guide",
  "image-compression-guide",
  "json-validation-guide",
  "word-counter-productivity",
  "password-security-guide",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: now, changeFrequency: "daily", priority: 1.0 },
    { url: `${BASE_URL}/tools`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/authors`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/editorial-guidelines`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE_URL}/privacy-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE_URL}/terms-of-use`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE_URL}/cookies-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE_URL}/sitemap`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
  ];

  const toolPages: MetadataRoute.Sitemap = toolSlugs.map((slug) => ({
    url: `${BASE_URL}/tools/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const blogPages: MetadataRoute.Sitemap = blogSlugs.map((slug) => ({
    url: `${BASE_URL}/blog/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...toolPages, ...blogPages];
}
