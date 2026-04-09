import { siteContent } from "@/content/site-content";
import FadeIn from "./FadeIn";

export default function Shelf() {
  const { shelf } = siteContent;

  return (
    <section
      id="shelf"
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
            № 08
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
            What&apos;s shaping{" "}
            <em style={{ fontStyle: "italic", color: "var(--accent)" }}>how I think</em>.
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
            Books, shows, and ideas that quietly rewire how I see products, people, and everything in between.
          </p>
        </div>

        {/* Content column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>

          {/* Books */}
          <FadeIn>
            <div>
              <div
                style={{
                  fontFamily: "var(--font-jetbrains)",
                  fontSize: 10,
                  color: "var(--muted)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginBottom: 20,
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                }}
              >
                Reading
                <span
                  style={{
                    flex: 1,
                    height: 1,
                    background: "var(--line)",
                    display: "block",
                  }}
                />
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: 24,
                }}
                className="shelf-grid"
              >
                {shelf.books.map((book) => (
                  <div
                    key={book.title}
                    style={{ borderTop: "2px solid var(--line)", paddingTop: 18 }}
                  >
                    <div
                      style={{
                        fontFamily: "var(--font-jetbrains)",
                        fontSize: 10,
                        color: "var(--accent)",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        marginBottom: 10,
                      }}
                    >
                      ◆ Book
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--font-fraunces)",
                        fontSize: 20,
                        fontWeight: 500,
                        marginBottom: 2,
                        lineHeight: 1.2,
                        color: "var(--text)",
                      }}
                    >
                      {book.title}
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        color: "var(--muted)",
                        fontStyle: "italic",
                        marginBottom: 12,
                        fontFamily: "var(--font-fraunces)",
                      }}
                    >
                      {book.author}
                    </div>
                    <p
                      style={{
                        fontSize: 13.5,
                        color: "var(--text-2)",
                        lineHeight: 1.6,
                        fontWeight: 300,
                      }}
                    >
                      {book.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Watching */}
          <FadeIn delay={0.1}>
            <div>
              <div
                style={{
                  fontFamily: "var(--font-jetbrains)",
                  fontSize: 10,
                  color: "var(--muted)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginBottom: 20,
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                }}
              >
                Watching
                <span
                  style={{
                    flex: 1,
                    height: 1,
                    background: "var(--line)",
                    display: "block",
                  }}
                />
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, 1fr)",
                  gap: 24,
                }}
                className="shelf-grid-2"
              >
                {shelf.watching.map((item) => (
                  <div
                    key={item.title}
                    style={{ borderTop: "2px solid var(--line)", paddingTop: 18 }}
                  >
                    <div
                      style={{
                        fontFamily: "var(--font-jetbrains)",
                        fontSize: 10,
                        color: "var(--accent)",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        marginBottom: 10,
                      }}
                    >
                      ◆ Watching
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--font-fraunces)",
                        fontSize: 20,
                        fontWeight: 500,
                        marginBottom: 2,
                        lineHeight: 1.2,
                        color: "var(--text)",
                      }}
                    >
                      {item.title}
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        color: "var(--muted)",
                        fontStyle: "italic",
                        marginBottom: 12,
                        fontFamily: "var(--font-fraunces)",
                      }}
                    >
                      {item.sub}
                    </div>
                    <p
                      style={{
                        fontSize: 13.5,
                        color: "var(--text-2)",
                        lineHeight: 1.6,
                        fontWeight: 300,
                      }}
                    >
                      {item.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Currently reading */}
          <FadeIn delay={0.2}>
            <div>
              <div
                style={{
                  fontFamily: "var(--font-jetbrains)",
                  fontSize: 10,
                  color: "var(--muted)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginBottom: 20,
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                }}
              >
                Also reading
                <span
                  style={{
                    flex: 1,
                    height: 1,
                    background: "var(--line)",
                    display: "block",
                  }}
                />
              </div>
              {shelf.reading.map((item) => (
                <div
                  key={item.title}
                  style={{ borderTop: "2px solid var(--line)", paddingTop: 18 }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-jetbrains)",
                      fontSize: 10,
                      color: "var(--accent)",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      marginBottom: 10,
                    }}
                  >
                    ◆ Reading
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-fraunces)",
                      fontSize: 20,
                      fontWeight: 500,
                      marginBottom: 2,
                      lineHeight: 1.2,
                      color: "var(--text)",
                    }}
                  >
                    {item.title}
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      color: "var(--muted)",
                      fontStyle: "italic",
                      marginBottom: 12,
                      fontFamily: "var(--font-fraunces)",
                    }}
                  >
                    {item.author}
                  </div>
                  <p
                    style={{
                      fontSize: 13.5,
                      color: "var(--text-2)",
                      lineHeight: 1.6,
                      fontWeight: 300,
                      maxWidth: 560,
                    }}
                  >
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .shelf-grid, .shelf-grid-2 {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
