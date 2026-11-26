import React from "react";
import { TechLogo } from "../components/SmartImage";

/** Infinite horizontal ticker of technology logos. */
const TechMarquee = ({ skills }) => {
  if (!skills.length) return null;
  const row = [...skills, ...skills];
  return (
    <div className="marquee" aria-label="Technologies">
      <div className="marquee__track">
        {row.map((s, i) => (
          <div className="marquee__item" key={`${s.name}-${i}`} aria-hidden={i >= skills.length}>
            <span className="marquee__logo"><TechLogo skill={s} loading="lazy" /></span>
            <span>{s.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechMarquee;
