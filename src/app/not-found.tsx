import type { Metadata } from "next";
import Link from "next/link";
import { Home, Zap, Search, FileText, Code, Image } from "lucide-react";

export const metadata: Metadata = {
  title: "404 — Page Not Found | D4 Digit",
  description: "The page you are looking for could not be found. Browse D4 Digit's 50+ free digital tools or return to the homepage.",
  robots: { index: false, follow: true },
};

const quickLinks = [
  { href: "/tools?cat=seo", label: "SEO Tools", icon: Search, color: "#6366f1" },
  { href: "/tools?cat=text", label: "Text Tools", icon: FileText, color: "#8b5cf6" },
  { href: "/tools?cat=coding", label: "Coding Tools", icon: Code, color: "#10b981" },
  { href: "/tools?cat=image", label: "Image Tools", icon: Image, color: "#06b6d4" },
];

export default function NotFound() {
  return (
    <>
      <section style={{ paddingTop: "140px", paddingBottom: "100px", textAlign: "center", minHeight: "70vh", display: "flex", alignItems: "center" }}>
        <div className="container" style={{ maxWidth: "720px", width: "100%" }}>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(6rem,15vw,10rem)", lineHeight: 1, background: "var(--gradient-text)", WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: "24px", userSelect: "none" }}>
            404
          </div>
          <h1 style={{ fontSize: "clamp(1.5rem,4vw,2.2rem)", marginBottom: "16px" }}>
            Oops — Page Not Found
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "1.05rem", lineHeight: 1.7, marginBottom: "40px", maxWidth: "500px", margin: "0 auto 40px" }}>
            The page you are looking for might have been moved, renamed, or deleted. Don&apos;t worry — our free digital tools are still here for you.
          </p>
          <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap", marginBottom: "60px" }}>
            <Link href="/" className="btn-accent"><Home size={16} />Back to Home</Link>
            <Link href="/tools" className="btn-ghost"><Zap size={16} />Explore Tools</Link>
          </div>
          <p style={{ color: "var(--text-muted)", fontSize: "0.88rem", marginBottom: "20px", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
            Or jump to a tool category
          </p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            {quickLinks.map(({ href, label, icon: Icon, color }) => (
              <Link key={href} href={href} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "10px 18px", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "50px", color: "var(--text-secondary)", fontSize: "0.88rem", transition: "all 0.2s" }}>
                <Icon size={15} style={{ color }} />{label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
