import Section from "@/components/layout/Section/Section";
import { OpenAssistantButton } from "@/components/sections/ProjectAssistant/ProjectAssistant";
import styles from "./Services.module.scss";

const services = [
  {
    id: "web",
    topic: "website",
    title: "Web-Entwicklung",
    desc: "Eine Website soll dir Arbeit abnehmen: Inhalte selbst pflegen, Anfragen erfassen oder einen Rechner bereitstellen. Ich entwickle die Oberfläche und die Funktionen dahinter, passend zu deinem Betrieb.",
  },
  {
    id: "automation",
    topic: "automation",
    title: "Workflow-Automatisierung",
    desc: "Anfragen übertragen, Dokumente sortieren, Rückmeldungen verschicken: Ich verbinde einzelne Schritte zu einem nachvollziehbaren Ablauf. KI kommt dort dazu, wo sie hilft. Gemeinsam legen wir fest, welche Daten auf deinem Server bleiben und ob externe Dienste beteiligt sind.",
  },
  {
    id: "infra",
    topic: "hosting",
    title: "Infrastruktur & Hosting",
    desc: "Eigene Anwendungen brauchen ein verlässliches Zuhause. Ich richte Server, Zugänge und Backups ein und dokumentiere den Aufbau. Welche Dienste du selbst betreiben möchtest, entscheiden wir nach Aufwand und Nutzen.",
  },
  {
    id: "consulting",
    topic: "orientation",
    title: "Beratung",
    desc: "Du hast einen Ablauf, der dich im Alltag ausbremst? Wir schauen gemeinsam hin: Was wiederholt sich, wo fehlen Informationen und welcher erste Schritt lohnt sich? Daraus entsteht ein konkreter Vorschlag.",
  },
];

export default function Services() {
  return (
    <Section id="services" title="Was ich für deinen Alltag bauen kann">
      <ul className={styles.list}>
        {services.map(({ id, topic, title, desc }) => (
          <li key={id} className={styles.card} data-glow>
            <h3 className={styles.title}>{title}</h3>
            <p className={styles.desc}>{desc}</p>
            <OpenAssistantButton topic={topic} className={styles.talk} label="Im Chat besprechen" />
          </li>
        ))}
      </ul>
    </Section>
  );
}
