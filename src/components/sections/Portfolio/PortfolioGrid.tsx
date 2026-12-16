"use client";

import styles from "./Portfolio.module.scss";
import MietfuchsPreview from "@/components/ui/MietfuchsPreview/MietfuchsPreview";
import ThemedProjectPreview from "@/components/ui/ThemedProjectPreview/ThemedProjectPreview";
import strandgutDark from "../../../../public/portfolio/strandgut-dark.jpg";
import strandgutLight from "../../../../public/portfolio/strandgut-light.jpg";
import PVPreview from "@/components/ui/PVPreview/PVPreview";
import FreizeitPreview from "@/components/ui/FreizeitPreview/FreizeitPreview";
import ImmobilienPreview from "@/components/ui/ImmobilienPreview/ImmobilienPreview";
import suedhangDark from "../../../../public/portfolio/suedhang-dark.jpg";
import suedhangLight from "../../../../public/portfolio/suedhang-light.jpg";
import HandwerkPreview from "@/components/ui/HandwerkPreview/HandwerkPreview";

type Project = {
  id: string;
  title: string;
  desc: string;
  url: string;
  stand?: string;
  tech?: string[];
  isPlaceholder?: boolean;
};

const componentMap: Record<string, React.ReactNode> = {
  "01": <PVPreview />,
  "02": <FreizeitPreview />,
  "03": <ImmobilienPreview />,
  "04": <HandwerkPreview />,
  "05": <MietfuchsPreview />,
  "06": <ThemedProjectPreview title="Strandgut" domain="strandgut.primaflow.de" light={strandgutLight} dark={strandgutDark} />,
  "07": <ThemedProjectPreview title="Südhang Solar" domain="suedhang.primaflow.de/showcase" light={suedhangLight} dark={suedhangDark} />,
};

const leadRows = [
  {
    label: "Ausgangslage",
    text: "Im Handwerksalltag laufen Anfragen, Angebote, Termine und Material oft über Telefon, Zettel und mehrere Programme.",
  },
  {
    label: "Lösung",
    text: "Website, Backoffice mit Rollen und Kundenportal arbeiten mit denselben Daten, von der Anfrage über Angebot und Auftrag bis zur Rechnung.",
  },
  {
    label: "Stand",
    text: "Als Live-Demo mit Beispieldaten online. Die Monteur-App ist in Entwicklung.",
  },
];

const leadTech = ["Next.js", "TypeScript", "Payload CMS", "PostgreSQL", "SCSS", "React Native / Expo"];

const leadFeatures: { title: string; items: string[] }[] = [
  {
    title: "Website für Besucher",
    items: [
      "Referenzen mit Detailansicht, Leistungen, Team und Kundenstimmen",
      "KI-Ersteinschätzung per Foto, als PDF speicherbar",
      "Anfrageformular mit oder ohne Fotos",
      "Deutsch und Englisch, Hell- und Dunkelmodus",
    ],
  },
  {
    title: "Backoffice",
    items: [
      "Vier Rollen: Inhaber, Büro, Projektleiter, Monteur",
      "Anfragen-Board mit Status, Notizen, Fotos und Angebotspositionen",
      "Aufträge mit Terminen, Materialplanung aus dem Lagerbestand und Abnahme per Unterschrift",
      "Kanban- und Kalenderansicht, Tablet-Ansicht für Monteure",
      "Website-Inhalte selbst pflegen",
    ],
  },
  {
    title: "Lagerverwaltung",
    items: [
      "Lagerjournal mit allen Bewegungen",
      "Bestand korrigieren und Inventur mit Soll und Ist",
      "Lagerorte: Hauptlager, Fahrzeuge und Baustellen, mit Umbuchung",
      "Reservierung für geplante Aufträge",
      "Verbrauch und Schwund per Tablet melden",
      "Lieferanten, Bestellungen und Bestellvorschlag",
      "Auswertung: Bestandswert, Verbrauch, Ladenhüter",
    ],
  },
  {
    title: "Monteur-App (in Entwicklung)",
    items: [
      "Für iOS und Android, gebaut für die Baustelle",
      "Heutige Aufträge mit Adresse und Zeitfenster",
      "Arbeitszeit starten und beenden, Fotos und Notizen erfassen",
      "Materialverbrauch melden, Rückfragen ans Büro senden",
      "Abnahme mit Unterschrift, auch offline nutzbar",
    ],
  },
  {
    title: "Kundenportal",
    items: [
      "Zugang per Link, ohne Passwort",
      "Angebote prüfen und annehmen",
      "Angebote und Rechnungen als PDF, mit Status",
      "Termine und Wartungsverträge im Blick",
    ],
  },
  {
    title: "Bewertungen",
    items: [
      "QR-Code und Link für Flyer und Visitenkarte",
      "Neue Bewertungen erscheinen erst nach Freigabe",
      "Weiterleitung zur Google-Bewertung",
    ],
  },
];

