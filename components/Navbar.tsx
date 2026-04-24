// components/Navbar.tsx
"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { schoolInfo } from "@/data/school";

const navLinks = [
    { label: "About Us", href: "#about" },
    { label: "Curriculum", href: "#curriculum" },
    { label: "Head of School", href: "#head-of-school" },
    { label: "Gallery", href: "#gallery" },
    { label: "Activities", href: "#activities" },
    { label: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                zIndex: 1000,
                transition: "background 0.3s, box-shadow 0.3s",
                background: scrolled ? "var(--navy)" : "transparent",
                boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.3)" : "none",
            }}
        >
            <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "72px" }}>
                {/* Logo */}
                <Link href="/" style={{ textDecoration: "none", display: "flex", flexDirection: "column", gap: "1px" }}>
                    <span style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", color: "var(--gold)", fontWeight: 700, lineHeight: 1 }}>
                        ပညာစံပြ
                    </span>
                    <span style={{ fontFamily: "var(--font-body)", fontSize: "0.65rem", color: "rgba(255,255,255,0.7)", letterSpacing: "0.12em", textTransform: "uppercase" }}>
                        Private High School
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav style={{ display: "flex", gap: "2rem", alignItems: "center" }} className="desktop-nav">
                    {navLinks.map((link) => (
                        <a key={link.href} href={link.href} className="nav-link">
                            {link.label}
                        </a>
                    ))}
                    <a href="#enroll" className="btn btn-primary" style={{ padding: "0.55rem 1.4rem", fontSize: "0.82rem" }}>
                        Enroll Now
                    </a>
                </nav>

                {/* Mobile Menu Toggle */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="mobile-menu-btn"
                    style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        display: "none",
                        flexDirection: "column",
                        gap: "5px",
                        padding: "4px",
                    }}
                    aria-label="Toggle menu"
                >
                    {[0, 1, 2].map((i) => (
                        <span
                            key={i}
                            style={{
                                display: "block",
                                width: "24px",
                                height: "2px",
                                background: "var(--white)",
                                transition: "transform 0.2s",
                            }}
                        />
                    ))}
                </button>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div
                    style={{
                        background: "var(--navy)",
                        borderTop: "1px solid rgba(255,255,255,0.1)",
                        padding: "1.5rem",
                        display: "flex",
                        flexDirection: "column",
                        gap: "1.2rem",
                    }}
                >
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="nav-link"
                            onClick={() => setMenuOpen(false)}
                            style={{ fontSize: "1rem" }}
                        >
                            {link.label}
                        </a>
                    ))}
                    <a href="#enroll" className="btn btn-primary" onClick={() => setMenuOpen(false)} style={{ textAlign: "center" }}>
                        Enroll Now
                    </a>
                </div>
            )}

            <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
        </header>
    );
}