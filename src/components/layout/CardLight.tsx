"use client";

import { useEffect } from "react";

const RADIUS = 280;

/** Exactly one nearby card receives the light, even when the pointer is in a gap. */
export default function CardLight() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let frame = 0;
    let x = -9999;
    let y = -9999;

    const paint = () => {
      frame = 0;
      const cards = Array.from(document.querySelectorAll<HTMLElement>("[data-glow]"));
      const boxes = cards.map((card) => card.getBoundingClientRect());
      let closest = -1;
      let closestDistance = RADIUS;
      boxes.forEach((box, index) => {
        const dx = Math.max(box.left - x, 0, x - box.right);
        const dy = Math.max(box.top - y, 0, y - box.bottom);
        const distance = Math.hypot(dx, dy);
        if (distance < closestDistance) {
          closest = index;
          closestDistance = distance;
        }
      });
      cards.forEach((card, index) => {
        const lit = index === closest;
        card.toggleAttribute("data-lit", lit);
        if (lit) {
          card.style.setProperty("--light-x", `${x - boxes[index].left}px`);
          card.style.setProperty("--light-y", `${y - boxes[index].top}px`);
        }
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
    const move = (event: PointerEvent) => { x = event.clientX; y = event.clientY; schedule(); };
    const leave = () => { x = -9999; y = -9999; schedule(); };

    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", schedule);
    };
  }, []);
  return null;
}
