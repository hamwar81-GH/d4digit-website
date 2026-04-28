import type { Metadata } from "next";
import Link from "next/link";
import { Map, Search, FileText, Image, Code, BarChart3, Zap, BookOpen, Users } from "lucide-react";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sitemap — All Pages on D4 Digit Digital Tools Platform",
  description:
    "Browse the complete HTML sitemap of D4 Digit. Find all free digital tools, blog posts, and pages organized by category for easy navigation.",
  alternates: { canonical: absoluteUrl("/sitemap") },
  robots: { index: true, follow: true },
};

const siteMap = [
  {
    category: "Main Pages",
    icon: Map,
    color: "#6366f1",
    links: [
      { href: "/", label: "Home", desc: "D4 Digit homepage — free digital tools platform" },
      { href: "/tools", label: "All Tools", desc: "Browse all 50+ free digital tools" },
      { href: "/blog", label: "Blog", desc: "Digital tools tips, guides & SEO tutorials" },
      { href: "/templates", label: "Templates", desc: "Ready-to-use digital templates" },
      { href: "/about", label: "About Us", desc: "Our story, mission, and team" },
      { href: "/contact", label: "Contact Us", desc: "Get in touch with the D4 Digit team" },
      { href: "/authors", label: "Authors & Team", desc: "Meet the experts behind D4 Digit" },
    ],
  },
  {
    category: "SEO Tools",
    icon: Search,
    color: "#6366f1",
    links: [
      { href: "/tools/meta-tag-analyzer", label: "Meta Tag Analyzer", desc: "Analyze and validate meta tags" },
      { href: "/tools/keyword-density-checker", label: "Keyword Density Checker", desc: "Check keyword frequency in content" },
      { href: "/tools/sitemap-generator", label: "Sitemap Generator", desc: "Generate XML sitemaps" },
      { href: "/tools/robots-txt-generator", label: "Robots.txt Generator", desc: "Create robots.txt files" },
      { href: "/tools/schema-markup-generator", label: "Schema Markup Generator", desc: "Generate JSON-LD structured data" },
      { href: "/tools/open-graph-checker", label: "Open Graph Checker", desc: "Validate OG meta tags" },
    ],
  },
  {
    category: "Text Tools",
    icon: FileText,
    color: "#8b5cf6",
    links: [
      { href: "/tools/word-counter", label: "Word Counter", desc: "Count words, characters, and more" },
      { href: "/tools/case-converter", label: "Case Converter", desc: "Convert text between cases" },
      { href: "/tools/text-diff", label: "Text Diff Tool", desc: "Compare two texts" },
      { href: "/tools/lorem-ipsum-generator", label: "Lorem Ipsum Generator", desc: "Generate placeholder text" },
      { href: "/tools/slug-generator", label: "Slug Generator", desc: "Convert text to URL slugs" },
      { href: "/tools/reading-time-estimator", label: "Reading Time Estimator", desc: "Estimate content reading time" },
    ],
  },
  {
    category: "Image Tools",
    icon: Image,
    color: "#06b6d4",
    links: [
      { href: "/tools/image-compressor", label: "Image Compressor", desc: "Compress images losslessly" },
      { href: "/tools/image-converter", label: "Image Converter", desc: "Convert between image formats" },
      { href: "/tools/image-resizer", label: "Image Resizer", desc: "Resize images online" },
      { href: "/tools/base64-image-encoder", label: "Base64 Image Encoder", desc: "Convert images to Base64" },
      { href: "/tools/color-picker", label: "Color Picker", desc: "Pick colors from any image" },
      { href: "/tools/favicon-generator", label: "Favicon Generator", desc: "Generate favicons" },
    ],
  },
  {
    category: "Coding Tools",
    icon: Code,
    color: "#10b981",
    links: [
      { href: "/tools/json-validator", label: "JSON Validator", desc: "Validate and format JSON" },
      { href: "/tools/html-formatter", label: "HTML Formatter", desc: "Beautify HTML code" },
      { href: "/tools/css-minifier", label: "CSS Minifier", desc: "Minify CSS files" },
      { href: "/tools/js-minifier", label: "JavaScript Minifier", desc: "Minify JavaScript files" },
      { href: "/tools/regex-tester", label: "Regex Tester", desc: "Test regular expressions" },
      { href: "/tools/markdown-editor", label: "Markdown Editor", desc: "Write and preview Markdown" },
    ],
  },
  {
    category: "Converter Tools",
    icon: BarChart3,
    color: "#f59e0b",
    links: [
      { href: "/tools/unit-converter", label: "Unit Converter", desc: "Convert measurement units" },
      { href: "/tools/color-converter", label: "Color Converter", desc: "Convert color formats" },
      { href: "/tools/base-converter", label: "Number Base Converter", desc: "Binary, decimal, hex converter" },
      { href: "/tools/temperature-converter", label: "Temperature Converter", desc: "Celsius, Fahrenheit, Kelvin" },
      { href: "/tools/timezone-converter", label: "Time Zone Converter", desc: "Convert world time zones" },
      { href: "/tools/file-size-converter", label: "File Size Converter", desc: "Bytes, KB, MB, GB converter" },
    ],
  },
  {
    category: "Productivity Tools",
    icon: Zap,
    color: "#ef4444",
    links: [
      { href: "/tools/password-generator", label: "Password Generator", desc: "Generate secure passwords" },
      { href: "/tools/uuid-generator", label: "UUID Generator", desc: "Generate UUIDs online" },
      { href: "/tools/qr-code-generator", label: "QR Code Generator", desc: "Create QR codes" },
      { href: "/tools/timestamp-converter", label: "Timestamp Converter", desc: "Convert Unix timestamps" },
      { href: "/tools/random-number-generator", label: "Random Number Generator", desc: "Generate random numbers" },
    ],
  },
  {
    category: "Blog Articles",
    icon: BookOpen,
    color: "#8b5cf6",
    links: [
      { href: "/blog/best-free-seo-tools-2026", label: "10 Best Free SEO Tools 2026", desc: "Top free SEO digital tools for professionals" },
      { href: "/blog/keyword-density-guide", label: "Keyword Density Guide", desc: "How to optimize keyword density" },
      { href: "/blog/image-compression-guide", label: "Image Compression Guide", desc: "Compress images without losing quality" },
      { href: "/blog/json-validation-guide", label: "JSON Validation Guide", desc: "Common JSON errors and fixes" },
      { href: "/blog/word-counter-productivity", label: "Word Count & SEO", desc: "Why word count matters for SEO" },
    ],
  },
  {
    category: "Legal & Info Pages",
    icon: Users,
    color: "#6366f1",
    links: [
      { href: "/privacy-policy", label: "Privacy Policy", desc: "How we protect your data" },
      { href: "/terms-of-use", label: "Terms of Use", desc: "Platform usage terms and conditions" },
      { href: "/cookies-policy", label: "Cookies Policy", desc: "Our cookie usage explained" },
      { href: "/editorial-guidelines", label: "Editorial Guidelines", desc: "Our content standards and EEAT commitment" },
      { href: "/sitemap", label: "HTML Sitemap", desc: "All pages on D4 Digit" },
    ],
  },
];

