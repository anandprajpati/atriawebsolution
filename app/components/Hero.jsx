"use client";

import { motion } from "framer-motion";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.62, delay, ease: [0.22, 1, 0.36, 1] },
});

const bars = [42, 56, 48, 64, 58, 76, 69, 84, 78, 92, 86, 100];

function DashboardMockup() {
  return (
    <div style={{ position: "relative", width: "100%" }}>
      <div
        className="red-glow"
        style={{
          width: 240,
          height: 240,
          top: -48,
          right: -32,
          opacity: 0.72,
        }}
      />

      <motion.div
        className="card float"
        style={{
          borderRadius: 24,
          padding: "1rem",
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.065), rgba(255,255,255,0.016)), var(--surface)",
          boxShadow: "0 40px 110px rgba(0,0,0,0.68)",
        }}
      >
        <div
          style={{
            height: 42,
            display: "flex",
            alignItems: "center",
            gap: 8,
            borderBottom: "1px solid var(--border)",
            margin: "-0.15rem -0.15rem 1rem",
            padding: "0 0.25rem 0.85rem",
          }}
        >
          {["var(--accent)", "rgba(255,255,255,0.24)", "rgba(255,255,255,0.14)"].map((color) => (
            <span key={color} style={{ width: 10, height: 10, borderRadius: 99, background: color }} />
          ))}
          <div
            style={{
              height: 28,
              flex: 1,
              marginLeft: 8,
              borderRadius: 999,
              background: "rgba(255,255,255,0.045)",
              border: "1px solid var(--border)",
              display: "flex",
              alignItems: "center",
              paddingInline: "0.8rem",
              color: "var(--muted)",
              fontSize: "0.72rem",
              fontWeight: 650,
            }}
          >
            atria growth console
          </div>
        </div>

        <div style={{ display: "grid", gap: "1rem" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.2fr 0.8fr",
              gap: "1rem",
            }}
            className="dashboard-top"
          >
            <div
              style={{
                background: "var(--bg)",
                border: "1px solid var(--border)",
                borderRadius: 18,
                padding: "1rem",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", marginBottom: "1.15rem" }}>
                <div>
                  <p style={{ color: "var(--muted)", fontSize: "0.72rem", fontWeight: 700, marginBottom: 4 }}>
                    Pipeline value
                  </p>
                  <h3 style={{ fontSize: "1.9rem", fontWeight: 800 }}>$1.84M</h3>
                </div>
                <span className="tag" style={{ color: "var(--accent-2)", borderColor: "rgba(220,38,38,0.22)" }}>
                  +41%
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "end", gap: 7, height: 118 }}>
                {bars.map((height, index) => (
                  <motion.span
                    key={index}
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ delay: 0.55 + index * 0.035, duration: 0.5, ease: "easeOut" }}
                    style={{
                      flex: 1,
                      minWidth: 0,
                      borderRadius: "7px 7px 2px 2px",
                      background:
                        index > 8
                          ? "linear-gradient(180deg, var(--accent-2), var(--accent))"
                          : "rgba(255,255,255,0.095)",
                    }}
                  />
                ))}
              </div>
            </div>

            <div style={{ display: "grid", gap: "1rem" }}>
              {[
                ["Lead quality", "92%", "+18 pts"],
                ["Page speed", "98", "Core Web Vitals"],
              ].map(([label, value, detail]) => (
                <div
                  key={label}
                  style={{
                    background: "var(--bg)",
                    border: "1px solid var(--border)",
                    borderRadius: 18,
                    padding: "1rem",
                  }}
                >
                  <p style={{ color: "var(--muted)", fontSize: "0.72rem", fontWeight: 700, marginBottom: 8 }}>
                    {label}
                  </p>
                  <div style={{ display: "flex", alignItems: "end", justifyContent: "space-between", gap: "0.75rem" }}>
                    <strong style={{ fontFamily: "var(--font-sora)", fontSize: "1.55rem", lineHeight: 1 }}>
                      {value}
                    </strong>
                    <span style={{ color: "var(--accent-2)", fontSize: "0.72rem", fontWeight: 800 }}>{detail}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "0.75rem",
            }}
            className="dashboard-stats"
          >
            {[
              ["SEO visibility", "+264%"],
              ["Qualified leads", "3.8x"],
              ["Conversion lift", "+74%"],
            ].map(([label, value]) => (
              <div
                key={label}
                style={{
                  background: "rgba(255,255,255,0.035)",
                  border: "1px solid var(--border)",
                  borderRadius: 14,
                  padding: "0.8rem",
                }}
              >
                <p style={{ color: "var(--muted)", fontSize: "0.68rem", fontWeight: 700, marginBottom: 6 }}>
                  {label}
                </p>
                <strong style={{ fontFamily: "var(--font-sora)", color: "var(--text)" }}>{value}</strong>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <style>{`
        @media (max-width: 520px) {
          .dashboard-top,
          .dashboard-stats { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "8.5rem 0 5.5rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="red-glow" style={{ width: 520, height: 520, top: "9%", right: "3%", opacity: 0.46 }} />
      <div className="red-glow" style={{ width: 340, height: 340, bottom: "7%", left: "0%", opacity: 0.28 }} />

      <div className="container hero-grid" style={{ position: "relative", zIndex: 1 }}>
        <div>
          <motion.div {...fadeUp(0.05)}>
            <span className="eyebrow">Premium web development and SEO</span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.14)}
            className="hero-heading"
            style={{
              lineHeight: 0.98,
              fontWeight: 820,
              maxWidth: 760,
              marginBottom: "1.35rem",
            }}
          >
            Turn Website into a lead machine.
          </motion.h1>

          <motion.p
            {...fadeUp(0.23)}
            style={{
              color: "var(--muted)",
              fontSize: "1.12rem",
              lineHeight: 1.78,
              maxWidth: 620,
              marginBottom: "2rem",
            }}
          >
            We help businesses turn slow, underperforming websites into high-converting lead machines using proven design & SEO strategies.
          </motion.p>

          <motion.div {...fadeUp(0.32)} style={{ display: "flex", gap: "0.8rem", flexWrap: "wrap", marginBottom: "2.2rem" }}>
            <a className="btn-primary" href="#contact" style={{ paddingInline: "1.35rem" }}>
              Book a Strategy Call
            </a>
            <a className="btn-ghost" href="#portfolio" style={{ paddingInline: "1.35rem" }}>
              View Selected Work
            </a>
          </motion.div>

          <motion.div
            {...fadeUp(0.42)}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
              gap: "0.75rem",
              maxWidth: 560,
            }}
            className="dashboard-stats"
          >
            {[
              ["100+", "businesses supported"],
              ["98%", "client satisfaction"],
              ["5+", "years building growth"],
            ].map(([value, label]) => (
              <div
                key={label}
                style={{
                  border: "1px solid var(--border)",
                  borderRadius: 16,
                  background: "rgba(255,255,255,0.035)",
                  padding: "0.9rem",
                }}
              >
                <strong style={{ display: "block", fontFamily: "var(--font-sora)", fontSize: "1.15rem" }}>{value}</strong>
                <span style={{ color: "var(--muted)", fontSize: "0.76rem", fontWeight: 650 }}>{label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="dashboard-wrapper"
          style={{ width: "100%" }}
        >
          <DashboardMockup />
        </motion.div>
      </div>
    </section>
  );
}
