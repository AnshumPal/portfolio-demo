export default function Footer() {
  return (
    <footer
      role="contentinfo"
      style={{
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "2rem 1.5rem",
        textAlign: "center",
      }}
    >
      <p style={{ color: "#334155", fontSize: "0.82rem" }}>
        Built with Next.js &amp; Tailwind CSS · Scores 90+ on Lighthouse
      </p>
    </footer>
  );
}
