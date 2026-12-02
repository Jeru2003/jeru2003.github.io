"use client";

import { useEffect } from "react";

const ALL_REVEAL_CLASSES =
  ".reveal, .reveal-left, .reveal-right, .reveal-zoom, .reveal-curtain";

const HERO_EXCLUDE =
  ":not([data-hero-reveal='true'])";

export function useReveal() {
  useEffect(() => {
    // Respeta la preferencia de reducir movimiento del sistema
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document
        .querySelectorAll<HTMLElement>(ALL_REVEAL_CLASSES)
        .forEach((el) => el.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const el = entry.target as HTMLElement;
          const delay = parseInt(el.dataset.delay || "0");

          setTimeout(() => el.classList.add("visible"), delay);
          observer.unobserve(el);
        });
      },
      // threshold más bajo para que las animaciones arranquen un poco antes
      { threshold: 0.08, rootMargin: "0px 0px -48px 0px" }
    );

    // Observa todos los tipos de reveal excepto los del hero (que usan CSS puro)
    const selector = [
      `.reveal${HERO_EXCLUDE}`,
      `.reveal-left${HERO_EXCLUDE}`,
      `.reveal-right${HERO_EXCLUDE}`,
      `.reveal-zoom${HERO_EXCLUDE}`,
      `.reveal-curtain${HERO_EXCLUDE}`,
    ].join(", ");

    document
      .querySelectorAll<HTMLElement>(selector)
      .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}