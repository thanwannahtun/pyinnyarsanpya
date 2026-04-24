// components/GallerySection.tsx
"use client";
import { useState } from "react";
import { galleryImages, galleryCategories } from "@/data/school";

export default function GallerySection() {
    const [activeCategory, setActiveCategory] = useState("All");

    const filtered =
        activeCategory === "All"
            ? galleryImages
            : galleryImages.filter((img) => img.category === activeCategory);

    return (
        <section id="gallery" className="section" style={{ background: "var(--white)" }}>
            <div className="container">
                {/* Header */}
                <div style={{ textAlign: "center", marginBottom: "3rem" }}>
                    <span className="section-label">School Life</span>
                    <span className="gold-bar center" />
                    <h2 className="section-title">Gallery</h2>
                    <p className="section-sub" style={{ margin: "0 auto 2rem" }}>
                        A glimpse into the vibrant life of ပညာစံပြ — our campus, students, and memorable moments.
                    </p>

                    {/* Category Filter */}
                    <div style={{ display: "flex", gap: "0.5rem", justifyContent: "center", flexWrap: "wrap" }}>
                        {galleryCategories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                style={{
                                    padding: "0.5rem 1.25rem",
                                    borderRadius: "100px",
                                    border: "1.5px solid",
                                    borderColor: activeCategory === cat ? "var(--navy)" : "var(--border)",
                                    background: activeCategory === cat ? "var(--navy)" : "transparent",
                                    color: activeCategory === cat ? "var(--white)" : "var(--slate)",
                                    fontFamily: "var(--font-body)",
                                    fontWeight: 500,
                                    fontSize: "0.82rem",
                                    cursor: "pointer",
                                    transition: "all 0.2s",
                                    letterSpacing: "0.03em",
                                }}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Masonry-style Grid */}
                <div
                    style={{
                        columns: "4",
                        columnGap: "1rem",
                        gap: "1rem",
                    }}
                >
                    {filtered.map((img, i) => (
                        <div
                            key={img.src}
                            style={{
                                breakInside: "avoid",
                                marginBottom: "1rem",
                                borderRadius: "var(--radius-md)",
                                overflow: "hidden",
                                position: "relative",
                                cursor: "pointer",
                                boxShadow: "var(--shadow-card)",
                                animation: `fadeUp 0.4s ${i * 0.04}s both`,
                            }}
                        >
                            <img
                                src={img.src}
                                alt={img.caption}
                                style={{
                                    width: "100%",
                                    display: "block",
                                    aspectRatio: i % 3 === 0 ? "3/4" : i % 5 === 0 ? "1/1" : "4/3",
                                    objectFit: "cover",
                                    transition: "transform 0.4s",
                                }}
                                onMouseEnter={(e) => ((e.target as HTMLImageElement).style.transform = "scale(1.04)")}
                                onMouseLeave={(e) => ((e.target as HTMLImageElement).style.transform = "scale(1)")}
                            />
                            {/* Caption overlay */}
                            <div
                                style={{
                                    position: "absolute",
                                    inset: 0,
                                    background: "linear-gradient(to top, rgba(13,27,42,0.85) 0%, transparent 50%)",
                                    display: "flex",
                                    alignItems: "flex-end",
                                    padding: "1rem",
                                    opacity: 0,
                                    transition: "opacity 0.3s",
                                }}
                                onMouseEnter={(e) => ((e.currentTarget as HTMLDivElement).style.opacity = "1")}
                                onMouseLeave={(e) => ((e.currentTarget as HTMLDivElement).style.opacity = "0")}
                            >
                                <div>
                                    <span
                                        style={{
                                            display: "block",
                                            fontSize: "0.65rem",
                                            color: "var(--gold)",
                                            letterSpacing: "0.1em",
                                            textTransform: "uppercase",
                                            marginBottom: "0.25rem",
                                        }}
                                    >
                                        {img.category}
                                    </span>
                                    <span style={{ color: "var(--white)", fontSize: "0.85rem", fontWeight: 500 }}>
                                        {img.caption}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {filtered.length === 0 && (
                    <p style={{ textAlign: "center", color: "var(--slate)", padding: "3rem" }}>
                        No images in this category yet.
                    </p>
                )}
            </div>

            <style>{`
        @media (max-width: 1024px) {
          #gallery [style*="columns: 4"] { columns: 3 !important; }
        }
        @media (max-width: 640px) {
          #gallery [style*="columns: 3"] { columns: 2 !important; }
        }
      `}</style>
        </section>
    );
}