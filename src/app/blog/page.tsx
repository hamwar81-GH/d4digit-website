import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Clock, ArrowRight, Zap } from "lucide-react";
import { absoluteUrl, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog — Digital Tools Tips, Guides & SEO Tutorials 2026",
  description:
    "Read expert guides, tutorials, and tips on digital tools, SEO, web development, and productivity on the D4 Digit blog. Updated weekly in 2026.",
  alternates: { canonical: absoluteUrl("/blog") },
  openGraph: {
    title: "Blog — Digital Tools Tips, Guides & SEO Tutorials 2026 | D4 Digit",
    description: "Expert guides and tutorials on digital tools, SEO, web development, and productivity.",
    url: absoluteUrl("/blog"),
  },
};

const posts = [
  {
    slug: "best-free-seo-tools-2026",
    title: "10 Best Free SEO Digital Tools You Must Use in 2026",
    excerpt: "Discover the top free SEO tools that professional marketers rely on to boost rankings, analyze competitors, and drive organic traffic in 2026.",
    category: "SEO Tools",
    catColor: "#6366f1",
    author: "Sarah Mitchell",
    authorRole: "SEO Lead",
    date: "Jan 15, 2026",
    readTime: "8 min read",
    featured: true,
  },
  {
    slug: "keyword-density-guide",
    title: "Keyword Density: What Is It and How to Optimize It Correctly",
    excerpt: "Learn what keyword density means in 2026 SEO, the ideal percentage range, and how to use our free keyword density checker to improve your content.",
    category: "SEO Tools",
    catColor: "#6366f1",
    author: "James Carter",
    authorRole: "Content Strategist",
    date: "Jan 10, 2026",
    readTime: "6 min read",
    featured: false,
  },
  {
    slug: "image-compression-guide",
    title: "How to Compress Images Without Losing Quality — Complete Guide",
    excerpt: "Image size impacts SEO and user experience dramatically. This guide explains compression formats, tools, and best practices for web-optimized images.",
    category: "Image Tools",
    catColor: "#06b6d4",
    author: "Priya Sharma",
    authorRole: "Frontend Engineer",
    date: "Jan 5, 2026",
    readTime: "7 min read",
    featured: false,
  },
  {
    slug: "json-validation-guide",
    title: "JSON Validation: Common Errors and How to Fix Them Fast",
    excerpt: "Invalid JSON causes silent bugs and API failures. Learn the most common JSON errors, how to spot them, and use our free JSON validator to fix them instantly.",
    category: "Coding Tools",
    catColor: "#10b981",
    author: "Alex Kim",
    authorRole: "Backend Developer",
    date: "Dec 28, 2025",
    readTime: "5 min read",
    featured: false,
  },
  {
    slug: "word-counter-productivity",
    title: "Why Word Count Matters for SEO Content — And How to Track It",
    excerpt: "Content length still influences SEO rankings. Discover the ideal word counts for different content types and how to use our free word counter effectively.",
    category: "Text Tools",
    catColor: "#8b5cf6",
    author: "Sarah Mitchell",
    authorRole: "SEO Lead",
    date: "Dec 20, 2025",
    readTime: "6 min read",
    featured: false,
  },
  {
    slug: "password-security-guide",
    title: "How to Create Unbreakable Passwords with a Free Password Generator",
    excerpt: "Weak passwords are the #1 cause of data breaches. Learn what makes a strong password and how to use our free password generator to stay secure in 2026.",
    category: "Productivity Tools",
    catColor: "#ef4444",
    author: "James Carter",
    authorRole: "Content Strategist",
    date: "Dec 15, 2025",
    readTime: "5 min read",
    featured: false,
  },
];

const blogSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "D4 Digit Blog",
  url: absoluteUrl("/blog"),
  description: "Expert guides, tutorials, and tips on digital tools, SEO, and web productivity.",
  publisher: {
    "@type": "Organization",
    name: "D4 Digit",
    url: SITE_URL,
  },
  blogPost: posts.map((p) => ({
    "@type": "BlogPosting",
    headline: p.title,
    description: p.excerpt,
    url: absoluteUrl(`/blog/${p.slug}`),
    datePublished: p.date,
    author: { "@type": "Person", name: p.author },
  })),
};

