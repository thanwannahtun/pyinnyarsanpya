// components/FaqSection.tsx
"use client";
import { useState } from "react";
import { faqs } from "@/data/school";

export default function FaqSection() {
    const [openIdx, setOpenIdx] = useState<number | null>(0);

    return (
        <section className="section" style={{ background: "var(--white)" }}>
            <div className="container" style={{ maxWidth: "780px" }}>
                <div style={{ textAlign: "center", marginBottom: "3rem" }}>
                    <span className="section-label">Common Questions</span>
                    <span className="gold-bar center" />
                    <h2 className="section-title">Frequently Asked Questions</h2>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    {faqs.map((faq, i) => (
                        <div
                            key={i}
                            style={{
                                border: "1.5px solid",
                                borderColor: openIdx === i ? "var(--gold)" : "var(--border)",
                                borderRadius: "var(--radius-md)",
                                overflow: "hidden",
                                transition: "border-color 0.2s",
                            }}
                        >
                            <button
                                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                                style={{
                                    width: "100%",
                                    textAlign: "left",
                                    background: openIdx === i ? "var(--gold-pale)" : "var(--white)",
                                    border: "none",
                                    padding: "1.25rem 1.5rem",
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    cursor: "pointer",
                                    fontFamily: "var(--font-body)",
                                    fontWeight: 600,
                                    fontSize: "0.97rem",
                                    color: "var(--navy)",
                                    transition: "background 0.2s",
                                }}
                            >
                                {faq.q}
                                <span
                                    style={{
                                        color: "var(--gold)",
                                        fontSize: "1.2rem",
                                        transform: openIdx === i ? "rotate(45deg)" : "none",
                                        transition: "transform 0.2s",
                                        flexShrink: 0,
                                        marginLeft: "1rem",
                                    }}
                                >
                                    +
                                </span>
                            </button>
                            {openIdx === i && (
                                <div
                                    style={{
                                        padding: "0 1.5rem 1.25rem",
                                        color: "var(--slate)",
                                        fontSize: "0.9rem",
                                        lineHeight: 1.75,
                                        background: "var(--gold-pale)",
                                        animation: "fadeUp 0.25s ease both",
                                    }}
                                >
                                    {faq.a}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}