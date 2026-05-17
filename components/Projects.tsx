"use client";

const projects = [
  {
    title: "E-Commerce Dashboard",
    description:
      "Full-featured admin dashboard with real-time sales analytics, inventory management, and order tracking. Built for performance with virtualised lists and optimistic UI updates.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Recharts"],
    live: "#",
    repo: "#",
    accent: "#06b6d4",
  },
  {
    title: "Weather App",
    description:
      "Location-aware weather app with 7-day forecasts, animated condition icons, and offline support via service workers. Scores 98 on Lighthouse performance.",
    tags: ["React", "OpenWeather API", "CSS Modules", "PWA"],
    live: "#",
    repo: "#",
    accent: "#818cf8",
  },
  {
    title: "Task Manager",
    description:
      "Drag-and-drop kanban board with multi-workspace support, keyboard shortcuts, and persistent state. Fully keyboard-accessible with ARIA live regions.",
    tags: ["React", "Redux Toolkit", "DnD Kit", "TypeScript"],
    live: "#",
    repo: "#",
    accent: "#34d399",
  },
  {
    title: "Dev Portfolio Template",
    description:
      "Open-source portfolio starter for developers. One-command deploy to Vercel or GitHub Pages. Lighthouse-green out of the box with 100% accessibility score.",
    tags: ["Next.js", "Tailwind CSS", "TypeScript", "Static Export"],
    live: "#",
    repo: "#",
    accent: "#f59e0b",
  },
  {
    title: "Real-time Chat UI",
    description:
      "Chat interface with message threading, emoji reactions, read receipts, and infinite scroll history. Optimised for mobile with virtualized message list.",
    tags: ["React", "Socket.io", "Zustand", "Framer Motion"],
    live: "#",
    repo: "#",
    accent: "#f472b6",
  },
  {
    title: "Food Delivery Landing",
    description:
      "Marketing site for a food delivery startup with animated hero, scroll-triggered sections, and an interactive menu picker. Sub-1.5s LCP on mobile.",
    tags: ["Next.js", "Framer Motion", "Tailwind CSS", "GSC SEO"],
    live: "#",
    repo: "#",
    accent: "#fb923c",
  },
];

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.38.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.54-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.48.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02.005 2.04.138 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      style={{
        padding: "6rem 1.5rem",
        maxWidth: "1100px",
        margin: "0 auto",
      }}
    >
      <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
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
          What I've built
        </p>
        <h2
          id="projects-heading"
          style={{
            fontSize: "clamp(1.8rem, 4vw, 2.75rem)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            color: "#f1f5f9",
            marginBottom: "1rem",
          }}
        >
          Featured Projects
        </h2>
        <p style={{ color: "#64748b", fontSize: "1rem", maxWidth: "480px", margin: "0 auto" }}>
          Production-ready work — each one responsive, accessible, and Lighthouse-green.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: "1.25rem",
        }}
      >
        {projects.map((p) => (
          <article
            key={p.title}
            style={{
              background: "#16161e",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: "12px",
              padding: "1.5rem",
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
              transition: "border-color 0.25s, transform 0.2s, box-shadow 0.25s",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget;
              el.style.borderColor = `${p.accent}33`;
              el.style.transform = "translateY(-3px)";
              el.style.boxShadow = `0 8px 32px ${p.accent}12`;
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget;
              el.style.borderColor = "rgba(255,255,255,0.07)";
              el.style.transform = "none";
              el.style.boxShadow = "none";
            }}
          >
            {/* Top accent bar */}
            <div
              aria-hidden="true"
              style={{
                height: "2px",
                background: `linear-gradient(90deg, ${p.accent}, transparent)`,
                borderRadius: "2px",
                marginBottom: "0.25rem",
              }}
            />

            <div>
              <h3
                style={{
                  fontSize: "1.05rem",
                  fontWeight: 700,
                  color: "#f1f5f9",
                  marginBottom: "0.5rem",
                  letterSpacing: "-0.01em",
                }}
              >
                {p.title}
              </h3>
              <p style={{ fontSize: "0.875rem", color: "#64748b", lineHeight: 1.65 }}>
                {p.description}
              </p>
            </div>

            {/* Tags */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
              {p.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    padding: "0.2rem 0.6rem",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.06)",
                    borderRadius: "100px",
                    fontSize: "0.73rem",
                    color: "#94a3b8",
                    fontWeight: 500,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Links */}
            <div
              style={{
                display: "flex",
                gap: "0.75rem",
                marginTop: "auto",
                paddingTop: "0.25rem",
                borderTop: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              <a
                href={p.live}
                aria-label={`View live demo of ${p.title}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.35rem",
                  color: p.accent,
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  textDecoration: "none",
                  transition: "opacity 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.75")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
              >
                <ExternalIcon /> Live Demo
              </a>
              <a
                href={p.repo}
                aria-label={`View source code of ${p.title} on GitHub`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.35rem",
                  color: "#64748b",
                  fontSize: "0.82rem",
                  fontWeight: 500,
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#94a3b8")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#64748b")}
              >
                <GitHubIcon /> Source
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
