import React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "../components/Reveal";
import { TechLogo } from "../components/SmartImage";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 24, scale: 0.9 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

const Skills = ({ skills }) => (
  <section id="skills" className="section container">
    <SectionHeading eyebrow="03 — Toolkit" title="Technologies I" accent="work with">
      The languages, frameworks and tools I reach for to ship production apps.
    </SectionHeading>

    <motion.div
      className="skills"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
    >
      {skills.map((s) => (
        <motion.div key={s.name} className="skill card" variants={item} whileHover={{ y: -6 }}>
          <div className="skill__logo">
            <TechLogo skill={s} loading="lazy" />
          </div>
          <span className="skill__name">{s.name}</span>
        </motion.div>
      ))}
    </motion.div>
  </section>
);

export default Skills;
