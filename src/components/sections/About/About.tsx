import Section from "@/components/layout/Section/Section";
import styles from "./About.module.scss";

type IconName = "code" | "flow" | "server" | "spark";

const stackGroups: { title: string; sub: string; icon: IconName; items: string[] }[] = [
  {
    title: "Web und Apps",
    sub: "Websites und Apps, die schnell laden und sich leicht pflegen lassen",
    icon: "code",
    items: ["Next.js", "React", "TypeScript", "SCSS", "Payload CMS", "PostgreSQL", "React Native / Expo"],
  },
  {
    title: "Automatisierung",
    sub: "Aus wiederkehrender Arbeit wird ein fester Ablauf",
    icon: "flow",
    items: ["n8n", "Webhooks", "REST-APIs", "NocoDB", "CalDAV", "Telegram", "E-Mail-Versand", "Home Assistant"],
  },
  {
    title: "Server und Hosting",
    sub: "Deine Systeme laufen auf deiner Infrastruktur",
    icon: "server",
    items: ["Proxmox", "Docker", "Traefik", "Tailscale VPN", "Linux", "Nextcloud", "Backups"],
  },
  {
    title: "KI",
    sub: "Hilfreich, nachvollziehbar und mit deinen Daten",
    icon: "spark",
    items: ["Lokale KI-Modelle", "KI-Bildanalyse", "Anfrage-Assistenten"],
  },
];

function Icon({ name }: { name: IconName }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  switch (name) {
    case "code":
      return (
        <svg {...common}>
          <path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" />
        </svg>
      );
    case "flow":
      return (
        <svg {...common}>
          <circle cx="6" cy="6" r="2.5" />
          <circle cx="18" cy="18" r="2.5" />
          <path d="M6 8.5v3a3 3 0 0 0 3 3h6.5" />
        </svg>
      );
    case "server":
      return (
        <svg {...common}>
          <rect x="4" y="4" width="16" height="6" rx="2" />
          <rect x="4" y="14" width="16" height="6" rx="2" />
          <path d="M8 7h.01M8 17h.01" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />
        </svg>
      );
  }
}

const values = [
  "Datenwege vorab klären",
  "Eigene Infrastruktur bewusst einsetzen",
  "Lösungen, die im Alltag laufen",
  "Saubere Dokumentation, damit du alles nachvollziehen kannst",
  "Ehrliche Beratung ohne Verkaufsdruck",
];

export default function About() {
  return (
    <Section id="about" title="Ich will verstehen, wie es funktioniert." className={styles.about}>
      <div className={styles.layout}>
        <div className={styles.text}>
          <p className={styles.p}>
            Ich bin Roman und wohne im östlichen Randgebiet von Hamburg.
            Ich habe über 20 Jahre in ganz unterschiedlichen Branchen
            gearbeitet und bringe praktische IT-Erfahrung mit. Mein
            Frontend-Wissen habe ich mir selbst beigebracht.
          </p>
          <p className={styles.p}>
            Mein Schwerpunkt ist die{" "}
            <strong>
              Schnittstelle zwischen Automatisierung, Web und digitaler
              Infrastruktur
            </strong>
            . Mir ist wichtig, dass Lösungen nicht nur sauber gebaut sind,
            sondern im Alltag helfen. Dazu gehören verständliche Abläufe,
            eine wartbare Umsetzung und ein bewusster Umgang mit Daten.
            Ob ein Dienst auf dem eigenen Server oder bei einem Anbieter läuft,
            ist eine Entscheidung, die ich transparent machen möchte.
          </p>
          <p className={styles.p}>
            Was ich dir anbiete, betreibe ich zuerst selbst: eigene Server mit
            Proxmox, Nextcloud und n8n sowie ein Smart Home mit Home Assistant.
            Wenn ich etwas wirklich
            verstehen will, baue ich es selbst. Die Montage meiner
            Photovoltaikanlage zum Beispiel übernehme ich selbst.
          </p>
          <p className={styles.p}>
            Auch Grafiken und Videoschnitt gehören zu meinen Projekten.
            Ich gestalte einfache Grafiken und schneide kurze Videos,
            etwa um eine Anwendung zu zeigen oder einen Ablauf zu erklären.
          </p>
          <p className={styles.available}>
            <span className={styles.dot} aria-hidden="true" />
            Meine Projekte entwickeln sich weiter
          </p>
        </div>

        <div className={styles.side}>
          <div className={styles.identity}>
            <span className={styles.monogram} aria-hidden="true">R.</span>
            <p>Roman<br /><span>Escheburg bei Hamburg</span></p>
            <p className={styles.note}>Eigene Server. Ein vernetztes Zuhause. Und meistens schon die nächste Idee.</p>
          </div>
          <h3 className={styles.sideTitle}>Worauf du dich verlassen kannst</h3>
          <ul className={styles.values}>
            {values.map((v) => (
              <li key={v}>{v}</li>
            ))}
          </ul>
        </div>

        <div className={styles.stackWrap}>
          <h3 className={styles.stackTitle}>Womit ich arbeite</h3>
          <p className={styles.stackLead}>
            Werkzeuge, die ich in meinen eigenen Projekten und Demos einsetze.
          </p>
          <ul className={styles.groups}>
            {stackGroups.map(({ title, sub, icon, items }) => (
              <li key={title} className={styles.group}>
                <span className={styles.icon}>
                  <Icon name={icon} />
                </span>
                <h4 className={styles.groupTitle}>{title}</h4>
                <p className={styles.groupSub}>{sub}</p>
                <ul className={styles.stack}>
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className={styles.count}>{items.length} Werkzeuge</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
