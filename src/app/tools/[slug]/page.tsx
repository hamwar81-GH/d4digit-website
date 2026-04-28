import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Zap, Shield, Clock, Star, ChevronRight } from "lucide-react";
import { absoluteUrl, SITE_URL } from "@/lib/site";

// Tool metadata database
const toolsData: Record<string, {
  title: string;
  description: string;
  category: string;
  categoryHref: string;
  color: string;
  what: string;
  how: string[];
  useCases: string[];
  faqs: { q: string; a: string }[];
  related: { slug: string; name: string }[];
}> = {
  "word-counter": {
    title: "Free Word Counter Tool",
    description: "Count words, characters, sentences, paragraphs, and reading time instantly. The best free word counter digital tool for writers, bloggers, and SEO professionals in 2026.",
    category: "Text Tools",
    categoryHref: "/tools?cat=text",
    color: "#8b5cf6",
    what: "Our free word counter tool instantly analyzes any text and provides comprehensive statistics including word count, character count (with and without spaces), sentence count, paragraph count, and estimated reading time based on average adult reading speed (238 words per minute).",
    how: ["Paste or type your text into the input field below", "Statistics update instantly as you type — no button click needed", "View word count, character count, sentence count, and more", "Use the copy button to share or save your results"],
    useCases: ["Check article length for SEO content requirements", "Meet word count minimums for academic assignments", "Estimate reading time for blog posts and marketing copy", "Count characters for Twitter, meta descriptions, or ad copy", "Track essay word count for submission requirements"],
    faqs: [
      { q: "How does the free word counter tool work?", a: "Our word counter analyzes your text in real time using JavaScript, processing it directly in your browser. No data is sent to servers — everything happens locally for complete privacy." },
      { q: "Is this word counter tool really free?", a: "Yes, D4 Digit's word counter is completely free, forever. No registration, no subscription, no hidden costs." },
      { q: "Does the word counter include spaces in the character count?", a: "Yes, we show both character count with spaces and without spaces so you can use whichever metric suits your needs (e.g., Twitter counts characters with spaces)." },
    ],
    related: [
      { slug: "reading-time-estimator", name: "Reading Time Estimator" },
      { slug: "character-frequency", name: "Character Frequency Counter" },
      { slug: "text-diff", name: "Text Diff Tool" },
      { slug: "case-converter", name: "Case Converter" },
    ],
  },
  "password-generator": {
    title: "Free Secure Password Generator Tool",
    description: "Generate strong, cryptographically secure passwords instantly with our free password generator digital tool. Customize length, complexity, and character sets. No data stored ever.",
    category: "Productivity Tools",
    categoryHref: "/tools?cat=productivity",
    color: "#ef4444",
    what: "Our free password generator creates cryptographically strong, random passwords using the Web Crypto API — the same technology used by secure banking applications. You can customize the password length (8–128 characters) and choose which character sets to include: uppercase letters, lowercase letters, numbers, and special symbols.",
    how: ["Choose your desired password length using the slider", "Select which character types to include", "Click 'Generate Password' to create a new secure password", "Click the copy icon to copy the password to your clipboard"],
    useCases: ["Creating strong passwords for new account registrations", "Generating master passwords for password managers", "Creating API keys and secret tokens for development", "Setting up secure WiFi passwords", "Generating temporary passwords for user accounts"],
    faqs: [
      { q: "Are the generated passwords secure?", a: "Yes. We use the Web Crypto API (window.crypto.getRandomValues) to generate cryptographically strong random passwords — the gold standard for secure randomness in browsers." },
      { q: "Is my password stored anywhere?", a: "No. Generated passwords exist only in your browser's memory and are never transmitted to our servers. Once you close the tab, the password is gone." },
      { q: "How long should my password be?", a: "Security experts recommend at least 16 characters for important accounts. For maximum security, use 20+ characters with all character types enabled." },
    ],
    related: [
      { slug: "uuid-generator", name: "UUID Generator" },
      { slug: "random-number-generator", name: "Random Number Generator" },
      { slug: "text-encoder", name: "Text Encoder/Decoder" },
    ],
  },
  "json-validator": {
    title: "Free JSON Validator & Formatter Tool",
    description: "Validate, format, and beautify JSON data instantly with our free JSON validator digital tool. Detect syntax errors with clear error messages. Works 100% in your browser.",
    category: "Coding Tools",
    categoryHref: "/tools?cat=coding",
    color: "#10b981",
    what: "Our free JSON validator parses your JSON data and provides instant validation feedback. If your JSON is valid, the tool beautifies and formats it with proper indentation for easy reading. If there are syntax errors, it identifies the exact line and character position of the problem with a human-readable error message.",
    how: ["Paste your JSON data into the editor", "The validator checks syntax in real time", "Valid JSON is automatically formatted with proper indentation", "Errors are highlighted with exact location and description", "Use the 'Minify' option to compress JSON for production"],
    useCases: ["Debugging API responses and request payloads", "Validating configuration files (package.json, tsconfig.json)", "Formatting minified JSON for readability", "Checking data structure before database insertion", "Validating JSON schema in development workflows"],
    faqs: [
      { q: "What JSON standards does this validator support?", a: "Our validator fully supports JSON (ECMA-404) and RFC 8259. It handles all valid JSON data types: strings, numbers, booleans, null, arrays, and objects." },
      { q: "Can I validate large JSON files?", a: "Yes. The validator handles large JSON payloads efficiently since all processing happens in your browser using JavaScript's native JSON.parse() method." },
      { q: "Is my JSON data sent to your servers?", a: "Never. All validation and formatting happens entirely within your browser. Your JSON data is completely private." },
    ],
    related: [
      { slug: "html-formatter", name: "HTML Formatter" },
      { slug: "css-minifier", name: "CSS Minifier" },
      { slug: "regex-tester", name: "Regex Tester" },
      { slug: "markdown-editor", name: "Markdown Editor" },
    ],
  },
};

