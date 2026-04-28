import type { Metadata } from "next";
import Link from "next/link";
import {
  Search, FileText, Image, Code, BarChart3, Zap,
  ArrowRight, ExternalLink, Star,
} from "lucide-react";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "50+ Best Free Digital Tools Online 2026",
  description:
    "Browse all 50+ free digital tools on D4 Digit — SEO analyzers, text tools, image converters, coding formatters, productivity tools. No login, 100% free forever.",
  alternates: { canonical: absoluteUrl("/tools") },
  openGraph: {
    title: "50+ Best Free Digital Tools Online 2026 | D4 Digit",
    description: "Browse all 50+ free digital tools — SEO, text, image, coding, converters, productivity. No login required.",
    url: absoluteUrl("/tools"),
  },
};

const allTools = [
  {
    category: "SEO Tools",
    cat: "seo",
    color: "#6366f1",
    icon: Search,
    tools: [
      { name: "Meta Tag Analyzer", desc: "Analyze and validate meta tags for any URL", slug: "meta-tag-analyzer" },
      { name: "Keyword Density Checker", desc: "Check keyword frequency and density in content", slug: "keyword-density-checker" },
      { name: "Sitemap Generator", desc: "Generate XML sitemaps for your website", slug: "sitemap-generator" },
      { name: "Robots.txt Generator", desc: "Create and validate robots.txt files", slug: "robots-txt-generator" },
      { name: "Page Speed Checker", desc: "Analyze web page loading speed", slug: "page-speed-checker" },
      { name: "Backlink Checker", desc: "Check backlinks pointing to any domain", slug: "backlink-checker" },
      { name: "Domain Authority Checker", desc: "Check domain authority score", slug: "domain-authority-checker" },
      { name: "Schema Markup Generator", desc: "Generate JSON-LD structured data", slug: "schema-markup-generator" },
      { name: "Open Graph Checker", desc: "Validate Open Graph meta tags", slug: "open-graph-checker" },
      { name: "Canonical Tag Checker", desc: "Verify canonical URLs on any page", slug: "canonical-tag-checker" },
      { name: "Alt Text Checker", desc: "Check image alt attributes on any URL", slug: "alt-text-checker" },
      { name: "Heading Tag Extractor", desc: "Extract H1–H6 heading structure", slug: "heading-tag-extractor" },
    ],
  },
  {
    category: "Text Tools",
    cat: "text",
    color: "#8b5cf6",
    icon: FileText,
    tools: [
      { name: "Word Counter", desc: "Count words, characters, sentences, and paragraphs", slug: "word-counter" },
      { name: "Case Converter", desc: "Convert text between UPPER, lower, Title Case", slug: "case-converter" },
      { name: "Text Diff Tool", desc: "Compare two texts and highlight differences", slug: "text-diff" },
      { name: "Lorem Ipsum Generator", desc: "Generate placeholder lorem ipsum text", slug: "lorem-ipsum-generator" },
      { name: "Text Reverser", desc: "Reverse any text string instantly", slug: "text-reverser" },
      { name: "Duplicate Line Remover", desc: "Remove duplicate lines from text", slug: "duplicate-line-remover" },
      { name: "Text Sorter", desc: "Sort lines of text alphabetically", slug: "text-sorter" },
      { name: "Sentence Counter", desc: "Count sentences in any text", slug: "sentence-counter" },
      { name: "Reading Time Estimator", desc: "Estimate reading time for any content", slug: "reading-time-estimator" },
      { name: "Slug Generator", desc: "Convert text to URL-friendly slugs", slug: "slug-generator" },
      { name: "Text Encoder/Decoder", desc: "Encode and decode URL, Base64, HTML", slug: "text-encoder" },
      { name: "Find & Replace Tool", desc: "Find and replace text patterns", slug: "find-replace" },
      { name: "Whitespace Remover", desc: "Remove extra whitespace from text", slug: "whitespace-remover" },
      { name: "Character Frequency", desc: "Analyze character frequency in text", slug: "character-frequency" },
      { name: "Text to Binary", desc: "Convert text to binary code", slug: "text-to-binary" },
    ],
  },
  {
    category: "Image Tools",
    cat: "image",
    color: "#06b6d4",
    icon: Image,
    tools: [
      { name: "Image Compressor", desc: "Compress images without losing quality", slug: "image-compressor" },
      { name: "Image Converter", desc: "Convert images between PNG, JPG, WebP formats", slug: "image-converter" },
      { name: "Image Resizer", desc: "Resize images to any dimension", slug: "image-resizer" },
      { name: "Base64 Image Encoder", desc: "Convert images to Base64 string", slug: "base64-image-encoder" },
      { name: "Image to Text (OCR)", desc: "Extract text from images using OCR", slug: "image-to-text" },
      { name: "Color Picker", desc: "Pick colors from images in HEX, RGB, HSL", slug: "color-picker" },
      { name: "Favicon Generator", desc: "Generate favicons from any image", slug: "favicon-generator" },
      { name: "Image Cropper", desc: "Crop images to any size online", slug: "image-cropper" },
      { name: "SVG Optimizer", desc: "Optimize and minify SVG files", slug: "svg-optimizer" },
      { name: "Image Metadata Viewer", desc: "View EXIF metadata from images", slug: "image-metadata" },
    ],
  },
  {
    category: "Coding Tools",
    cat: "coding",
    color: "#10b981",
    icon: Code,
    tools: [
      { name: "JSON Validator", desc: "Validate and format JSON data", slug: "json-validator" },
      { name: "HTML Formatter", desc: "Beautify and format HTML code", slug: "html-formatter" },
      { name: "CSS Minifier", desc: "Minify CSS for faster load times", slug: "css-minifier" },
      { name: "JavaScript Minifier", desc: "Minify JavaScript files", slug: "js-minifier" },
      { name: "Regex Tester", desc: "Test and debug regular expressions", slug: "regex-tester" },
      { name: "SQL Formatter", desc: "Format and beautify SQL queries", slug: "sql-formatter" },
      { name: "Markdown Editor", desc: "Write and preview Markdown online", slug: "markdown-editor" },
      { name: "Code Diff Viewer", desc: "Compare code files side by side", slug: "code-diff" },
    ],
  },
  {
    category: "Converter Tools",
    cat: "converter",
    color: "#f59e0b",
    icon: BarChart3,
    tools: [
      { name: "Unit Converter", desc: "Convert between all measurement units", slug: "unit-converter" },
      { name: "Color Converter", desc: "Convert HEX, RGB, HSL, CMYK colors", slug: "color-converter" },
      { name: "Number Base Converter", desc: "Convert between binary, decimal, hex, octal", slug: "base-converter" },
      { name: "Temperature Converter", desc: "Convert Celsius, Fahrenheit, Kelvin", slug: "temperature-converter" },
      { name: "Currency Converter", desc: "Live currency conversion rates", slug: "currency-converter" },
      { name: "Time Zone Converter", desc: "Convert time between world time zones", slug: "timezone-converter" },
      { name: "File Size Converter", desc: "Convert between bytes, KB, MB, GB", slug: "file-size-converter" },
    ],
  },
  {
    category: "Productivity Tools",
    cat: "productivity",
    color: "#ef4444",
    icon: Zap,
    tools: [
      { name: "Password Generator", desc: "Generate strong, secure passwords", slug: "password-generator" },
      { name: "UUID Generator", desc: "Generate UUID v1, v4 identifiers", slug: "uuid-generator" },
      { name: "QR Code Generator", desc: "Create QR codes for any URL or text", slug: "qr-code-generator" },
      { name: "Timestamp Converter", desc: "Convert Unix timestamps to dates", slug: "timestamp-converter" },
      { name: "Random Number Generator", desc: "Generate random numbers in any range", slug: "random-number-generator" },
      { name: "IP Address Lookup", desc: "Look up IP address geolocation", slug: "ip-lookup" },
    ],
  },
];

