// components/TestimonialsSection.tsx
import { testimonials } from "@/data/school";

export default function TestimonialsSection() {
    return (
        <section
            id="testimonials"
            className="section"
            style={{
                background: "var(--navy)",
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* Background decorative text */}
            <div
                style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(6rem, 15vw, 14rem)",
                    fontWeight: 700,
                    color: "rgba(255,255,255,0.02)",
                    whiteSpace: "nowrap",
                    userSelect: "none",
                    letterSpacing: "0.05em",
                }}
            >
                OUR TEACHERS
            </div>

            <div className="container" style={{ position: "relative", zIndex: 1 }}>
                {/* Header */}
                <div style={{ textAlign: "center", marginBottom: "4rem" }}>
                    <span className="section-label">Our Faculty</span>
                    <span className="gold-bar center" />
                    <h2 className="section-title light">Voices from the Classroom</h2>
                    <p className="section-sub light" style={{ margin: "0 auto" }}>
                        Our teachers are the backbone of everything we achieve. Hear directly from those who dedicate their careers to our students.
                    </p>
                </div>

                {/* Grid */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(2, 1fr)",
                        gap: "1.5rem",
                    }}
                >
                    {testimonials.map((t, i) => (
                        <div
                            key={i}
                            style={{
                                background: "rgba(255,255,255,0.04)",
                                border: "1px solid rgba(255,255,255,0.08)",
                                borderRadius: "var(--radius-md)",
                                padding: "2.5rem",
                                transition: "background 0.25s, border-color 0.25s",
                                position: "relative",
                            }}
                            onMouseEnter={(e) => {
                                const el = e.currentTarget as HTMLDivElement;
                                el.style.background = "rgba(255,255,255,0.07)";
                                el.style.borderColor = "rgba(201,168,76,0.3)";
                            }}
                            onMouseLeave={(e) => {
                                const el = e.currentTarget as HTMLDivElement;
                                el.style.background = "rgba(255,255,255,0.04)";
                                el.style.borderColor = "rgba(255,255,255,0.08)";
                            }}
                        >
                            {/* Gold quote mark */}
                            <div
                                style={{
                                    fontFamily: "var(--font-display)",
                                    fontSize: "4rem",
                                    color: "var(--gold)",
                                    lineHeight: 0.8,
                                    marginBottom: "1.25rem",
                                    opacity: 0.6,
                                }}
                            >
                                "
                            </div>

                            <p
                                style={{
                                    color: "rgba(255,255,255,0.75)",
                                    fontSize: "0.97rem",
                                    lineHeight: 1.85,
                                    fontStyle: "italic",
                                    marginBottom: "2rem",
                                    fontFamily: "var(--font-display)",
                                }}
                            >
                                {t.quote}
                            </p>

                            {/* Author */}
                            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                                <div
                                    style={{
                                        width: "52px",
                                        height: "52px",
                                        borderRadius: "50%",
                                        overflow: "hidden",
                                        border: "2px solid var(--gold)",
                                        flexShrink: 0,
                                    }}
                                >
                                    <img
                                        src={t.photo}
                                        alt={t.name}
                                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                    />
                                </div>
                                <div>
                                    <div
                                        style={{
                                            fontFamily: "var(--font-display)",
                                            color: "var(--white)",
                                            fontWeight: 600,
                                            fontSize: "1rem",
                                        }}
                                    >
                                        {t.name}
                                    </div>
                                    <div style={{ color: "var(--gold-light)", fontSize: "0.78rem", marginTop: "0.1rem" }}>
                                        {t.role}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
        @media (max-width: 760px) {
          #testimonials [style*="grid-template-columns: repeat(2"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
        </section>
    );
}