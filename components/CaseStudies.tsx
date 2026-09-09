import Link from "next/link";
import { siteContent } from "@/content/site-content";
import { getAllWritings } from "@/lib/writings";
import FadeIn from "./FadeIn";

const STATUS_COLORS: Record<string, { color: string; border: string }> = {
  live: { color: "var(--accent)", border: "rgba(168,213,186,0.4)" },
  "In progress": { color: "var(--muted)", border: "var(--line-2)" },
  Drafting: { color: "var(--muted)", border: "var(--line-2)" },
  Planned: { color: "var(--muted)", border: "var(--line-2)" },
};

export default function CaseStudies() {
  const liveWritings = getAllWritings();
  const { upcomingWritings } = siteContent;

  return (
    <section
      id="writing"
      style={{
        paddingTop: 90,
        paddingBottom: 90,
        borderTop: "1px solid var(--line)",
      }}
    >
      <div className="section-grid">
        {/* Label column */}
        <div>
          <div
            style={{
              fontFamily: "var(--font-jetbrains)",
              fontSize: 10,
              color: "var(--accent)",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginBottom: 8,
            }}
          >
            № 03
          </div>
          <h2
            style={{
              fontFamily: "var(--font-fraunces)",
              fontSize: 22,
              fontWeight: 500,
              letterSpacing: "-0.02em",
              lineHeight: 1.2,
            }}
          >
            Thinking in public.
          </h2>
          <p
            style={{
              fontSize: 13,
              color: "var(--text-2)",
              marginTop: 10,
              lineHeight: 1.6,
              fontWeight: 300,
            }}
          >
            Build logs, teardowns, and observations. Not polished thought pieces. Just things I noticed while doing the work.
          </p>
        </div>

        {/* Content column */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 14,
          }}
          className="writing-grid"
        >
          {/* Live MDX writings first */}
          {liveWritings.map((w, i) => {
            const s = STATUS_COLORS["live"];
            return (
              <FadeIn key={w.slug} delay={i * 0.08}>
                <Link href={`/writing/${w.slug}`} style={{ display: "block", height: "100%" }}>
                  <div
                    className="hover-card-lift"
                    style={{
                      background: "var(--card)",
                      border: "1px solid var(--line)",
                      borderRadius: 14,
                      padding: 28,
                      cursor: "pointer",
                      display: "flex",
                      flexDirection: "column",
                      gap: 10,
                      height: "100%",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-jetbrains)",
                          fontSize: 10,
                          color: "var(--accent)",
                          letterSpacing: "0.12em",
                          textTransform: "uppercase",
                        }}
                      >
                        ◆ {w.tag}
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--font-jetbrains)",
                          fontSize: 9,
                          padding: "2px 8px",
                          borderRadius: 999,
                          color: s.color,
                          border: `1px solid ${s.border}`,
                          textTransform: "uppercase",
                          letterSpacing: "0.08em",
                        }}
                      >
                        Live
                      </span>
                    </div>
                    <h3
                      style={{
                        fontFamily: "var(--font-fraunces)",
                        fontSize: 19,
                        fontWeight: 500,
                        lineHeight: 1.25,
                        letterSpacing: "-0.01em",
                        color: "var(--text)",
                      }}
                    >
                      {w.title}
                    </h3>
                    <p
                      style={{
                        color: "var(--text-2)",
                        fontSize: 13.5,
                        lineHeight: 1.55,
                        fontWeight: 300,
                        flexGrow: 1,
                      }}
                    >
                      {w.description}
                    </p>
                    <div
                      style={{
                        marginTop: "auto",
                        paddingTop: 12,
                        fontSize: 11,
                        color: "var(--muted)",
                        display: "flex",
                        gap: 12,
                        borderTop: "1px solid var(--line)",
                        fontFamily: "var(--font-jetbrains)",
                      }}
                    >
                      <span>{w.readTime}</span>
                      <span>·</span>
                      <span>{w.date}</span>
                    </div>
                  </div>
                </Link>
              </FadeIn>
            );
          })}

          {/* Upcoming / non-live writings */}
          {upcomingWritings.map((w, i) => {
            const s = STATUS_COLORS[w.status] ?? STATUS_COLORS["Drafting"];
            return (
              <FadeIn key={w.title} delay={(liveWritings.length + i) * 0.08}>
                <div
                  style={{
                    background: "var(--card)",
                    border: "1px solid var(--line)",
                    borderRadius: 14,
                    padding: 28,
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                    height: "100%",
                    opacity: 0.85,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-jetbrains)",
                        fontSize: 10,
                        color: "var(--accent)",
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                      }}
                    >
                      ◆ {w.tag}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-jetbrains)",
                        fontSize: 9,
                        padding: "2px 8px",
                        borderRadius: 999,
                        color: s.color,
                        border: `1px solid ${s.border}`,
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                      }}
                    >
                      {w.status}
                    </span>
                  </div>
                  <h3
                    style={{
                      fontFamily: "var(--font-fraunces)",
                      fontSize: 19,
                      fontWeight: 500,
                      lineHeight: 1.25,
                      letterSpacing: "-0.01em",
                      color: "var(--text)",
                    }}
                  >
                    {w.title}
                  </h3>
                  <p
                    style={{
                      color: "var(--text-2)",
                      fontSize: 13.5,
                      lineHeight: 1.55,
                      fontWeight: 300,
                      flexGrow: 1,
                    }}
                  >
                    {w.description}
                  </p>
                  <div
                    style={{
                      marginTop: "auto",
                      paddingTop: 12,
                      fontSize: 11,
                      color: "var(--muted)",
                      display: "flex",
                      gap: 12,
                      borderTop: "1px solid var(--line)",
                      fontFamily: "var(--font-jetbrains)",
                    }}
                  >
                    <span>{w.readTime}</span>
                    <span>·</span>
                    <span>{w.date}</span>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .writing-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
