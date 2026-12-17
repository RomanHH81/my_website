"use client";

import { type CSSProperties } from "react";
import styles from "./ContactChannels.module.scss";

const EMAIL = "info@primaflow.de";
const configuredPhone = (process.env.NEXT_PUBLIC_PHONE_NUMBER ?? "").trim();
const configuredWhatsApp = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
const phone = (configuredPhone || "+49 0000 000000").replace(/[^\d+]/g, "");
const whatsAppHref = configuredWhatsApp
  ? `https://wa.me/${configuredWhatsApp}`
  : `https://wa.me/?text=${encodeURIComponent("Hallo Roman, ich habe eine Frage zu Primaflow.")}`;

// Die Grundanordnung bleibt auch dann erhalten, wenn der Browser noch ein altes Stylesheet cached.
const listStyle: CSSProperties = {
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  gap: "24px",
  margin: 0,
  padding: 0,
  listStyle: "none",
};
const iconStyle: CSSProperties = {
  display: "grid",
  placeItems: "center",
  width: "64px",
  height: "64px",
  padding: 0,
  border: 0,
  background: "transparent",
  color: "var(--color-accent)",
  cursor: "pointer",
  textDecoration: "none",
};

function PhoneIcon() {
  return <svg className={styles.phoneSymbol} viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6.7 3.5h2.5l1.2 4.1-1.6 1.6a15.4 15.4 0 0 0 6 6l1.6-1.6 4.1 1.2v2.5a2 2 0 0 1-2.2 2A16.9 16.9 0 0 1 4.7 5.7a2 2 0 0 1 2-2.2Z" /></svg>;
}

function EmailIcon() {
  return <svg className={styles.emailSymbol} viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path className={styles.envelopeFlap} d="m4 7 8 6 8-6" /></svg>;
}

function WhatsAppIcon() {
  return <svg className={styles.whatsappSymbol} viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.2 11.6a8.2 8.2 0 0 1-12 7.2L4 20l1.3-4a8.2 8.2 0 1 1 14.9-4.4Z" /><path d="M9 8.5c.3-.3.8-.2 1 .2l.7 1.5-.7 1a7 7 0 0 0 2.8 2.8l1-.7 1.5.7c.4.2.5.7.2 1-.7.8-1.5 1-2.6.7a9.3 9.3 0 0 1-4.6-4.6c-.3-1.1-.1-1.9.7-2.6Z" /></svg>;
}

export default function ContactChannels() {
  return (
    <div className={styles.channels}>
      <ul className={styles.list} style={listStyle} aria-label="Direkt erreichen">
        <li>
          <a href={`tel:${phone}`} className={`${styles.icon} ${styles.phone}`} style={iconStyle} aria-label={configuredPhone ? `Telefon: ${configuredPhone}` : "Telefon öffnen (Testnummer)"} title={configuredPhone ? `Anrufen: ${configuredPhone}` : "Telefon öffnen – Testnummer"}><PhoneIcon /></a>
        </li>
        <li><a href={`mailto:${EMAIL}`} className={`${styles.icon} ${styles.email}`} style={iconStyle} aria-label={`E-Mail an ${EMAIL} schreiben`} title="E-Mail schreiben"><EmailIcon /></a></li>
        <li>
          <a href={whatsAppHref} className={`${styles.icon} ${styles.whatsapp}`} style={iconStyle} aria-label={configuredWhatsApp ? "WhatsApp-Nachricht schreiben" : "WhatsApp öffnen"} title={configuredWhatsApp ? "WhatsApp-Nachricht schreiben" : "WhatsApp öffnen – Kontaktwahl bis eine Nummer hinterlegt ist"} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /></a>
        </li>
      </ul>
    </div>
  );
}
