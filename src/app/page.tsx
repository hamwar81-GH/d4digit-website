import type { Metadata } from "next";
import Link from "next/link";
import { Zap, Search, FileText, Image, Code, BarChart3, ArrowRight, Star, Users, Globe, Shield, ChevronRight, Sparkles, Clock, CheckCircle, TrendingUp, Layers } from "lucide-react";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "D4 Digit — Best Free Digital Tools Online 2026",
  description: "D4 Digit offers 50+ free digital tools for SEO, text, images, coding, and productivity. Trusted by 100K+ users. No login required — start for free in 2026.",
  alternates: { canonical: SITE_URL },
};

const toolCategories = [
  { icon: Search, label: "SEO Tools", count: "12 Tools", color: "#6366f1", desc: "Meta tag analyzers, keyword density checkers, sitemap generators, robots.txt validators.", href: "/tools?cat=seo", tools: ["Meta Tag Analyzer","Keyword Density Checker","Sitemap Generator"] },
  { icon: FileText, label: "Text Tools", count: "15 Tools", color: "#8b5cf6", desc: "Word counters, case converters, text diff, Lorem Ipsum generator, and many more.", href: "/tools?cat=text", tools: ["Word Counter","Case Converter","Text Diff Tool"] },
  { icon: Image, label: "Image Tools", count: "10 Tools", color: "#06b6d4", desc: "Image compressors, converters, resizers, and base64 encoders for any format.", href: "/tools?cat=image", tools: ["Image Compressor","Image Converter","Base64 Encoder"] },
  { icon: Code, label: "Coding Tools", count: "8 Tools", color: "#10b981", desc: "HTML formatters, CSS minifiers, JSON validators, and code beautifiers.", href: "/tools?cat=coding", tools: ["JSON Validator","HTML Formatter","CSS Minifier"] },
  { icon: BarChart3, label: "Converter Tools", count: "7 Tools", color: "#f59e0b", desc: "Unit converters, currency converters, number base converters and more.", href: "/tools?cat=converter", tools: ["Unit Converter","Color Converter","Base Converter"] },
  { icon: Zap, label: "Productivity Tools", count: "6 Tools", color: "#ef4444", desc: "Password generators, UUID generators, timestamp converters, QR code makers.", href: "/tools?cat=productivity", tools: ["Password Generator","UUID Generator","QR Code Maker"] },
];
const stats = [
  { num: "50+", label: "Free Tools", icon: Zap },
  { num: "100K+", label: "Monthly Users", icon: Users },
  { num: "4.9★", label: "User Rating", icon: Star },
  { num: "99.9%", label: "Uptime", icon: Globe },
];
const features = [
  { icon: Zap, title: "Instant & Free", desc: "All tools work instantly in your browser. No account, no downloads, no fees. Ever." },
  { icon: Shield, title: "Privacy First", desc: "Your data never leaves your device. We don't store, sell, or share your input." },
  { icon: Clock, title: "Always Available", desc: "99.9% uptime. Use our digital tools 24/7 from any device, anywhere in the world." },
  { icon: TrendingUp, title: "Always Updated", desc: "Our tools are constantly improved based on user feedback and industry best practices." },
  { icon: Layers, title: "50+ Tools", desc: "From SEO to image processing, we cover every digital task you need to accomplish." },
  { icon: CheckCircle, title: "100% Accurate", desc: "Built by experts. Every tool is tested rigorously to ensure precise, reliable results." },
];
const faqs = [
  { q: "Are all digital tools on D4 Digit completely free?", a: "Yes, all 50+ digital tools on D4 Digit are 100% free to use. There are no hidden fees, no subscriptions, and no account required. Simply visit the tool page and start using it immediately." },
  { q: "Is my data safe when using D4 Digit tools?", a: "Absolutely. D4 Digit processes all data directly in your browser. Your files and inputs never get sent to our servers, ensuring complete privacy and security of your sensitive information." },
  { q: "Do I need to create an account to use the tools?", a: "No registration or login is needed. All digital tools on D4 Digit are accessible instantly without creating any account. Just visit the tool page and start working." },
  { q: "What categories of digital tools does D4 Digit offer?", a: "D4 Digit offers tools across 6 categories: SEO Tools, Text Tools, Image Tools, Coding Tools, Converter Tools, and Productivity Tools — covering virtually every digital task." },
  { q: "Can I use D4 Digit tools on mobile devices?", a: "Yes! All tools are fully responsive and optimized for mobile, tablet, and desktop devices. The experience is seamless across all screen sizes and modern browsers." },
  { q: "How often are new tools added to D4 Digit?", a: "We add new digital tools regularly based on user requests and industry needs. Follow us on social media or subscribe to our newsletter to stay updated on new tool releases." },
];
const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Hero */}
      <section style={{ paddingTop: "160px", paddingBottom: "100px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position:"absolute", top:"10%", left:"10%", width:500, height:500, background:"radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)", borderRadius:"50%", pointerEvents:"none", filter:"blur(40px)" }} />
        <div style={{ position:"absolute", top:"20%", right:"5%", width:400, height:400, background:"radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)", borderRadius:"50%", pointerEvents:"none", filter:"blur(40px)" }} />
        <div className="container">
          <div className="badge animate-fade-up" style={{ marginBottom:"28px", display:"inline-flex" }}><Sparkles size={12} />50+ Free Digital Tools — No Login Required</div>
          <h1 className="animate-fade-up delay-1" style={{ fontSize:"clamp(2.6rem,6vw,5rem)", fontWeight:800, lineHeight:1.1, marginBottom:"24px", maxWidth:"820px", margin:"0 auto 24px" }}>
            The Best Free <span className="gradient-text">Digital Tools</span><br />Platform in 2026
          </h1>
          <p className="animate-fade-up delay-2" style={{ fontSize:"1.15rem", color:"var(--text-secondary)", maxWidth:"600px", margin:"0 auto 40px", lineHeight:1.7 }}>
            Supercharge your workflow with 50+ powerful free digital tools — SEO analyzers, text processors, image converters, code formatters, and more. Trusted by <strong style={{color:"var(--text-primary)"}}>100,000+</strong> professionals every month.
          </p>
          <div className="animate-fade-up delay-3" style={{ display:"flex", gap:"16px", justifyContent:"center", flexWrap:"wrap" }}>
            <Link href="/tools" className="btn-accent" style={{ fontSize:"1rem", padding:"14px 32px" }}><Zap size={18} />Explore All Tools</Link>
            <Link href="/about" className="btn-ghost" style={{ fontSize:"1rem", padding:"14px 32px" }}>Learn More<ArrowRight size={16} /></Link>
          </div>
          <div className="animate-fade-up delay-4" style={{ display:"flex", gap:"32px", justifyContent:"center", marginTop:"48px", flexWrap:"wrap" }}>
            {["✓ 100% Free Forever","✓ No Registration","✓ Privacy Protected","✓ Mobile Friendly"].map(t => (
              <span key={t} style={{ color:"var(--text-muted)", fontSize:"0.88rem", fontFamily:"var(--font-mono)" }}>{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding:"0 0 80px" }}>
        <div className="container">
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"20px" }} className="stats-grid">
            {stats.map(({ num, label, icon: Icon }) => (
              <div key={label} className="glow-card" style={{ padding:"32px 24px", textAlign:"center" }}>
                <div style={{ width:48, height:48, background:"rgba(99,102,241,0.1)", borderRadius:"14px", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 16px", color:"var(--accent)" }}><Icon size={22} /></div>
                <div className="stat-num">{num}</div>
                <div style={{ color:"var(--text-muted)", fontSize:"0.9rem", marginTop:"6px" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tool Categories */}
      <section className="section" aria-labelledby="tools-heading">
        <div className="container">
          <div style={{ textAlign:"center", marginBottom:"64px" }}>
            <div className="badge" style={{ marginBottom:"20px", display:"inline-flex" }}><Layers size={12} />6 Categories</div>
            <h2 id="tools-heading" style={{ fontSize:"clamp(2rem,4vw,3rem)", marginBottom:"16px" }}>All the <span className="gradient-text">Digital Tools</span> You Need</h2>
            <p style={{ color:"var(--text-secondary)", maxWidth:"560px", margin:"0 auto", fontSize:"1.05rem" }}>Explore our comprehensive collection of free online tools, carefully organized into categories for easy access and maximum productivity.</p>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"24px" }} className="tools-grid">
            {toolCategories.map(({ icon: Icon, label, count, color, desc, href, tools }) => (
              <Link key={label} href={href} className="glow-card" style={{ padding:"32px", display:"block" }}>
                <div style={{ width:52, height:52, background:`${color}18`, borderRadius:"14px", display:"flex", alignItems:"center", justifyContent:"center", marginBottom:"20px", color, border:`1px solid ${color}30` }}><Icon size={24} /></div>
                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"10px" }}>
                  <h3 style={{ fontSize:"1.15rem" }}>{label}</h3>
                  <span style={{ fontSize:"0.75rem", fontFamily:"var(--font-mono)", color, background:`${color}15`, padding:"3px 10px", borderRadius:"50px", border:`1px solid ${color}25` }}>{count}</span>
                </div>
                <p style={{ color:"var(--text-muted)", fontSize:"0.9rem", lineHeight:1.6, marginBottom:"20px" }}>{desc}</p>
                <div style={{ display:"flex", flexDirection:"column", gap:"6px" }}>
                  {tools.map(tool => (
                    <div key={tool} style={{ display:"flex", alignItems:"center", gap:"8px", color:"var(--text-muted)", fontSize:"0.85rem" }}>
                      <ChevronRight size={14} style={{ color }} />{tool}
                    </div>
                  ))}
                </div>
              </Link>
            ))}
          </div>
          <div style={{ textAlign:"center", marginTop:"48px" }}>
            <Link href="/tools" className="btn-accent">View All 50+ Tools<ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section" style={{ background:"var(--bg-2)" }} aria-labelledby="features-heading">
        <div className="container">
          <div style={{ textAlign:"center", marginBottom:"64px" }}>
            <h2 id="features-heading" style={{ fontSize:"clamp(2rem,4vw,3rem)", marginBottom:"16px" }}>Why Choose <span className="gradient-text">D4 Digit</span>?</h2>
            <p style={{ color:"var(--text-secondary)", maxWidth:"520px", margin:"0 auto", fontSize:"1.05rem" }}>We built D4 Digit with a single goal: give everyone access to professional-grade digital tools, completely free.</p>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"24px" }} className="features-grid">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="glow-card" style={{ padding:"28px" }}>
                <div style={{ width:46, height:46, background:"rgba(99,102,241,0.1)", borderRadius:"13px", display:"flex", alignItems:"center", justifyContent:"center", marginBottom:"18px", color:"var(--accent)" }}><Icon size={22} /></div>
                <h3 style={{ fontSize:"1.05rem", marginBottom:"10px" }}>{title}</h3>
                <p style={{ color:"var(--text-muted)", fontSize:"0.9rem", lineHeight:1.65 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" aria-labelledby="faq-heading">
        <div className="container" style={{ maxWidth:"800px" }}>
          <div style={{ textAlign:"center", marginBottom:"64px" }}>
            <h2 id="faq-heading" style={{ fontSize:"clamp(2rem,4vw,2.8rem)", marginBottom:"16px" }}>Frequently Asked <span className="gradient-text">Questions</span></h2>
            <p style={{ color:"var(--text-secondary)", fontSize:"1.05rem" }}>Everything you need to know about D4 Digit&apos;s free digital tools platform.</p>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:"16px" }}>
            {faqs.map(({ q, a }) => (
              <div key={q} className="glow-card" style={{ padding:"28px 32px" }}>
                <h3 style={{ fontSize:"1rem", fontFamily:"var(--font-display)", fontWeight:600, marginBottom:"12px", color:"var(--text-primary)" }}>{q}</h3>
                <p style={{ color:"var(--text-muted)", fontSize:"0.93rem", lineHeight:1.7 }}>{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding:"80px 0", background:"var(--bg-2)" }}>
        <div className="container" style={{ textAlign:"center" }}>
          <div style={{ background:"var(--bg-card)", border:"1px solid var(--border)", borderRadius:"28px", padding:"64px 40px", position:"relative", overflow:"hidden" }}>
            <div style={{ position:"absolute", top:0, left:0, right:0, bottom:0, background:"radial-gradient(ellipse at 50% 0%, rgba(99,102,241,0.1) 0%, transparent 70%)", pointerEvents:"none" }} />
            <div className="badge" style={{ marginBottom:"24px", display:"inline-flex" }}><Sparkles size={12} />100% Free — Always</div>
            <h2 style={{ fontSize:"clamp(1.8rem,4vw,2.8rem)", marginBottom:"20px" }}>Ready to Boost Your <span className="gradient-text">Digital Productivity</span>?</h2>
            <p style={{ color:"var(--text-secondary)", fontSize:"1.1rem", marginBottom:"40px", maxWidth:"520px", margin:"0 auto 40px" }}>Join 100,000+ users who save hours every week using D4 Digit&apos;s free digital tools. Start now — no sign-up required.</p>
            <Link href="/tools" className="btn-accent" style={{ fontSize:"1.05rem", padding:"15px 36px" }}><Zap size={18} />Start Using Free Tools</Link>
          </div>
        </div>
      </section>

      <style>{`
        @media(max-width:900px){.stats-grid{grid-template-columns:repeat(2,1fr)!important}.tools-grid{grid-template-columns:repeat(2,1fr)!important}.features-grid{grid-template-columns:repeat(2,1fr)!important}}
        @media(max-width:580px){.tools-grid{grid-template-columns:1fr!important}.features-grid{grid-template-columns:1fr!important}}
      `}</style>
    </>
  );
}
