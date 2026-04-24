// components/AboutSection.tsx
import { schoolInfo } from "@/data/school";

const values = [
    {
        icon: "◆",
        title: "Academic Rigor",
        desc: "A curriculum designed to challenge, stretch, and inspire students to reach the highest levels of academic achievement.",
    },
    {
        icon: "◆",
        title: "Character Formation",
        desc: "We believe knowledge without integrity is incomplete. Honesty, discipline, and compassion are woven into every aspect of school life.",
    },
    {
        icon: "◆",
        title: "Holistic Development",
        desc: "From arts and sports to community service, we cultivate the whole person — mind, body, and spirit.",
    },
    {
        icon: "◆",
        title: "Family Partnership",
        desc: "We work in close partnership with parents, treating each family as an essential stakeholder in their child's education.",
    },
];

export default function AboutSection() {
    return (
        <section id="about" className="section" style={{ background: "var(--cream)" }}>
            <div className="container">
                {/* Top: Image + Text */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "5rem",
                        alignItems: "center",
                        marginBottom: "5rem",
                    }}
                >
                    {/* Image side */}
                    <div style={{ position: "relative" }}>
                        <div
                            style={{
                                borderRadius: "var(--radius-lg)",
                                overflow: "hidden",
                                aspectRatio: "4/5",
                                boxShadow: "var(--shadow-hover)",
                            }}
                        >
                            <img
                                src="/images/about-school-building-students.jpg"
                                alt="School building with students"
                                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                            />
                        </div>
                        {/* Floating badge */}
                        <div
                            style={{
                                position: "absolute",
                                bottom: "-1.5rem",
                                right: "-1.5rem",
                                background: "var(--navy)",
                                color: "var(--white)",
                                padding: "1.5rem",
                                borderRadius: "var(--radius-md)",
                                boxShadow: "0 8px 32px rgba(13,27,42,0.25)",
                                minWidth: "160px",
                                textAlign: "center",
                            }}
                        >
                            <div style={{ fontFamily: "var(--font-display)", fontSize: "2.5rem", color: "var(--gold)", fontWeight: 700, lineHeight: 1 }}>
                                {new Date().getFullYear() - schoolInfo.founded}+
                            </div>
                            <div style={{ fontSize: "0.75rem", color: "var(--slate-light)", marginTop: "0.3rem", letterSpacing: "0.08em" }}>
                                YEARS OF EXCELLENCE
                            </div>
                        </div>
                    </div>

                    {/* Text side */}
                    <div>
                        <span className="section-label">About Us</span>
                        <span className="gold-bar" />
                        <h2 className="section-title">
                            A Legacy of Learning,<br />A Future of Leaders
                        </h2>
                        <p style={{ color: "var(--slate)", lineHeight: 1.8, marginBottom: "1.25rem" }}>
                            ပညာစံပြ ကိုယ်ပိုင်အထက်တန်းကျောင်း was founded in {schoolInfo.founded} by U Aye Min with a singular vision:
                            to create a school where academic excellence and moral character are developed together,
                            producing graduates who are not only capable but principled.
                        </p>
                        <p style={{ color: "var(--slate)", lineHeight: 1.8, marginBottom: "2rem" }}>
                            Located in the heart of Yangon, we serve students from Grade 8 through Grade 12, providing
                            a structured, supportive environment aligned with the Myanmar Matriculation Examination standard.
                            Over more than a decade, we have built a reputation as one of Myanmar's most trusted private schools.
                        </p>
                        <div style={{ display: "flex", gap: "1rem" }}>
                            <a href="#enroll" className="btn btn-primary">Begin Enrollment</a>
                            <a href="#curriculum" className="btn btn-outline-navy">Our Curriculum</a>
                        </div>
                    </div>
                </div>

                {/* Values Grid */}
                <div>
                    <div style={{ textAlign: "center", marginBottom: "3rem" }}>
                        <span className="section-label">Our Values</span>
                        <h2 className="section-title">What We Stand For</h2>
                    </div>

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(4, 1fr)",
                            gap: "1.5rem",
                        }}
                    >
                        {values.map((v, i) => (
                            <div
                                key={i}
                                style={{
                                    background: "var(--white)",
                                    borderRadius: "var(--radius-md)",
                                    padding: "2rem 1.5rem",
                                    borderTop: "3px solid var(--gold)",
                                    boxShadow: "var(--shadow-card)",
                                    transition: "transform 0.25s, box-shadow 0.25s",
                                }}
                                onMouseEnter={(e) => {
                                    (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
                                    (e.currentTarget as HTMLDivElement).style.boxShadow = "var(--shadow-hover)";
                                }}
                                onMouseLeave={(e) => {
                                    (e.currentTarget as HTMLDivElement).style.transform = "";
                                    (e.currentTarget as HTMLDivElement).style.boxShadow = "var(--shadow-card)";
                                }}
                            >
                                <div style={{ color: "var(--gold)", fontSize: "0.9rem", marginBottom: "1rem" }}>{v.icon}</div>
                                <h4 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", color: "var(--navy)", marginBottom: "0.75rem" }}>
                                    {v.title}
                                </h4>
                                <p style={{ fontSize: "0.88rem", color: "var(--slate)", lineHeight: 1.7 }}>{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style>{`
        @media (max-width: 900px) {
          #about .container > div:first-child {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
          #about [style*="grid-template-columns: repeat(4"] {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 540px) {
          #about [style*="grid-template-columns: repeat(2"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
        </section>
    );
}