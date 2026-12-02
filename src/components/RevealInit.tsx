"use client";

import { useEffect } from "react";

/**
 * Blur-in on scroll for every element with `data-reveal`.
 * Elements entering the screen together appear one after another.
 * Also picks up elements added later (route changes, project filters).
 */
export function RevealInit() {
  useEffect(() => {
    const pending = () => document.querySelectorAll<HTMLElement>("[data-reveal]:not(.in)");

    if (!("IntersectionObserver" in window)) {
      pending().forEach((el) => el.classList.add("in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top ||
              a.boundingClientRect.left - b.boundingClientRect.left,
          )
          .forEach((e, i) => {
            const el = e.target as HTMLElement;
            // Stagger, but never make anything wait more than ~0.6s
            el.style.setProperty("--d", `${Math.min(i, 5) * 120}ms`);
            el.classList.add("in");
            io.unobserve(el);
          });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );

    const observeAll = () => pending().forEach((el) => io.observe(el));
    observeAll();

    const mo = new MutationObserver(observeAll);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
