import { siteContent } from "@/content/site-content";

export default function Footer() {
  const { footer } = siteContent;

  return (
    <footer
      style={{
        borderTop: "1px solid var(--line)",
        marginTop: 0,
      }}
    >
      <div
        className="page-wrap"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr auto",
          gap: 40,
          alignItems: "end",
          paddingTop: 64,
          paddingBottom: 48,
        }}
      >
        <div>
          <h2
            style={{
              fontFamily: "var(--font-fraunces)",
              fontSize: 38,
              fontWeight: 400,
              letterSpacing: "-0.02em",
              lineHeight: 1.05,
            }}
          >
            {footer.headline}{" "}
            <em style={{ fontStyle: "italic", color: "var(--accent)" }}>
              {footer.headlineEmphasis}
            </em>{" "}
            {footer.headlineSuffix}
          </h2>
          <p
            style={{
              color: "var(--text-2)",
              marginTop: 12,
              maxWidth: 420,
              fontWeight: 300,
              fontSize: 14,
              lineHeight: 1.65,
            }}
          >
            {footer.sub}
          </p>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
            fontSize: 14,
            color: "var(--text-2)",
          }}
        >
          {footer.links.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                transition: "color 0.2s",
                color: "var(--text-2)",
              }}
              className="hover-link"
            >
              {label} ↗
            </a>
          ))}
        </div>
      </div>

      <div
        className="page-wrap"
        style={{
          display: "flex",
          justifyContent: "space-between",
          paddingBottom: 32,
          fontFamily: "var(--font-jetbrains)",
          fontSize: 11,
          color: "var(--muted)",
        }}
      >
        <span>© 2026 Mohd Talha Masood</span>
        <span>Built in public · Next.js on Vercel</span>
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer > div:first-child {
            grid-template-columns: 1fr !important;
          }
          footer h2 {
            font-size: 28px !important;
          }
        }
      `}</style>
    </footer>
  );
}
