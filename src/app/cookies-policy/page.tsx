import type { Metadata } from "next";
import Link from "next/link";
import { Cookie } from "lucide-react";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cookies Policy — D4 Digit Digital Tools Platform",
  description:
    "Learn about the cookies D4 Digit uses on its free digital tools platform, why we use them, and how you can manage your cookie preferences. Updated January 2026.",
  alternates: { canonical: absoluteUrl("/cookies-policy") },
  robots: { index: true, follow: true },
};

const cookieTypes = [
  {
    type: "Essential Cookies",
    required: true,
    color: "#10b981",
    desc: "These cookies are strictly necessary for the website to function properly. They enable core functionality such as security, session management, and accessibility. You cannot opt out of essential cookies.",
    examples: [
      { name: "session_id", purpose: "Maintains user session state", duration: "Session" },
      { name: "csrf_token", purpose: "Protects against cross-site request forgery", duration: "Session" },
      { name: "cookie_consent", purpose: "Stores your cookie preferences", duration: "1 year" },
    ],
  },
  {
    type: "Analytics Cookies",
    required: false,
    color: "#6366f1",
    desc: "We use privacy-respecting analytics cookies to understand how visitors use D4 Digit — which tools are popular, how users navigate the site, and where we can improve. All data is aggregated and anonymized.",
    examples: [
      { name: "_ga", purpose: "Google Analytics — tracks unique visitors (anonymized)", duration: "2 years" },
      { name: "_ga_*", purpose: "Google Analytics — session tracking", duration: "2 years" },
      { name: "plausible_*", purpose: "Privacy-first analytics (no personal data)", duration: "Session" },
    ],
  },
  {
    type: "Functional Cookies",
    required: false,
    color: "#8b5cf6",
    desc: "Functional cookies remember your preferences to provide a more personalized experience — such as your preferred tool settings or theme choice.",
    examples: [
      { name: "tool_prefs", purpose: "Stores tool-specific user preferences", duration: "30 days" },
      { name: "theme", purpose: "Remembers light/dark theme preference", duration: "1 year" },
    ],
  },
];

