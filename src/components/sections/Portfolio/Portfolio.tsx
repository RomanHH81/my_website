import { isProjectOnline } from "@/lib/projectAvailability";
import Section from "@/components/layout/Section/Section";
import styles from "./Portfolio.module.scss";
import PortfolioGrid from "./PortfolioGrid";

type Project = {
  id: string;
  title: string;
  desc: string;
  url: string;
  stand?: string;
  tech?: string[];
  isPlaceholder?: boolean;
};

const allProjects: Project[] = [
  {
    id: "01",
    title: "PV Rechner",
    desc: "Rechner für Photovoltaik-Anlagen: Anlage, Verbrauch, Speicher, Wärmepumpe und Investition einstellen und Erzeugung, Cashflow und Amortisation als Diagramme sehen.",
    url: "https://pv-rechner.primaflow.de/dashboard",
    stand: "Live-Demo. Das Rechenmodell arbeitet mit Beispielannahmen und ersetzt keine Anlagenplanung.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Radix UI", "Recharts", "Zustand", "Docker"],
  },
  {
    id: "02",
    title: "Freizeit-Portal",
    desc: "Finder für Ausflüge und Freizeit: Outdoor-Orte über Google Places, Indoor-Aktivitäten aus eigener Datenbank, Wetter, Nutzerkonten mit Favoriten, Deutsch und Englisch.",
    url: "https://freizeit-app-sigma.vercel.app/en",
    stand: "Läuft als Demo. Die Weiterentwicklung ruht vorerst.",
    tech: ["Next.js", "TypeScript", "SCSS", "Supabase", "Google Places", "Open-Meteo", "next-intl"],
  },
  {
    id: "03",
    title: "Immobilien-Portfolio",
    desc: "Makler-Seite mit Exposés, Filter nach Kauf oder Miete, Ort, Preis, Fläche und Zimmern, Detailansicht als Dialog und Beratungsanfrage. Zweisprachig, hell und dunkel.",
    url: "https://immobilien-portfolio.vercel.app/de",
    stand: "Öffentliche Seite mit Beispieldaten. Admin-Bereich sowie Anbindung an Datenbank und n8n sind erst als Gerüst vorhanden.",
    tech: ["Next.js", "TypeScript", "SCSS", "Radix UI", "Supabase", "next-intl", "n8n"],
  },
  {
    id: "04",
    title: "Handwerker-Website",
    desc: "Website, Backoffice und Kundenportal für Handwerksbetriebe: von der Anfrage über Angebot und Auftrag bis zur Rechnung.",
    url: "https://handwerk.primaflow.de/showcase",
  },
  {
    id: "05",
    title: "MietFuchs",
    desc: "Verleih-Demo mit Mietfinder, Verfügbarkeitsprüfung und Mietanfragen. Der Betreiber bestätigt Anfragen im CMS, der Zeitraum wird dann automatisch belegt.",
    url: "https://mietfuchs.primaflow.de/",
    stand: "Demo mit Beispieldaten. Es gibt keine Online-Zahlung.",
    tech: ["Next.js", "TypeScript", "Payload CMS", "PostgreSQL", "SCSS", "n8n", "Docker"],
  },
  {
    id: "06",
    title: "Strandgut",
    desc: "Direktbuchung für Ferienunterkünfte an der Ostsee: Kalender mit sofortigem Preis, 30 Minuten Reservierung, Zahlung per Stripe und Buchung per Link verwalten.",
    url: "https://strandgut.primaflow.de/",
    stand: "Demo mit erfundenen Unterkünften und KI-Bildern. Die Zahlung läuft nur im Testmodus.",
    tech: ["Next.js", "TypeScript", "Payload CMS", "PostgreSQL", "Stripe", "n8n", "Vitest"],
  },
  {
    id: "07",
    title: "Südhang Solar",
    desc: "Website eines fiktiven PV-Betriebs: 3D-Einstieg, Schnellcheck und PV-Rechner mit PVGIS-Ertragsdaten, PDF-Bericht und Anfrage. Der Betrieb pflegt alles im CMS.",
    url: "https://suedhang.primaflow.de/showcase",
    stand: "Live-Demo mit fiktivem Betrieb. Für echten Einsatz fehlen reale Inhalte und eine produktive Mail-Zustellung.",
    tech: ["Next.js", "TypeScript", "Payload CMS", "PostgreSQL", "Three.js", "pdf-lib", "SCSS"],
  },
  {
    id: "08",
    title: "Dein Projekt hier?",
    desc: "Ich freue mich darauf, gemeinsam mit dir die nächste digitale Lösung zu entwickeln. Lass uns sprechen!",
    url: "#",
    isPlaceholder: true,
  },
];

export default async function Portfolio() {
  const checked = await Promise.all(allProjects.map(async (project) => {
    if (project.isPlaceholder || !await isProjectOnline(project.url)) return null;
    return project;
  }));
  const visibleProjects = checked.filter((project): project is Project => project !== null);

  return (
    <Section
      id="portfolio"
      title="Selbst gebaut. Klick dich durch."
      className={styles.portfolio}
    >
      {visibleProjects.length > 0 ? <PortfolioGrid projects={visibleProjects} /> : <p>Zurzeit sind keine Live-Demos erreichbar. Schau gern später noch einmal vorbei.</p>}
    </Section>
  );
}
