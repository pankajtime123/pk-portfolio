import React from "react";
import { motion } from "framer-motion";
import { HiOutlineCode, HiOutlineDeviceMobile, HiOutlineTemplate, HiOutlineDatabase } from "react-icons/hi";
import Reveal, { SectionHeading } from "../components/Reveal";
import Counter from "../components/Counter";
import { PROFILE, STATS } from "../constants/profile";

const ICONS = {
  "static website": HiOutlineTemplate,
  "react js": HiOutlineCode,
  "react native": HiOutlineDeviceMobile,
  "mern stack": HiOutlineDatabase,
};

const About = ({ abouts }) => (
  <section id="about" className="section container">
    <SectionHeading eyebrow="01 — About" title="Me ==" accent="<Coding />">
      {PROFILE.summary}
    </SectionHeading>

    <div className="stats">
      {STATS.map((s, i) => (
        <Reveal key={s.label} delay={i * 0.08} className="stat card">
          <div className="stat__value gradient-text">
            <Counter to={s.value} suffix={s.suffix} />
          </div>
          <div className="stat__label">{s.label}</div>
        </Reveal>
      ))}
    </div>

    <div className="services">
      {abouts.map((a, i) => {
        const Icon = ICONS[a.title?.trim().toLowerCase()] || HiOutlineCode;
        return (
          <motion.article
            key={a.title}
            className="service card card--glow"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6 }}
          >
            <div className="service__icon"><Icon /></div>
            <h3>{a.title}</h3>
            <p>{a.description}</p>
          </motion.article>
        );
      })}
    </div>
  </section>
);

export default About;
