"use client";

import { motion } from "framer-motion";

const posts = [
  {
    title: "How to improve website conversions",
    date: "May 12, 2026",
    excerpt: "Simple design and copy changes that can boost form submissions and leads.",
  },
  {
    title: "SEO checklist for small businesses",
    date: "Apr 28, 2026",
    excerpt: "A practical SEO checklist you can run against your site this weekend.",
  },
  {
    title: "Social ads that actually convert",
    date: "Mar 15, 2026",
    excerpt: "How to structure campaigns and creative to drive qualified traffic.",
  },
];

function PostCard({ post, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.45 }}
      className="card"
      style={{ padding: "1.25rem", display: "flex", gap: "1rem", alignItems: "flex-start" }}
    >
      <div
        style={{
          width: 84,
          height: 64,
          borderRadius: 8,
          background: "linear-gradient(135deg,#eef2ff,#e9f5ff)",
          flexShrink: 0,
          display: "grid",
          placeItems: "center",
          color: "var(--accent-2)",
          fontWeight: 700,
        }}
      >
        IMG
      </div>

      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "1rem" }}>
          <h3 style={{ fontSize: "1.05rem", fontWeight: 760, margin: 0 }}>{post.title}</h3>
          <time style={{ color: "var(--muted)", fontSize: "0.85rem" }}>{post.date}</time>
        </div>
        <p style={{ color: "var(--muted)", marginTop: "0.5rem", lineHeight: 1.6 }}>{post.excerpt}</p>
        <a href="#" className="link" style={{ marginTop: "0.6rem", display: "inline-block" }}>
          Read more →
        </a>
      </div>
    </motion.article>
  );
}

export default function Blog() {
  return (
    <section className="section" id="blog">
      <div className="container">
        <div className="section-header">
          <div className="section-copy">
            <span className="eyebrow">Insights</span>
            <h2 className="section-title">Latest insights</h2>
            <p className="section-sub">Recent articles, tips, and case studies from our team.</p>
          </div>
          <a className="btn-ghost" href="/blog">
            View all
          </a>
        </div>

        <div className="cards-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: "1rem", marginTop: "1.25rem" }}>
          {posts.map((post, i) => (
            <PostCard key={post.title} post={post} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
