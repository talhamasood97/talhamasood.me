import { siteContent } from "@/content/site-content";
import FadeIn from "./FadeIn";

function Chip({ label }: { label: string }) {
  return (
    <span
      style={{
        fontFamily: "var(--font-jetbrains)",
        fontSize: 10,
        padding: "3px 9px",
        borderRadius: 999,
        background: "var(--accent-soft)",
        border: "1px solid rgba(168,213,186,0.18)",
        color: "var(--accent)",
      }}
    >
      {label}
    </span>
  );
}

function StatusBadge({ status }: { status: "live" | "wip" }) {
  const isLive = status === "live";
  return (
    <span
      style={{
        fontFamily: "var(--font-jetbrains)",
        fontSize: 9,
        padding: "2px 8px",
        borderRadius: 999,
        color: isLive ? "var(--accent)" : "var(--muted)",
        border: `1px solid ${isLive ? "rgba(168,213,186,0.4)" : "var(--line-2)"}`,
        textTransform: "uppercase",
        letterSpacing: "0.08em",
      }}
    >
      {isLive ? "Live" : "In progress"}
    </span>
  );
}

export default function Projects() {
  const { featured, others } = siteContent.projects;

  return (
    <section
      id="projects"
      style={{ paddingTop: 90, paddingBottom: 90, borderTop: "1px solid var(--line)" }}
    >
      <div className="section-grid">
        {/* Label column */}
        <div>
          <div style={{ fontFamily: "var(--font-jetbrains)", fontSize: 10, color: "var(--accent)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>
            № 04
          </div>
          <h2 style={{ fontFamily: "var(--font-fraunces)", fontSize: 22, fontWeight: 500, letterSpacing: "-0.02em", lineHeight: 1.2 }}>
            Side projects.
          </h2>
          <p style={{ fontSize: 13, color: "var(--text-2)", marginTop: 10, lineHeight: 1.6, fontWeight: 300 }}>
            All of these started because something annoyed me enough to build the fix.
          </p>
        </div>

        {/* Content column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

          {/* Featured: StockHealth */}
          <FadeIn>
            <div
              className="hover-card"
              style={{
                background: "var(--card)",
                border: "1px solid var(--line)",
                borderLeft: "3px solid var(--accent)",
                borderRadius: 16,
                padding: 32,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14, flexWrap: "wrap", gap: 10 }}>
                <div>
                  {featured.tag && (
                    <div style={{ fontFamily: "var(--font-jetbrains)", fontSize: 10, color: "var(--accent)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 6 }}>
                      ◆ {featured.tag}
                    </div>
                  )}
                  <div style={{ fontFamily: "var(--font-fraunces)", fontSize: 28, fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1 }}>
                    {featured.name}
                    <span style={{ color: "var(--accent)", fontStyle: "italic", fontWeight: 400 }}>
                      {featured.nameEmphasis}
                    </span>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <StatusBadge status={featured.status} />
                  {featured.live && (
                    <a
                      href={featured.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover-link"
                      style={{ fontFamily: "var(--font-jetbrains)", fontSize: 11, color: "var(--muted)" }}
                    >
                      try it ↗
                    </a>
                  )}
                  <a
                    href={featured.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover-link"
                    style={{ fontFamily: "var(--font-jetbrains)", fontSize: 11, color: "var(--muted)" }}
                  >
                    source ↗
                  </a>
                </div>
              </div>

              {featured.metrics.length > 0 && (
                <div style={{ display: "flex", gap: 20, marginBottom: 14 }}>
                  {featured.metrics.map((m) => (
                    <div key={m} style={{ fontFamily: "var(--font-jetbrains)", fontSize: 11, color: "var(--accent)", letterSpacing: "0.05em" }}>
                      {m}
                    </div>
                  ))}
                </div>
              )}

              <p style={{ color: "var(--text-2)", fontSize: 14, lineHeight: 1.65, fontWeight: 300, marginBottom: featured.why ? 12 : 16 }}>
                {featured.description}
              </p>

              {featured.why && (
                <p style={{ color: "var(--text-2)", fontSize: 13.5, lineHeight: 1.6, fontWeight: 300, fontStyle: "italic", fontFamily: "var(--font-fraunces)", marginBottom: 16, borderLeft: "2px solid var(--line-2)", paddingLeft: 14 }}>
                  {featured.why}
                </p>
              )}

              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {featured.tech.map((t) => <Chip key={t} label={t} />)}
              </div>
            </div>
          </FadeIn>

          {/* Others grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14 }} className="projects-grid">
            {others.map((p, i) => (
              <FadeIn key={p.name} delay={0.1 + i * 0.1}>
                <div
                  className="hover-card"
                  style={{
                    background: "var(--card)",
                    border: "1px solid var(--line)",
                    borderRadius: 16,
                    padding: 26,
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                    height: "100%",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ fontFamily: "var(--font-fraunces)", fontSize: 22, fontWeight: 600, letterSpacing: "-0.01em" }}>
                      {p.name}
                      <span style={{ color: "var(--accent)", fontStyle: "italic", fontWeight: 400 }}>
                        {p.nameEmphasis}
                      </span>
                    </div>
                    <StatusBadge status={p.status} />
                  </div>

                  <p style={{ color: "var(--text-2)", fontSize: 13.5, lineHeight: 1.6, fontWeight: 300, flexGrow: 1 }}>
                    {p.description}
                  </p>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 4 }}>
                    {p.tech.map((t) => <Chip key={t} label={t} />)}
                  </div>

                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover-link"
                    style={{ fontFamily: "var(--font-jetbrains)", fontSize: 11, color: "var(--muted)", marginTop: 4, display: "inline-block" }}
                  >
                    source ↗
                  </a>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .projects-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
