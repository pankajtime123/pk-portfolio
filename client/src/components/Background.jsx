import React, { useEffect, useRef } from "react";

/** Fixed aurora blobs, a fading grid, and a soft glow that follows the cursor. */
const Background = () => {
  const glow = useRef(null);

  useEffect(() => {
    let frame;
    const move = (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (glow.current) {
          glow.current.style.transform = `translate(${e.clientX - 300}px, ${e.clientY - 300}px)`;
        }
      });
    };
    window.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="bg" aria-hidden="true">
      <div className="bg__grid" />
      <div className="bg__blob bg__blob--1" />
      <div className="bg__blob bg__blob--2" />
      <div className="bg__blob bg__blob--3" />
      <div className="bg__cursor" ref={glow} />
      <div className="bg__noise" />
    </div>
  );
};

export default Background;
