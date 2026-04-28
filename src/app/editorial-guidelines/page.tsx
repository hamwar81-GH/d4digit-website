import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, CheckCircle, Users, Star, Shield, RefreshCw } from "lucide-react";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Editorial Guidelines — D4 Digit Content Standards 2026",
  description:
    "D4 Digit's Editorial Guidelines outline our standards for content accuracy, expert review, transparency, and EEAT compliance. Learn how we ensure quality across all tools and articles.",
  alternates: { canonical: absoluteUrl("/editorial-guidelines") },
  robots: { index: true, follow: true },
};

const standards = [
  {
    icon: Star,
    title: "Expert Authorship",
    desc: "All content on D4 Digit — including tool documentation, blog articles, and guides — is written or reviewed by subject matter experts with verified credentials and real-world experience in their field.",
  },
  {
    icon: CheckCircle,
    title: "Factual Accuracy",
    desc: "Every factual claim must be supported by credible, verifiable sources. We cite primary sources, official documentation, and peer-reviewed research wherever applicable. Speculation is clearly labeled as such.",
  },
  {
    icon: Shield,
    title: "No Conflicts of Interest",
    desc: "D4 Digit does not accept payment for editorial coverage or tool recommendations. All tool assessments and guides reflect our genuine expert opinion, not commercial relationships.",
  },
  {
    icon: RefreshCw,
    title: "Regular Updates",
    desc: "Digital tools and SEO best practices evolve rapidly. We commit to reviewing and updating our content at least quarterly to ensure all information remains current and accurate.",
  },
  {
    icon: Users,
    title: "Peer Review Process",
    desc: "Significant articles and tool documentation are reviewed by at least one additional team member before publication. Technical content is validated by our engineering team.",
  },
  {
    icon: BookOpen,
    title: "Clear Attribution",
    desc: "Every piece of content clearly displays the author's name, credentials, and publication/update dates. Readers can easily identify who wrote the content and when it was last verified.",
  },
];

