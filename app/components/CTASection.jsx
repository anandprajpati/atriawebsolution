"use client";

import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section style={{ padding: "6.5rem 0" }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.58 }}
          className="card"
          style={{
            borderRadius: 24,
            padding: "clamp(2.2rem, 6vw, 4.5rem)",
            textAlign: "center",
            overflow: "hidden",
          }}
        >
          <div className="red-glow" style={{ width: 420, height: 420, left: "50%", top: "50%", transform: "translate(-50%, -50%)", opacity: 0.36 }} />
          <span className="eyebrow" style={{ marginInline: "auto" }}>Ready when you are</span>
          <h2
            style={{
              fontSize: "clamp(2.1rem, 5vw, 4.2rem)",
              fontWeight: 820,
              lineHeight: 1.02,
              maxWidth: 780,
              margin: "0 auto 1rem",
            }}
          >
            Give your business a sharper digital front door.
          </h2>
          <p
            style={{
              color: "var(--muted)",
              fontSize: "1.04rem",
              lineHeight: 1.75,
              maxWidth: 620,
              margin: "0 auto 2rem",
            }}
          >
            Book a focused strategy call and we will identify the highest-leverage improvements for your website, SEO, and lead generation system.
          </p>
          <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "0.85rem", marginBottom: "1.25rem" }}>
            <a className="btn-primary" href="#contact" style={{ paddingInline: "1.45rem" }}>
              Book a Free Consultation
            </a>
            <a className="btn-ghost" href="#portfolio" style={{ paddingInline: "1.45rem" }}>
              See Work
            </a>
          </div>
          <p style={{ color: "var(--muted)", fontSize: "0.8rem", fontWeight: 650 }}>
            No commitment required. Response within 24 hours.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
