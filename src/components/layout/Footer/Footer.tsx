"use client";

import Link from "next/link";
import { Logo } from "@/components/ui/Logo/Logo";
import Container from "../Container/Container";
import styles from "./Footer.module.scss";

interface FooterProps {
  onOpenLegal: (type: "impressum" | "datenschutz") => void;
}

export default function Footer({ onOpenLegal }: FooterProps) {
  return (
    <footer id="site-footer" className={styles.footer}>
      <Container>
        <div className={styles.bottom}>
          <Link href="/" className={styles.logoLink} aria-label="Primaflow – zur Startseite"><Logo /></Link>
          <p className={styles.copy}>
            © {new Date().getFullYear()} Primaflow · Norddeutschland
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
