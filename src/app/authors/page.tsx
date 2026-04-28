import type { Metadata } from "next";
import Link from "next/link";
import { Globe, Users, Award } from "lucide-react";
import { absoluteUrl, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Meet the D4 Digit Team — Authors & Digital Tools Experts 2026",
  description: "Meet the expert team behind D4 Digit — SEO professionals, developers, designers, and content strategists building the best free digital tools platform.",
  alternates: { canonical: absoluteUrl("/authors") },
  openGraph: { title: "Meet the D4 Digit Team — Authors & Digital Tools Experts 2026", description: "Meet the expert team behind D4 Digit's free digital tools platform.", url: absoluteUrl("/authors") },
};

const team = [
  { name: "Sarah Mitchell", role: "SEO Lead & Co-Founder", bio: "Sarah has 10+ years of experience in technical SEO and content marketing. She's worked with Fortune 500 brands and leads D4 Digit's SEO tool development. Certified by Google, Semrush, and HubSpot.", expertise: ["Technical SEO","Keyword Research","Content Strategy","Link Building"], twitter: "https://twitter.com/sarahmitchell", linkedin: "https://linkedin.com/in/sarahmitchell", website: "https://sarahmitchell.com", articles: 18, avatar: "SM", avatarGradient: "linear-gradient(135deg, #6366f1, #8b5cf6)" },
  { name: "Alex Kim", role: "Lead Developer & Co-Founder", bio: "Alex is a full-stack engineer with 12 years of experience building high-performance web applications. He architected the entire D4 Digit platform. Previously at Google and Stripe.", expertise: ["Full-Stack Development","Performance Optimization","DevOps","API Design"], twitter: "https://twitter.com/alexkimdev", linkedin: "https://linkedin.com/in/alexkimdev", website: null, articles: 12, avatar: "AK", avatarGradient: "linear-gradient(135deg, #10b981, #06b6d4)" },
  { name: "James Carter", role: "Content Strategist", bio: "James is a digital marketing expert and technical writer with 8 years of experience creating SEO-optimized content for SaaS companies. He leads D4 Digit's blog editorial calendar.", expertise: ["Content Marketing","Technical Writing","SEO Copywriting","Editorial Strategy"], twitter: "https://twitter.com/jamescarter", linkedin: "https://linkedin.com/in/jamescarter", website: null, articles: 24, avatar: "JC", avatarGradient: "linear-gradient(135deg, #f59e0b, #ef4444)" },
  { name: "Priya Sharma", role: "Frontend Engineer & UX Designer", bio: "Priya specializes in building beautiful, accessible user interfaces. With 7 years in frontend engineering and UX design, she ensures every D4 Digit tool is intuitive across all devices.", expertise: ["React / Next.js","UX Design","Accessibility","Performance"], twitter: "https://twitter.com/priyasharma", linkedin: "https://linkedin.com/in/priyasharmadev", website: "https://priyasharma.design", articles: 9, avatar: "PS", avatarGradient: "linear-gradient(135deg, #8b5cf6, #06b6d4)" },
  { name: "Michael Torres", role: "Product Manager", bio: "Michael drives D4 Digit's product roadmap, gathering user feedback and prioritizing features. With a background in B2B SaaS and digital marketing, he bridges user needs with technical capabilities.", expertise: ["Product Strategy","User Research","Analytics","Growth"], twitter: "https://twitter.com/michaeltorres", linkedin: "https://linkedin.com/in/michaeltorrespm", website: null, articles: 6, avatar: "MT", avatarGradient: "linear-gradient(135deg, #ef4444, #f59e0b)" },
  { name: "Lena Fischer", role: "Data & Analytics Engineer", bio: "Lena ensures all D4 Digit tools produce accurate, reliable results. With a background in data science and software engineering, she rigorously tests every tool's output against industry benchmarks.", expertise: ["Data Engineering","QA Testing","Python","Statistics"], twitter: null, linkedin: "https://linkedin.com/in/lenafischer", website: null, articles: 4, avatar: "LF", avatarGradient: "linear-gradient(135deg, #06b6d4, #6366f1)" },
];