export default function PortfolioGrid({ projects }: { projects: Project[] }) {
  const real = projects.filter((p) => !p.isPlaceholder);
  const placeholder = projects.find((p) => p.isPlaceholder);
  // The website for a trade business is the case closest to the target customers.
  const lead = real.find((p) => p.id === "04");
  const selected = ["05", "07"].flatMap((id) => real.filter((p) => p.id === id));
  const rest = real.filter((p) => p !== lead && !selected.includes(p));

  return (
    <div className={styles.wrap}>
      {lead && (
        <article className={styles.lead}>
          <div className={styles.leadText}>
            <div className={styles.metaRow}>
              <p className={styles.kicker}>01 / Handwerk, vom Erstkontakt bis zum Auftrag</p>
              <span className={styles.live}>handwerk.primaflow.de, Live-Demo</span>
            </div>
            <h3 className={styles.leadTitle}>{lead.title}</h3>
            <p className={styles.desc}>{lead.desc}</p>
            <dl className={styles.rows}>
              {leadRows.map(({ label, text }) => (
                <div key={label} className={styles.row}>
                  <dt>{label}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
            <ul className={styles.tech} aria-label="Technik">
              {leadTech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <a
              href={lead.url}
              className="btn btn--primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Live-Demo öffnen
            </a>
          </div>
          <div className={styles.leadPreview}>{componentMap[lead.id]}</div>
          {lead.id === "04" && (
            <details className={styles.featureDetails}>
              <summary>Was in der Handwerker-Demo steckt</summary>
              <div className={styles.features}>
              {leadFeatures.map(({ title, items }) => (
                <div key={title} className={styles.featureGroup}>
                  <h4 className={styles.featureTitle}>{title}</h4>
                  <ul>
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
              </div>
            </details>
          )}
        </article>
      )}

      <div className={styles.selected}>
        {selected.map(({ id, title, desc, url, stand }, index) => (
          <article key={id} className={styles.case}>
            <div className={styles.thumb} aria-hidden="true">{componentMap[id]}</div>
            <div className={styles.caseBody}>
              <p className={styles.kicker}>{`0${index + 2}`} / {id === "05" ? "Verleih organisieren" : "Beratung vorbereiten"}</p>
              <h3>{title}</h3>
              <p className={styles.desc}>{desc}</p>
              <dl className={styles.rows}>
                <div className={styles.row}><dt>Ausgangslage</dt><dd>{id === "05" ? "Mietanfragen und belegte Zeiträume müssen zusammenpassen." : "Interessenten möchten ihre PV-Idee einschätzen, bevor sie eine Anfrage stellen."}</dd></div>
                <div className={styles.row}><dt>Ablauf</dt><dd>{id === "05" ? "Verfügbarkeit ansehen, Mietanfrage stellen, im CMS bestätigen. Der Zeitraum wird anschließend belegt." : "Anlage konfigurieren, Ertragsdaten berechnen und den PDF-Bericht als Grundlage für eine Anfrage nutzen."}</dd></div>
                <div className={styles.row}><dt>Nutzen</dt><dd>{id === "05" ? "Anfragen und Belegung an einem Ort bearbeiten." : "Eine Anfrage beginnt mit konkreten Angaben zur geplanten Anlage."}</dd></div>
              </dl>
              <p className={styles.stand}>{stand}</p>
              <a href={url} className={styles.open} target="_blank" rel="noopener noreferrer" aria-label={`${title}: Live-Demo öffnen`}>Live-Demo öffnen</a>
            </div>
          </article>
        ))}
      </div>
      <details className={styles.moreProjects}>
        <summary>Weitere Projekte aus meiner Werkstatt ({rest.length})</summary>
        <ul className={styles.grid}>
        {rest.map(({ id, title, desc, url, stand, tech }) => (
          <li key={id} className={styles.card}>
            <div className={styles.thumb} aria-hidden="true">
              {componentMap[id]}
            </div>
            <div className={styles.cardBody}>
              <h3 className={styles.title}>{title}</h3>
              <p className={styles.desc}>{desc}</p>
              {stand && (
                <p className={styles.stand}>
                  <strong>Stand:</strong> {stand}
                </p>
              )}
              {tech && (
                <ul className={styles.tech} aria-label="Technik">
                  {tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              )}
              <a
                href={url}
                className={styles.open}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${title}: Vollversion öffnen`}
              >
                Vollversion öffnen
              </a>
            </div>
          </li>
        ))}
        {placeholder && (
          <li className={`${styles.card} ${styles.placeholder}`}>
            <div className={styles.cardBody}>
              <h3 className={styles.title}>{placeholder.title}</h3>
              <p className={styles.desc}>{placeholder.desc}</p>
              <a href="#contact" className={styles.open}>
                Kontakt aufnehmen
              </a>
            </div>
          </li>
        )}
        </ul>
      </details>
    </div>
  );
}
