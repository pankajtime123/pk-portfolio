import React, { useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { HiOutlineBriefcase, HiOutlineAcademicCap, HiChevronDown } from "react-icons/hi";
import { SectionHeading } from "../components/Reveal";

const isEducation = (w) =>
  /b\.?\s?tech|diploma|standard|school|degree|training/i.test(`${w.name} ${w.company}`);

const LONG = 180;

const Entry = ({ year, work, side, index }) => {
  const [open, setOpen] = useState(false);
  const edu = isEducation(work);
  const Icon = edu ? HiOutlineAcademicCap : HiOutlineBriefcase;
  const points = work.points || [];
  const long = points.length ? points.length > 3 : (work.desc || "").length > LONG;
  const title = work.name === work.company ? (edu ? work.name : "Software Engineer") : work.name;

  return (
    <motion.li
      className={`timeline__entry timeline__entry--${side}`}
      initial={{ opacity: 0, x: side === "left" ? -40 : 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className={`timeline__node ${edu ? "is-edu" : "is-work"}`}><Icon /></span>
      <div className="timeline__card card card--glow">
        <span className="timeline__year mono">{year}</span>
        <h3>{title}</h3>
        <p className="timeline__company">{work.company}</p>
        {points.length > 0 && (
          <motion.ul layout className="timeline__points">
            {(open ? points : points.slice(0, 3)).map((pt) => (
              <motion.li key={pt} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                {pt}
              </motion.li>
            ))}
          </motion.ul>
        )}
        {!points.length && work.desc && (
          <>
            <AnimatePresence initial={false}>
              <motion.p
                key={open ? "full" : "short"}
                className="timeline__desc"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                {open || !long ? work.desc : `${work.desc.slice(0, LONG).trim()}…`}
              </motion.p>
            </AnimatePresence>
          </>
        )}
        {long && (
          <button className="timeline__more" onClick={() => setOpen((o) => !o)}>
            {open ? "Show less" : "Read more"}
            <HiChevronDown style={{ transform: open ? "rotate(180deg)" : "none" }} />
          </button>
        )}
      </div>
    </motion.li>
  );
};

const Journey = ({ experiences }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });

  const entries = experiences.flatMap((exp) => exp.works.map((w) => ({ year: exp.year, work: w })));

  return (
    <section id="journey" className="section container">
      <SectionHeading eyebrow="04 — Journey" title="Experience &" accent="education">
        Where I've worked and what I've learned along the way.
      </SectionHeading>

      <div className="timeline" ref={ref}>
        <div className="timeline__line">
          <motion.div className="timeline__line-fill" style={{ scaleY }} />
        </div>
        <ol>
          {entries.map((e, i) => (
            <Entry
              key={`${e.year}-${e.work.name}`}
              year={e.year}
              work={e.work}
              index={i}
              side={i % 2 === 0 ? "left" : "right"}
            />
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Journey;
