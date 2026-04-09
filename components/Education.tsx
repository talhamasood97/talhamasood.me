import Image from "next/image";
import { siteContent } from "@/content/site-content";
import FadeIn from "./FadeIn";

export default function Education() {
  const { education } = siteContent;

  return (
    <section
      id="education"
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
            № 02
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
            Where I{" "}
            <em style={{ fontStyle: "italic", color: "var(--accent)" }}>learned</em>.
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
            The foundations behind the work.
          </p>
        </div>

        {/* Content column */}
        <div>
          {education.map((item, i) => (
            <FadeIn key={item.institution} delay={i * 0.1}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "60px 1fr 120px",
                  gap: 24,
                  paddingTop: i === 0 ? 0 : 32,
                  paddingBottom: 32,
                  borderBottom: i < education.length - 1 ? "1px solid var(--line)" : "none",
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
                        fontSize: 13,
                        fontWeight: 600,
                        flexShrink: 0,
                        border: "1px solid var(--line-2)",
                        letterSpacing: "-0.02em",
                        overflow: "hidden",
                        ...(logoSrc ? {} : item.logoStyle),
                      }}
                    >
                      {logoSrc ? (
                        <Image
                          src={logoSrc}
                          alt={item.institution}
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
                  <div
                    style={{
                      fontSize: 17,
                      fontWeight: 600,
                      marginBottom: 3,
                      color: "var(--text)",
                    }}
                  >
                    {item.degree}
                  </div>
                  <div
                    style={{
                      color: "var(--accent)",
                      marginBottom: 12,
                      fontSize: 13,
                      fontStyle: "italic",
                      fontFamily: "var(--font-fraunces)",
                    }}
                  >
                    {item.institution}
                  </div>
                  <p
                    style={{
                      fontSize: 13.5,
                      color: "var(--text-2)",
                      lineHeight: 1.6,
                      fontWeight: 300,
                      marginBottom: 12,
                    }}
                  >
                    {item.note}
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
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
                        {tag}
                      </span>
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
    </section>
  );
}
