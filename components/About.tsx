const stats = [
  { label: "Projects shipped", value: "20+" },
  { label: "Lighthouse avg.", value: "96" },
  { label: "Load time target", value: "<2s" },
  { label: "Satisfaction rate", value: "100%" },
];

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      style={{
        padding: "6rem 1.5rem",
        background: "#111118",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr", gap: "3rem" }}>
        <div style={{ maxWidth: "600px" }}>
          <p
            style={{
              fontSize: "0.78rem",
              color: "#06b6d4",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              fontWeight: 600,
              marginBottom: "0.75rem",
            }}
          >
            About me
          </p>
          <h2
            id="about-heading"
            style={{
              fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "#f1f5f9",
              marginBottom: "1.25rem",
            }}
          >
            I care about craft,<br />not just code
          </h2>
          <p style={{ color: "#64748b", lineHeight: 1.75, marginBottom: "1rem" }}>
            I&apos;m a frontend developer with a focus on building fast, accessible, and visually
            polished web experiences. My stack centres on React and Next.js — the same tools
            the world&apos;s best product teams rely on.
          </p>
          <p style={{ color: "#64748b", lineHeight: 1.75 }}>
            I treat Lighthouse scores and Core Web Vitals as non-negotiable, not a nice-to-have.
            Every project I deliver is responsive, keyboard-accessible, and ready for production.
          </p>
        </div>

        {/* Stats grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "1px",
            background: "rgba(255,255,255,0.06)",
            borderRadius: "12px",
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          {stats.map((s) => (
            <div
              key={s.label}
              style={{
                background: "#16161e",
                padding: "1.75rem 1.5rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.25rem",
              }}
            >
              <span
                style={{
                  fontSize: "2rem",
                  fontWeight: 800,
                  color: "#06b6d4",
                  letterSpacing: "-0.03em",
                  lineHeight: 1,
                }}
              >
                {s.value}
              </span>
              <span style={{ fontSize: "0.82rem", color: "#475569" }}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
