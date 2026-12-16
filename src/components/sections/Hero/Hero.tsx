import { OpenAssistantButton } from "@/components/sections/ProjectAssistant/ProjectAssistant";
import Container from "@/components/layout/Container/Container";
import styles from "./Hero.module.scss";

const facts = [
  { title: "Websites mit Aufgabe", text: "Vom ersten Eindruck bis zur Anfrage" },
  { title: "Abläufe, die mitdenken", text: "Weniger kopieren, suchen und nachfassen" },
  { title: "Bewusst mit Daten", text: "Eigener Server, wo es sinnvoll ist" },
  { title: "Roman. Direkt.", text: "Eine Idee, ein direkter Ansprechpartner" },
];

export default function Hero() {
  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-heading">
      <Container>
        <div className={styles.grid}>
          <div className={styles.text}>
            <h1 className={styles.headline} id="hero-heading">
              <span className={styles.line}><span>Weniger Handarbeit.</span></span>{" "}
              <span className={`${styles.line} ${styles.accent}`}><span>Mehr Freiraum.</span></span>
            </h1>
            <p className={`lead ${styles.sub}`}>
              Ich bin Roman. Ich baue Websites und automatisiere die Arbeit dahinter,
              damit in kleinen Betrieben weniger auf Zetteln und in Listen landet.
            </p>
            <div className={styles.cta}>
              <a href="#portfolio" className="btn btn--primary">Meine Projekte entdecken</a>
              <OpenAssistantButton />
            </div>
          </div>
          <div className={styles.workbench}>
            <h2 className={styles.benchTitle}>Anfragen automatisch weiterverarbeiten.</h2>
            <p className={styles.benchIntro}>Weniger abtippen und weiterleiten. So könnte dein Ablauf aussehen:</p>
            <ol className={styles.flow} aria-label="Beispiel für einen geplanten automatischen Anfrageablauf">
              <li><span>01</span><strong>Erfassen</strong><small>Die Anfrage kommt über deine Website.</small></li>
              <li><span>02</span><strong>Ablegen</strong><small>Die Angaben landen direkt in deiner Übersicht.</small></li>
              <li><span>03</span><strong>Benachrichtigen</strong><small>Du bekommst Bescheid und kannst loslegen.</small></li>
            </ol>
            <div className={styles.benchAction}>
              <OpenAssistantButton topic="automation" label="Meinen Ablauf automatisieren" className={`btn btn--primary ${styles.benchCta}`} />
              <p>In wenigen Fragen zur Projektidee.</p>
            </div>
          </div>
        </div>
        <ul className={styles.factList} aria-label="Was mir wichtig ist">
          {facts.map(({ title, text }) => <li key={title} className={styles.fact}><strong className={styles.factTitle}>{title}</strong><span className={styles.factText}>{text}</span></li>)}
        </ul>
      </Container>
    </section>
  );
}
