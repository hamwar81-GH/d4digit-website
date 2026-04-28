import type { Metadata } from "next";
import Link from "next/link";
import { Shield } from "lucide-react";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy — D4 Digit Digital Tools Platform",
  description:
    "Read D4 Digit's Privacy Policy to understand how we collect, use, and protect your data when using our free digital tools platform. Last updated January 2026.",
  alternates: { canonical: absoluteUrl("/privacy-policy") },
  robots: { index: true, follow: true },
};

const sections = [
  {
    title: "1. Information We Collect",
    content: `D4 Digit is designed with privacy as a core principle. The vast majority of our digital tools operate entirely within your browser — no data is transmitted to our servers during tool usage.

We may collect limited information in the following circumstances:

**Usage Analytics:** We use privacy-respecting analytics to understand which tools are most popular and how users navigate our platform. This data is aggregated and anonymized — it cannot be used to identify individual users.

**Contact Form Submissions:** When you contact us via our Contact page, we collect your name, email address, and message content solely to respond to your inquiry.

**Newsletter Subscriptions:** If you subscribe to our newsletter, we collect your email address. You can unsubscribe at any time using the link in any email we send.

**Cookies:** We use essential cookies to maintain site functionality and optional analytics cookies to improve user experience. See our Cookies Policy for details.`,
  },
  {
    title: "2. How We Use Your Information",
    content: `We use the limited information we collect for the following purposes:

- **To respond to your inquiries** submitted via our contact form
- **To send newsletters** you have explicitly subscribed to
- **To improve our platform** using aggregated, anonymized analytics data
- **To maintain site security** and prevent abuse
- **To comply with legal obligations** as required by applicable law

We do not use your data for advertising, profiling, or any commercial purpose beyond operating D4 Digit.`,
  },
  {
    title: "3. Data Sharing & Third Parties",
    content: `D4 Digit does not sell, rent, or trade your personal information to third parties. We do not use your data for targeted advertising.

We may share limited data with trusted service providers who assist in operating our platform (such as hosting, email, and analytics providers). These providers are contractually obligated to protect your data and may not use it for their own purposes.

We may disclose information if required by law, court order, or governmental authority.`,
  },
  {
    title: "4. Data Security",
    content: `We implement industry-standard security measures to protect your information:

- All data transmission is encrypted via HTTPS/TLS
- Our servers are hosted in SOC 2-compliant data centers
- Access to user data is restricted to authorized personnel only
- We regularly review and update our security practices

As noted above, most tool processing occurs locally in your browser, meaning sensitive input data never reaches our servers at all.`,
  },
  {
    title: "5. Your Rights",
    content: `Depending on your location, you may have the following rights regarding your personal data:

- **Right to Access:** Request a copy of any personal data we hold about you
- **Right to Correction:** Request correction of inaccurate data
- **Right to Deletion:** Request deletion of your personal data
- **Right to Object:** Object to processing of your data
- **Right to Data Portability:** Request transfer of your data in a machine-readable format
- **Right to Withdraw Consent:** Withdraw consent for newsletter subscriptions at any time

To exercise any of these rights, contact us at privacy@d4digit.com. We will respond within 30 days.`,
  },
  {
    title: "6. Cookies",
    content: `We use cookies to enhance your experience on D4 Digit. Please refer to our Cookies Policy for detailed information about the types of cookies we use, their purposes, and how to manage your cookie preferences.

Essential cookies are required for the site to function properly. Analytics cookies are optional and can be disabled via your browser settings or our cookie preferences tool.`,
  },
  {
    title: "7. Children's Privacy",
    content: `D4 Digit's digital tools platform is intended for users aged 13 and older. We do not knowingly collect personal information from children under 13. If you believe a child under 13 has provided us with personal information, please contact us immediately at privacy@d4digit.com and we will delete the information promptly.`,
  },
  {
    title: "8. Changes to This Policy",
    content: `We may update this Privacy Policy from time to time to reflect changes in our practices or applicable law. We will notify users of material changes by:

- Posting the updated policy on this page with a revised "Last Updated" date
- Sending an email notification to newsletter subscribers for significant changes

We encourage you to review this policy periodically. Continued use of D4 Digit after any changes constitutes acceptance of the updated policy.`,
  },
  {
    title: "9. Contact Us",
    content: `If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:

**Email:** privacy@d4digit.com  
**Contact Form:** ${absoluteUrl("/contact")}
**Address:** 123 Digital Ave, San Francisco, CA 94102, USA

We take privacy seriously and are committed to resolving any concerns promptly and transparently.`,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <section style={{ paddingTop: "140px", paddingBottom: "60px" }}>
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
              <Shield size={26} />
            </div>
            <div>
              <div style={{ fontSize: "0.78rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "4px" }}>
                Legal
              </div>
              <h1 style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)" }}>Privacy Policy</h1>
            </div>
          </div>

          <div
            style={{
              background: "rgba(99,102,241,0.06)",
              border: "1px solid rgba(99,102,241,0.2)",
              borderRadius: "14px",
              padding: "20px 24px",
              marginBottom: "48px",
              display: "flex",
              gap: "16px",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: "4px" }}>Last Updated</div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}>January 15, 2026</div>
            </div>
            <div>
              <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: "4px" }}>Effective Date</div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}>January 15, 2026</div>
            </div>
            <div>
              <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: "4px" }}>Applies To</div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}>d4digit.com</div>
            </div>
          </div>

          <p style={{ color: "var(--text-secondary)", fontSize: "1.05rem", lineHeight: 1.75, marginBottom: "48px" }}>
            At D4 Digit, your privacy is a fundamental priority, not an afterthought. This
            Privacy Policy explains what information we collect, how we use it, and how we
            protect it when you use our free digital tools platform at{" "}
            <Link href="/" style={{ color: "var(--accent)" }}>d4digit.com</Link>.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
            {sections.map(({ title, content }) => (
              <div
                key={title}
                style={{
                  borderLeft: "3px solid rgba(99,102,241,0.3)",
                  paddingLeft: "24px",
                }}
              >
                <h2
                  style={{
                    fontSize: "1.2rem",
                    marginBottom: "16px",
                    fontFamily: "var(--font-display)",
                    color: "var(--text-primary)",
                  }}
                >
                  {title}
                </h2>
                <div
                  style={{
                    color: "var(--text-secondary)",
                    fontSize: "0.95rem",
                    lineHeight: 1.8,
                    whiteSpace: "pre-line",
                  }}
                >
                  {content.split(/\*\*(.+?)\*\*/g).map((part, i) =>
                    i % 2 === 1 ? (
                      <strong key={i} style={{ color: "var(--text-primary)" }}>
                        {part}
                      </strong>
                    ) : (
                      <span key={i}>{part}</span>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: "60px",
              padding: "28px",
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: "16px",
              textAlign: "center",
            }}
          >
            <p style={{ color: "var(--text-muted)", marginBottom: "16px", fontSize: "0.95rem" }}>
              Questions about your privacy? We&apos;re here to help.
            </p>
            <Link href="/contact" className="btn-accent" style={{ fontSize: "0.9rem", padding: "10px 24px" }}>
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
