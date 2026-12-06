"use client";

import { useEffect } from "react";

/**
 * Mirrors the source storefront's scroll reveal: elements marked with
 * `data-reveal` fade up once they enter the viewport.
 */
export function useReveal(dependency?: unknown) {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    elements.forEach((element) => {
      if (!element.classList.contains("is-revealed")) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [dependency]);
}
