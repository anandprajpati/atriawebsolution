"use client";

export default function Footer() {
  const year = new Date().getFullYear();

  const columns = [
    ["Services", ["Web Development", "SEO Optimization", "Landing Pages", "Care Plans"]],
    ["Company", ["About", "Portfolio", "Process", "Contact"]],
    ["Contact", ["hello@atriasolutions.com", "+1 (555) 000-0000", "Available worldwide"]],
  ];

  return (
    <footer style={{ borderTop: "1px solid var(--border)", padding: "4.5rem 0 2rem", background: "rgba(255,255,255,0.012)" }}>
      <div className="container">
        <div className="footer-grid" style={{ marginBottom: "3rem" }}>
          <div>
            <a
              href="#"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.72rem",
                textDecoration: "none",
                marginBottom: "1rem",
              }}
            >
              <span
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 12,
                  display: "grid",
                  placeItems: "center",
                  background: "var(--accent)",
                  color: "var(--bg)",
                  fontFamily: "var(--font-sora)",
                  fontWeight: 850,
                }}
              >
                A
              </span>
              <span style={{ display: "grid", lineHeight: 1.05 }}>
                <span style={{ fontFamily: "var(--font-sora)", fontWeight: 760 }}>Atria</span>
                <span style={{ color: "var(--muted)", fontSize: "0.68rem", fontWeight: 650 }}>Web Solutions</span>
              </span>
            </a>
            <p style={{ color: "var(--muted)", lineHeight: 1.72, fontSize: "0.9rem", maxWidth: 310 }}>
              Premium web development and SEO for businesses that need a sharper digital presence and measurable growth.
            </p>
          </div>

          {columns.map(([heading, items]) => (
            <div key={heading}>
              <h4 style={{ fontSize: "0.86rem", fontWeight: 760, marginBottom: "1rem" }}>{heading}</h4>
              <div style={{ display: "grid", gap: "0.65rem" }}>
                {items.map((item) => (
                  <a
                    key={item}
                    href={heading === "Contact" && item.includes("@") ? "mailto:hello@atriasolutions.com" : "#"}
                    style={{
                      color: "var(--muted)",
                      fontSize: "0.86rem",
                      textDecoration: "none",
                      transition: "color 180ms ease",
                    }}
                    onMouseEnter={(event) => {
                      event.currentTarget.style.color = "var(--text)";
                    }}
                    onMouseLeave={(event) => {
                      event.currentTarget.style.color = "var(--muted)";
                    }}
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            borderTop: "1px solid var(--border)",
            paddingTop: "1.45rem",
            display: "flex",
            justifyContent: "space-between",
            gap: "1rem",
            flexWrap: "wrap",
          }}
        >
          <span style={{ color: "var(--muted)", fontSize: "0.82rem" }}>
            Copyright {year} Atria Web Solutions. All rights reserved.
          </span>
          <div style={{ display: "flex", gap: "1.2rem" }}>
            {["Privacy", "Terms"].map((item) => (
              <a key={item} href="#" style={{ color: "var(--muted)", fontSize: "0.82rem", textDecoration: "none" }}>
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
