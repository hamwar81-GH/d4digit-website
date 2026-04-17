import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Clock, Calendar, ArrowLeft, Tag, Share2 } from "lucide-react";

const blogPosts: Record<string, {
  title: string;
  description: string;
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  category: string;
  catColor: string;
  tags: string[];
  content: { heading: string; body: string }[];
}> = {
  "best-free-seo-tools-2026": {
    title: "10 Best Free SEO Digital Tools You Must Use in 2026",
    description: "Discover the top free SEO tools that professional marketers rely on to boost rankings, analyze competitors, and drive organic traffic in 2026.",
    author: "Sarah Mitchell",
    authorRole: "SEO Lead",
    date: "January 15, 2026",
    readTime: "8 min read",
    category: "SEO Tools",
    catColor: "#6366f1",
    tags: ["SEO", "Digital Tools", "Free Tools", "2026"],
    content: [
      {
        heading: "Why Free SEO Digital Tools Still Matter in 2026",
        body: "With enterprise SEO platforms costing thousands per month, free digital tools have never been more valuable. Whether you are a freelance consultant, startup founder, or seasoned marketer, the right free tools can deliver 80% of the results at 0% of the cost. In 2026, the gap between paid and free SEO tools has narrowed dramatically — and many free tools now outperform their paid counterparts on specific tasks.\n\nAt D4 Digit, we have built and curated the best free SEO digital tools available. Here are our top 10 picks that every digital marketer and SEO professional should be using this year.",
      },
      {
        heading: "1. Meta Tag Analyzer",
        body: "Meta tags remain one of the most critical on-page SEO factors. Our free Meta Tag Analyzer lets you inspect the title tag, meta description, canonical URL, Open Graph tags, and Twitter Card data for any URL. It flags missing tags, overly long titles, and missing canonical directives — issues that directly impact how search engines index and display your pages.\n\nKey features: Real-time analysis, character count validation, OG tag preview, and actionable fix suggestions. Use it to audit every page on your website before launching or after major content updates.",
      },
      {
        heading: "2. Keyword Density Checker",
        body: "Understanding how often your target keyword appears in your content is essential for on-page SEO. Keyword stuffing is penalized, but under-optimization leaves rankings on the table. Our free Keyword Density Checker calculates the exact percentage of any keyword or phrase in your text and visualizes the top occurring terms.\n\nPro tip: Aim for a keyword density of 1–2% for your primary keyword, and ensure related semantic terms appear naturally throughout your content.",
      },
      {
        heading: "3. Sitemap Generator",
        body: "An XML sitemap tells search engines which pages on your site are important and when they were last updated. Without one, crawlers may miss important pages — especially on larger sites. Our free Sitemap Generator creates a standards-compliant XML sitemap that you can submit directly to Google Search Console.\n\nFor Next.js and modern web frameworks, you can also implement dynamic sitemaps programmatically — our blog has a full guide on this.",
      },
      {
        heading: "4. Schema Markup Generator",
        body: "Structured data (schema markup) helps search engines understand your content and can unlock rich results like star ratings, FAQs, and breadcrumbs in Google's search results. Our free Schema Markup Generator creates valid JSON-LD code for Organization, WebSite, Article, FAQ, Product, and more schema types.\n\nRich results consistently achieve higher click-through rates than standard listings, making schema markup one of the highest-ROI SEO tactics available in 2026.",
      },
      {
        heading: "5. Robots.txt Generator",
        body: "A misconfigured robots.txt file can accidentally block entire sections of your site from being indexed — a catastrophic SEO mistake. Our free Robots.txt Generator helps you create a correctly formatted robots.txt file with proper allow/disallow rules and sitemap references. Always validate your robots.txt before deploying changes to production.",
      },
    ],
  },
  "keyword-density-guide": {
    title: "Keyword Density: What Is It and How to Optimize It Correctly",
    description: "Learn what keyword density means in 2026 SEO, the ideal percentage range, and how to use our free keyword density checker to improve your content.",
    author: "James Carter",
    authorRole: "Content Strategist",
    date: "January 10, 2026",
    readTime: "6 min read",
    category: "SEO Tools",
    catColor: "#6366f1",
    tags: ["Keyword Density", "On-Page SEO", "Content Optimization"],
    content: [
      {
        heading: "What Is Keyword Density?",
        body: "Keyword density is the percentage of times a target keyword or phrase appears in a piece of content relative to the total word count. It is calculated as: (Number of keyword occurrences ÷ Total words) × 100.\n\nFor example, if your article is 1,000 words long and your target keyword appears 15 times, your keyword density is 1.5%. This is generally considered within the optimal range for modern SEO.",
      },
      {
        heading: "Does Keyword Density Still Matter in 2026?",
        body: "Yes, but not in the way it did a decade ago. Google's algorithms, including the BERT and MUM updates, are now sophisticated enough to understand context, synonyms, and semantic relationships between words. This means raw keyword frequency matters less than it once did.\n\nHowever, keyword density still serves as a useful signal for both humans and search engines. Severely under-optimized content may not rank as well, while over-optimized content risks triggering spam filters. Finding the right balance remains an important part of on-page SEO in 2026.",
      },
      {
        heading: "What Is the Ideal Keyword Density?",
        body: "Most SEO experts recommend a keyword density of 1–2% for primary keywords. This means for a 1,000-word article, your primary keyword should appear roughly 10–20 times. However, this should always be balanced with natural readability — forced keyword insertion hurts user experience and is penalized by modern algorithms.\n\nFor LSI (Latent Semantic Indexing) keywords and semantic variations, aim to use them naturally throughout the content without worrying about specific density targets.",
      },
      {
        heading: "How to Use D4 Digit's Free Keyword Density Checker",
        body: "Our free keyword density tool makes it simple to analyze your content. Paste your text into the tool, and it instantly calculates the density of all terms, highlighting your most frequent phrases. You can also enter a specific keyword to check its exact density.\n\nUse this tool before publishing any new content, and again when refreshing older articles. Maintaining appropriate keyword density is one of the simplest, highest-impact on-page SEO improvements you can make.",
      },
    ],
  },
  "image-compression-guide": {
    title: "How to Compress Images Without Losing Quality — Complete Guide",
    description: "Image size impacts SEO and user experience dramatically. This guide explains compression formats, tools, and best practices for web-optimized images.",
    author: "Priya Sharma",
    authorRole: "Frontend Engineer",
    date: "January 5, 2026",
    readTime: "7 min read",
    category: "Image Tools",
    catColor: "#06b6d4",
    tags: ["Image Optimization", "Web Performance", "SEO", "Core Web Vitals"],
    content: [
      {
        heading: "Why Image Compression Matters for SEO",
        body: "Images are consistently the largest assets on most web pages, often accounting for 50–80% of total page weight. Large, uncompressed images directly harm your Core Web Vitals scores — particularly Largest Contentful Paint (LCP) — which Google uses as a ranking signal.\n\nCompressing images is one of the single most impactful performance optimizations you can make, often reducing page load times by 30–60% with no visible quality loss.",
      },
      {
        heading: "Choosing the Right Image Format in 2026",
        body: "WebP has become the dominant format for web images in 2026, offering 25–35% smaller file sizes than JPEG at equivalent quality, with full support across all modern browsers. AVIF offers even better compression but has more limited tooling support.\n\nFor general use: use WebP for photographs and complex images, SVG for logos and icons, and PNG only when you need transparency that WebP cannot handle. Our free Image Converter tool makes it easy to convert any image to WebP format in seconds.",
      },
      {
        heading: "Lossless vs Lossy Compression — What to Use When",
        body: "Lossless compression reduces file size without any quality degradation — it works by removing redundant data that can be perfectly reconstructed. This is ideal for PNG files, logos, and images where pixel-perfect accuracy matters.\n\nLossy compression achieves much higher compression ratios by discarding some image data that the human eye cannot easily perceive. For web photography and most UI images, a quality setting of 75–85% provides an excellent balance between file size and visual quality.",
      },
    ],
  },
};

