"use client";

import Container from "../Container/Container";
import styles from "./Footer.module.scss";

interface FooterProps {
  onOpenLegal: (type: "impressum" | "datenschutz") => void;
}

export default function Footer({ onOpenLegal }: FooterProps) {
  return (
    <footer className={styles.footer}>
      <Container>
        <p className={`display-s ${styles.statement}`}>
          Komplexe Systeme, einfach gelöst.
        </p>
        <div className={styles.bottom}>
          <p className={styles.copy}>
            © 2026 <span className={styles.brand}><strong>Prima</strong>flow</span>, Freelancer in Norddeutschland
          </p>
          <div className={styles.links}>
            <button
              className={styles.link}
              onClick={() => onOpenLegal("impressum")}
            >
              Impressum
            </button>
            <button
              className={styles.link}
              onClick={() => onOpenLegal("datenschutz")}
            >
              Datenschutz
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
