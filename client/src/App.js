import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import Background from "./components/Background";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import TechMarquee from "./sections/TechMarquee";
import About from "./sections/About";
import Work from "./sections/Work";
import Skills from "./sections/Skills";
import Journey from "./sections/Journey";
import Contact from "./sections/Contact";
import usePortfolioData from "./hooks/usePortfolioData";
import { PROFILE } from "./constants/profile";
import "./styles/main.scss";

const Loader = () => (
  <motion.div className="loader" exit={{ opacity: 0, transition: { duration: 0.5 } }}>
    <motion.span
      className="loader__mark"
      animate={{ rotate: [0, 90, 180, 270, 360], borderRadius: ["30%", "50%", "30%", "50%", "30%"] }}
      transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
    />
  </motion.div>
);

const App = () => {
  const { loading, skills, projects, experiences, abouts } = usePortfolioData();

  // Sections render only after Firestore data arrives, so honour deep links (e.g. /#work) then.
  useEffect(() => {
    if (loading || !window.location.hash) return;
    const el = document.getElementById(window.location.hash.slice(1));
    if (el) requestAnimationFrame(() => el.scrollIntoView());
  }, [loading]);

  return (
    <>
      <Background />
      <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>
      {!loading && (
        <>
          <Navbar />
          <main>
            <Hero skills={skills} />
            <TechMarquee skills={skills} />
            <About abouts={abouts} />
            <Work projects={projects} />
            <Skills skills={skills} />
            <Journey experiences={experiences} />
            <Contact />
          </main>
          <footer className="footer container">
            <span>© {new Date().getFullYear()} {PROFILE.name}. Designed & built with React + Firebase.</span>
            <a href="#home">Back to top ↑</a>
          </footer>
        </>
      )}
    </>
  );
};

export default App;
