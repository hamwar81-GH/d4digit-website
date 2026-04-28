import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText, Image, Search, Zap } from "lucide-react";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free Digital Templates 2026",
  description:
    "Browse free digital templates from D4 Digit for SEO, content, image workflows, and productivity. Ready-to-use resources for faster online work.",
  alternates: { canonical: absoluteUrl("/templates") },
  openGraph: {
    title: "Free Digital Templates 2026 | D4 Digit",
    description:
      "Browse free digital templates for SEO, content, image workflows, and productivity.",
    url: absoluteUrl("/templates"),
  },
};

const templateCategories = [
  {
    icon: Search,
    title: "SEO Templates",
    desc: "Page audit checklists, metadata briefs, and launch-ready SEO planning templates.",
    href: "/tools?cat=seo",
  },
  {
    icon: FileText,
    title: "Content Templates",
    desc: "Blog outlines, writing checklists, and reusable formats for digital content teams.",
    href: "/blog",
  },
  {
    icon: Image,
    title: "Image Workflow Templates",
    desc: "Simple image optimization and publishing workflows for faster creative handoff.",
    href: "/tools?cat=image",
  },
  {
    icon: Zap,
    title: "Productivity Templates",
    desc: "Practical planning templates for passwords, QR codes, timestamps, and daily web tasks.",
    href: "/tools?cat=productivity",
  },
];

export default function TemplatesPage() {
  return (
    <section style={{ paddingTop: "140px", paddingBottom: "100px" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <div className="badge" style={{ marginBottom: "20px", display: "inline-flex" }}>
            <FileText size={12} />
            Digital Templates
          </div>
          <h1 style={{ fontSize: "clamp(2.2rem,5vw,3.8rem)", marginBottom: "20px" }}>
            Free <span className="gradient-text">Digital Templates</span>
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem", maxWidth: "640px", margin: "0 auto", lineHeight: 1.7 }}>
            Use ready-to-adapt templates alongside D4 Digit tools to plan, publish, optimize,
            and ship digital work faster.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "18px" }} className="templates-grid">
          {templateCategories.map(({ icon: Icon, title, desc, href }) => (
            <Link key={title} href={href} className="glow-card" style={{ padding: "28px", display: "block" }}>
              <div style={{ width: 46, height: 46, background: "rgba(99,102,241,0.1)", borderRadius: "13px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "18px", color: "var(--accent)" }}>
                <Icon size={21} />
              </div>
              <h2 style={{ fontSize: "1.05rem", marginBottom: "10px" }}>{title}</h2>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.65, marginBottom: "18px" }}>
                {desc}
              </p>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "var(--accent)", fontSize: "0.85rem", fontWeight: 600 }}>
                Explore <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </div>

      <style>{`
        @media(max-width:1000px){ .templates-grid{grid-template-columns:repeat(2,1fr)!important} }
        @media(max-width:560px){ .templates-grid{grid-template-columns:1fr!important} }
      `}</style>
    </section>
  );
}
