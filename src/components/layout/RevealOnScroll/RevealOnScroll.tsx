"use client";

import { useEffect } from "react";

const TARGETS =
  "main section h2, main section article";

export default function RevealOnScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const els = Array.from(document.querySelectorAll<HTMLElement>(TARGETS)).filter(
      (el) => !el.parentElement?.closest("li, article"),
    );

    els.forEach((el) => {
      const index = Array.from(el.parentElement?.children ?? []).indexOf(el);
      el.style.setProperty("--reveal-i", String(Math.min(index, 5)));
      el.setAttribute("data-reveal", "");
    });
    document.documentElement.classList.add("js-reveal");

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.setAttribute("data-reveal", "in");
          io.unobserve(el);
          const delay = 600 + Number(el.style.getPropertyValue("--reveal-i")) * 80 + 100;
          window.setTimeout(() => el.removeAttribute("data-reveal"), delay);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      document.documentElement.classList.remove("js-reveal");
      els.forEach((el) => el.removeAttribute("data-reveal"));
    };
  }, []);

  return null;
}