export default function BlogPage() {
  const featured = posts[0];
  const rest = posts.slice(1);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />

      {/* Hero */}
      <section style={{ paddingTop: "140px", paddingBottom: "60px", textAlign: "center" }}>
        <div className="container" style={{ maxWidth: "700px" }}>
          <div className="badge" style={{ marginBottom: "20px", display: "inline-flex" }}>
            <BookOpen size={12} />
            D4 Digit Blog
          </div>
          <h1 style={{ fontSize: "clamp(2.2rem,5vw,3.8rem)", marginBottom: "20px" }}>
            Digital Tools Tips,{" "}
            <span className="gradient-text">Guides & Tutorials</span>
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem", lineHeight: 1.7 }}>
            Expert articles on SEO, digital tools, web development, and productivity —
            written by the D4 Digit team to help you work smarter in 2026.
          </p>
        </div>
      </section>

      {/* Featured Post */}
      <section style={{ padding: "0 0 60px" }}>
        <div className="container">
          <Link
            href={`/blog/${featured.slug}`}
            className="glow-card"
            style={{ display: "block", padding: "48px", position: "relative", overflow: "hidden" }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: "radial-gradient(ellipse at 20% 50%, rgba(99,102,241,0.08) 0%, transparent 70%)",
                pointerEvents: "none",
              }}
            />
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px", flexWrap: "wrap" }}>
              <span
                style={{
                  padding: "4px 12px",
                  background: `${featured.catColor}18`,
                  border: `1px solid ${featured.catColor}30`,
                  borderRadius: "50px",
                  fontSize: "0.78rem",
                  fontFamily: "var(--font-mono)",
                  color: featured.catColor,
                }}
              >
                {featured.category}
              </span>
              <span
                style={{
                  padding: "4px 12px",
                  background: "rgba(99,102,241,0.1)",
                  border: "1px solid rgba(99,102,241,0.25)",
                  borderRadius: "50px",
                  fontSize: "0.78rem",
                  fontFamily: "var(--font-mono)",
                  color: "#a5b4fc",
                }}
              >
                ⭐ Featured
              </span>
            </div>
            <h2
              style={{
                fontSize: "clamp(1.5rem,3vw,2.2rem)",
                marginBottom: "16px",
                maxWidth: "700px",
              }}
            >
              {featured.title}
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "1.05rem", lineHeight: 1.7, maxWidth: "680px", marginBottom: "28px" }}>
              {featured.excerpt}
            </p>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "16px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    background: "var(--gradient)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    fontSize: "0.85rem",
                    fontWeight: 700,
                    fontFamily: "var(--font-display)",
                  }}
                >
                  {featured.author[0]}
                </div>
                <div>
                  <div style={{ fontSize: "0.9rem", fontWeight: 600, fontFamily: "var(--font-display)" }}>{featured.author}</div>
                  <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{featured.date} · {featured.readTime}</div>
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  color: "var(--accent)",
                  fontFamily: "var(--font-display)",
                  fontWeight: 600,
                  fontSize: "0.9rem",
                }}
              >
                Read Article <ArrowRight size={15} />
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* All Posts Grid */}
      <section style={{ padding: "0 0 100px" }}>
        <div className="container">
          <h2 style={{ fontSize: "1.4rem", marginBottom: "32px" }}>Latest Articles</h2>
          <div
            style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "24px" }}
            className="blog-grid"
          >
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="glow-card"
                style={{ padding: "28px", display: "block" }}
              >
                <div style={{ marginBottom: "16px" }}>
                  <span
                    style={{
                      padding: "4px 11px",
                      background: `${post.catColor}18`,
                      border: `1px solid ${post.catColor}30`,
                      borderRadius: "50px",
                      fontSize: "0.76rem",
                      fontFamily: "var(--font-mono)",
                      color: post.catColor,
                    }}
                  >
                    {post.category}
                  </span>
                </div>
                <h3 style={{ fontSize: "1.05rem", marginBottom: "12px", lineHeight: 1.4 }}>{post.title}</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.88rem", lineHeight: 1.6, marginBottom: "20px" }}>
                  {post.excerpt}
                </p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <div
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: "50%",
                        background: "var(--gradient)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "white",
                        fontSize: "0.75rem",
                        fontWeight: 700,
                      }}
                    >
                      {post.author[0]}
                    </div>
                    <span style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>{post.author}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "4px", color: "var(--text-muted)", fontSize: "0.8rem" }}>
                    <Clock size={12} />{post.readTime}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section style={{ padding: "0 0 100px" }}>
        <div className="container" style={{ maxWidth: "680px", textAlign: "center" }}>
          <div
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: "24px",
              padding: "48px 40px",
            }}
          >
            <div style={{ fontSize: "2.5rem", marginBottom: "16px" }}>📬</div>
            <h2 style={{ fontSize: "1.7rem", marginBottom: "12px" }}>
              Get <span className="gradient-text">Weekly Tips</span> in Your Inbox
            </h2>
            <p style={{ color: "var(--text-muted)", marginBottom: "28px", fontSize: "0.95rem" }}>
              Join 10,000+ subscribers who get our best digital tools tips, SEO guides,
              and productivity hacks every week.
            </p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
              <input
                type="email"
                placeholder="your@email.com"
                className="input-field"
                style={{ maxWidth: "280px" }}
              />
              <button className="btn-accent">
                <Zap size={15} />
                Subscribe Free
              </button>
            </div>
            <p style={{ color: "var(--text-muted)", fontSize: "0.78rem", marginTop: "12px" }}>
              No spam. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </section>

      <style>{`
        @media(max-width:900px){ .blog-grid{grid-template-columns:repeat(2,1fr)!important} }
        @media(max-width:560px){ .blog-grid{grid-template-columns:1fr!important} }
      `}</style>
    </>
  );
}
