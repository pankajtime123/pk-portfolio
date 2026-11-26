import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiArrowDown, HiArrowRight } from "react-icons/hi";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { PROFILE } from "../constants/profile";
import { TechLogo } from "../components/SmartImage";

const ease = [0.22, 1, 0.36, 1];

const RotatingRole = () => {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % PROFILE.roles.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="hero__role">
      <AnimatePresence mode="wait">
        <motion.span
          key={PROFILE.roles[i]}
          className="gradient-text"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.5, ease }}
        >
          {PROFILE.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

/** Two counter-rotating rings of technology logos around a glowing code core. */
const TechOrbit = ({ skills }) => {
  const inner = skills.slice(0, 6);
  const outer = skills.slice(6, 16);
  const ring = (items, radius, cls) =>
    items.map((s, idx) => {
      const angle = (360 / items.length) * idx;
      return (
        <div
          key={s.name}
          className={`orbit__item ${cls}`}
          style={{ transform: `rotate(${angle}deg) translate(${radius}) rotate(-${angle}deg)` }}
        >
          <div className="orbit__chip" title={s.name}>
            <TechLogo skill={s} loading="lazy" />
          </div>
        </div>
      );
    });

  return (
    <motion.div
      className="orbit"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, delay: 0.3, ease }}
    >
      <div className="orbit__ring orbit__ring--outer">{ring(outer, "var(--r-outer)", "is-outer")}</div>
      <div className="orbit__ring orbit__ring--inner">{ring(inner, "var(--r-inner)", "is-inner")}</div>
      <div className="orbit__core">
        <div className="orbit__core-glow" />
        <span className="orbit__badge mono gradient-text">&lt;/&gt;</span>
        <pre className="orbit__code mono">
          <span className="c-k">const</span> <span className="c-v">dev</span> = {"{"}
          {"\n  "}<span className="c-p">stack</span>: <span className="c-s">"RN + Next"</span>,
          {"\n  "}<span className="c-p">ships</span>: <span className="c-n">true</span>,
          {"\n"}{"}"};
        </pre>
      </div>
    </motion.div>
  );
};

const Hero = ({ skills }) => {
  const years = Math.max(
    1,
    Math.floor((Date.now() - PROFILE.careerStart.getTime()) / (365.25 * 24 * 3600 * 1000))
  );

  return (
    <section id="home" className="hero container">
      <div className="hero__content">
        <motion.div
          className="pill"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          <span className="pill__dot" /> Available for new opportunities
        </motion.div>

        <motion.h1
          className="hero__title"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease }}
        >
          Hi, I'm {PROFILE.name.split(" ")[0]}.
          <br />
          I build apps people <span className="gradient-text">love to use.</span>
        </motion.h1>

        <motion.div
          className="hero__subtitle"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease }}
        >
          <div className="hero__role-line">
            <span className="mono hero__prompt">&gt;</span> <RotatingRole />
          </div>
          <p>
            {years}+ years crafting fast, animated mobile & web experiences with React Native,
            Next.js and Firebase — apps with 15M+ downloads.
          </p>
        </motion.div>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease }}
        >
          <a href="#work" className="btn btn--primary">
            View my work <HiArrowRight />
          </a>
          <a href="#contact" className="btn btn--ghost">Get in touch</a>
          <div className="hero__socials">
            <a href={PROFILE.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
            <a href={PROFILE.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a>
            <a href={PROFILE.socials.twitter} target="_blank" rel="noreferrer" aria-label="X"><FaXTwitter /></a>
          </div>
        </motion.div>
      </div>

      <div className="hero__visual">{skills.length > 0 && <TechOrbit skills={skills} />}</div>

      <motion.a
        href="#about"
        className="hero__scroll"
        aria-label="Scroll down"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <HiArrowDown />
      </motion.a>
    </section>
  );
};

export default Hero;