export default function ToolsPage() {
  return (
    <>
      {/* Hero */}
      <section style={{ paddingTop: "140px", paddingBottom: "60px", textAlign: "center" }}>
        <div className="container">
          <div className="badge" style={{ marginBottom: "20px", display: "inline-flex" }}>
            <Star size={12} />
            50+ Free Tools
          </div>
          <h1 style={{ fontSize: "clamp(2.2rem,5vw,3.8rem)", marginBottom: "20px" }}>
            All Free <span className="gradient-text">Digital Tools</span> in One Place
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem", maxWidth: "580px", margin: "0 auto 40px" }}>
            Browse our complete collection of 50+ free digital tools. No registration, no fees —
            just powerful tools that work instantly in your browser.
          </p>
        </div>
      </section>

      {/* Tools by Category */}
      {allTools.map(({ category, color, icon: Icon, tools }) => (
        <section
          key={category}
          className="section"
          style={{ paddingTop: "60px", paddingBottom: "60px" }}
          aria-labelledby={`cat-${category}`}
        >
          <div className="container">
            <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "32px" }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  background: `${color}18`,
                  border: `1px solid ${color}30`,
                  borderRadius: "13px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color,
                }}
              >
                <Icon size={22} />
              </div>
              <div>
                <h2
                  id={`cat-${category}`}
                  style={{ fontSize: "1.5rem", marginBottom: "2px" }}
                >
                  {category}
                </h2>
                <p style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
                  {tools.length} tools available
                </p>
              </div>
            </div>

            <div
              style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "16px" }}
              className="tool-cards-grid"
            >
              {tools.map(({ name, desc, slug }) => (
                <Link
                  key={slug}
                  href={`/tools/${slug}`}
                  className="glow-card"
                  style={{ padding: "22px", display: "block" }}
                >
                  <h3 style={{ fontSize: "0.97rem", marginBottom: "8px", fontFamily: "var(--font-display)" }}>
                    {name}
                  </h3>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.83rem", lineHeight: 1.55, marginBottom: "14px" }}>
                    {desc}
                  </p>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      color,
                      fontSize: "0.82rem",
                      fontWeight: 600,
                      fontFamily: "var(--font-display)",
                    }}
                  >
                    Use Tool <ExternalLink size={13} />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section style={{ padding: "60px 0 100px" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <div className="badge" style={{ marginBottom: "20px", display: "inline-flex" }}>
            <Zap size={12} />
            New Tools Added Regularly
          </div>
          <h2 style={{ fontSize: "2rem", marginBottom: "16px" }}>
            Can&apos;t Find a Tool? <span className="gradient-text">Request It!</span>
          </h2>
          <p style={{ color: "var(--text-secondary)", marginBottom: "32px" }}>
            We&apos;re constantly adding new free digital tools. Let us know what you need.
          </p>
          <Link href="/contact" className="btn-accent">
            Request a Tool <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <style>{`
        @media(max-width:1100px){.tool-cards-grid{grid-template-columns:repeat(3,1fr)!important}}
        @media(max-width:760px){.tool-cards-grid{grid-template-columns:repeat(2,1fr)!important}}
        @media(max-width:480px){.tool-cards-grid{grid-template-columns:1fr!important}}
      `}</style>
    </>
  );
}