function getPost(slug: string) {
  return blogPosts[slug] ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) {
    return {
      title: "Article Not Found | D4 Digit Blog",
      description: "This article could not be found.",
    };
  }
  return {
    title: post.title,
    description: post.description,
    authors: [{ name: post.author }],
    alternates: { canonical: `https://d4digit.com/blog/${slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `https://d4digit.com/blog/${slug}`,
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    return (
      <section style={{ paddingTop: "160px", paddingBottom: "100px", textAlign: "center" }}>
        <div className="container" style={{ maxWidth: "600px" }}>
          <div style={{ fontSize: "4rem", marginBottom: "24px" }}>📄</div>
          <h1 style={{ fontSize: "2rem", marginBottom: "16px" }}>Article Not Found</h1>
          <p style={{ color: "var(--text-muted)", marginBottom: "32px" }}>
            This article could not be found. It may have been moved or deleted.
          </p>
          <Link href="/blog" className="btn-accent">← Back to Blog</Link>
        </div>
      </section>
    );
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": "Person",
      name: post.author,
      jobTitle: post.authorRole,
      worksFor: { "@type": "Organization", name: "D4 Digit", url: "https://d4digit.com" },
    },
    publisher: {
      "@type": "Organization",
      name: "D4 Digit",
      url: "https://d4digit.com",
      logo: { "@type": "ImageObject", url: "https://d4digit.com/logo.png" },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": `https://d4digit.com/blog/${slug}` },
    url: `https://d4digit.com/blog/${slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* Breadcrumb */}
      <div style={{ paddingTop: "100px" }}>
        <div className="container" style={{ maxWidth: "860px" }}>
          <nav
            aria-label="Breadcrumb"
            style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.85rem", color: "var(--text-muted)", flexWrap: "wrap", paddingBottom: "32px" }}
          >
            <Link href="/" style={{ color: "var(--text-muted)" }}>Home</Link>
            <ChevronRight size={13} />
            <Link href="/blog" style={{ color: "var(--text-muted)" }}>Blog</Link>
            <ChevronRight size={13} />
            <span style={{ color: "var(--text-secondary)" }}>{post.category}</span>
          </nav>
        </div>
      </div>

      {/* Article Header */}
      <article>
        <header style={{ paddingBottom: "48px" }}>
          <div className="container" style={{ maxWidth: "860px" }}>
            {/* Category badge */}
            <span
              style={{
                display: "inline-block",
                padding: "4px 13px",
                background: `${post.catColor}18`,
                border: `1px solid ${post.catColor}30`,
                borderRadius: "50px",
                fontSize: "0.78rem",
                fontFamily: "var(--font-mono)",
                color: post.catColor,
                marginBottom: "20px",
              }}
            >
              {post.category}
            </span>

            <h1
              style={{
                fontSize: "clamp(1.8rem,4vw,3rem)",
                lineHeight: 1.2,
                marginBottom: "20px",
              }}
            >
              {post.title}
            </h1>

            <p
              style={{
                fontSize: "1.15rem",
                color: "var(--text-secondary)",
                lineHeight: 1.7,
                marginBottom: "32px",
              }}
            >
              {post.description}
            </p>

            {/* Author & meta */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "20px",
                paddingTop: "24px",
                borderTop: "1px solid var(--border)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: "50%",
                    background: "var(--gradient)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-display)",
                    fontWeight: 800,
                    fontSize: "1rem",
                    color: "white",
                  }}
                >
                  {post.author[0]}
                </div>
                <div>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "0.95rem" }}>
                    {post.author}
                  </div>
                  <div style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>{post.authorRole} · D4 Digit</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "7px", color: "var(--text-muted)", fontSize: "0.85rem" }}>
                  <Calendar size={14} />
                  {post.date}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "7px", color: "var(--text-muted)", fontSize: "0.85rem" }}>
                  <Clock size={14} />
                  {post.readTime}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Article body */}
        <div style={{ padding: "0 0 80px" }}>
          <div className="container" style={{ maxWidth: "860px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 260px", gap: "48px", alignItems: "start" }} className="article-grid">

              {/* Content */}
              <div>
                {post.content.map(({ heading, body }, i) => (
                  <div key={i} style={{ marginBottom: "40px" }}>
                    <h2
                      style={{
                        fontSize: "1.4rem",
                        marginBottom: "16px",
                        paddingTop: i > 0 ? "8px" : "0",
                        borderTop: i > 0 ? "1px solid var(--border)" : "none",
                      }}
                    >
                      {heading}
                    </h2>
                    <div>
                      {body.split("\n\n").map((para, j) => (
                        <p
                          key={j}
                          style={{
                            color: "var(--text-secondary)",
                            fontSize: "1.02rem",
                            lineHeight: 1.8,
                            marginBottom: "16px",
                          }}
                        >
                          {para}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}

                {/* Tags */}
                <div style={{ marginTop: "48px", paddingTop: "32px", borderTop: "1px solid var(--border)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                    <Tag size={15} style={{ color: "var(--text-muted)" }} />
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          padding: "4px 12px",
                          background: "rgba(255,255,255,0.04)",
                          border: "1px solid var(--border)",
                          borderRadius: "6px",
                          fontSize: "0.82rem",
                          color: "var(--text-muted)",
                          fontFamily: "var(--font-mono)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Author card */}
                <div
                  style={{
                    marginTop: "40px",
                    padding: "28px",
                    background: "var(--bg-card)",
                    border: "1px solid var(--border)",
                    borderRadius: "16px",
                    display: "flex",
                    gap: "20px",
                  }}
                >
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: "50%",
                      background: "var(--gradient)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "var(--font-display)",
                      fontWeight: 800,
                      fontSize: "1.1rem",
                      color: "white",
                      flexShrink: 0,
                    }}
                  >
                    {post.author[0]}
                  </div>
                  <div>
                    <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "6px" }}>
                      Written by
                    </div>
                    <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, marginBottom: "4px" }}>{post.author}</div>
                    <div style={{ color: "var(--accent)", fontSize: "0.85rem", marginBottom: "10px" }}>{post.authorRole} at D4 Digit</div>
                    <Link href="/authors" style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
                      View full profile →
                    </Link>
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <aside style={{ position: "sticky", top: "100px" }} className="article-sidebar">
                <div
                  style={{
                    background: "var(--bg-card)",
                    border: "1px solid var(--border)",
                    borderRadius: "16px",
                    padding: "24px",
                    marginBottom: "20px",
                  }}
                >
                  <h3 style={{ fontSize: "0.9rem", marginBottom: "16px", fontFamily: "var(--font-display)" }}>
                    Free Tools Mentioned
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    {["Keyword Density Checker", "Meta Tag Analyzer", "Schema Markup Generator", "Sitemap Generator"].map((tool) => (
                      <Link
                        key={tool}
                        href={`/tools/${tool.toLowerCase().replace(/ /g, "-")}`}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          color: "var(--text-secondary)",
                          fontSize: "0.87rem",
                          padding: "8px 0",
                          borderBottom: "1px solid rgba(255,255,255,0.04)",
                          transition: "color 0.2s",
                        }}
                      >
                        <ChevronRight size={13} style={{ color: "var(--accent)", flexShrink: 0 }} />
                        {tool}
                      </Link>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    background: "rgba(99,102,241,0.06)",
                    border: "1px solid rgba(99,102,241,0.2)",
                    borderRadius: "16px",
                    padding: "24px",
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontSize: "2rem", marginBottom: "12px" }}>⚡</div>
                  <h3 style={{ fontSize: "0.95rem", marginBottom: "10px" }}>Try Free Digital Tools</h3>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.82rem", marginBottom: "16px", lineHeight: 1.6 }}>
                    Access 50+ free tools mentioned in our articles, instantly.
                  </p>
                  <Link href="/tools" className="btn-accent" style={{ fontSize: "0.85rem", padding: "9px 18px", justifyContent: "center", display: "flex" }}>
                    Explore All Tools
                  </Link>
                </div>

                {/* Share */}
                <div style={{ marginTop: "20px", padding: "16px 24px", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--text-muted)", fontSize: "0.85rem" }}>
                    <Share2 size={14} />
                    Share this article
                  </div>
                </div>
              </aside>
            </div>

            {/* Back to blog */}
            <div style={{ marginTop: "40px" }}>
              <Link href="/blog" className="btn-ghost" style={{ fontSize: "0.9rem" }}>
                <ArrowLeft size={15} />
                Back to Blog
              </Link>
            </div>
          </div>
        </div>
      </article>

      <style>{`
        @media(max-width:860px){ .article-grid{grid-template-columns:1fr!important} .article-sidebar{display:none} }
      `}</style>
    </>
  );
}
