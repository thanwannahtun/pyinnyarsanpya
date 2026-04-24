// components/CurriculumSection.tsx
"use client";
import { useState } from "react";
import { curriculums } from "@/data/school";

export default function CurriculumSection() {
    const [activeIdx, setActiveIdx] = useState(0);
    const active = curriculums[activeIdx];

    return (
        <section id="curriculum" className="section" style={{ background: "var(--navy)" }}>
            <div className="container">
                {/* Header */}
                <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
                    <span className="section-label">Academic Programs</span>
                    <span className="gold-bar center" />
                    <h2 className="section-title light">Available Curriculum</h2>
                    <p className="section-sub light" style={{ margin: "0 auto" }}>
                        A rigorous, structured program from Grade 8 through Grade 12 — aligned with the Myanmar Matriculation Examination standard.
                    </p>
                </div>

                {/* Grade Tabs */}
                <div
                    style={{
                        display: "flex",
                        gap: "0",
                        marginBottom: "3rem",
                        background: "rgba(255,255,255,0.05)",
                        borderRadius: "var(--radius-md)",
                        padding: "0.5rem",
                        border: "1px solid rgba(255,255,255,0.08)",
                    }}
                >
                    {curriculums.map((c, i) => (
                        <button
                            key={i}
                            onClick={() => setActiveIdx(i)}
                            style={{
                                flex: 1,
                                padding: "0.85rem 1rem",
                                background: activeIdx === i ? "var(--gold)" : "transparent",
                                color: activeIdx === i ? "var(--navy)" : "rgba(255,255,255,0.55)",
                                border: "none",
                                borderRadius: "var(--radius-sm)",
                                fontFamily: "var(--font-body)",
                                fontWeight: activeIdx === i ? 700 : 500,
                                fontSize: "0.85rem",
                                cursor: "pointer",
                                transition: "all 0.2s",
                                letterSpacing: "0.02em",
                            }}
                        >
                            {c.grade}
                        </button>
                    ))}
                </div>

                {/* Active Grade Detail */}
                <div
                    key={activeIdx}
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "3rem",
                        alignItems: "start",
                        animation: "fadeUp 0.4s ease both",
                    }}
                >
                    {/* Image */}
                    <div
                        style={{
                            borderRadius: "var(--radius-lg)",
                            overflow: "hidden",
                            aspectRatio: "4/3",
                            boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
                        }}
                    >
                        <img
                            src={active.image}
                            alt={`${active.grade} students`}
                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                    </div>

                    {/* Info */}
                    <div>
                        <div style={{ marginBottom: "0.5rem" }}>
                            <span style={{ fontFamily: "var(--font-myanmar)", fontSize: "0.9rem", color: "var(--gold-light)" }}>
                                {active.gradeMyanmar}
                            </span>
                        </div>
                        <h3 style={{ fontFamily: "var(--font-display)", fontSize: "2rem", color: "var(--white)", marginBottom: "0.5rem" }}>
                            {active.grade}
                        </h3>
                        <p style={{ color: "var(--gold)", fontStyle: "italic", marginBottom: "1.25rem", fontSize: "1rem" }}>
                            {active.tagline}
                        </p>
                        <p style={{ color: "rgba(255,255,255,0.65)", lineHeight: 1.8, marginBottom: "2rem", fontSize: "0.95rem" }}>
                            {active.description}
                        </p>

                        {/* Subjects */}
                        <div style={{ marginBottom: "2rem" }}>
                            <h5 style={{ color: "var(--gold)", fontSize: "0.75rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.85rem" }}>
                                Core Subjects
                            </h5>
                            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                                {active.subjects.map((s, i) => (
                                    <span
                                        key={i}
                                        style={{
                                            background: "rgba(255,255,255,0.07)",
                                            border: "1px solid rgba(255,255,255,0.12)",
                                            color: "rgba(255,255,255,0.75)",
                                            padding: "0.35rem 0.85rem",
                                            borderRadius: "100px",
                                            fontSize: "0.78rem",
                                        }}
                                    >
                                        {s}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Highlights */}
                        <div style={{ marginBottom: "2rem" }}>
                            <h5 style={{ color: "var(--gold)", fontSize: "0.75rem", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.85rem" }}>
                                Program Highlights
                            </h5>
                            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                                {active.highlights.map((h, i) => (
                                    <li
                                        key={i}
                                        style={{
                                            display: "flex",
                                            alignItems: "flex-start",
                                            gap: "0.75rem",
                                            color: "rgba(255,255,255,0.7)",
                                            fontSize: "0.9rem",
                                        }}
                                    >
                                        <span style={{ color: "var(--gold)", marginTop: "2px", flexShrink: 0 }}>—</span>
                                        {h}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <a href="#enroll" className="btn btn-primary">
                            Apply for {active.grade}
                        </a>
                    </div>
                </div>
            </div>

            <style>{`
        @media (max-width: 860px) {
          #curriculum [style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
          #curriculum [style*="flex: 1"] {
            font-size: 0.75rem !important;
            padding: 0.7rem 0.5rem !important;
          }
        }
      `}</style>
        </section>
    );
}