export default function SitemapPage() {
  return (
    <section style={{ paddingTop: "140px", paddingBottom: "100px" }}>
      <div className="container">
        <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "20px" }}>
          <div
            style={{
              width: 52,
              height: 52,
              background: "rgba(99,102,241,0.1)",
              borderRadius: "15px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--accent)",
              border: "1px solid rgba(99,102,241,0.2)",
            }}
          >
            <Map size={26} />
          </div>
          <div>
            <h1 style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)" }}>HTML Sitemap</h1>
          </div>
        </div>
        <p style={{ color: "var(--text-secondary)", fontSize: "1.05rem", marginBottom: "60px", maxWidth: "600px" }}>
          A complete overview of all pages on D4 Digit. Find any free digital tool, blog post,
          or information page quickly using this site map.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "28px" }} className="sitemap-grid">
          {siteMap.map(({ category, icon: Icon, color, links }) => (
            <div key={category}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: "10px",
                    background: `${color}18`,
                    border: `1px solid ${color}30`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color,
                  }}
                >
                  <Icon size={17} />
                </div>
                <h2 style={{ fontSize: "0.95rem", fontFamily: "var(--font-display)", fontWeight: 700 }}>
                  {category}
                </h2>
              </div>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "4px" }}>
                {links.map(({ href, label, desc }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      style={{ display: "block", padding: "8px 12px", borderRadius: "8px", transition: "background 0.2s" }}
                      title={desc}
                    >
                      <span style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--text-secondary)", fontSize: "0.88rem" }}>
                        <span style={{ width: 5, height: 5, borderRadius: "50%", background: color, flexShrink: 0 }} />
                        {label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media(max-width:900px){ .sitemap-grid{grid-template-columns:repeat(2,1fr)!important} }
        @media(max-width:560px){ .sitemap-grid{grid-template-columns:1fr!important} }
      `}</style>
    </section>
  );
}
