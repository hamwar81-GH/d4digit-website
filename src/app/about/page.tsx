import type { Metadata } from "next";
import Link from "next/link";
import { Zap, Users, Mail, MapPin, Phone, Star, Shield, Globe } from "lucide-react";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "About D4 Digit — Our Story, Mission & Team 2026",
  description:
    "Learn about D4 Digit — who we are, our mission to provide the best free digital tools online, and the team behind the platform. Trusted by 100K+ users in 2026.",
  alternates: { canonical: absoluteUrl("/about") },
  openGraph: {
    title: "About D4 Digit — Our Story, Mission & Team 2026",
    description: "Learn about D4 Digit — who we are, our mission to provide the best free digital tools online.",
    url: absoluteUrl("/about"),
  },
};

const teamValues = [
  { icon: Shield, title: "Privacy by Default", desc: "We believe your data belongs to you. All tools process locally in your browser — nothing is stored on our servers." },
  { icon: Zap, title: "Speed Matters", desc: "Every tool is engineered for instant results. No loading screens, no waiting — just immediate, accurate output." },
  { icon: Star, title: "Quality over Quantity", desc: "Every tool we ship is thoroughly tested and refined. We'd rather have 50 great tools than 500 mediocre ones." },
  { icon: Globe, title: "Accessible to All", desc: "Free, forever. We believe professional digital tools should be accessible to everyone, regardless of budget." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section style={{ paddingTop: "140px", paddingBottom: "80px", textAlign: "center" }}>
        <div className="container" style={{ maxWidth: "800px" }}>
          <div className="badge" style={{ marginBottom: "20px", display: "inline-flex" }}>
            <Users size={12} />
            About D4 Digit
          </div>
          <h1 style={{ fontSize: "clamp(2.2rem,5vw,3.8rem)", marginBottom: "20px" }}>
            We&apos;re Building the Best{" "}
            <span className="gradient-text">Digital Tools</span> Platform
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "1.15rem", lineHeight: 1.75 }}>
            D4 Digit was founded with a simple belief: powerful digital tools should be free
            and accessible to everyone — from solo creators to enterprise teams. Since 2022,
            we&apos;ve been building a platform that puts professionals first.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="section" aria-labelledby="story-heading">
        <div className="container">
          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px", alignItems: "center" }}
            className="two-col"
          >
            <div>
              <h2 id="story-heading" style={{ fontSize: "clamp(1.8rem,3vw,2.5rem)", marginBottom: "24px" }}>
                Our <span className="gradient-text">Story</span>
              </h2>
              <div className="prose">
                <p>
                  D4 Digit started in 2022 when our founder, a digital marketer and developer,
                  was frustrated by the fragmentation of the online tools landscape. Great tools
                  existed, but they were scattered across dozens of sites, often behind paywalls,
                  and frequently riddled with intrusive ads.
                </p>
                <p>
                  The vision was clear: build a single, unified platform where anyone — a student,
                  freelancer, developer, or Fortune 500 marketer — could find all the digital tools
                  they need, completely free, with no compromises on quality.
                </p>
                <p>
                  Today, D4 Digit serves over 100,000 users every month across 150+ countries.
                  We&apos;ve grown from 10 tools to 50+, and we&apos;re just getting started. Every tool
                  is built in-house by our expert team, rigorously tested, and regularly updated
                  based on real user feedback.
                </p>
              </div>
            </div>
            <div
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                borderRadius: "24px",
                padding: "40px",
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "24px",
              }}
            >
              {[
                { num: "50+", label: "Free Tools" },
                { num: "100K+", label: "Monthly Users" },
                { num: "150+", label: "Countries" },
                { num: "2022", label: "Founded" },
              ].map(({ num, label }) => (
                <div key={label} style={{ textAlign: "center", padding: "20px 0" }}>
                  <div className="stat-num" style={{ fontSize: "2.2rem" }}>{num}</div>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.88rem", marginTop: "6px" }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="section" style={{ background: "var(--bg-2)" }} aria-labelledby="who-heading">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <h2 id="who-heading" style={{ fontSize: "clamp(1.8rem,3vw,2.5rem)", marginBottom: "16px" }}>
              Who <span className="gradient-text">We Are</span>
            </h2>
            <p style={{ color: "var(--text-secondary)", maxWidth: "600px", margin: "0 auto", fontSize: "1.05rem" }}>
              D4 Digit is a team of passionate developers, designers, SEO experts, and digital
              marketing professionals dedicated to building the best free tool platform on the web.
            </p>
          </div>

          <div
            style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "24px" }}
            className="three-col"
          >
            <div className="glow-card" style={{ padding: "32px", textAlign: "center" }}>
              <div style={{ width: 60, height: 60, background: "rgba(99,102,241,0.1)", borderRadius: "18px", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", color: "var(--accent)", fontSize: "1.8rem" }}>
                👨‍💻
              </div>
              <h3 style={{ marginBottom: "12px" }}>Expert Developers</h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.65 }}>
                Our engineering team brings decades of combined experience building reliable,
                high-performance web tools used by millions globally.
              </p>
            </div>
            <div className="glow-card" style={{ padding: "32px", textAlign: "center" }}>
              <div style={{ width: 60, height: 60, background: "rgba(139,92,246,0.1)", borderRadius: "18px", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", color: "#8b5cf6", fontSize: "1.8rem" }}>
                📈
              </div>
              <h3 style={{ marginBottom: "12px" }}>SEO & Marketing Pros</h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.65 }}>
                Every SEO tool is designed and validated by certified professionals who use
                them daily in real-world client campaigns and digital strategies.
              </p>
            </div>
            <div className="glow-card" style={{ padding: "32px", textAlign: "center" }}>
              <div style={{ width: 60, height: 60, background: "rgba(6,182,212,0.1)", borderRadius: "18px", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", color: "#06b6d4", fontSize: "1.8rem" }}>
                🎨
              </div>
              <h3 style={{ marginBottom: "12px" }}>UX Designers</h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.65 }}>
                Our design team ensures every tool is intuitive and beautiful. Great tools
                don&apos;t just work well — they&apos;re a joy to use.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="section" aria-labelledby="what-heading">
        <div className="container" style={{ maxWidth: "800px" }}>
          <h2 id="what-heading" style={{ fontSize: "clamp(1.8rem,3vw,2.5rem)", marginBottom: "32px", textAlign: "center" }}>
            What <span className="gradient-text">We Do</span>
          </h2>
          <div className="prose" style={{ fontSize: "1.08rem" }}>
            <p>
              At D4 Digit, we build, maintain, and continuously improve free digital tools across
              six core categories: <strong>SEO Tools</strong>, <strong>Text Tools</strong>,{" "}
              <strong>Image Tools</strong>, <strong>Coding Tools</strong>,{" "}
              <strong>Converter Tools</strong>, and <strong>Productivity Tools</strong>.
            </p>
            <p>
              Each tool is thoughtfully designed to solve a real problem that developers, marketers,
              content creators, and businesses face every day. From validating structured data to
              compressing images, generating secure passwords to formatting JSON — we cover the full
              spectrum of everyday digital tasks.
            </p>
            <p>
              We also maintain a regularly updated <strong>blog</strong> with expert guides,
              tutorials, and industry insights to help our community stay ahead of the curve
              in the ever-evolving digital landscape.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section" style={{ background: "var(--bg-2)" }} aria-labelledby="values-heading">
        <div className="container">
          <h2 id="values-heading" style={{ textAlign: "center", fontSize: "clamp(1.8rem,3vw,2.5rem)", marginBottom: "48px" }}>
            Our Core <span className="gradient-text">Values</span>
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: "24px" }} className="two-col-sm">
            {teamValues.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="glow-card" style={{ padding: "32px", display: "flex", gap: "20px" }}>
                <div style={{ width: 48, height: 48, background: "rgba(99,102,241,0.1)", borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--accent)", flexShrink: 0 }}>
                  <Icon size={22} />
                </div>
                <div>
                  <h3 style={{ fontSize: "1.05rem", marginBottom: "10px" }}>{title}</h3>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.65 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Statement */}
      <section className="section" aria-labelledby="trust-heading">
        <div className="container" style={{ maxWidth: "760px", textAlign: "center" }}>
          <div style={{ fontSize: "3rem", marginBottom: "24px" }}>🤝</div>
          <h2 id="trust-heading" style={{ fontSize: "clamp(1.8rem,3vw,2.5rem)", marginBottom: "20px" }}>
            Our Trust <span className="gradient-text">Promise</span>
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem", lineHeight: 1.75, marginBottom: "40px" }}>
            D4 Digit will always be free. We will never sell your data, show intrusive ads,
            or hide our best tools behind a paywall. Our commitment to the community is absolute —
            quality digital tools, freely available to all, forever.
          </p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/tools" className="btn-accent">
              <Zap size={16} />
              Explore Tools
            </Link>
            <Link href="/contact" className="btn-ghost">
              <Mail size={16} />
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section style={{ padding: "0 0 100px" }}>
        <div className="container" style={{ maxWidth: "760px" }}>
          <div
            className="glow-card"
            style={{ padding: "40px", display: "flex", gap: "40px", flexWrap: "wrap", justifyContent: "center" }}
          >
            <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
              <div style={{ color: "var(--accent)", marginTop: "2px" }}><Mail size={20} /></div>
              <div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, marginBottom: "4px" }}>Email</div>
                <a href="mailto:contact@d4digit.com" style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>contact@d4digit.com</a>
              </div>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
              <div style={{ color: "var(--accent)", marginTop: "2px" }}><MapPin size={20} /></div>
              <div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, marginBottom: "4px" }}>Address</div>
                <span style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>123 Digital Ave, San Francisco, CA 94102</span>
              </div>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
              <div style={{ color: "var(--accent)", marginTop: "2px" }}><Phone size={20} /></div>
              <div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, marginBottom: "4px" }}>Phone</div>
                <a href="tel:+14155551234" style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>+1 (415) 555-1234</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media(max-width:760px){.two-col{grid-template-columns:1fr!important}.three-col{grid-template-columns:1fr!important}.two-col-sm{grid-template-columns:1fr!important}}
      `}</style>
    </>
  );
}
