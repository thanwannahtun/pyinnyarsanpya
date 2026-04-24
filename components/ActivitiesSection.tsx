// components/ActivitiesSection.tsx
import { events } from "@/data/school";

const tagColors: Record<string, { bg: string; color: string }> = {
    Academic: { bg: "rgba(59,130,246,0.15)", color: "#93C5FD" },
    Competition: { bg: "rgba(168,85,247,0.15)", color: "#C4B5FD" },
    "School Event": { bg: "rgba(201,168,76,0.15)", color: "var(--gold-light)" },
    Culture: { bg: "rgba(34,197,94,0.15)", color: "#86EFAC" },
};

export default function ActivitiesSection() {
    return (
        <section id="activities" className="section" style={{ background: "var(--cream)" }}>
            <div className="container">
                {/* Header */}
                <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
                    <span className="section-label">School Life</span>
                    <span className="gold-bar center" />
                    <h2 className="section-title">Activities & Events</h2>
                    <p className="section-sub" style={{ margin: "0 auto" }}>
                        Beyond the classroom — a full calendar of events that build community, celebrate achievement, and enrich student life.
                    </p>
                </div>

                {/* Events Grid */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(3, 1fr)",
                        gap: "1.5rem",
                    }}
                >
                    {events.map((ev, i) => {
                        const tag = tagColors[ev.tag] || { bg: "rgba(255,255,255,0.1)", color: "#fff" };
                        return (
                            <article
                                key={i}
                                className="card"
                                style={{ display: "flex", flexDirection: "column" }}
                            >
                                {/* Image */}
                                <div style={{ position: "relative", height: "220px", overflow: "hidden" }}>
                                    <img
                                        src={ev.image}
                                        alt={ev.title}
                                        style={{
                                            width: "100%",
                                            height: "100%",
                                            objectFit: "cover",
                                            transition: "transform 0.4s",
                                        }}
                                        onMouseEnter={(e) => ((e.target as HTMLImageElement).style.transform = "scale(1.06)")}
                                        onMouseLeave={(e) => ((e.target as HTMLImageElement).style.transform = "scale(1)")}
                                    />
                                    {/* Date badge */}
                                    <div
                                        style={{
                                            position: "absolute",
                                            top: "1rem",
                                            left: "1rem",
                                            background: "var(--navy)",
                                            color: "var(--white)",
                                            padding: "0.4rem 0.85rem",
                                            borderRadius: "var(--radius-sm)",
                                            fontSize: "0.75rem",
                                            fontWeight: 600,
                                            letterSpacing: "0.04em",
                                        }}
                                    >
                                        {ev.dateShort}
                                    </div>
                                    {/* Tag */}
                                    <div
                                        style={{
                                            position: "absolute",
                                            top: "1rem",
                                            right: "1rem",
                                            background: tag.bg,
                                            color: tag.color,
                                            padding: "0.3rem 0.75rem",
                                            borderRadius: "100px",
                                            fontSize: "0.7rem",
                                            fontWeight: 600,
                                            backdropFilter: "blur(4px)",
                                        }}
                                    >
                                        {ev.tag}
                                    </div>
                                </div>

                                {/* Content */}
                                <div style={{ padding: "1.5rem", flex: 1, display: "flex", flexDirection: "column" }}>
                                    <p style={{ fontSize: "0.75rem", color: "var(--slate)", marginBottom: "0.5rem", letterSpacing: "0.03em" }}>
                                        {ev.date}
                                    </p>
                                    <h4
                                        style={{
                                            fontFamily: "var(--font-display)",
                                            fontSize: "1.1rem",
                                            color: "var(--navy)",
                                            marginBottom: "0.75rem",
                                            lineHeight: 1.3,
                                        }}
                                    >
                                        {ev.title}
                                    </h4>
                                    <p style={{ fontSize: "0.87rem", color: "var(--slate)", lineHeight: 1.7, flex: 1 }}>
                                        {ev.description}
                                    </p>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>

            <style>{`
        @media (max-width: 1024px) {
          #activities [style*="grid-template-columns: repeat(3"] {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 600px) {
          #activities [style*="grid-template-columns: repeat(2"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
        </section>
    );
}