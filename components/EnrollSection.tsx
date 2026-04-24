// components/EnrollSection.tsx
"use client";
import { useState } from "react";
import { enrollmentGrades, enrollmentRequirements } from "@/data/school";

type FormState = {
    studentName: string;
    dob: string;
    gender: string;
    grade: string;
    previousSchool: string;
    parentName: string;
    parentPhone: string;
    parentEmail: string;
    address: string;
    message: string;
};

const initialForm: FormState = {
    studentName: "",
    dob: "",
    gender: "",
    grade: "",
    previousSchool: "",
    parentName: "",
    parentPhone: "",
    parentEmail: "",
    address: "",
    message: "",
};

export default function EnrollSection() {
    const [form, setForm] = useState<FormState>(initialForm);
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        await new Promise((r) => setTimeout(r, 1200));
        setLoading(false);
        setSubmitted(true);
    };

    return (
        <section
            id="enroll"
            className="section"
            style={{
                background: "linear-gradient(135deg, var(--navy) 0%, var(--navy-light) 100%)",
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* Background pattern */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage:
                        "radial-gradient(circle at 80% 20%, rgba(201,168,76,0.08) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(201,168,76,0.05) 0%, transparent 50%)",
                    pointerEvents: "none",
                }}
            />

            <div className="container" style={{ position: "relative", zIndex: 1 }}>
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1.6fr",
                        gap: "5rem",
                        alignItems: "start",
                    }}
                >
                    {/* Left: Info */}
                    <div>
                        <span className="section-label">Admissions</span>
                        <span className="gold-bar" />
                        <h2 className="section-title light" style={{ marginBottom: "1rem" }}>
                            Begin Your<br />Journey Here
                        </h2>
                        <p style={{ color: "rgba(255,255,255,0.6)", lineHeight: 1.8, marginBottom: "2.5rem", fontSize: "0.95rem" }}>
                            We welcome applications for Grades 8–12. Complete the form and our admissions team will contact you within 2 working days to guide you through the next steps.
                        </p>

                        {/* Requirements */}
                        <div style={{ marginBottom: "2.5rem" }}>
                            <h5
                                style={{
                                    color: "var(--gold)",
                                    fontSize: "0.75rem",
                                    letterSpacing: "0.15em",
                                    textTransform: "uppercase",
                                    marginBottom: "1rem",
                                }}
                            >
                                Required Documents
                            </h5>
                            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                                {enrollmentRequirements.map((req, i) => (
                                    <li
                                        key={i}
                                        style={{
                                            display: "flex",
                                            gap: "0.75rem",
                                            alignItems: "flex-start",
                                            color: "rgba(255,255,255,0.65)",
                                            fontSize: "0.875rem",
                                            lineHeight: 1.5,
                                        }}
                                    >
                                        <span
                                            style={{
                                                width: "18px",
                                                height: "18px",
                                                borderRadius: "50%",
                                                background: "rgba(201,168,76,0.2)",
                                                border: "1px solid var(--gold)",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                flexShrink: 0,
                                                fontSize: "0.6rem",
                                                color: "var(--gold)",
                                                marginTop: "1px",
                                            }}
                                        >
                                            ✓
                                        </span>
                                        {req}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Intake notice */}
                        <div
                            style={{
                                background: "rgba(201,168,76,0.1)",
                                border: "1px solid rgba(201,168,76,0.25)",
                                borderRadius: "var(--radius-md)",
                                padding: "1.25rem 1.5rem",
                            }}
                        >
                            <div style={{ color: "var(--gold)", fontWeight: 700, fontSize: "0.85rem", marginBottom: "0.35rem" }}>
                                2025–2026 Intake Now Open
                            </div>
                            <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.82rem", lineHeight: 1.6 }}>
                                Places are limited. Early applications are strongly encouraged. Academic year begins June 2025.
                            </div>
                        </div>
                    </div>

                    {/* Right: Form */}
                    <div
                        style={{
                            background: "var(--white)",
                            borderRadius: "var(--radius-lg)",
                            padding: "2.5rem",
                            boxShadow: "0 24px 80px rgba(0,0,0,0.3)",
                        }}
                    >
                        {submitted ? (
                            <div style={{ textAlign: "center", padding: "3rem 1rem" }}>
                                <div
                                    style={{
                                        width: "64px",
                                        height: "64px",
                                        borderRadius: "50%",
                                        background: "rgba(201,168,76,0.1)",
                                        border: "2px solid var(--gold)",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        margin: "0 auto 1.5rem",
                                        fontSize: "1.5rem",
                                        color: "var(--gold)",
                                    }}
                                >
                                    ✓
                                </div>
                                <h3
                                    style={{
                                        fontFamily: "var(--font-display)",
                                        fontSize: "1.75rem",
                                        color: "var(--navy)",
                                        marginBottom: "1rem",
                                    }}
                                >
                                    Application Received
                                </h3>
                                <p style={{ color: "var(--slate)", lineHeight: 1.75, marginBottom: "2rem" }}>
                                    Thank you for your interest in ပညာစံပြ. Our admissions team will review your application and contact you within 2 working days.
                                </p>
                                <button
                                    onClick={() => { setSubmitted(false); setForm(initialForm); }}
                                    className="btn btn-outline-navy"
                                >
                                    Submit Another Application
                                </button>
                            </div>
                        ) : (
                            <>
                                <h3
                                    style={{
                                        fontFamily: "var(--font-display)",
                                        fontSize: "1.4rem",
                                        color: "var(--navy)",
                                        marginBottom: "0.35rem",
                                    }}
                                >
                                    Enrollment Application
                                </h3>
                                <p style={{ color: "var(--slate)", fontSize: "0.85rem", marginBottom: "2rem" }}>
                                    All fields marked <span style={{ color: "var(--gold)" }}>*</span> are required.
                                </p>

                                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                                    {/* Student info heading */}
                                    <div
                                        style={{
                                            fontSize: "0.7rem",
                                            letterSpacing: "0.12em",
                                            textTransform: "uppercase",
                                            color: "var(--gold)",
                                            fontWeight: 700,
                                            paddingBottom: "0.5rem",
                                            borderBottom: "1px solid var(--border)",
                                        }}
                                    >
                                        Student Information
                                    </div>

                                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                                        <div className="form-group">
                                            <label className="form-label">Student Full Name *</label>
                                            <input
                                                name="studentName"
                                                value={form.studentName}
                                                onChange={handleChange}
                                                required
                                                className="form-input"
                                                placeholder="Full name as per school records"
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Date of Birth *</label>
                                            <input
                                                type="date"
                                                name="dob"
                                                value={form.dob}
                                                onChange={handleChange}
                                                required
                                                className="form-input"
                                            />
                                        </div>
                                    </div>

                                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                                        <div className="form-group">
                                            <label className="form-label">Gender *</label>
                                            <select name="gender" value={form.gender} onChange={handleChange} required className="form-input">
                                                <option value="">Select gender</option>
                                                <option value="male">Male</option>
                                                <option value="female">Female</option>
                                            </select>
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Applying for Grade *</label>
                                            <select name="grade" value={form.grade} onChange={handleChange} required className="form-input">
                                                <option value="">Select grade</option>
                                                {enrollmentGrades.map((g) => (
                                                    <option key={g} value={g}>{g}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Previous School</label>
                                        <input
                                            name="previousSchool"
                                            value={form.previousSchool}
                                            onChange={handleChange}
                                            className="form-input"
                                            placeholder="Name of most recent school attended"
                                        />
                                    </div>

                                    {/* Parent info */}
                                    <div
                                        style={{
                                            fontSize: "0.7rem",
                                            letterSpacing: "0.12em",
                                            textTransform: "uppercase",
                                            color: "var(--gold)",
                                            fontWeight: 700,
                                            paddingBottom: "0.5rem",
                                            borderBottom: "1px solid var(--border)",
                                            marginTop: "0.5rem",
                                        }}
                                    >
                                        Parent / Guardian Information
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Parent / Guardian Name *</label>
                                        <input
                                            name="parentName"
                                            value={form.parentName}
                                            onChange={handleChange}
                                            required
                                            className="form-input"
                                            placeholder="Full name"
                                        />
                                    </div>

                                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                                        <div className="form-group">
                                            <label className="form-label">Phone Number *</label>
                                            <input
                                                type="tel"
                                                name="parentPhone"
                                                value={form.parentPhone}
                                                onChange={handleChange}
                                                required
                                                className="form-input"
                                                placeholder="+95 9 ..."
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Email Address</label>
                                            <input
                                                type="email"
                                                name="parentEmail"
                                                value={form.parentEmail}
                                                onChange={handleChange}
                                                className="form-input"
                                                placeholder="your@email.com"
                                            />
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Home Address</label>
                                        <input
                                            name="address"
                                            value={form.address}
                                            onChange={handleChange}
                                            className="form-input"
                                            placeholder="Township, City"
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Additional Message</label>
                                        <textarea
                                            name="message"
                                            value={form.message}
                                            onChange={handleChange}
                                            className="form-input"
                                            placeholder="Any special circumstances or questions for our admissions team..."
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                        disabled={loading}
                                        style={{
                                            width: "100%",
                                            justifyContent: "center",
                                            marginTop: "0.5rem",
                                            opacity: loading ? 0.7 : 1,
                                        }}
                                    >
                                        {loading ? "Submitting..." : "Submit Application"}
                                    </button>
                                </form>
                            </>
                        )}
                    </div>
                </div>
            </div>

            <style>{`
        @media (max-width: 900px) {
          #enroll [style*="grid-template-columns: 1fr 1.6fr"] {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
          #enroll [style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
        </section>
    );
}