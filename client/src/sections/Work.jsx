import React, { useMemo, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { SectionHeading } from "../components/Reveal";
import SmartImage from "../components/SmartImage";
import { projectCover } from "../constants/media";

const FILTER_ORDER = ["React Native", "React Js", "MERN Stack", "Web App", "HTML & CSS"];

const linkLabel = (url = "") =>
  url.includes("play.google.com") ? "Play Store" : url.includes("apps.apple.com") ? "App Store" : "Live site";

/** Designed cover used when a project has no reachable screenshot. */
const ProjectCover = ({ project }) => {
  const [name, sub] = project.title.split("|").map((s) => s.trim());
  const hue = [...project.title].reduce((h, c) => h + c.charCodeAt(0), 0) % 360;
  return (
    <div className="project__cover" style={{ "--hue": hue }}>
      <div className="project__cover-window">
        <span /><span /><span />
      </div>
      <div className="project__cover-title">{name}</div>
      {sub && <div className="project__cover-sub">{sub}</div>}
      <div className="project__cover-chip mono">{project.tags[0]}</div>
    </div>
  );
};

const ProjectCard = ({ project, index }) => {
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(y, [0, 1], [7, -7]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [0, 1], [-7, 7]), { stiffness: 200, damping: 20 });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width);
    y.set((e.clientY - r.top) / r.height);
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  const onLeave = () => {
    x.set(0.5);
    y.set(0.5);
  };


  return (
    <motion.article
      layout
      className="project card"
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div className="project__spotlight" />
      <a
        className="project__media"
        href={project.projectLink}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${project.title}`}
      >
        <SmartImage
          alt={project.title}
          loading="lazy"
          sources={[projectCover(project.title), project.image]}
          fallback={<ProjectCover project={project} />}
        />
        <span className="project__index mono">{String(index + 1).padStart(2, "0")}</span>
      </a>

      <div className="project__body">
        <div className="project__tags">
          {project.tags.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
        <h3>{project.title.split("|")[0].trim()}</h3>
        {project.title.includes("|") && (
          <span className="project__subtitle">{project.title.split("|")[1].trim()}</span>
        )}
        <p>{project.description}</p>
        {project.stack && (
          <div className="project__stack mono">{project.stack.join("  ·  ")}</div>
        )}

        <div className="project__links">
          {project.projectLink && (
            <a href={project.projectLink} target="_blank" rel="noreferrer" className="btn btn--small btn--primary">
              {linkLabel(project.projectLink)} <FiArrowUpRight />
            </a>
          )}
          {project.codeLink && (
            <a href={project.codeLink} target="_blank" rel="noreferrer" className="btn btn--small btn--ghost">
              <FiGithub /> Code
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
};

const Work = ({ projects }) => {
  const [filter, setFilter] = useState("All");

  const filters = useMemo(() => {
    const present = new Set(projects.flatMap((p) => p.tags));
    const ordered = FILTER_ORDER.filter((f) => present.has(f));
    const rest = [...present].filter((f) => !FILTER_ORDER.includes(f));
    return ["All", ...ordered, ...rest];
  }, [projects]);

  const visible = filter === "All" ? projects : projects.filter((p) => p.tags.includes(filter));

  return (
    <section id="work" className="section container">
      <SectionHeading eyebrow="02 — Work" title="Selected" accent="projects">
        A few things I've designed, built and shipped — from a live-calling mobile app on the Play
        Store to full-stack web platforms.
      </SectionHeading>

      <div className="filters" role="tablist">
        {filters.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={filter === f}
            className={`filters__item ${filter === f ? "is-active" : ""}`}
            onClick={() => setFilter(f)}
          >
            {filter === f && (
              <motion.span layoutId="filter-pill" className="filters__pill" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
            )}
            <span className="filters__label">{f}</span>
          </button>
        ))}
      </div>

      <motion.div layout className="projects">
        <AnimatePresence mode="popLayout">
          {visible.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default Work;
