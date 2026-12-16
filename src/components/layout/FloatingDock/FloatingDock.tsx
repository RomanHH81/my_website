"use client";

import { useEffect, useRef, useState } from "react";
import ScrollToTop from "@/components/ui/ScrollToTop/ScrollToTop";
import styles from "./FloatingDock.module.scss";

export const FLOATING_DOCK_ID = "floating-dock";

/**
 * Anchor for the fixed-looking controls. It sits in the page flow right before the footer and
 * sticks to the bottom of the screen until the footer arrives, so nothing can enter the footer.
 */
export default function FloatingDock() {
  const dockRef = useRef<HTMLDivElement>(null);
  const [atFooter, setAtFooter] = useState(false);

  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) => setAtFooter(entry.isIntersecting));
    observer.observe(footer);

    // Only the open chat window needs to know how much room the footer takes.
    const measure = () => {
      const top = dockRef.current?.getBoundingClientRect().top ?? window.innerHeight;
      dockRef.current?.toggleAttribute("data-scrolled", window.scrollY > 200);
      dockRef.current?.style.setProperty("--dock-lift", `${Math.max(0, window.innerHeight - top)}px`);
    };
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <div id={FLOATING_DOCK_ID} ref={dockRef} className={styles.dock} data-at-footer={atFooter}>
      <ScrollToTop visible={atFooter} />
    </div>
  );
}
