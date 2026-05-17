"use client";

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      style={{
        padding: "6rem 1.5rem",
        maxWidth: "700px",
        margin: "0 auto",
        textAlign: "center",
      }}
    >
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
        Let&apos;s work together
      </p>
      <h2
        id="contact-heading"
        style={{
          fontSize: "clamp(1.8rem, 4vw, 2.75rem)",
          fontWeight: 800,
          letterSpacing: "-0.03em",
          color: "#f1f5f9",
          marginBottom: "1rem",
        }}
      >
        Have a project in mind?
      </h2>
      <p style={{ color: "#64748b", lineHeight: 1.75, marginBottom: "2.5rem" }}>
        I&apos;m currently available for freelance work. Whether you need a new site
        built from scratch or your existing codebase improved, let&apos;s talk.
      </p>

      <a
        href="mailto:hello@example.com"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.5rem",
          padding: "0.85rem 2rem",
          background: "#06b6d4",
          color: "#0a0a0f",
          borderRadius: "8px",
          fontWeight: 700,
          fontSize: "1rem",
          textDecoration: "none",
          transition: "background 0.2s, transform 0.15s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "#0891b2";
          e.currentTarget.style.transform = "translateY(-2px)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "#06b6d4";
          e.currentTarget.style.transform = "none";
        }}
      >
        Send me an email
      </a>

      <p style={{ marginTop: "1.5rem", color: "#334155", fontSize: "0.85rem" }}>
        Or find me on{" "}
        <a href="https://github.com" style={{ color: "#64748b", textDecoration: "none" }}>
          GitHub
        </a>{" "}
        ·{" "}
        <a href="https://linkedin.com" style={{ color: "#64748b", textDecoration: "none" }}>
          LinkedIn
        </a>
      </p>
    </section>
  );
}
