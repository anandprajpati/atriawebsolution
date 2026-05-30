"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "CEO, SaaS Platform",
    avatar: "SM",
    quote: "Atria gave us the kind of web presence our enterprise buyers expected. The site is faster, clearer, and our inbound lead quality improved within the first quarter.",
  },
  {
    name: "James Okafor",
    role: "Founder, Advisory Firm",
    avatar: "JO",
    quote: "The strategy work before design made the difference. Every page now has a purpose, and our consultation requests are dramatically more qualified.",
  },
  {
    name: "Priya Sharma",
    role: "Director, Luxury Commerce",
    avatar: "PS",
    quote: "Professional, thoughtful, and exacting. They delivered a premium experience without sacrificing speed or search visibility.",
  },
  {
    name: "David Chen",
    role: "CMO, Technology Group",
    avatar: "DC",
    quote: "Their SEO architecture and content recommendations gave our team a practical growth system instead of a one-time redesign.",
  },
  {
    name: "Emma Lawson",
    role: "Owner, Design Studio",
    avatar: "EL",
    quote: "Atria understood the level of polish our brand needed and translated it into a site that finally feels aligned with our pricing.",
  },
  {
    name: "Marcus Webb",
    role: "CTO, B2B Software",
    avatar: "MW",
    quote: "The technical execution was excellent. Clean implementation, strong performance, and a calm launch process from start to finish.",
  },
];

export default function Testimonials() {
  return (
    <section className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: "center", maxWidth: 720, margin: "0 auto 3rem" }}
        >
          <span className="eyebrow" style={{ marginInline: "auto" }}>Client confidence</span>
          <h2 className="section-title" style={{ margin: "0 auto 1rem" }}>
            Trusted by operators who care about detail.
          </h2>
          <p className="section-sub" style={{ margin: "0 auto" }}>
            The work is polished, but the real value is clarity, accountability, and measurable commercial impact.
          </p>
        </motion.div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06, duration: 0.45 }}
              className="card"
              style={{ padding: "1.45rem", minHeight: 310, display: "flex", flexDirection: "column" }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.25rem" }}>
                <span className="tag" style={{ color: "var(--accent-2)", borderColor: "rgba(220,38,38,0.2)" }}>
                  5.0 / 5
                </span>
                <span style={{ color: "var(--accent-2)", fontSize: "1.35rem", fontFamily: "var(--font-sora)", fontWeight: 800 }}>
                  &quot;
                </span>
              </div>
              <p style={{ color: "var(--muted)", lineHeight: 1.72, fontSize: "0.92rem", marginBottom: "1.5rem" }}>
                &quot;{testimonial.quote}&quot;
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: "0.85rem", marginTop: "auto" }}>
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 14,
                    display: "grid",
                    placeItems: "center",
                    background: "rgba(220,38,38,0.09)",
                    border: "1px solid rgba(220,38,38,0.22)",
                    color: "var(--accent-2)",
                    fontFamily: "var(--font-sora)",
                    fontSize: "0.78rem",
                    fontWeight: 800,
                  }}
                >
                  {testimonial.avatar}
                </div>
                <div>
                  <strong style={{ display: "block", fontFamily: "var(--font-sora)", fontSize: "0.92rem" }}>
                    {testimonial.name}
                  </strong>
                  <span style={{ color: "var(--muted)", fontSize: "0.78rem" }}>{testimonial.role}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
