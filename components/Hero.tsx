"use client";

const stack = ["React", "Next.js", "TypeScript", "Tailwind CSS", "JavaScript", "HTML/CSS"];

export default function Hero() {
  return (
    <section
      id="home"
      aria-label="Introduction"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "7rem 1.5rem 4rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "20%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "600px",
          height: "600px",
          background: "radial-gradient(circle, rgba(6,182,212,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "relative", textAlign: "center", maxWidth: "700px" }}>
        <p
          style={{
            display: "inline-block",
            padding: "0.35rem 0.9rem",
            border: "1px solid rgba(6,182,212,0.3)",
            borderRadius: "100px",
            color: "#06b6d4",
            fontSize: "0.8rem",
            fontWeight: 500,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: "1.5rem",
            background: "rgba(6,182,212,0.05)",
          }}
        >
          Available for freelance
        </p>

        <h1
          style={{
            fontSize: "clamp(2.4rem, 6vw, 4rem)",
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            marginBottom: "1.25rem",
            color: "#f1f5f9",
          }}
        >
          Frontend Developer<br />
          <span style={{ color: "#06b6d4" }}>who ships fast</span>
        </h1>

        <p
          style={{
            fontSize: "1.1rem",
            color: "#94a3b8",
            lineHeight: 1.7,
            maxWidth: "520px",
            margin: "0 auto 2.5rem",
          }}
        >
          I build clean, performant web experiences with React and Next.js.
          Every project is production-ready, accessible, and Lighthouse-green.
        </p>

        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap", marginBottom: "3.5rem" }}>
          <a
            href="#projects"
            style={{
              padding: "0.75rem 1.75rem",
              background: "#06b6d4",
              color: "#0a0a0f",
              borderRadius: "8px",
              fontWeight: 600,
              fontSize: "0.95rem",
              textDecoration: "none",
              transition: "background 0.2s, transform 0.15s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#0891b2";
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#06b6d4";
              e.currentTarget.style.transform = "none";
            }}
          >
            View Projects
          </a>
          <a
            href="#contact"
            style={{
              padding: "0.75rem 1.75rem",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "#f1f5f9",
              borderRadius: "8px",
              fontWeight: 500,
              fontSize: "0.95rem",
              textDecoration: "none",
              transition: "border-color 0.2s, transform 0.15s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)";
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
              e.currentTarget.style.transform = "none";
            }}
          >
            Get in touch
          </a>
        </div>

        {/* Stack pills */}
        <div>
          <p style={{ fontSize: "0.75rem", color: "#475569", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
            Built with
          </p>
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", justifyContent: "center" }}>
            {stack.map((tech) => (
              <span
                key={tech}
                style={{
                  padding: "0.3rem 0.75rem",
                  background: "#16161e",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: "100px",
                  fontSize: "0.8rem",
                  color: "#94a3b8",
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "6px",
          opacity: 0.4,
        }}
      >
        <span style={{ fontSize: "0.7rem", color: "#64748b", letterSpacing: "0.05em" }}>SCROLL</span>
        <div
          style={{
            width: "1px",
            height: "40px",
            background: "linear-gradient(to bottom, #64748b, transparent)",
          }}
        />
      </div>
    </section>
  );
}
