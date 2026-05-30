"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const metrics = [
  { value: 250, suffix: "+", label: "Projects delivered" },
  { value: 100, suffix: "+", label: "Client partnerships" },
  { value: 5, suffix: "+", label: "Years in market" },
  { value: 98, suffix: "%", label: "Satisfaction score" },
];

function Counter({ value, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const duration = 1250;

    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * value));
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [inView, value]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function TrustMetrics() {
  return (
    <section style={{ padding: "2.7rem 0", borderBlock: "1px solid var(--border)", background: "rgba(255,255,255,0.012)" }}>
      <div className="container">
        <div className="metrics-grid">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.45 }}
              style={{
                padding: "1.2rem",
                borderLeft: index === 0 ? "1px solid transparent" : "1px solid var(--border)",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-sora), Sora, sans-serif",
                  fontWeight: 820,
                  fontSize: "clamp(2rem, 4vw, 3.2rem)",
                  lineHeight: 1,
                  marginBottom: "0.45rem",
                }}
              >
                <Counter value={metric.value} suffix={metric.suffix} />
              </div>
              <p style={{ color: "var(--muted)", fontSize: "0.88rem", fontWeight: 650 }}>{metric.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
