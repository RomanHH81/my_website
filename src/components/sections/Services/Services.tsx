import Section from "@/components/layout/Section/Section";
import styles from "./Services.module.scss";

const services = [
  {
    id: "web",
    title: "Web-Entwicklung",
    desc: "Eine Website soll dir Arbeit abnehmen: Inhalte selbst pflegen, Anfragen erfassen oder einen Rechner bereitstellen. Ich entwickle die Oberfläche und die Funktionen dahinter, passend zu deinem Betrieb.",
    tags: ["Next.js", "Payload CMS", "Kundenportale", "Interaktive Rechner"],
  },
  {
    id: "automation",
    title: "Workflow-Automatisierung",
    desc: "Anfragen übertragen, Dokumente sortieren, Rückmeldungen verschicken: Ich verbinde einzelne Schritte zu einem nachvollziehbaren Ablauf. KI kommt dort dazu, wo sie hilft. Gemeinsam legen wir fest, welche Daten auf deinem Server bleiben und ob externe Dienste beteiligt sind.",
    tags: ["n8n", "Webhooks", "NocoDB", "CalDAV", "Telegram", "API-Integration", "Home Assistant", "Lokale KI"],
  },
  {
    id: "infra",
    title: "Infrastruktur & Hosting",
    desc: "Eigene Anwendungen brauchen ein verlässliches Zuhause. Ich richte Server, Zugänge und Backups ein und dokumentiere den Aufbau. Welche Dienste du selbst betreiben möchtest, entscheiden wir nach Aufwand und Nutzen.",
    tags: ["Proxmox", "Nextcloud", "Tailscale", "Linux", "Backup"],
  },
  {
    id: "consulting",
    title: "Beratung",
    desc: "Du hast einen Ablauf, der dich im Alltag ausbremst? Wir schauen gemeinsam hin: Was wiederholt sich, wo fehlen Informationen und welcher erste Schritt lohnt sich? Daraus entsteht ein konkreter Vorschlag.",
    tags: ["Prozessanalyse", "Automatisierungspotenzial", "Budgetplanung", "Klare Empfehlung"],
  },
];

export default function Services() {
  return (
    <Section id="services" title="Was ich für deinen Alltag bauen kann">
      <ul className={styles.list}>
        {services.map(({ id, title, desc, tags }) => (
          <li key={id} className={styles.card}>
            <h3 className={styles.title}>{title}</h3>
            <div className={styles.body}>
              <p className={styles.desc}>{desc}</p>
              <ul className={styles.tags}>
                {tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