const teamSchema = { "@context": "https://schema.org", "@type": "ItemList", name: "D4 Digit Team", itemListElement: team.map((m, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Person", name: m.name, jobTitle: m.role, description: m.bio, worksFor: { "@type": "Organization", name: "D4 Digit", url: SITE_URL } } })) };

export default function AuthorsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(teamSchema) }} />

      <section style={{ paddingTop: "140px", paddingBottom: "60px", textAlign: "center" }}>
        <div className="container" style={{ maxWidth: "700px" }}>
          <div className="badge" style={{ marginBottom: "20px", display: "inline-flex" }}><Users size={12} />Our Team</div>
          <h1 style={{ fontSize: "clamp(2.2rem,5vw,3.8rem)", marginBottom: "20px" }}>The Experts Behind <span className="gradient-text">D4 Digit</span></h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem", lineHeight: 1.7 }}>Every tool, article, and feature on D4 Digit is created by verified experts with real-world experience. Meet the people who build and maintain the platform you trust.</p>
        </div>
      </section>

      <section style={{ padding: "0 0 60px" }}>
        <div className="container">
          <div style={{ background: "rgba(99,102,241,0.06)", border: "1px solid rgba(99,102,241,0.2)", borderRadius: "20px", padding: "28px 36px", display: "flex", alignItems: "center", gap: "20px", flexWrap: "wrap" }}>
            <Award size={28} style={{ color: "var(--accent)", flexShrink: 0 }} />
            <div>
              <h2 style={{ fontSize: "1.05rem", marginBottom: "6px" }}>Expertise, Authoritativeness & Trustworthiness (EEAT)</h2>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.6 }}>All content and tools on D4 Digit are created, reviewed, and maintained by certified professionals. Our team members hold credentials from Google, HubSpot, Semrush, and leading universities. We follow strict <Link href="/editorial-guidelines" style={{ color: "var(--accent)" }}>editorial guidelines</Link> to ensure accuracy and reliability.</p>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: "0 0 100px" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: "28px" }} className="team-grid">
            {team.map((member) => (
              <div key={member.name} className="glow-card" style={{ padding: "36px" }}>
                <div style={{ display: "flex", gap: "20px", marginBottom: "20px", alignItems: "flex-start" }}>
                  <div style={{ width: 64, height: 64, borderRadius: "18px", background: member.avatarGradient, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.2rem", color: "white", flexShrink: 0, boxShadow: "0 8px 24px rgba(99,102,241,0.25)" }}>{member.avatar}</div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: "1.15rem", marginBottom: "4px" }}>{member.name}</h3>
                    <p style={{ color: "var(--accent)", fontSize: "0.85rem", fontFamily: "var(--font-mono)", marginBottom: "10px" }}>{member.role}</p>
                    <div style={{ display: "flex", gap: "10px" }}>
                      {member.twitter && <a href={member.twitter} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} on X`} className="author-social-link">𝕏</a>}
                      {member.linkedin && <a href={member.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} on LinkedIn`} className="author-social-link">in</a>}
                      {member.website && <a href={member.website} target="_blank" rel="noopener noreferrer" aria-label={`${member.name}'s website`} className="author-social-link"><Globe size={14} /></a>}
                    </div>
                  </div>
                  <div style={{ padding: "6px 12px", background: "rgba(99,102,241,0.1)", borderRadius: "50px", fontSize: "0.78rem", color: "var(--accent)", fontFamily: "var(--font-mono)", whiteSpace: "nowrap" }}>{member.articles} articles</div>
                </div>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.7, marginBottom: "20px" }}>{member.bio}</p>
                <div>
                  <p style={{ fontSize: "0.78rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "10px" }}>Areas of Expertise</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    {member.expertise.map((skill) => (
                      <span key={skill} style={{ padding: "4px 12px", background: "rgba(255,255,255,0.04)", border: "1px solid var(--border)", borderRadius: "6px", fontSize: "0.8rem", color: "var(--text-secondary)", fontFamily: "var(--font-mono)" }}>{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .author-social-link { display:inline-flex; align-items:center; justify-content:center; width:28px; height:28px; border-radius:8px; border:1px solid var(--border); color:var(--text-muted); font-size:0.82rem; font-weight:700; text-decoration:none; transition:all 0.2s; }
        .author-social-link:hover { border-color:var(--accent); color:var(--accent); background:rgba(99,102,241,0.1); }
        @media(max-width:760px){ .team-grid{grid-template-columns:1fr!important} }
      `}</style>
    </>
  );
}
