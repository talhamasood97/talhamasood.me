"use client";

import { useEffect, useState, useRef } from "react";
import { useTheme } from "./ThemeProvider";
import { siteContent } from "@/content/site-content";

const NAV_SECTIONS = ["work", "beliefs", "writing", "projects", "now", "shelf", "hello"];

export default function Nav() {
  const { theme, toggle } = useTheme();
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [stickerVisible, setStickerVisible] = useState(false);
  const stickerTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleToggle = () => {
    toggle();
    setStickerVisible(true);
    if (stickerTimer.current) clearTimeout(stickerTimer.current);
    stickerTimer.current = setTimeout(() => setStickerVisible(false), 10000);
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { threshold: 0.25, rootMargin: "-64px 0px -40% 0px" }
    );

    NAV_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const navLinks = [
    { id: "work", label: "Work" },
    { id: "writing", label: "Writing" },
    { id: "projects", label: "Projects" },
    { id: "shelf", label: "Shelf" },
    { id: "hello", label: "Say hello" },
  ];

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 200,
        borderBottom: `1px solid var(--line)`,
        background: scrolled ? "var(--bg)" : "var(--bg)",
        transition: "background 0.3s, border-color 0.3s",
      }}
    >
      <div
        className="page-wrap"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingTop: 20,
          paddingBottom: 20,
        }}
      >
        {/* Brand */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          style={{
            fontFamily: "var(--font-fraunces)",
            fontSize: 17,
            fontWeight: 500,
            letterSpacing: "-0.01em",
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "var(--text)",
            padding: 0,
          }}
        >
          Talha <em style={{ fontStyle: "italic", color: "var(--accent)" }}>Masood</em>
        </button>

        {/* Nav links — hidden on mobile */}
        <div
          style={{ display: "flex", gap: 28, fontSize: 13, color: "var(--text-2)" }}
          className="nav-links"
        >
          {navLinks.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: 13,
                color: active === id ? "var(--accent)" : "var(--text-2)",
                padding: 0,
                transition: "color 0.2s",
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Right: status + theme toggle */}
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              fontFamily: "var(--font-jetbrains)",
              fontSize: 11,
              color: "var(--muted)",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
            className="nav-status"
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
            {siteContent.nav.status}
          </div>

          {/* Theme toggle */}
          <div style={{ position: "relative" }}>
            <button
              onClick={handleToggle}
              className="theme-toggle"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "6px 12px",
                borderRadius: 999,
                border: `1px solid var(--line-2)`,
                background: "var(--bg-2)",
                color: "var(--text-2)",
                fontSize: 11,
                fontFamily: "var(--font-jetbrains)",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--accent)";
                (e.currentTarget as HTMLButtonElement).style.color = "var(--accent)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--line-2)";
                (e.currentTarget as HTMLButtonElement).style.color = "var(--text-2)";
              }}
            >
              <span>{theme === "dark" ? "☀️" : "🌙"}</span>
              <span>{theme === "dark" ? "Light" : "Dark"}</span>
            </button>
            <div className="sticker" style={{ opacity: stickerVisible ? 1 : 0, pointerEvents: stickerVisible ? "auto" : "none", transition: "opacity 0.4s" }}>
              <span style={{ fontSize: 18, display: "block", marginBottom: 5 }}>🌙</span>
              <strong>psst — dark mode was intentional.</strong>
              <br />
              Light is for documents. This is a{" "}
              <em style={{ fontFamily: "var(--font-fraunces)" }}>vibe</em>.
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
          .nav-status { display: none !important; }
        }
      `}</style>
    </nav>
  );
}
