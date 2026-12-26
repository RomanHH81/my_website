"use client";

import styles from "./Portfolio.module.scss";
import FreizeitPreview from "@/components/ui/FreizeitPreview/FreizeitPreview";
import StackedPreview from "@/components/ui/StackedPreview/StackedPreview";
import handwerkSiteLight from "../../../../public/portfolio/handwerk-kunde-light.jpg";
import handwerkSiteDark from "../../../../public/portfolio/handwerk-kunde-dark.jpg";
import handwerkOfficeLight from "../../../../public/portfolio/handwerk-board-light.jpg";
import handwerkOfficeDark from "../../../../public/portfolio/handwerk-board-dark.jpg";
import mietfuchsSiteLight from "../../../../public/portfolio/mietfuchs-website-light.jpg";
import mietfuchsSiteDark from "../../../../public/portfolio/mietfuchs-website-dark.jpg";
import mietfuchsOfficeLight from "../../../../public/portfolio/mietfuchs-verwaltung-light.jpg";
import mietfuchsOfficeDark from "../../../../public/portfolio/mietfuchs-verwaltung-dark.jpg";
import strandgutSiteLight from "../../../../public/portfolio/strandgut-website-light.jpg";
import strandgutSiteDark from "../../../../public/portfolio/strandgut-website-dark.jpg";
import strandgutOfficeLight from "../../../../public/portfolio/strandgut-verwaltung-light.jpg";
import strandgutOfficeDark from "../../../../public/portfolio/strandgut-verwaltung-dark.jpg";
import immoSiteLight from "../../../../public/portfolio/immobilien-website-light.jpg";
import immoSiteDark from "../../../../public/portfolio/immobilien-website-dark.jpg";
import immoOfficeLight from "../../../../public/portfolio/immobilien-verwaltung-light.jpg";
import immoOfficeDark from "../../../../public/portfolio/immobilien-verwaltung-dark.jpg";
import suedhangSiteLight from "../../../../public/portfolio/suedhang-website-light.jpg";
import suedhangSiteDark from "../../../../public/portfolio/suedhang-website-dark.jpg";
import suedhangOfficeLight from "../../../../public/portfolio/suedhang-verwaltung-light.jpg";
import suedhangOfficeDark from "../../../../public/portfolio/suedhang-verwaltung-dark.jpg";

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
  "02": <FreizeitPreview />,
  "03": <StackedPreview title="Kaje Immobilien" officeLabel="Dashboard" site={{ light: immoSiteLight, dark: immoSiteDark }} office={{ light: immoOfficeLight, dark: immoOfficeDark }} sizes="(max-width: 960px) 90vw, 560px" />,
  "04": <StackedPreview title="Handwerker-Website" officeLabel="Anfragen als Karten" site={{ light: handwerkSiteLight, dark: handwerkSiteDark }} office={{ light: handwerkOfficeLight, dark: handwerkOfficeDark }} sizes="(max-width: 960px) 90vw, 760px" />,
  "05": <StackedPreview title="MietFuchs" officeLabel="Mietartikel" site={{ light: mietfuchsSiteLight, dark: mietfuchsSiteDark }} office={{ light: mietfuchsOfficeLight, dark: mietfuchsOfficeDark }} sizes="(max-width: 960px) 90vw, 560px" />,
  "06": <StackedPreview title="Strandgut" officeLabel="Auslastung der Unterkünfte" site={{ light: strandgutSiteLight, dark: strandgutSiteDark }} office={{ light: strandgutOfficeLight, dark: strandgutOfficeDark }} sizes="(max-width: 960px) 90vw, 560px" />,
  "07": <StackedPreview title="Südhang Solar" officeLabel="Projektboard" site={{ light: suedhangSiteLight, dark: suedhangSiteDark }} office={{ light: suedhangOfficeLight, dark: suedhangOfficeDark }} sizes="(max-width: 960px) 90vw, 560px" />,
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
            <h3 className={styles.leadTitle}>{lead.title}</h3>
            <p className={styles.desc}>{lead.desc}</p>
            <ul className={styles.tech} aria-label="Technik">
              {leadTech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <a
              href={lead.url}
              aria-label={`${lead.title}: Live-Demo öffnen`}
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
              <dl className={styles.rows}>
                {leadRows.map(({ label, text }) => <div key={label} className={styles.row}><dt>{label}</dt><dd>{text}</dd></div>)}
              </dl>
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
        {selected.map(({ id, title, desc, url, stand, tech }) => (
          <article key={id} className={styles.case}>
            <div className={`${styles.thumb} ${styles.stacked}`}>{componentMap[id]}</div>
            <div className={styles.caseBody}>
              <h3>{title}</h3>
              <p className={styles.desc}>{desc}</p>
              <p className={styles.stand}><strong>Stand:</strong> {stand}</p>
              {tech && (
                <ul className={styles.tech} aria-label="Technik">
                  {tech.map((t) => <li key={t}>{t}</li>)}
                </ul>
              )}
              <a href={url} className={styles.open} target="_blank" rel="noopener noreferrer" aria-label={`${title}: Live-Demo öffnen`}>Live-Demo öffnen</a>
            </div>
          </article>
        ))}
      </div>
      <div className={styles.moreProjects}>
        <ul className={styles.grid}>
        {rest.map(({ id, title, desc, url, stand, tech }) => (
          <li key={id} className={styles.card}>
            <div className={id === "03" || id === "06" ? `${styles.thumb} ${styles.stacked}` : styles.thumb}>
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
                aria-label={`${title}: Live-Demo öffnen`}
              >
                Live-Demo öffnen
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
      </div>
    </div>
  );
}
