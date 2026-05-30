"use client";

import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Commercial Discovery",
    desc: "We map the market, buying journey, stakeholder priorities, and conversion goals before design work starts.",
  },
  {
    num: "02",
    title: "Premium Direction",
    desc: "We create the visual language, messaging hierarchy, and page strategy that make the offer feel credible.",
  },
  {
    num: "03",
    title: "Clean Development",
    desc: "We build with modern frameworks, strong performance practices, responsive layouts, and SEO foundations.",
  },
  {
    num: "04",
    title: "Launch and Optimize",
    desc: "We deploy, measure, refine, and support the site so it continues to improve after the first release.",
  },
];

export default function Process() {
  return (
    <section className="section section-alt" id="process">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: "center", maxWidth: 720, margin: "0 auto 3rem" }}
        >
          <span className="eyebrow" style={{ marginInline: "auto" }}>How we work</span>
          <h2 className="section-title" style={{ margin: "0 auto 1rem" }}>
            A calm, accountable process from strategy to launch.
          </h2>
          <p className="section-sub" style={{ margin: "0 auto" }}>
            Clear milestones, focused communication, and measurable outcomes keep the project moving without chaos.
          </p>
        </motion.div>

        <div className="process-grid" style={{ position: "relative" }}>
          {steps.map((step, index) => (
            <motion.article
              key={step.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.48 }}
              className="card"
              style={{ padding: "1.45rem", minHeight: 285 }}
            >
              <div
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: 16,
                  display: "grid",
                  placeItems: "center",
                  background: index === 0 ? "var(--accent)" : "rgba(255,255,255,0.045)",
                  border: "1px solid var(--border)",
                  color: index === 0 ? "var(--text)" : "var(--accent-2)",
                  fontFamily: "var(--font-sora), Sora, sans-serif",
                  fontWeight: 820,
                  marginBottom: "1.3rem",
                }}
              >
                {step.num}
              </div>
              <h3 style={{ fontSize: "1.04rem", fontWeight: 760, marginBottom: "0.65rem" }}>{step.title}</h3>
              <p style={{ color: "var(--muted)", fontSize: "0.88rem", lineHeight: 1.7 }}>{step.desc}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
