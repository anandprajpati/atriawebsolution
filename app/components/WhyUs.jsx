"use client";

import { motion } from "framer-motion";

const features = [
  {
    title: "Senior-level strategy",
    desc: "We clarify positioning, audience intent, buying objections, and conversion paths before design begins.",
  },
  {
    title: "Performance by default",
    desc: "Every build is engineered for fast loading, resilient structure, clean markup, and Core Web Vitals.",
  },
  {
    title: "SEO-ready architecture",
    desc: "Technical SEO, content hierarchy, metadata, internal linking, and analytics are built into the foundation.",
  },
  {
    title: "Long-term support",
    desc: "Post-launch optimization, reporting, maintenance, and technical guidance keep the site compounding value.",
  },
];

export default function WhyUs() {
  return (
    <section className="section" id="about">
      <div className="container two-col">
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.58 }}
        >
          <span className="eyebrow">Why Atria</span>
          <h2 className="section-title" style={{ marginBottom: "1rem" }}>
            Built with the discipline serious companies expect.
          </h2>
          <p className="section-sub" style={{ marginBottom: "2rem" }}>
            We keep the visual system refined, the messaging commercial, and the engineering precise, so the final product feels trustworthy to both buyers and internal stakeholders.
          </p>
          <a className="btn-primary" href="#contact">
            Start Your Project
          </a>
        </motion.div>

        <div className="feature-grid">
          {features.map((feature, index) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.45 }}
              className="card"
              style={{ padding: "1.45rem", minHeight: 210 }}
            >
              <span
                style={{
                  color: "var(--accent-2)",
                  fontFamily: "var(--font-sora), Sora, sans-serif",
                  fontSize: "0.8rem",
                  fontWeight: 820,
                  display: "block",
                  marginBottom: "1.15rem",
                }}
              >
                0{index + 1}
              </span>
              <h3 style={{ fontSize: "1rem", fontWeight: 760, marginBottom: "0.65rem" }}>{feature.title}</h3>
              <p style={{ color: "var(--muted)", fontSize: "0.87rem", lineHeight: 1.68 }}>{feature.desc}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
