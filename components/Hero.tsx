import { siteContent } from "@/content/site-content";
import FadeIn from "./FadeIn";

export default function Hero() {
  const { hero } = siteContent;

  return (
    <section style={{ paddingTop: 96, paddingBottom: 72 }}>
      <FadeIn>
        <div
          style={{
            fontFamily: "var(--font-jetbrains)",
            fontSize: 11,
            color: "var(--muted)",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: 28,
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <span
            className="pulse-dot"
            style={{
              width: 7,
              height: 7,
              background: "var(--accent)",
              borderRadius: "50%",
              flexShrink: 0,
              display: "inline-block",
            }}
          />
          {hero.meta}
        </div>

        <h1
          style={{
            fontFamily: "var(--font-fraunces)",
            fontSize: "clamp(44px, 7vw, 74px)",
            fontWeight: 400,
            letterSpacing: "-0.035em",
            lineHeight: 1.05,
            marginBottom: 26,
          }}
        >
          {hero.headlineLine1}
          <br />
          {hero.headlineLine2}
          <br />
          {hero.headlineLine3}
          <br />
          {hero.headlineLine4}{" "}
          <em style={{ fontStyle: "italic", color: "var(--accent)" }}>
            {hero.headlineEmphasis}
          </em>
        </h1>

        <p
          style={{
            fontSize: 18,
            color: "var(--text-2)",
            maxWidth: 580,
            lineHeight: 1.65,
            fontWeight: 300,
          }}
          dangerouslySetInnerHTML={{ __html: hero.sub }}
        />
      </FadeIn>

      {/* Stat strip */}
      <FadeIn delay={0.15}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 28,
            paddingTop: 40,
            borderTop: "1px solid var(--line)",
            marginTop: 48,
          }}
          className="stat-row"
        >
          {hero.stats.map((stat) => (
            <div key={stat.label}>
              <div
                style={{
                  fontFamily: "var(--font-fraunces)",
                  fontSize: 36,
                  fontWeight: 400,
                  letterSpacing: "-0.02em",
                  lineHeight: 1,
                }}
              >
                {stat.num}
                <span style={{ color: "var(--accent)" }}>{stat.suffix}</span>
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: "var(--muted)",
                  marginTop: 8,
                  lineHeight: 1.4,
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </FadeIn>

      <style>{`
        @media (max-width: 768px) {
          .stat-row {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 18px !important;
          }
        }
      `}</style>
    </section>
  );
}
