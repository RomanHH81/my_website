import styles from "./ContactChannels.module.scss";

const EMAIL = "info@primaflow.de";

// The business number comes from NEXT_PUBLIC_WHATSAPP_NUMBER (digits with country code, e.g. 4917012345678).
// Without it the WhatsApp row stays hidden in production; `next dev` shows a dummy number so the design can be reviewed.
const whatsapp = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ??
  (process.env.NODE_ENV === "development" ? "491700000000" : "")
).replace(/\D/g, "");

export default function ContactChannels() {
  return (
    <ul className={styles.list} aria-label="Direkt erreichen">
      <li>
        <a href={`mailto:${EMAIL}`} className={styles.row}>
          <span className={styles.channel}>E-Mail</span>
          <span className={styles.value}>{EMAIL}</span>
        </a>
      </li>
      {whatsapp && (
        <li>
          <a
            href={`https://wa.me/${whatsapp}`}
            className={styles.row}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className={styles.channel}>WhatsApp</span>
            <span className={styles.value}>Nachricht schreiben</span>
          </a>
        </li>
      )}
    </ul>
  );
}
