// components/HeadOfSchoolSection.tsx
import { headOfSchool } from "@/data/school";

export default function HeadOfSchoolSection() {
    const paragraphs = headOfSchool.message.trim().split("\n\n");

    return (
        <section id="head-of-school" className="section" style={{ background: "var(--cream)" }}>
            <div className="container">
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "360px 1fr",
                        gap: "5rem",
                        alignItems: "start",
                    }}
                >
                    {/* Left: Photo + name card */}
                    <div style={{ position: "sticky", top: "100px" }}>
                        <div
                            style={{
                                borderRadius: "var(--radius-lg)",
                                overflow: "hidden",
                                aspectRatio: "3/4",
                                marginBottom: "1.5rem",
                                boxShadow: "var(--shadow-hover)",
                            }}
                        >
                            <img
                                src={headOfSchool.photo}
                                alt={headOfSchool.name}
                                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                            />
                        </div>

                        {/* Name card */}
                        <div
                            style={{
                                background: "var(--navy)",
                                borderRadius: "var(--radius-md)",
                                padding: "1.75rem",
                                position: "relative",
                                overflow: "hidden",
                            }}
                        >
                            {/* Accent bar */}
                            <div
                                style={{
                                    position: "absolute",
                                    left: 0,
                                    top: 0,
                                    bottom: 0,
                                    width: "4px",
                                    background: "var(--gold)",
                                }}
                            />
                            <h3
                                style={{
                                    fontFamily: "var(--font-display)",
                                    fontSize: "1.4rem",
                                    color: "var(--white)",
                                    marginBottom: "0.35rem",
                                }}
                            >
                                {headOfSchool.name}
                            </h3>
                            <p style={{ color: "var(--gold)", fontSize: "0.85rem", fontWeight: 600, marginBottom: "0.75rem" }}>
                                {headOfSchool.title}
                            </p>
                            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.78rem", lineHeight: 1.6 }}>
                                {headOfSchool.qualifications}
                            </p>
                        </div>
                    </div>

                    {/* Right: Message */}
                    <div>
                        <span className="section-label">A Message From</span>
                        <span className="gold-bar" />
                        <h2 className="section-title" style={{ marginBottom: "2rem" }}>
                            Welcome from the<br />
                            <span style={{ fontStyle: "italic", color: "var(--navy-light)" }}>Head of School</span>
                        </h2>

                        {/* Large opening quote */}
                        <div
                            style={{
                                fontFamily: "var(--font-display)",
                                fontSize: "5rem",
                                color: "var(--gold)",
                                lineHeight: 0.8,
                                marginBottom: "0.5rem",
                                opacity: 0.4,
                            }}
                        >
                            "
                        </div>

                        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                            {paragraphs.map((p, i) => (
                                <p
                                    key={i}
                                    style={{
                                        color: i === 0 ? "var(--navy)" : "var(--slate)",
                                        fontSize: i === 0 ? "1.1rem" : "0.97rem",
                                        lineHeight: 1.85,
                                        fontStyle: i === 0 ? "italic" : "normal",
                                        fontFamily: i === 0 ? "var(--font-display)" : "var(--font-body)",
                                    }}
                                >
                                    {p}
                                </p>
                            ))}
                        </div>

                        {/* Signature area */}
                        <div
                            style={{
                                marginTop: "2.5rem",
                                paddingTop: "2rem",
                                borderTop: "1px solid var(--border)",
                                display: "flex",
                                alignItems: "center",
                                gap: "1rem",
                            }}
                        >
                            <div
                                style={{
                                    width: "48px",
                                    height: "2px",
                                    background: "var(--gold)",
                                }}
                            />
                            <div>
                                <div style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: "1.15rem", color: "var(--navy)" }}>
                                    {headOfSchool.name}
                                </div>
                                <div style={{ fontSize: "0.78rem", color: "var(--slate)", letterSpacing: "0.05em" }}>
                                    {headOfSchool.title}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        @media (max-width: 900px) {
          #head-of-school [style*="grid-template-columns: 360px"] {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          #head-of-school [style*="position: sticky"] {
            position: static !important;
          }
        }
      `}</style>
        </section>
    );
}