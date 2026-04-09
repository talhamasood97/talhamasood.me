import Image from "next/image";
import { siteContent } from "@/content/site-content";
import FadeIn from "./FadeIn";

export default function Work() {
  const { work } = siteContent;

  return (
    <section
      id="work"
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
            № 01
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
            Where I&apos;ve{" "}
            <em style={{ fontStyle: "italic", color: "var(--accent)" }}>shipped</em>.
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
            Two companies. One discipline: finding where things break and fixing them.
          </p>
        </div>

        {/* Content column */}
        <div>
          {work.map((item, i) => (
            <FadeIn key={item.company} delay={i * 0.1}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "60px 1fr 160px",
                  gap: 24,
                  paddingTop: i === 0 ? 0 : 32,
                  paddingBottom: 32,
                  borderBottom: i < work.length - 1 ? "1px solid var(--line)" : "none",
                  alignItems: "start",
                }}
                className="work-item"
              >
                {/* Logo */}
                {(() => {
                  const logoSrc = (item as Record<string, unknown>).logoSrc as string | undefined;
                  return (
                    <div
                      style={{
                        width: 50,
                        height: 50,
                        borderRadius: 12,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 20,
                        fontFamily: "var(--font-fraunces)",
                        fontWeight: 600,
                        flexShrink: 0,
                        border: "1px solid var(--line-2)",
                        overflow: "hidden",
                        ...(logoSrc ? {} : item.logoStyle),
                      }}
                    >
                      {logoSrc ? (
                        <Image
                          src={logoSrc}
                          alt={item.company}
                          width={50}
                          height={50}
                          style={{ objectFit: "cover", width: "100%", height: "100%" }}
                        />
                      ) : (
                        item.logo
                      )}
                    </div>
                  );
                })()}

                {/* Content */}
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 3 }}>
                    <div
                      style={{
                        fontSize: 17,
                        fontWeight: 600,
                        color: "var(--text)",
                      }}
                    >
                      {item.role}
                    </div>
                    {Boolean((item as Record<string, unknown>).isUpcoming) && (
                      <span style={{
                        fontFamily: "var(--font-jetbrains)",
                        fontSize: 9,
                        padding: "2px 8px",
                        borderRadius: 999,
                        color: "var(--accent)",
                        border: "1px solid rgba(168,213,186,0.4)",
                        textTransform: "uppercase" as const,
                        letterSpacing: "0.08em",
                        whiteSpace: "nowrap" as const,
                      }}>
                        Upcoming
                      </span>
                    )}
                  </div>
                  <div
                    style={{
                      color: "var(--accent)",
                      marginBottom: 14,
                      fontSize: 13,
                      fontStyle: "italic",
                      fontFamily: "var(--font-fraunces)",
                    }}
                  >
                    {item.company} · {item.location}
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {item.bullets.map((bullet, bi) => (
                      <div
                        key={bi}
                        style={{
                          display: "flex",
                          gap: 10,
                          fontSize: 13.5,
                          color: "var(--text-2)",
                          lineHeight: 1.6,
                          fontWeight: 300,
                        }}
                      >
                        <span
                          style={{
                            color: "var(--accent)",
                            flexShrink: 0,
                            fontFamily: "var(--font-fraunces)",
                          }}
                        >
                          —
                        </span>
                        <span dangerouslySetInnerHTML={{ __html: bullet }} />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Date */}
                <div
                  style={{
                    fontFamily: "var(--font-jetbrains)",
                    fontSize: 10,
                    color: "var(--muted)",
                    textAlign: "right",
                    paddingTop: 4,
                    lineHeight: 1.5,
                  }}
                  className="work-date"
                >
                  {item.dates}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .work-item {
            grid-template-columns: 60px 1fr !important;
            gap: 16px 14px !important;
          }
          .work-date {
            grid-column: 1 / -1 !important;
            text-align: left !important;
          }
        }
      `}</style>
    </section>
  );
}