export default function CookiesPolicyPage() {
  return (
    <section style={{ paddingTop: "140px", paddingBottom: "100px" }}>
      <div className="container" style={{ maxWidth: "860px" }}>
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
            <Cookie size={26} />
          </div>
          <div>
            <div style={{ fontSize: "0.78rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "4px" }}>
              Legal
            </div>
            <h1 style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)" }}>Cookies Policy</h1>
          </div>
        </div>

        <div
          style={{
            background: "rgba(99,102,241,0.06)",
            border: "1px solid rgba(99,102,241,0.2)",
            borderRadius: "14px",
            padding: "20px 24px",
            marginBottom: "48px",
          }}
        >
          <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: 1.7 }}>
            <strong style={{ color: "var(--text-primary)" }}>Last Updated: January 15, 2026.</strong>{" "}
            This Cookies Policy explains what cookies are, how D4 Digit uses them on{" "}
            <Link href="/" style={{ color: "var(--accent)" }}>d4digit.com</Link>, and your choices
            regarding cookie usage. By continuing to use our platform, you consent to our use of
            cookies as described in this policy.
          </p>
        </div>

        {/* What are cookies */}
        <div style={{ borderLeft: "3px solid rgba(99,102,241,0.3)", paddingLeft: "24px", marginBottom: "40px" }}>
          <h2 style={{ fontSize: "1.2rem", marginBottom: "16px", fontFamily: "var(--font-display)" }}>
            What Are Cookies?
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: 1.8 }}>
            Cookies are small text files stored on your device when you visit a website. They help
            websites remember information about your visit, which can make future visits easier and
            more useful. Cookies cannot execute programs or deliver viruses — they are simply small
            data files that a website writes to your browser.
          </p>
        </div>

        {/* Cookie Types */}
        <h2 style={{ fontSize: "1.4rem", marginBottom: "28px", fontFamily: "var(--font-display)" }}>
          Cookies We Use
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "28px", marginBottom: "48px" }}>
          {cookieTypes.map(({ type, required, color, desc, examples }) => (
            <div
              key={type}
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                borderRadius: "16px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  padding: "20px 28px",
                  borderBottom: "1px solid var(--border)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "12px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      background: color,
                      boxShadow: `0 0 8px ${color}`,
                    }}
                  />
                  <h3 style={{ fontSize: "1.05rem" }}>{type}</h3>
                </div>
                <span
                  style={{
                    padding: "4px 12px",
                    borderRadius: "50px",
                    fontSize: "0.78rem",
                    fontFamily: "var(--font-mono)",
                    background: required ? "rgba(16,185,129,0.1)" : "rgba(255,255,255,0.05)",
                    border: `1px solid ${required ? "rgba(16,185,129,0.3)" : "var(--border)"}`,
                    color: required ? "#10b981" : "var(--text-muted)",
                  }}
                >
                  {required ? "Always Active" : "Optional"}
                </span>
              </div>
              <div style={{ padding: "20px 28px" }}>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.7, marginBottom: "20px" }}>
                  {desc}
                </p>
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem" }}>
                    <thead>
                      <tr>
                        {["Cookie Name", "Purpose", "Duration"].map((h) => (
                          <th
                            key={h}
                            style={{
                              padding: "8px 16px",
                              textAlign: "left",
                              background: "rgba(255,255,255,0.03)",
                              borderBottom: "1px solid var(--border)",
                              color: "var(--text-muted)",
                              fontFamily: "var(--font-mono)",
                              fontSize: "0.78rem",
                              textTransform: "uppercase",
                              letterSpacing: "0.05em",
                            }}
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {examples.map(({ name, purpose, duration }) => (
                        <tr key={name}>
                          <td style={{ padding: "10px 16px", borderBottom: "1px solid rgba(255,255,255,0.04)", fontFamily: "var(--font-mono)", color, fontSize: "0.83rem" }}>
                            {name}
                          </td>
                          <td style={{ padding: "10px 16px", borderBottom: "1px solid rgba(255,255,255,0.04)", color: "var(--text-secondary)", fontSize: "0.88rem" }}>
                            {purpose}
                          </td>
                          <td style={{ padding: "10px 16px", borderBottom: "1px solid rgba(255,255,255,0.04)", color: "var(--text-muted)", fontSize: "0.85rem" }}>
                            {duration}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Managing Cookies */}
        <div style={{ borderLeft: "3px solid rgba(99,102,241,0.3)", paddingLeft: "24px", marginBottom: "32px" }}>
          <h2 style={{ fontSize: "1.2rem", marginBottom: "16px", fontFamily: "var(--font-display)" }}>
            How to Manage Cookies
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: 1.8, marginBottom: "16px" }}>
            You can control and delete cookies through your browser settings. Most browsers allow
            you to refuse all cookies or to accept only certain types. Here are links to cookie
            management guides for major browsers:
          </p>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "8px" }}>
            {[
              { name: "Google Chrome", url: "https://support.google.com/chrome/answer/95647" },
              { name: "Mozilla Firefox", url: "https://support.mozilla.org/kb/cookies-information-websites-store-on-your-computer" },
              { name: "Safari", url: "https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac" },
              { name: "Microsoft Edge", url: "https://support.microsoft.com/microsoft-edge/delete-cookies-in-microsoft-edge" },
            ].map(({ name, url }) => (
              <li key={name}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--accent)", fontSize: "0.9rem" }}
                >
                  → {name} Cookie Settings
                </a>
              </li>
            ))}
          </ul>
          <p style={{ color: "var(--text-muted)", fontSize: "0.88rem", marginTop: "16px" }}>
            Note: Disabling essential cookies may impact the functionality of D4 Digit&apos;s tools
            and platform features.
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
          <p style={{ color: "var(--text-muted)", marginBottom: "16px", fontSize: "0.95rem" }}>
            Questions about our cookie usage? Contact our privacy team.
          </p>
          <Link href="/contact" className="btn-accent" style={{ fontSize: "0.9rem", padding: "10px 24px" }}>
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