export default function EditorialGuidelinesPage() {
  return (
    <section style={{ paddingTop: "140px", paddingBottom: "100px" }}>
      <div className="container" style={{ maxWidth: "900px" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "32px" }}>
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
            <BookOpen size={26} />
          </div>
          <div>
            <div style={{ fontSize: "0.78rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "4px" }}>
              Editorial
            </div>
            <h1 style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)" }}>Editorial Guidelines</h1>
          </div>
        </div>

        <p style={{ color: "var(--text-secondary)", fontSize: "1.05rem", lineHeight: 1.8, marginBottom: "60px" }}>
          At D4 Digit, we hold ourselves to the highest standards of accuracy, transparency, and
          expertise. These Editorial Guidelines govern how we create, review, and maintain all
          content across our platform — from tool documentation to blog articles. We are committed
          to meeting Google&apos;s EEAT (Experience, Expertise, Authoritativeness, Trustworthiness)
          standards in everything we publish.
        </p>

        {/* EEAT Commitment */}
        <div
          style={{
            background: "rgba(99,102,241,0.06)",
            border: "1px solid rgba(99,102,241,0.25)",
            borderRadius: "20px",
            padding: "36px",
            marginBottom: "60px",
          }}
        >
          <h2 style={{ fontSize: "1.4rem", marginBottom: "20px" }}>
            Our EEAT Commitment
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: "20px" }} className="eeat-grid">
            {[
              { letter: "E", label: "Experience", desc: "Our team uses the tools we build daily in real client work and personal projects — ensuring every feature is genuinely useful." },
              { letter: "E", label: "Expertise", desc: "Our authors hold verified credentials from Google, HubSpot, Semrush, and leading universities in their respective fields." },
              { letter: "A", label: "Authoritativeness", desc: "D4 Digit has been cited by industry publications and trusted by 100K+ professionals worldwide as a reliable digital tools resource." },
              { letter: "T", label: "Trustworthiness", desc: "We are transparent about our team, processes, funding model, and any potential conflicts of interest. Our content is never paid placement." },
            ].map(({ letter, label, desc }) => (
              <div key={label} style={{ display: "flex", gap: "16px" }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "12px",
                    background: "var(--gradient)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-display)",
                    fontWeight: 800,
                    fontSize: "1.2rem",
                    color: "white",
                    flexShrink: 0,
                  }}
                >
                  {letter}
                </div>
                <div>
                  <h3 style={{ fontSize: "0.95rem", marginBottom: "6px" }}>{label}</h3>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.88rem", lineHeight: 1.65 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Standards */}
        <h2 style={{ fontSize: "1.5rem", marginBottom: "32px" }}>Our Editorial Standards</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: "24px", marginBottom: "60px" }} className="standards-grid">
          {standards.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="glow-card" style={{ padding: "28px" }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  background: "rgba(99,102,241,0.1)",
                  borderRadius: "13px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--accent)",
                  marginBottom: "16px",
                }}
              >
                <Icon size={20} />
              </div>
              <h3 style={{ fontSize: "1rem", marginBottom: "10px" }}>{title}</h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.88rem", lineHeight: 1.65 }}>{desc}</p>
            </div>
          ))}
        </div>

        {/* Content Creation Process */}
        <h2 style={{ fontSize: "1.5rem", marginBottom: "28px" }}>Content Creation Process</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "20px", marginBottom: "60px" }}>
          {[
            { step: "01", title: "Topic Identification", desc: "Topics are identified based on genuine user needs, search demand analysis, and gaps in existing resources — not advertiser interest or trending clickbait." },
            { step: "02", title: "Expert Assignment", desc: "Content is assigned to team members with direct expertise in the topic area. For technical content, we engage practitioners who use the tools professionally." },
            { step: "03", title: "Research & Drafting", desc: "Authors conduct thorough research using primary sources, official documentation, and industry data. All claims are verified before inclusion." },
            { step: "04", title: "Peer Review", desc: "Drafts are reviewed by at least one additional expert. Technical tool documentation is validated by our engineering team against actual tool behavior." },
            { step: "05", title: "Editorial Review", desc: "Our content lead reviews for clarity, accuracy, SEO quality, and adherence to these editorial guidelines before publication." },
            { step: "06", title: "Ongoing Maintenance", desc: "Published content is reviewed at least quarterly. When tools or industry standards change, content is updated promptly with a new 'Last Updated' date." },
          ].map(({ step, title, desc }) => (
            <div
              key={step}
              style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: "14px",
                  background: "rgba(99,102,241,0.1)",
                  border: "1px solid rgba(99,102,241,0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--font-mono)",
                  fontWeight: 700,
                  fontSize: "0.85rem",
                  color: "var(--accent)",
                  flexShrink: 0,
                }}
              >
                {step}
              </div>
              <div style={{ paddingTop: "8px" }}>
                <h3 style={{ fontSize: "1rem", marginBottom: "8px" }}>{title}</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.65 }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Corrections Policy */}
        <div style={{ borderLeft: "3px solid rgba(99,102,241,0.3)", paddingLeft: "24px", marginBottom: "48px" }}>
          <h2 style={{ fontSize: "1.2rem", marginBottom: "16px" }}>Corrections Policy</h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: 1.8 }}>
            We take errors seriously. If you identify a factual mistake or outdated information in
            any of our content or tools, please{" "}
            <Link href="/contact" style={{ color: "var(--accent)" }}>contact us immediately</Link>.
            We will review the report within 48 hours and, if the correction is warranted, update
            the content and note the correction transparently. We do not silently edit content to
            hide previous errors — corrections are clearly marked.
          </p>
        </div>

        {/* Funding & Independence */}
        <div style={{ borderLeft: "3px solid rgba(99,102,241,0.3)", paddingLeft: "24px", marginBottom: "48px" }}>
          <h2 style={{ fontSize: "1.2rem", marginBottom: "16px" }}>Editorial Independence & Funding</h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: 1.8 }}>
            D4 Digit is independently operated. We maintain strict separation between our editorial
            team and any commercial activities. No advertiser, sponsor, or partner has influence
            over our editorial decisions, tool recommendations, or content. If we ever include
            affiliate links or sponsored content, it will be clearly and prominently disclosed.
          </p>
        </div>

        <div
          style={{
            padding: "28px",
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: "16px",
            textAlign: "center",
          }}
        >
          <p style={{ color: "var(--text-muted)", marginBottom: "16px" }}>
            Questions about our editorial standards or want to report an error?
          </p>
          <Link href="/contact" className="btn-accent" style={{ fontSize: "0.9rem", padding: "10px 24px" }}>
            Contact Editorial Team
          </Link>
        </div>
      </div>

      <style>{`
        @media(max-width:640px){ .eeat-grid{grid-template-columns:1fr!important} .standards-grid{grid-template-columns:1fr!important} }
      `}</style>
    </section>
  );
}
