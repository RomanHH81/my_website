import Container from "@/components/layout/Container/Container";
import styles from "./Hero.module.scss";

const facts = [
  { title: "Websites mit Aufgabe", text: "Vom ersten Eindruck bis zur Anfrage" },
  { title: "Abläufe, die mitdenken", text: "Weniger kopieren, suchen und nachfassen" },
  { title: "Bewusst mit Daten", text: "Eigener Server, wo es sinnvoll ist" },
  { title: "Roman. Direkt.", text: "Aus Escheburg bei Hamburg" },
];

export default function Hero() {
  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-heading">
      <Container>
        <div className={styles.grid}>
          <div className={styles.text}>
            <p className={styles.eyebrow}>Roman / Websites & Automatisierung / Norddeutschland</p>
            <h1 className={styles.headline} id="hero-heading">
              Weniger Handarbeit.<br /><span className={styles.accent}>Mehr Freiraum.</span>
            </h1>
            <p className={`lead ${styles.sub}`}>
              Ich baue Websites und verbinde die Arbeit dahinter. Damit kleine
              Betriebe weniger Zeit mit Zetteln, Listen und wiederkehrenden Aufgaben verbringen.
            </p>
            <div className={styles.cta}>
              <a href="#portfolio" className="btn btn--primary">Meine Projekte entdecken ↗</a>
              <a href="#assistant" className="btn">Projekt-Assistent starten</a>
            </div>
          </div>
          <div className={styles.workbench}>
            <div className={styles.benchHeader}><span>Aus meiner digitalen Werkstatt</span><span aria-hidden="true">↗</span></div>
            <p className={styles.benchTitle}>Die Website ist<br />erst der Anfang.</p>
            <ol className={styles.flow} aria-label="Beispiel für einen geplanten Anfrageablauf">
              <li><span>01</span><strong>Eine Anfrage kommt rein.</strong><small>Über deine Website</small></li>
              <li><span>02</span><strong>Alles findet seinen Platz.</strong><small>Geordnet statt im Postfach verteilt</small></li>
              <li><span>03</span><strong>Du hast den Überblick.</strong><small>Und kümmerst dich um den nächsten Schritt</small></li>
            </ol>
            <a href="#automation" className={styles.benchLink}>So könnte das zusammenarbeiten <span aria-hidden="true">→</span></a>
          </div>
        </div>
        <ul className={styles.factList} aria-label="Was mir wichtig ist">
          {facts.map(({ title, text }) => <li key={title} className={styles.fact}><strong className={styles.factTitle}>{title}</strong><span className={styles.factText}>{text}</span></li>)}
        </ul>
      </Container>
    </section>
  );
}
