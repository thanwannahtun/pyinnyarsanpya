// components/Footer.tsx
import { schoolInfo } from "@/data/school";

const quickLinks = [
    { label: "About Us", href: "#about" },
    { label: "Curriculum", href: "#curriculum" },
    { label: "Head of School", href: "#head-of-school" },
    { label: "Gallery", href: "#gallery" },
    { label: "Activities & Events", href: "#activities" },
    { label: "Enroll Now", href: "#enroll" },
];

const contactItems = [
    { label: "Address", value: schoolInfo.address },
    { label: "Phone", value: schoolInfo.phone },
    { label: "Email", value: schoolInfo.email },
    { label: "Office Hours", value: "Mon–Fri, 8:00 AM – 4:30 PM" },
];

export default function Footer() {
    return (
        <footer id="contact" style={{ background: "var(--navy)", color: "var(--white)" }}>
            {/* CTA Banner */}
            <div
                style={{
                    background: "var(--gold)",
                    padding: "3.5rem 0",
                }}
            >
                <div
                    className="container"
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "2rem",
                        flexWrap: "wrap",
                    }}
                >
                    <div>
                        <h3
                            style={{
                                fontFamily: "var(--font-display)",
                                fontSize: "1.9rem",
                                color: "var(--navy)",
                                marginBottom: "0.4rem",
                            }}
                        >
                            Ready to Join ပညာစံပြ?
                        </h3>
                        <p style={{ color: "rgba(13,27,42,0.65)", fontSize: "0.95rem" }}>
                            2025–2026 applications are open. Limited places available.
                        </p>
                    </div>
                    <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                        <a
                            href="#enroll"
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "0.5rem",
                                padding: "0.9rem 2.2rem",
                                background: "var(--navy)",
                                color: "var(--white)",
                                borderRadius: "4px",
                                fontFamily: "var(--font-body)",
                                fontWeight: 700,
                                fontSize: "0.9rem",
                                textDecoration: "none",
                                transition: "opacity 0.2s",
                                letterSpacing: "0.04em",
                            }}
                        >
                            Enroll Now →
                        </a>
                        <a
                            href={`tel:${schoolInfo.phone}`}
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "0.5rem",
                                padding: "0.9rem 2.2rem",
                                background: "transparent",
                                color: "var(--navy)",
                                border: "2px solid var(--navy)",
                                borderRadius: "4px",
                                fontFamily: "var(--font-body)",
                                fontWeight: 600,
                                fontSize: "0.9rem",
                                textDecoration: "none",
                                transition: "opacity 0.2s",
                            }}
                        >
                            Call Us
                        </a>
                    </div>
                </div>
            </div>

            {/* Main Footer */}
            <div className="container" style={{ paddingTop: "4rem", paddingBottom: "3rem" }}>
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "2fr 1fr 1fr",
                        gap: "4rem",
                        marginBottom: "3rem",
                    }}
                >
                    {/* Brand Column */}
                    <div>
                        <div style={{ marginBottom: "1.5rem" }}>
                            <div
                                style={{
                                    fontFamily: "var(--font-display)",
                                    fontSize: "1.5rem",
                                    color: "var(--gold)",
                                    fontWeight: 700,
                                    marginBottom: "0.25rem",
                                }}
                            >
                                ပညာစံပြ
                            </div>
                            <div
                                style={{
                                    fontFamily: "var(--font-body)",
                                    fontSize: "0.7rem",
                                    color: "rgba(255,255,255,0.4)",
                                    letterSpacing: "0.15em",
                                    textTransform: "uppercase",
                                }}
                            >
                                Private High School
                            </div>
                        </div>
                        <p
                            style={{
                                color: "rgba(255,255,255,0.5)",
                                fontSize: "0.88rem",
                                lineHeight: 1.8,
                                maxWidth: "320px",
                                marginBottom: "1.5rem",
                            }}
                        >
                            Founded by U Aye Min in {schoolInfo.founded} — dedicated to academic excellence,
                            character development, and preparing students for university and life.
                        </p>
                        {/* Social */}
                        <div style={{ display: "flex", gap: "0.75rem" }}>
                            {[
                                { label: "Facebook", href: schoolInfo.socialMedia.facebook },
                                { label: "YouTube", href: schoolInfo.socialMedia.youtube },
                            ].map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        display: "inline-flex",
                                        alignItems: "center",
                                        padding: "0.45rem 1rem",
                                        background: "rgba(255,255,255,0.07)",
                                        border: "1px solid rgba(255,255,255,0.1)",
                                        borderRadius: "var(--radius-sm)",
                                        color: "rgba(255,255,255,0.6)",
                                        fontSize: "0.78rem",
                                        textDecoration: "none",
                                        transition: "all 0.2s",
                                    }}
                                    onMouseEnter={(e) => {
                                        const el = e.currentTarget as HTMLAnchorElement;
                                        el.style.background = "rgba(201,168,76,0.15)";
                                        el.style.color = "var(--gold)";
                                    }}
                                    onMouseLeave={(e) => {
                                        const el = e.currentTarget as HTMLAnchorElement;
                                        el.style.background = "rgba(255,255,255,0.07)";
                                        el.style.color = "rgba(255,255,255,0.6)";
                                    }}
                                >
                                    {s.label}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h5
                            style={{
                                fontSize: "0.7rem",
                                letterSpacing: "0.15em",
                                textTransform: "uppercase",
                                color: "var(--gold)",
                                marginBottom: "1.25rem",
                                fontWeight: 700,
                            }}
                        >
                            Quick Links
                        </h5>
                        <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.7rem" }}>
                            {quickLinks.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        style={{
                                            color: "rgba(255,255,255,0.55)",
                                            textDecoration: "none",
                                            fontSize: "0.88rem",
                                            transition: "color 0.2s",
                                        }}
                                        onMouseEnter={(e) => ((e.target as HTMLAnchorElement).style.color = "var(--gold-light)")}
                                        onMouseLeave={(e) => ((e.target as HTMLAnchorElement).style.color = "rgba(255,255,255,0.55)")}
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h5
                            style={{
                                fontSize: "0.7rem",
                                letterSpacing: "0.15em",
                                textTransform: "uppercase",
                                color: "var(--gold)",
                                marginBottom: "1.25rem",
                                fontWeight: 700,
                            }}
                        >
                            Contact Us
                        </h5>
                        <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "1rem" }}>
                            {contactItems.map((c) => (
                                <li key={c.label}>
                                    <div style={{ fontSize: "0.68rem", color: "rgba(255,255,255,0.35)", letterSpacing: "0.08em", marginBottom: "0.2rem" }}>
                                        {c.label.toUpperCase()}
                                    </div>
                                    <div style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.85rem", lineHeight: 1.5 }}>
                                        {c.value}
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom bar */}
                <div
                    style={{
                        paddingTop: "1.5rem",
                        borderTop: "1px solid rgba(255,255,255,0.08)",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: "1rem",
                    }}
                >
                    <p style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.78rem" }}>
                        © {new Date().getFullYear()} ပညာစံပြ ကိုယ်ပိုင်အထက်တန်းကျောင်း. Founded by U Aye Min. All rights reserved.
                    </p>
                    <p style={{ color: "rgba(255,255,255,0.2)", fontSize: "0.72rem", letterSpacing: "0.03em" }}>
                        Registered Private School · Ministry of Education, Myanmar
                    </p>
                </div>
            </div>

            <style>{`
        @media (max-width: 860px) {
          footer [style*="grid-template-columns: 2fr 1fr 1fr"] {
            grid-template-columns: 1fr 1fr !important;
            gap: 2.5rem !important;
          }
        }
        @media (max-width: 540px) {
          footer [style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
          footer [style*="justify-content: space-between"] {
            flex-direction: column !important;
            gap: 1rem !important;
          }
        }
      `}</style>
        </footer>
    );
}