"use client";

import styles from "./ScrollToTop.module.scss";

export default function ScrollToTop({ visible }: { visible: boolean }) {
  return (
    <button
      type="button"
      className={styles.btn}
      data-visible={visible}
      onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}
      aria-label="Nach oben scrollen"
    >
      <span aria-hidden="true">↑</span>
    </button>
  );
}
