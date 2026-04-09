import { siteContent } from "@/content/site-content";
import FadeIn from "./FadeIn";

function Chip({ label }: { label: string }) {
  return (
    <span
      style={{
        fontFamily: "var(--font-jetbrains)",
        fontSize: 10,
        padding: "4px 10px",
        borderRadius: 999,
        background: "var(--bg-3)",
        border: "1px solid var(--line-2)",
        color: "var(--text-2)",
        transition: "all 0.2s",
        cursor: "default",
      }}
    >
      {label}
    </span>
  );
}

function CategoryRow({
  label,
  items,
  delay,
}: {
  label: string;
  items: readonly string[];
  delay: number;
}) {
  return (
    <FadeIn delay={delay}>
      <div style={{ paddingBottom: 24, borderBottom: "1px solid var(--line)" }}>
        <div
          style={{
            fontFamily: "var(--font-jetbrains)",
            fontSize: 10,
            color: "var(--accent)",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            marginBottom: 12,
          }}
        >
          {label}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
          {items.map((item) => (
            <Chip key={item} label={item} />
          ))}
        </div>
      </div>
    </FadeIn>
  );
}

export default function Toolkit() {
  const { toolkit } = siteContent;

  return (
    <section
      id="toolkit"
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
            What I work{" "}
            <em style={{ fontStyle: "italic", color: "var(--accent)" }}>with</em>.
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
            Honest about what I know well and what I&apos;m still learning.
          </p>
        </div>

        {/* Content column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <CategoryRow label="Product" items={toolkit.product} delay={0} />
          <CategoryRow label="Data" items={toolkit.data} delay={0.08} />
          <CategoryRow label="Build" items={toolkit.build} delay={0.16} />

          {/* Communication — treated as a standout card, not just chips */}
          <FadeIn delay={0.24}>
            <div
              style={{
                background: "var(--card)",
                border: "1px solid var(--line)",
                borderRadius: 14,
                padding: 24,
                display: "grid",
                gridTemplateColumns: "1fr auto",
                gap: 20,
                alignItems: "start",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-jetbrains)",
                    fontSize: 10,
                    color: "var(--accent)",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    marginBottom: 10,
                  }}
                >
                  Communication
                </div>

                {/* Credential */}
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    marginBottom: 10,
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-jetbrains)",
                      fontSize: 10,
                      padding: "3px 10px",
                      borderRadius: 999,
                      background: "var(--accent-soft)",
                      border: "1px solid rgba(168,213,186,0.35)",
                      color: "var(--accent)",
                    }}
                  >
                    ✓ {toolkit.communication.credential}
                  </span>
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
                  {toolkit.communication.detail}
                </p>

                <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                  {toolkit.communication.languages.map((lang) => (
                    <Chip key={lang} label={lang} />
                  ))}
                </div>
              </div>

              <p
                style={{
                  fontFamily: "var(--font-fraunces)",
                  fontSize: 13,
                  fontStyle: "italic",
                  color: "var(--muted)",
                  textAlign: "right",
                  maxWidth: 160,
                  lineHeight: 1.5,
                }}
              >
                &ldquo;{toolkit.communication.note}&rdquo;
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
