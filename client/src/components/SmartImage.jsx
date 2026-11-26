import React, { useState } from "react";
import { techLogo } from "../constants/media";

/**
 * Tries each URL in `sources` in order, moving on when one fails to load.
 * Renders `fallback` once every source has failed (or none were given).
 */
const SmartImage = ({ sources, fallback = null, alt = "", ...rest }) => {
  const list = sources.filter(Boolean);
  const [index, setIndex] = useState(0);
  if (index >= list.length) return fallback;
  return (
    <img
      {...rest}
      key={list[index]}
      src={list[index]}
      alt={alt}
      onError={() => setIndex((i) => i + 1)}
    />
  );
};

export default SmartImage;

const initials = (name = "") =>
  name.replace(/[^A-Za-z0-9+ ]/g, " ").trim().split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();

/** A technology logo: curated CDN icon → Firestore image → monogram. */
export const TechLogo = ({ skill, ...rest }) => (
  <SmartImage
    {...rest}
    alt={skill.name}
    sources={[techLogo(skill.name), skill.image]}
    fallback={<span className="monogram">{initials(skill.name)}</span>}
  />
);
