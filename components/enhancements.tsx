"use client";

import { useEffect } from "react";
import { animate, hover, inView, stagger, useReducedMotion } from "framer-motion";
import { email } from "./content";
import { bindPortfolio } from "./interactions";

export function Enhancements() {
  const reduced = useReducedMotion();
  useEffect(() => bindPortfolio(email), []);

  useEffect(() => {
    if (reduced || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const entrance = animate(".hero-copy > *", { y: [10, 0], opacity: [0.7, 1] },
      { duration: 0.42, ease: "easeOut", delay: stagger(0.055) });
    const stopObserving = inView("[data-reveal]", element => {
      animate(element, { opacity: [0.65, 1], y: [16, 0] }, { duration: 0.45, ease: "easeOut" });
    }, { amount: 0.08 });
    const stopHover = hover(".project", element => {
      const image = element.querySelector("img")!;
      animate(image, { scale: 1.045 }, { duration: 0.35 });
      return () => { animate(image, { scale: 1 }, { duration: 0.3 }); };
    });
    return () => {
      entrance.complete();
      stopObserving();
      stopHover();
    };
  }, [reduced]);

  return null;
}
