"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const links = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#portfolio" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 18);
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <motion.nav
      initial={{ y: -18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={scrolled ? "glass" : ""}
      style={{ position: "fixed", inset: "0 0 auto", zIndex: 50 }}
    >
      <div
        className="container"
        style={{
          height: 76,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1.5rem",
        }}
      >
        <a
          href="#"
          aria-label="Atria Web Solutions home"
          style={{
            display: "flex",
            alignItems: "center",
            textDecoration: "none",
          }}
        >
          <img
            src="/logo2.jpeg"
            alt="Atria Web Solutions logo"
            style={{
              height: 48,
              width: "auto",
              display: "block",
            }}
          />
        </a>

        <div className="desktop-nav" style={{ display: "flex", alignItems: "center", gap: "1.8rem" }}>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              style={{
                color: "var(--muted)",
                fontSize: "0.88rem",
                fontWeight: 650,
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
              {link.label}
            </a>
          ))}
          <a className="btn-primary" href="#contact" style={{ minHeight: 40, padding: "0.65rem 1rem" }}>
            Book Consultation
          </a>
        </div>

        <button
          type="button"
          className="mobile-btn"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          style={{
            width: 42,
            height: 42,
            display: "none",
            placeItems: "center",
            borderRadius: 12,
            border: "1px solid var(--border)",
            background: "rgba(255,255,255,0.04)",
            color: "var(--text)",
            cursor: "pointer",
          }}
        >
          <span style={{ width: 18, display: "grid", gap: 5 }}>
            {[0, 1, 2].map((item) => (
              <span
                key={item}
                style={{
                  display: "block",
                  width: "100%",
                  height: 2,
                  borderRadius: 99,
                  background: "currentColor",
                  transition: "transform 220ms ease, opacity 220ms ease",
                  transform: open
                    ? item === 0
                      ? "translateY(7px) rotate(45deg)"
                      : item === 2
                        ? "translateY(-7px) rotate(-45deg)"
                        : "scaleX(0)"
                    : "none",
                  opacity: open && item === 1 ? 0 : 1,
                }}
              />
            ))}
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24 }}
            style={{
              overflow: "hidden",
              background: "rgba(10,10,10,0.94)",
              borderTop: "1px solid var(--border)",
            }}
          >
            <div className="container" style={{ padding: "1rem 0 1.25rem", display: "grid", gap: "0.8rem" }}>
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  style={{
                    color: "var(--muted)",
                    fontSize: "1rem",
                    fontWeight: 650,
                    textDecoration: "none",
                    padding: "0.35rem 0",
                  }}
                >
                  {link.label}
                </a>
              ))}
              <a className="btn-primary" href="#contact" onClick={() => setOpen(false)}>
                Book Consultation
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 800px) {
          .desktop-nav { display: none !important; }
          .mobile-btn { display: grid !important; }
        }
      `}</style>
    </motion.nav>
  );
}