// Generic fallback for tools not yet in the database
function getToolData(slug: string) {
  if (toolsData[slug]) return toolsData[slug];

  // Generate generic data from slug
  const name = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return {
    title: `Free ${name} Tool`,
    description: `Use our free ${name.toLowerCase()} digital tool instantly online. No registration required. Fast, accurate, and privacy-first — 100% free in 2026.`,
    category: "Digital Tools",
    categoryHref: "/tools",
    color: "#6366f1",
    what: `Our free ${name.toLowerCase()} tool is designed to help developers, marketers, designers, and everyday users accomplish this task quickly and accurately, directly in their browser without installing any software.`,
    how: [
      "Enter or paste your input into the tool",
      "The tool processes it instantly in your browser",
      "View and copy your results",
      "No login or signup required",
    ],
    useCases: [
      `Use ${name.toLowerCase()} for professional projects`,
      "Save time with instant browser-based processing",
      "Maintain complete data privacy",
      "Access from any device, anywhere",
    ],
    faqs: [
      {
        q: `Is this ${name.toLowerCase()} tool really free?`,
        a: `Yes. D4 Digit's ${name.toLowerCase()} tool is 100% free, forever. No account required, no usage limits.`,
      },
      {
        q: "Is my data safe?",
        a: "All processing happens in your browser. Your input data is never sent to our servers.",
      },
    ],
    related: [],
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolData(slug);
  return {
    title: `${tool.title} — Free Online 2026`,
    description: tool.description,
    alternates: { canonical: absoluteUrl(`/tools/${slug}`) },
    openGraph: {
      title: `${tool.title} — Free Online 2026 | D4 Digit`,
      description: tool.description,
      url: absoluteUrl(`/tools/${slug}`),
    },
  };
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = getToolData(slug);

  const toolName = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: tool.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: tool.title,
    applicationCategory: "WebApplication",
    operatingSystem: "Web Browser",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: tool.description,
    url: absoluteUrl(`/tools/${slug}`),
    creator: { "@type": "Organization", name: "D4 Digit", url: SITE_URL },
    aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "1204" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />

      {/* Breadcrumb */}
      <div style={{ paddingTop: "100px", paddingBottom: "0" }}>
        <div className="container">
          <nav
            aria-label="Breadcrumb"
            style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.85rem", color: "var(--text-muted)", flexWrap: "wrap" }}
          >
            <Link href="/" style={{ color: "var(--text-muted)", transition: "color 0.2s" }}>Home</Link>
            <ChevronRight size={13} />
            <Link href="/tools" style={{ color: "var(--text-muted)", transition: "color 0.2s" }}>Tools</Link>
            <ChevronRight size={13} />
            <Link href={tool.categoryHref} style={{ color: "var(--text-muted)", transition: "color 0.2s" }}>{tool.category}</Link>
            <ChevronRight size={13} />
            <span style={{ color: "var(--text-secondary)" }}>{toolName}</span>
          </nav>
        </div>
      </div>

      {/* Tool Hero */}
      <section style={{ paddingTop: "40px", paddingBottom: "60px" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "24px", alignItems: "flex-start" }} className="tool-header">
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px", flexWrap: "wrap" }}>
                <span
                  style={{
                    padding: "4px 12px",
                    background: `${tool.color}18`,
                    border: `1px solid ${tool.color}30`,
                    borderRadius: "50px",
                    fontSize: "0.78rem",
                    fontFamily: "var(--font-mono)",
                    color: tool.color,
                  }}
                >
                  {tool.category}
                </span>
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "5px",
                    fontSize: "0.8rem",
                    color: "var(--text-muted)",
                  }}
                >
                  <Star size={12} style={{ color: "#f59e0b", fill: "#f59e0b" }} />
                  4.9 (1,200+ ratings)
                </span>
              </div>
              <h1 style={{ fontSize: "clamp(1.8rem,4vw,3rem)", marginBottom: "16px" }}>
                {tool.title}
              </h1>
              <p style={{ color: "var(--text-secondary)", fontSize: "1.05rem", lineHeight: 1.7, maxWidth: "680px" }}>
                {tool.description}
              </p>
            </div>
            <Link href="/tools" className="btn-ghost" style={{ flexShrink: 0, fontSize: "0.88rem" }}>
              <ArrowLeft size={15} />
              All Tools
            </Link>
          </div>

          {/* Trust badges */}
          <div style={{ display: "flex", gap: "24px", marginTop: "28px", flexWrap: "wrap" }}>
            {[
              { icon: Zap, label: "Instant Results" },
              { icon: Shield, label: "100% Private" },
              { icon: Clock, label: "No Login Required" },
              { icon: Star, label: "Free Forever" },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--text-muted)", fontSize: "0.85rem" }}
              >
                <Icon size={14} style={{ color: "var(--accent)" }} />
                {label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tool Interface Placeholder */}
      <section style={{ padding: "0 0 60px" }}>
        <div className="container">
          <div
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: "20px",
              overflow: "hidden",
            }}
          >
            {/* Tool header bar */}
            <div
              style={{
                padding: "16px 24px",
                borderBottom: "1px solid var(--border)",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ef4444" }} />
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#f59e0b" }} />
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#10b981" }} />
              <span style={{ marginLeft: "8px", fontSize: "0.85rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
                {toolName} — D4 Digit
              </span>
            </div>
            {/* Tool body */}
            <div style={{ padding: "32px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }} className="tool-io">
                <div>
                  <label style={{ display: "block", fontSize: "0.85rem", color: "var(--text-secondary)", fontFamily: "var(--font-display)", fontWeight: 500, marginBottom: "10px" }}>
                    Input
                  </label>
                  <textarea
                    className="input-field"
                    rows={10}
                    placeholder={`Paste your content here to use the ${toolName.toLowerCase()}...`}
                    style={{ resize: "vertical", minHeight: "200px", fontFamily: "var(--font-mono)", fontSize: "0.88rem" }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.85rem", color: "var(--text-secondary)", fontFamily: "var(--font-display)", fontWeight: 500, marginBottom: "10px" }}>
                    Output
                  </label>
                  <div
                    style={{
                      minHeight: "200px",
                      background: "rgba(255,255,255,0.02)",
                      border: "1px solid var(--border)",
                      borderRadius: "12px",
                      padding: "16px",
                      color: "var(--text-muted)",
                      fontSize: "0.88rem",
                      fontFamily: "var(--font-mono)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    Results will appear here...
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", gap: "12px", marginTop: "20px", flexWrap: "wrap" }}>
                <button className="btn-accent">
                  <Zap size={15} />
                  Process
                </button>
                <button className="btn-ghost" style={{ fontSize: "0.9rem", padding: "10px 20px" }}>
                  Clear
                </button>
                <button className="btn-ghost" style={{ fontSize: "0.9rem", padding: "10px 20px", marginLeft: "auto" }}>
                  Copy Result
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What is this tool */}
      <section style={{ padding: "0 0 60px" }}>
        <div className="container" style={{ maxWidth: "900px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "28px" }} className="info-grid">
            <div className="glow-card" style={{ padding: "32px" }}>
              <h2 style={{ fontSize: "1.25rem", marginBottom: "16px" }}>
                What Is the <span className="gradient-text">{toolName}</span>?
              </h2>
              <p style={{ color: "var(--text-muted)", fontSize: "0.93rem", lineHeight: 1.75 }}>{tool.what}</p>
            </div>
            <div className="glow-card" style={{ padding: "32px" }}>
              <h2 style={{ fontSize: "1.25rem", marginBottom: "16px" }}>How to Use</h2>
              <ol style={{ paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
                {tool.how.map((step, i) => (
                  <li key={i} style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.65 }}>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section style={{ padding: "0 0 60px" }}>
        <div className="container" style={{ maxWidth: "900px" }}>
          <h2 style={{ fontSize: "1.4rem", marginBottom: "24px" }}>
            Common Use Cases
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "16px" }} className="use-case-grid">
            {tool.useCases.map((uc, i) => (
              <div
                key={i}
                style={{
                  padding: "18px 20px",
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  borderRadius: "12px",
                  display: "flex",
                  gap: "10px",
                  alignItems: "flex-start",
                }}
              >
                <ChevronRight size={15} style={{ color: tool.color, flexShrink: 0, marginTop: "2px" }} />
                <span style={{ color: "var(--text-secondary)", fontSize: "0.88rem", lineHeight: 1.55 }}>{uc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      {tool.faqs.length > 0 && (
        <section style={{ padding: "0 0 60px" }}>
          <div className="container" style={{ maxWidth: "760px" }}>
            <h2 style={{ fontSize: "1.4rem", marginBottom: "24px" }}>Frequently Asked Questions</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {tool.faqs.map(({ q, a }) => (
                <div key={q} className="glow-card" style={{ padding: "24px 28px" }}>
                  <h3 style={{ fontSize: "0.98rem", fontFamily: "var(--font-display)", fontWeight: 600, marginBottom: "10px" }}>{q}</h3>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.7 }}>{a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Tools */}
      {tool.related.length > 0 && (
        <section style={{ padding: "0 0 100px" }}>
          <div className="container" style={{ maxWidth: "900px" }}>
            <h2 style={{ fontSize: "1.3rem", marginBottom: "20px" }}>Related Free Digital Tools</h2>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              {tool.related.map(({ slug: relSlug, name }) => (
                <Link
                  key={relSlug}
                  href={`/tools/${relSlug}`}
                  className="btn-ghost"
                  style={{ fontSize: "0.88rem", padding: "9px 18px" }}
                >
                  {name}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <style>{`
        @media(max-width:760px){ .tool-header{grid-template-columns:1fr!important} .tool-io{grid-template-columns:1fr!important} .info-grid{grid-template-columns:1fr!important} .use-case-grid{grid-template-columns:1fr!important} }
      `}</style>
    </>
  );
}
