"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const contactItems = [
  ["Email", "hello@atriasolutions.com"],
  ["Phone", "+1 (555) 000-0000"],
  ["Location", "Available worldwide"],
];

const inputStyle = {
  width: "100%",
  minHeight: 46,
  background: "rgba(255,255,255,0.045)",
  border: "1px solid var(--border)",
  borderRadius: 12,
  padding: "0.82rem 0.95rem",
  color: "var(--text)",
  fontSize: "0.9rem",
  outline: "none",
  transition: "border-color 180ms ease, background 180ms ease, box-shadow 180ms ease",
};

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", business: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSent(true);
  };

  const setField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const focus = (event) => {
    event.currentTarget.style.borderColor = "rgba(220,38,38,0.52)";
    event.currentTarget.style.boxShadow = "0 0 0 4px rgba(220,38,38,0.08)";
    event.currentTarget.style.background = "rgba(255,255,255,0.06)";
  };

  const blur = (event) => {
    event.currentTarget.style.borderColor = "var(--border)";
    event.currentTarget.style.boxShadow = "none";
    event.currentTarget.style.background = "rgba(255,255,255,0.045)";
  };

  return (
    <section className="section section-alt" id="contact">
      <div className="container contact-grid">
        <motion.div
          initial={{ opacity: 0, x: -26 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.56 }}
        >
          <span className="eyebrow">Contact</span>
          <h2 className="section-title" style={{ marginBottom: "1rem" }}>
            Let us make the next version of your site the serious one.
          </h2>
          <p className="section-sub" style={{ marginBottom: "2.2rem" }}>
            Tell us where the business is headed. We will respond with a practical next step, not a generic sales script.
          </p>

          <div style={{ display: "grid", gap: "0.9rem" }}>
            {contactItems.map(([label, value], index) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                  padding: "1rem",
                  border: "1px solid var(--border)",
                  borderRadius: 16,
                  background: "rgba(255,255,255,0.025)",
                }}
              >
                <span
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 12,
                    display: "grid",
                    placeItems: "center",
                    background: "rgba(220,38,38,0.09)",
                    border: "1px solid rgba(220,38,38,0.2)",
                    color: "var(--accent-2)",
                    fontFamily: "var(--font-sora)",
                    fontWeight: 820,
                    fontSize: "0.82rem",
                  }}
                >
                  0{index + 1}
                </span>
                <div>
                  <p style={{ color: "var(--muted)", fontSize: "0.76rem", fontWeight: 700, marginBottom: 3 }}>{label}</p>
                  <p style={{ color: "var(--text)", fontSize: "0.92rem", fontWeight: 650 }}>{value}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 26 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.56 }}
          className="card"
          style={{ padding: "1.45rem", borderRadius: 24 }}
        >
          {sent ? (
            <div style={{ minHeight: 370, display: "grid", placeItems: "center", textAlign: "center", padding: "2rem" }}>
              <div>
                <div
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 18,
                    display: "grid",
                    placeItems: "center",
                    margin: "0 auto 1rem",
                    background: "rgba(220,38,38,0.1)",
                    border: "1px solid rgba(220,38,38,0.24)",
                    color: "var(--accent-2)",
                    fontFamily: "var(--font-sora)",
                    fontWeight: 850,
                  }}
                >
                  OK
                </div>
                <h3 style={{ fontSize: "1.35rem", fontWeight: 760, marginBottom: "0.55rem" }}>Message received</h3>
                <p style={{ color: "var(--muted)", lineHeight: 1.65 }}>We will get back to you within 24 hours.</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "grid", gap: "1rem" }}>
              <div className="form-row">
                <label style={{ display: "grid", gap: "0.45rem" }}>
                  <span style={{ color: "var(--muted)", fontSize: "0.78rem", fontWeight: 700 }}>Full name</span>
                  <input
                    required
                    value={form.name}
                    onChange={(event) => setField("name", event.target.value)}
                    onFocus={focus}
                    onBlur={blur}
                    style={inputStyle}
                    placeholder="John Smith"
                  />
                </label>
                <label style={{ display: "grid", gap: "0.45rem" }}>
                  <span style={{ color: "var(--muted)", fontSize: "0.78rem", fontWeight: 700 }}>Email</span>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(event) => setField("email", event.target.value)}
                    onFocus={focus}
                    onBlur={blur}
                    style={inputStyle}
                    placeholder="john@company.com"
                  />
                </label>
              </div>

              <label style={{ display: "grid", gap: "0.45rem" }}>
                <span style={{ color: "var(--muted)", fontSize: "0.78rem", fontWeight: 700 }}>Business name</span>
                <input
                  value={form.business}
                  onChange={(event) => setField("business", event.target.value)}
                  onFocus={focus}
                  onBlur={blur}
                  style={inputStyle}
                  placeholder="Your company"
                />
              </label>

              <label style={{ display: "grid", gap: "0.45rem" }}>
                <span style={{ color: "var(--muted)", fontSize: "0.78rem", fontWeight: 700 }}>Project goals</span>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(event) => setField("message", event.target.value)}
                  onFocus={focus}
                  onBlur={blur}
                  style={{ ...inputStyle, resize: "vertical", lineHeight: 1.55 }}
                  placeholder="Tell us what needs to improve..."
                />
              </label>

              <button type="submit" className="btn-primary" style={{ width: "100%", border: 0, cursor: "pointer" }}>
                Send Message
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
