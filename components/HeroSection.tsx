// components/HeroSection.tsx
import { schoolInfo } from "@/data/school";

export default function HeroSection() {
    return (
        <section
            style={{
                position: "relative",
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                overflow: "hidden",
            }}
        >
            {/* Background Image */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage: "url('/images/hero-school-entrance-building.jpg')",
                    backgroundSize: "cover",
                    backgroundPosition: "center top",
                    backgroundRepeat: "no-repeat",
                }}
            />

            {/* Overlay: deep navy gradient */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(105deg, rgba(13,27,42,0.93) 45%, rgba(13,27,42,0.55) 100%)",
                }}
            />

            {/* Gold accent line — left edge */}
            <div
                style={{
                    position: "absolute",
                    left: 0,
                    top: "20%",
                    bottom: "20%",
                    width: "4px",
                    background: "linear-gradient(to bottom, transparent, var(--gold), transparent)",
                }}
            />

            <div className="container" style={{ position: "relative", zIndex: 1, paddingTop: "6rem", paddingBottom: "4rem" }}>
                <div style={{ maxWidth: "700px" }}>
                    {/* Myanmar name badge */}
                    <div className="fade-up" style={{ marginBottom: "1.5rem" }}>
                        <span
                            style={{
                                display: "inline-block",
                                background: "rgba(201,168,76,0.15)",
                                border: "1px solid rgba(201,168,76,0.4)",
                                color: "var(--gold-light)",
                                padding: "0.4rem 1.2rem",
                                borderRadius: "2px",
                                fontSize: "0.85rem",
                                fontFamily: "var(--font-myanmar)",
                                letterSpacing: "0.05em",
                            }}
                        >
                            ကိုယ်ပိုင်အထက်တန်းကျောင်း · Established {schoolInfo.founded}
                        </span>
                    </div>

                    {/* Headline */}
                    <h1
                        className="fade-up delay-1"
                        style={{
                            fontFamily: "var(--font-display)",
                            fontSize: "clamp(2.4rem, 6vw, 4rem)",
                            color: "var(--white)",
                            lineHeight: 1.15,
                            marginBottom: "1.5rem",
                        }}
                    >
                        Where Excellence{" "}
                        <span style={{ color: "var(--gold)", display: "block" }}>
                            Meets Character
                        </span>
                    </h1>

                    {/* Myanmar subtitle */}
                    <p
                        className="fade-up delay-2"
                        style={{
                            fontFamily: "var(--font-myanmar)",
                            fontSize: "1.1rem",
                            color: "rgba(255,255,255,0.75)",
                            marginBottom: "0.75rem",
                        }}
                    >
                        ပညာစံပြ ကိုယ်ပိုင်အထက်တန်းကျောင်း
                    </p>

                    <p
                        className="fade-up delay-2"
                        style={{
                            fontSize: "1.05rem",
                            color: "rgba(255,255,255,0.65)",
                            maxWidth: "520px",
                            lineHeight: 1.75,
                            marginBottom: "2.5rem",
                        }}
                    >
                        Founded by U Aye Min — nurturing brilliant minds from Grade 8 to Grade 12
                        with rigorous academics, strong values, and a commitment to lifelong excellence.
                    </p>

                    {/* CTA Buttons */}
                    <div className="fade-up delay-3" style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                        <a href="#enroll" className="btn btn-primary">
                            Enroll Now
                        </a>
                        <a href="#curriculum" className="btn btn-outline">
                            View Curriculum
                        </a>
                    </div>
                </div>

                {/* Stats Row */}
                <div
                    className="fade-up delay-4"
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(4, 1fr)",
                        gap: "0",
                        marginTop: "5rem",
                        background: "rgba(255,255,255,0.05)",
                        backdropFilter: "blur(10px)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        borderRadius: "var(--radius-md)",
                        overflow: "hidden",
                    }}
                >
                    {schoolInfo.stats.map((stat, i) => (
                        <div
                            key={i}
                            style={{
                                padding: "1.75rem 1.5rem",
                                textAlign: "center",
                                borderRight: i < schoolInfo.stats.length - 1 ? "1px solid rgba(255,255,255,0.1)" : "none",
                            }}
                        >
                            <div
                                style={{
                                    fontFamily: "var(--font-display)",
                                    fontSize: "2rem",
                                    fontWeight: 700,
                                    color: "var(--gold)",
                                    lineHeight: 1,
                                    marginBottom: "0.4rem",
                                }}
                            >
                                {stat.value}
                            </div>
                            <div style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.55)", letterSpacing: "0.05em" }}>
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Scroll indicator */}
            <div
                style={{
                    position: "absolute",
                    bottom: "2rem",
                    left: "50%",
                    transform: "translateX(-50%)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "0.5rem",
                    opacity: 0.5,
                    animation: "fadeUp 1s 1.2s both",
                }}
            >
                <div
                    style={{
                        width: "1px",
                        height: "40px",
                        background: "linear-gradient(to bottom, transparent, var(--gold))",
                        animation: "pulse 2s infinite",
                    }}
                />
                <span style={{ fontSize: "0.65rem", letterSpacing: "0.15em", color: "var(--gold)", textTransform: "uppercase" }}>
                    Scroll
                </span>
            </div>

            <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 1; }
        }
        @media (max-width: 640px) {
          [style*="grid-template-columns: repeat(4"] {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          [style*="border-right"] {
            border-right: none !important;
            border-bottom: 1px solid rgba(255,255,255,0.1);
          }
        }
      `}</style>
        </section>
    );
}