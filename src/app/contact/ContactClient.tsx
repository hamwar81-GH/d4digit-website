"use client";
import { useState } from "react";
import { Mail, MapPin, Phone, Send, MessageCircle, Clock, CheckCircle } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSent(true);
    setLoading(false);
  };

  const contactInfo = [
    { icon: Mail, label: "Email", value: "contact@d4digit.com", href: "mailto:contact@d4digit.com" },
    { icon: Phone, label: "Phone", value: "+1 (415) 555-1234", href: "tel:+14155551234" },
    { icon: MapPin, label: "Address", value: "123 Digital Ave, San Francisco, CA 94102", href: null },
    { icon: Clock, label: "Response Time", value: "We respond within 24 hours", href: null },
  ];

  return (
    <>
      <section style={{ paddingTop: "140px", paddingBottom: "40px", textAlign: "center" }}>
        <div className="container" style={{ maxWidth: "700px" }}>
          <div className="badge" style={{ marginBottom: "20px", display: "inline-flex" }}>
            <MessageCircle size={12} />
            Contact Us
          </div>
          <h1 style={{ fontSize: "clamp(2.2rem,5vw,3.5rem)", marginBottom: "20px" }}>
            Get in <span className="gradient-text">Touch</span>
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem", lineHeight: 1.7 }}>
            Have a question, tool request, or partnership inquiry? We&apos;d love to hear from you.
            Our team typically responds within 24 hours.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: "40px" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "48px", alignItems: "start" }} className="contact-grid">

            {/* Contact Info */}
            <div>
              <h2 style={{ fontSize: "1.5rem", marginBottom: "32px" }}>Contact Information</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "20px", marginBottom: "40px" }}>
                {contactInfo.map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="glow-card" style={{ padding: "20px 24px", display: "flex", gap: "16px", alignItems: "flex-start" }}>
                    <div style={{ width: 40, height: 40, background: "rgba(99,102,241,0.1)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--accent)", flexShrink: 0 }}>
                      <Icon size={18} />
                    </div>
                    <div>
                      <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</div>
                      {href ? (
                        <a href={href} style={{ color: "var(--text-primary)", fontSize: "0.95rem", fontWeight: 500 }}>{value}</a>
                      ) : (
                        <span style={{ color: "var(--text-primary)", fontSize: "0.95rem", fontWeight: 500 }}>{value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div
                style={{
                  background: "rgba(99,102,241,0.06)",
                  border: "1px solid rgba(99,102,241,0.2)",
                  borderRadius: "16px",
                  padding: "24px",
                }}
              >
                <h3 style={{ fontSize: "1rem", marginBottom: "12px" }}>Common Inquiries</h3>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "8px" }}>
                  {[
                    "Tool requests or suggestions",
                    "Bug reports or technical issues",
                    "Partnership & sponsorship",
                    "Press & media inquiries",
                    "General feedback",
                  ].map((item) => (
                    <li key={item} style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--text-muted)", fontSize: "0.88rem" }}>
                      <CheckCircle size={13} style={{ color: "var(--accent)", flexShrink: 0 }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Form */}
            <div className="glow-card" style={{ padding: "40px" }}>
              {sent ? (
                <div style={{ textAlign: "center", padding: "40px 0" }}>
                  <div style={{ fontSize: "3.5rem", marginBottom: "20px" }}>✅</div>
                  <h3 style={{ fontSize: "1.4rem", marginBottom: "12px" }}>Message Sent!</h3>
                  <p style={{ color: "var(--text-muted)" }}>
                    Thanks for reaching out! We&apos;ll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h2 style={{ fontSize: "1.4rem", marginBottom: "28px" }}>Send a Message</h2>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }} className="form-grid">
                    <div>
                      <label style={{ display: "block", fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "8px", fontFamily: "var(--font-display)", fontWeight: 500 }}>
                        Your Name *
                      </label>
                      <input
                        className="input-field"
                        type="text"
                        placeholder="John Doe"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "8px", fontFamily: "var(--font-display)", fontWeight: 500 }}>
                        Email Address *
                      </label>
                      <input
                        className="input-field"
                        type="email"
                        placeholder="you@example.com"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                      />
                    </div>
                  </div>
                  <div style={{ marginBottom: "16px" }}>
                    <label style={{ display: "block", fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "8px", fontFamily: "var(--font-display)", fontWeight: 500 }}>
                      Subject *
                    </label>
                    <input
                      className="input-field"
                      type="text"
                      placeholder="How can we help?"
                      required
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    />
                  </div>
                  <div style={{ marginBottom: "28px" }}>
                    <label style={{ display: "block", fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "8px", fontFamily: "var(--font-display)", fontWeight: 500 }}>
                      Message *
                    </label>
                    <textarea
                      className="input-field"
                      placeholder="Tell us more..."
                      required
                      rows={6}
                      style={{ resize: "vertical", minHeight: "140px" }}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                  </div>
                  <button type="submit" className="btn-accent" style={{ width: "100%", justifyContent: "center", fontSize: "1rem" }} disabled={loading}>
                    {loading ? (
                      <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <span style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "white", borderRadius: "50%", display: "inline-block", animation: "spin 0.8s linear infinite" }} />
                        Sending...
                      </span>
                    ) : (
                      <><Send size={16} />Send Message</>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @media(max-width:760px){ .contact-grid{grid-template-columns:1fr!important} .form-grid{grid-template-columns:1fr!important} }
      `}</style>
    </>
  );
}
