import { siteContent } from "@/content/site-content";
import FadeIn from "./FadeIn";

export default function Hero() {
  const { hero } = siteContent;

  return (
    <section style={{ paddingTop: 96, paddingBottom: 72 }}>
      <FadeIn>
        <h1
          style={{
            fontFamily: "var(--font-fraunces)",
            fontSize: "clamp(38px, 6vw, 58px)",
            fontWeight: 400,
            letterSpacing: "-0.03em",
            lineHeight: 1.15,
            marginBottom: 26,
            maxWidth: 720,
          }}
        >
          {hero.headline}
        </h1>

        <p
          style={{
            fontSize: 18,
            color: "var(--text-2)",
            maxWidth: 580,
            lineHeight: 1.65,
            fontWeight: 300,
          }}
          className="hero-sub"
        >
          {hero.body}
        </p>
      </FadeIn>

      <FadeIn delay={0.15}>
        <div style={{ display: "flex", gap: 24, alignItems: "center", marginTop: 36 }}>
          {hero.ctas.map((cta) => (
            <a
              key={cta.label}
              href={cta.href}
              className="hover-link"
              style={{
                fontFamily: "var(--font-jetbrains)",
                fontSize: 13,
                color: "var(--text)",
                border: "1px solid var(--line-2)",
                borderRadius: 999,
                padding: "10px 18px",
              }}
            >
              {cta.label}
            </a>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}
