import Section from "@/components/layout/Section/Section";
import styles from "./Automation.module.scss";

const concepts = [
  {
    number: "01", title: "Eine Anfrage. Kein Zettelchaos.",
    intro: "Ein Interessent schreibt über die Website. Die Angaben werden geordnet abgelegt, du wirst informiert und der Absender bekommt eine Eingangsbestätigung.",
    steps: ["Formular empfangen", "Angaben vereinheitlichen", "In Datenbank speichern", "Benachrichtigung & Bestätigung"],
    input: "Neue Anfrage · Website für einen Handwerksbetrieb", output: "Anfrage erfasst · interne Nachricht · Eingangsbestätigung",
    value: "Du musst die Angaben nicht erst aus einer E-Mail in eine Liste übertragen.",
    status: "Workflow-Entwurf vorhanden. Noch nicht auf dem VPS eingerichtet.",
    details: "Dafür ist keine KI nötig. Der Entwurf verbindet ein Formular per n8n mit PostgreSQL und E-Mail. Vor dem Einsatz werden Zustellung, Fehlerfälle und der Umgang mit den Kontaktdaten geprüft.",
  },
  {
    number: "02", title: "Vom PDF zu brauchbaren Angaben.",
    intro: "Ein Lieferschein kommt als PDF an. Statt jede Position abzutippen, werden die Angaben ausgelesen und als Entwurf zur Kontrolle bereitgestellt.",
    steps: ["PDF hochladen", "Text auslesen / OCR", "Felder erkennen & prüfen", "Entwurf kontrollieren & freigeben"],
    input: "Beispiel-Lieferschein · Lieferant, Datum, Positionen", output: "Strukturierter Entwurf · unklare Angaben zur Prüfung markiert",
    value: "Du kontrollierst die erkannten Angaben, statt mit einer leeren Tabelle anzufangen.",
    status: "Geplanter Prototyp. Noch keine Verarbeitung oder Video-Demo verfügbar.",
    details: "Geplant sind Texterkennung und bei Bedarf ein selbst betriebenes KI-Modell. Ob das auf dem VPS sinnvoll läuft, wird erst geprüft. Eine Freigabe durch einen Menschen bleibt Teil des Ablaufs.",
  },
];

export default function Automation() {
  return (
    <Section id="automation" title="Was zwischen den Klicks passiert." className={styles.section}>
      <p className={styles.intro}>Zwei Abläufe, die ich als Nächstes vorführen möchte. Hier siehst du die Konzepte, noch keine laufenden Automationen. Die Videos folgen, sobald die Prototypen funktionieren.</p>
      <div className={styles.concepts}>
        {concepts.map((concept) => (
          <article key={concept.number} className={styles.concept}>
            <div className={styles.heading}><span className={styles.number}>{concept.number}</span><p>Demo in Vorbereitung</p></div>
            <h3>{concept.title}</h3>
            <p className={styles.description}>{concept.intro}</p>
            <div className={styles.example}>
              <p className={styles.label}>Beispiel-Eingang</p><p>{concept.input}</p>
              <ol className={styles.steps}>{concept.steps.map((step) => <li key={step}>{step}</li>)}</ol>
              <p className={styles.label}>Geplantes Ergebnis</p><p>{concept.output}</p>
            </div>
            <p className={styles.value}>{concept.value}</p>
            <details className={styles.details}><summary>Technik & Datenwege</summary><p>{concept.details}</p></details>
            <p className={styles.status}>{concept.status}</p>
          </article>
        ))}
      </div>
      <aside className={styles.dataNote}>
        <h3>Dein Server. Eine bewusste Entscheidung.</h3>
        <p>n8n auf dem eigenen Server bedeutet nicht automatisch, dass alle Daten dort bleiben. Ein externer KI-Dienst erhält die Inhalte, die an ihn gesendet werden. Ich möchte für jeden Ablauf sichtbar machen, welche Dienste beteiligt sind und welche Daten wohin gehen.</p>
        <a href="#contact">Welcher Ablauf kostet dich gerade Zeit? <span aria-hidden="true">↗</span></a>
      </aside>
    </Section>
  );
}
