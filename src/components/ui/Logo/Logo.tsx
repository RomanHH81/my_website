import type { HTMLAttributes } from "react";
import styles from "./Logo.module.scss";

export const Logo = ({ className = "", ...props }: HTMLAttributes<HTMLSpanElement>) => (
  <span className={`${styles.logo} ${className}`} {...props}>
    <svg className={styles.mark} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path fill="currentColor" fillRule="evenodd" d="M4 44V4h23l13 13v11L28 40H16v4H4Zm12-28v12h7l5-5v-2l-5-5h-7Z" clipRule="evenodd" />
      <path className={styles.signal} d="M34 4h9l5 5v9L34 4Z" />
    </svg>
    <span className={styles.word}>prima<span className={styles.flow}>flow</span></span>
  </span>
);
