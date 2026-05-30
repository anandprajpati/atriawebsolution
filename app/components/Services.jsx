"use client";

import { motion } from "framer-motion";

const services = [
  {
    number: "01",
    title: "Website Development",
    desc: "Build modern, fast, and conversion-focused websites designed to attract the right visitors and turn them into leads.",
    tags: ["Web Design", "React", "Performance"],
  },
  {
    number: "02",
    title: "Social Media Marketing",
    desc: "Create high-impact social campaigns and content strategies that improve visibility, engagement, and lead flow.",
    tags: ["Ads", "Content", "Audience Growth"],
  },
  {
    number: "03",
    title: "SEO Optimization",
    desc: "Optimize your site for search with technical SEO, content structure, and ranking growth that drives qualified traffic.",
    tags: ["Technical SEO", "Content", "Rankings"],
  },
];

function ServiceCard({ service, large = false, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      className="card"
      style={{
        minHeight: large ? 420 : 0,
        padding: large ? "2rem" : "1.5rem",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: "1.5rem",
      }}
    >
      <div>
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 14,
            display: "grid",
            placeItems: "center",
            color: "var(--accent-2)",
            background: "rgba(220,38,38,0.09)",
            border: "1px solid rgba(220,38,38,0.2)",
            fontFamily: "var(--font-sora), Sora, sans-serif",
            fontWeight: 800,
            marginBottom: "1.25rem",
          }}
        >
          {service.number}
        </div>
        <h3
          style={{
            fontSize: large ? "clamp(1.55rem, 3vw, 2.25rem)" : "1.1rem",
            fontWeight: 760,
            lineHeight: 1.12,
            marginBottom: "0.8rem",
          }}
        >
          {service.title}
        </h3>
        <p style={{ color: "var(--muted)", lineHeight: 1.72, fontSize: large ? "1rem" : "0.9rem" }}>
          {service.desc}
        </p>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
        {service.tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <div className="section-copy">
            <span className="eyebrow">Our services</span>
            <h2 className="section-title" style={{ marginBottom: "1rem" }}>
              Services built to turn traffic into leads.
            </h2>
            <p className="section-sub">
              Website development, social media marketing, and SEO optimization that help your business grow with measurable lead results.
            </p>
          </div>
          <a className="btn-ghost" href="#contact">
            Discuss Scope
          </a>
        </motion.div>

        <div className="services-grid">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
