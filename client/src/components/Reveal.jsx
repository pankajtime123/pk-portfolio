import React from "react";
import { motion } from "framer-motion";

/** Fades + lifts its children into view once, when scrolled to. */
const Reveal = ({ children, delay = 0, y = 32, className, as = "div" }) => {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
};

export const SectionHeading = ({ eyebrow, title, accent, children }) => (
  <Reveal className="section-heading">
    <span className="eyebrow">{eyebrow}</span>
    <h2>
      {title} {accent && <span className="gradient-text">{accent}</span>}
    </h2>
    {children && <p className="section-sub">{children}</p>}
  </Reveal>
);

export default Reveal;
