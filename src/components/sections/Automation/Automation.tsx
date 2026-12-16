import Section from "@/components/layout/Section/Section";
import styles from "./Automation.module.scss";
import WorkflowDemo from "./WorkflowDemo";

export default function Automation() {
  return (
    <Section id="automation" title="Was zwischen den Klicks passiert." className={styles.section}>
      <p className={styles.intro}>Zwei Abläufe aus dem Büroalltag zum Ausprobieren. So könnte es in deinem Betrieb laufen.</p>
      <WorkflowDemo />
      <div className={styles.notes}>
        <div>
          <h3>Nicht jeder Ablauf braucht KI.</h3>
          <p>Eine Anfrage sortieren, speichern und weiterleiten geht mit festen Regeln. Bei gescannten Dokumenten hilft Texterkennung, manchmal auch ein KI-Modell. Was unsicher ist, gibt immer ein Mensch frei.</p>
        </div>
        <div>
          <h3>Dein Server. Eine bewusste Entscheidung.</h3>
          <p>n8n auf dem eigenen Server bedeutet nicht automatisch, dass alle Daten dort bleiben. Ein externer KI-Dienst erhält, was an ihn gesendet wird. Ich mache vorher sichtbar, welche Daten wohin gehen.</p>
        </div>
      </div>
    </Section>
  );
}
