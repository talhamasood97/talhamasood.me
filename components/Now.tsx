import { siteContent } from "@/content/site-content";
import FadeIn from "./FadeIn";

export default function Now() {
  const { now } = siteContent;

  return (
    <section
      id="now"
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
            № 06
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
            What I&apos;m{" "}
            <em style={{ fontStyle: "italic", color: "var(--accent)" }}>up to</em>.
          </h2>
          <div
            style={{
              marginTop: 12,
              display: "flex",
              alignItems: "center",
              gap: 7,
              fontFamily: "var(--font-jetbrains)",
              fontSize: 11,
              color: "var(--muted)",
            }}
          >
            <span
              className="pulse-dot"
              style={{
                width: 6,
                height: 6,
                background: "var(--accent)",
                borderRadius: "50%",
                flexShrink: 0,
                display: "inline-block",
              }}
            />
            {now.month}
          </div>
        </div>

        {/* Content column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {now.items.map((item, i) => (
            <FadeIn key={i} delay={i * 0.08}>
              <div
                style={{
                  display: "flex",
                  gap: 14,
                  fontSize: 15,
                  color: "var(--text-2)",
                  lineHeight: 1.65,
                  fontWeight: 300,
                }}
              >
                <span
                  style={{
                    color: "var(--accent)",
                    flexShrink: 0,
                    fontFamily: "var(--font-fraunces)",
                    marginTop: 2,
                  }}
                >
                  —
                </span>
                <span>{item}</span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
