import { siteContent } from "@/content/site-content";
import FadeIn from "./FadeIn";

export default function Principles() {
  const { principles } = siteContent;

  return (
    <section
      id="principles"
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
            How I{" "}
            <em style={{ fontStyle: "italic", color: "var(--accent)" }}>think</em>.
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
            The operating principles I actually use — not aspirational, just observed.
          </p>
        </div>

        {/* Content column */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 14,
          }}
          className="principles-grid"
        >
          {principles.map((p, i) => (
            <FadeIn key={p.num} delay={i * 0.07}>
              <div
                className="hover-card"
                style={{
                  border: "1px solid var(--line)",
                  borderRadius: 14,
                  padding: 28,
                  background: "var(--card)",
                  height: "100%",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-jetbrains)",
                    fontSize: 11,
                    color: "var(--accent)",
                    marginBottom: 14,
                    letterSpacing: "0.1em",
                  }}
                >
                  {p.num}
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-fraunces)",
                    fontSize: 19,
                    fontWeight: 500,
                    marginBottom: 10,
                    lineHeight: 1.25,
                    letterSpacing: "-0.01em",
                    color: "var(--text)",
                  }}
                >
                  {p.title}
                </h3>
                <p
                  style={{
                    color: "var(--text-2)",
                    fontSize: 13.5,
                    lineHeight: 1.6,
                    fontWeight: 300,
                  }}
                >
                  {p.body}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .principles-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
