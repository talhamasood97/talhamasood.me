import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getWritingBySlug, getAllSlugs } from "@/lib/writings";

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const writing = getWritingBySlug(slug);
  if (!writing) return {};
  return {
    title: `${writing.meta.title} — Talha Masood`,
    description: writing.meta.description,
  };
}

export default async function WritingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const writing = getWritingBySlug(slug);
  if (!writing) notFound();

  const { meta, content } = writing;

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      {/* Nav strip */}
      <div
        className="writing-nav"
        style={{
          borderBottom: "1px solid var(--line)",
          padding: "18px 48px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          position: "sticky",
          top: 0,
          background: "var(--bg)",
          zIndex: 100,
        }}
      >
        <Link
          href="/"
          style={{
            fontFamily: "var(--font-fraunces)",
            fontSize: 17,
            fontWeight: 500,
            color: "var(--text)",
          }}
        >
          Talha <em style={{ fontStyle: "italic", color: "var(--accent)" }}>Masood</em>
        </Link>
        <Link
          href="/#writing"
          style={{
            fontFamily: "var(--font-jetbrains)",
            fontSize: 12,
            color: "var(--muted)",
            display: "flex",
            alignItems: "center",
            gap: 6,
            transition: "color 0.2s",
          }}
        >
          ← All writing
        </Link>
      </div>

      {/* Article */}
      <article
        className="writing-article"
        style={{
          maxWidth: 680,
          margin: "0 auto",
          padding: "64px 48px 120px",
        }}
      >
        {/* Eyebrow */}
        <div
          style={{
            fontFamily: "var(--font-jetbrains)",
            fontSize: 10,
            color: "var(--accent)",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            marginBottom: 16,
          }}
        >
          ◆ {meta.tag}
        </div>

        {/* Title */}
        <h1
          style={{
            fontFamily: "var(--font-fraunces)",
            fontSize: "clamp(32px, 5vw, 48px)",
            fontWeight: 400,
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
            marginBottom: 16,
            color: "var(--text)",
          }}
        >
          {meta.title}
        </h1>

        {/* Meta */}
        <div
          style={{
            display: "flex",
            gap: 16,
            fontFamily: "var(--font-jetbrains)",
            fontSize: 11,
            color: "var(--muted)",
            marginBottom: 48,
            paddingBottom: 32,
            borderBottom: "1px solid var(--line)",
          }}
        >
          <span>{meta.readTime}</span>
          <span>·</span>
          <span>{meta.date}</span>
        </div>

        {/* MDX Content */}
        <div className="prose prose-portfolio prose-invert max-w-none">
          <MDXRemote source={content} />
        </div>

        {/* Footer CTA */}
        <div
          style={{
            marginTop: 72,
            paddingTop: 32,
            borderTop: "1px solid var(--line)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <Link
            href="/"
            style={{
              fontFamily: "var(--font-jetbrains)",
              fontSize: 12,
              color: "var(--muted)",
              transition: "color 0.2s",
            }}
          >
            ← Back home
          </Link>
          <a
            href="mailto:talhamasood95@gmail.com"
            style={{
              fontFamily: "var(--font-jetbrains)",
              fontSize: 12,
              color: "var(--accent)",
            }}
          >
            talhamasood95@gmail.com ↗
          </a>
        </div>
      </article>

      <style>{`
        @media (max-width: 768px) {
          article { padding: 40px 20px 80px !important; }
        }
        .prose-portfolio h2 {
          font-family: var(--font-fraunces);
          font-size: 24px;
          font-weight: 500;
          color: var(--text);
          margin-top: 48px;
          margin-bottom: 16px;
          letter-spacing: -0.02em;
        }
        .prose-portfolio h3 {
          font-family: var(--font-fraunces);
          font-size: 19px;
          font-weight: 500;
          color: var(--text);
          margin-top: 32px;
          margin-bottom: 12px;
        }
        .prose-portfolio p {
          color: var(--text-2);
          font-size: 15px;
          line-height: 1.75;
          font-weight: 300;
          margin-bottom: 20px;
        }
        .prose-portfolio strong {
          color: var(--text);
          font-weight: 600;
        }
        .prose-portfolio em {
          color: var(--accent);
          font-style: italic;
          font-family: var(--font-fraunces);
        }
        .prose-portfolio a {
          color: var(--accent);
          text-decoration: underline;
          text-underline-offset: 3px;
        }
        .prose-portfolio ul, .prose-portfolio ol {
          color: var(--text-2);
          font-size: 15px;
          line-height: 1.75;
          font-weight: 300;
          padding-left: 20px;
          margin-bottom: 20px;
        }
        .prose-portfolio li {
          margin-bottom: 6px;
        }
        .prose-portfolio blockquote {
          border-left: 2px solid var(--accent);
          padding-left: 20px;
          margin-left: 0;
          color: var(--text-2);
          font-style: italic;
          font-family: var(--font-fraunces);
          font-size: 16px;
          line-height: 1.65;
        }
        .prose-portfolio code {
          font-family: var(--font-jetbrains);
          font-size: 13px;
          color: var(--accent);
          background: var(--bg-2);
          padding: 2px 6px;
          border-radius: 4px;
        }
        .prose-portfolio pre {
          background: var(--bg-2);
          border: 1px solid var(--line);
          border-radius: 10px;
          padding: 20px;
          overflow-x: auto;
          margin-bottom: 24px;
        }
        .prose-portfolio hr {
          border: none;
          border-top: 1px solid var(--line);
          margin: 40px 0;
        }
      `}</style>
    </div>
  );
}
