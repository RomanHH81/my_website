// Public website knowledge only. No credentials, internal hosts, or chat transcripts.
export type Interest = "web" | "automation" | "infra" | "design" | "other";
export type Question = { id: string; label: string; options: string[] };
export type ProjectTemplate = {
  id: string; title: string; description: string; interest: Interest;
  questions: Question[]; recommendation: string; project?: { title: string; href: string };
};
const timing: Question = { id: "timing", label: "Wann möchtest du starten?", options: ["Ich sammle erst Ideen", "In den nächsten Monaten", "Möglichst bald", "Noch offen"] };
export const templates: ProjectTemplate[] = [
  { id: "website", title: "Website erneuern", description: "Ein Auftritt, der zu deinem Betrieb passt.", interest: "web", questions: [
    { id: "current", label: "Wo stehst du gerade?", options: ["Noch keine Website", "Meine Website ist veraltet", "Design passt, Funktionen fehlen"] },
    { id: "goal", label: "Was soll die Website vor allem leisten?", options: ["Betrieb und Leistungen vorstellen", "Mehr passende Anfragen", "Inhalte selbst pflegen", "Kunden einen eigenen Bereich geben"] }, timing],
    recommendation: "Sinnvoll wäre ein klarer Auftritt mit einer passenden Kontaktstrecke. Falls du Inhalte selbst ändern möchtest, kann ein CMS dazukommen.", project: { title: "Südhang Solar ansehen", href: "https://suedhang.primaflow.de/showcase" } },
  { id: "automation", title: "Abläufe automatisieren", description: "Wiederkehrende Aufgaben abgeben.", interest: "automation", questions: [
    { id: "chore", label: "Welche Aufgabe kostet dich am meisten Zeit?", options: ["Angaben abtippen", "E-Mails und Rückmeldungen", "Termine und Erinnerungen", "Mehreres davon"] },
    { id: "tools", label: "Womit arbeitest du heute?", options: ["E-Mail und Tabellen", "Branchensoftware", "Mehrere einzelne Programme", "Viel auf Papier"] }, timing],
    recommendation: "Am besten beginnt man mit einem Ablauf, der oft vorkommt und klaren Regeln folgt. Läuft der zuverlässig, kommt der nächste dazu.", project: { title: "Automationskonzepte ansehen", href: "#automation" } },
  { id: "inquiries", title: "Anfragen organisieren", description: "Vom Eingang bis zum nächsten Schritt.", interest: "automation", questions: [
    { id: "source", label: "Wo kommen die Anfragen an?", options: ["E-Mail", "Website-Formular", "Telefon und verschiedene Kanäle"] },
    { id: "pain", label: "Was kostet dabei am meisten Zeit?", options: ["Angaben in Listen übertragen", "Anfragen zuordnen", "Rückmeldungen und Nachfassen", "Überblick über den Status behalten"] }, timing],
    recommendation: "Ein erster Ablauf könnte Anfragen vereinheitlichen, in einer Übersicht ablegen und eine interne Benachrichtigung auslösen. Eine automatische Antwort wäre ein weiterer, separat festzulegender Schritt.", project: { title: "Automationskonzepte ansehen", href: "#automation" } },
  { id: "documents", title: "PDFs & Dokumente", description: "Angaben aus Dokumenten weiterverwenden.", interest: "automation", questions: [
    { id: "kind", label: "Welche Dokumente möchtest du bearbeiten?", options: ["Lieferscheine", "Rechnungen", "Anfragen und Formulare", "Andere PDFs"] },
    { id: "format", label: "Wie liegen sie meistens vor?", options: ["PDFs mit auswählbarem Text", "Scans oder Fotos", "Gemischt", "Weiß ich noch nicht"] },
    { id: "destination", label: "Was soll am Ende herauskommen?", options: ["Geordnete Ablage", "Tabelle mit erkannten Angaben", "Entwurf für ein bestehendes System", "Erst prüfen, was machbar ist"] }, timing],
    recommendation: "Zuerst sollten einige anonymisierte Beispieldokumente geprüft werden. Danach lässt sich entscheiden, ob Textauslesen reicht oder OCR und gegebenenfalls KI nötig sind. Erkannte Angaben sollten vor der Übernahme kontrolliert werden.", project: { title: "PDF-Konzept ansehen", href: "#automation" } },
  { id: "rental", title: "Verleih & Buchungen", description: "Anfragen und belegte Zeiträume zusammenbringen.", interest: "web", questions: [
    { id: "item", label: "Was wird vermietet oder gebucht?", options: ["Geräte oder Material", "Unterkünfte", "Termine oder Dienstleistungen"] },
    { id: "confirmation", label: "Wie soll eine Buchung bestätigt werden?", options: ["Ich prüfe jede Anfrage selbst", "Automatisch bei Verfügbarkeit", "Das ist noch offen"] },
    { id: "payment", label: "Ist Online-Zahlung gewünscht?", options: ["Nein", "Ja, eventuell", "Noch unklar"] }, timing],
    recommendation: "Ein guter Einstieg ist eine Verfügbarkeitsübersicht mit Buchungsanfrage. Bestätigung, Sperrzeiten und eventuelle Zahlungen müssen als zusammenhängender Ablauf geplant werden.", project: { title: "MietFuchs ansehen", href: "https://mietfuchs.primaflow.de/" } },
  { id: "trades", title: "Handwerksbüro entlasten", description: "Anfrage, Auftrag und Kundenportal verbinden.", interest: "web", questions: [
    { id: "pain", label: "Wo hakt es im Alltag?", options: ["Anfragen und Angebote", "Aufträge und Termine", "Material und Lager", "Informationen für Kunden"] },
    { id: "tools", label: "Womit arbeitet ihr bisher?", options: ["Papier und E-Mail", "Tabellen", "Branchensoftware", "Mehrere einzelne Programme"] }, timing],
    recommendation: "Ich würde mit einem konkreten Engpass beginnen und prüfen, welche vorhandenen Systeme sich anbinden lassen. Die Handwerker-Demo zeigt mögliche Bausteine; der tatsächliche Umfang wird für deinen Betrieb festgelegt.", project: { title: "Handwerker-Demo ansehen", href: "https://handwerk.primaflow.de/showcase" } },
  { id: "calculator", title: "Rechner auf der Website", description: "Besucher mit konkreten Angaben zur Anfrage führen.", interest: "web", questions: [
    { id: "type", label: "Was soll berechnet werden?", options: ["PV-Ertrag oder Wirtschaftlichkeit", "Preisspanne oder Kostenschätzung", "Bedarf oder Konfiguration", "Etwas anderes"] },
    { id: "data", label: "Gibt es bereits Berechnungsgrundlagen?", options: ["Ja, eine Tabelle oder Formeln", "Teilweise", "Müssen noch erarbeitet werden"] }, timing],
    recommendation: "Für einen verlässlichen Rechner brauchen wir nachvollziehbare Formeln, Annahmen und Grenzfälle. Danach lässt sich eine verständliche Oberfläche mit Ergebnisansicht und optionaler Anfrage bauen.", project: { title: "PV-Rechner ansehen", href: "https://pv-rechner.primaflow.de/dashboard" } },
  { id: "hosting", title: "Eigene Infrastruktur", description: "Anwendungen auf dem eigenen Server betreiben.", interest: "infra", questions: [
    { id: "existing", label: "Gibt es schon einen Server?", options: ["Ja, einen VPS", "Ja, vor Ort", "Nein", "Weiß ich nicht genau"] },
    { id: "service", label: "Was möchtest du betreiben?", options: ["Website oder Webanwendung", "n8n und Automationen", "Dateiablage und Zusammenarbeit", "Mehrere Dienste"] },
    { id: "operations", label: "Wer kümmert sich bisher um Updates und Backups?", options: ["Ich selbst", "Ein Dienstleister", "Noch niemand", "Müssen wir besprechen"] }, timing],
    recommendation: "Vor der Einrichtung sollten Zugänge, Ressourcen, Updates, Sicherungen und Wiederherstellung geklärt sein. Ein eigener Server ersetzt keine laufende Betreuung.", project: { title: "Über meine Arbeitsweise", href: "#about" } },
  { id: "connections", title: "Programme verbinden", description: "Doppelte Dateneingabe reduzieren.", interest: "automation", questions: [
    { id: "direction", label: "Welche Verbindung brauchst du?", options: ["Formular zu Datenbank", "E-Mail zu Aufgabenliste", "Kalender und Benachrichtigungen", "Andere Programme verbinden"] },
    { id: "api", label: "Haben die Programme eine API oder einen Export?", options: ["Ja", "Teilweise", "Weiß ich nicht"] }, timing],
    recommendation: "Zuerst prüfen wir Schnittstellen und Datenfelder. Ein kleiner, klar abgegrenzter n8n-Workflow mit Fehlerbenachrichtigung ist häufig ein sinnvoller Start.", project: { title: "Ablaufkonzepte ansehen", href: "#automation" } },
  { id: "local-ai", title: "KI & Datenwege klären", description: "Prüfen, ob KI hilft und wo sie laufen kann.", interest: "automation", questions: [
    { id: "task", label: "Bei welcher Aufgabe soll KI helfen?", options: ["Dokumente auslesen", "Texte sortieren", "Antwortentwürfe vorbereiten", "Erst Möglichkeiten besprechen"] },
    { id: "privacy", label: "Welche Vorgabe gibt es für die Daten?", options: ["Keine externen KI-Dienste", "Externe Dienste nach Absprache", "Noch zu klären"] }, timing],
    recommendation: "Wir prüfen zuerst, ob Regeln oder klassische Texterkennung genügen. Für lokale KI müssen Modell, Hardware und Qualität zur Aufgabe passen. Auf demselben VPS zu laufen ist allein noch keine Zusage, dass Daten dort bleiben.", project: { title: "Datenwege im Konzept", href: "#automation" } },
  { id: "orientation", title: "Noch keine klare Idee", description: "Gemeinsam einen sinnvollen Einstieg finden.", interest: "other", questions: [
    { id: "area", label: "Was nervt dich gerade am meisten?", options: ["Meine Website", "Wiederholende Büroarbeit", "Unübersichtliche Daten", "Ich möchte Möglichkeiten kennenlernen"] }, timing],
    recommendation: "Für ein erstes Gespräch reicht ein Beispiel aus deinem Alltag: Was passiert heute, was kostet Zeit und wie sollte es stattdessen laufen? Daraus lässt sich ein überschaubarer erster Schritt ableiten." },
];

export type KnowledgeEntry = { id: string; category: string; question: string; keywords: string[]; answer: string; href?: string };
export const knowledge: KnowledgeEntry[] = [
  { id: "who", category: "Roman", question: "Wer steckt hinter Primaflow?", keywords: ["roman", "wer bist du", "wer steckt", "erfahrung", "person"], answer: "Hinter Primaflow steht Roman aus Norddeutschland. Er bringt Erfahrung aus unterschiedlichen Branchen und praktische IT-Erfahrung mit. Die Website zeigt eigene Projekte und Demos.", href: "#about" },
  { id: "region", category: "Roman", question: "Wo arbeitet Roman?", keywords: ["norddeutschland", "norddeutscher raum", "standort", "region", "wohnst", "wo arbeitet"], answer: "Roman kommt aus dem norddeutschen Raum. Ob und wie ein gemeinsames Projekt umgesetzt werden kann, klärst du direkt mit ihm.", href: "#contact" },
  { id: "services", category: "Einstieg", question: "Was kann Primaflow für mich machen?", keywords: ["leistungen", "was kannst", "was macht", "angebot", "möglichkeiten"], answer: "Die Schwerpunkte sind Websites, Automatisierung, eigene Infrastruktur und Beratung. Du kannst im Assistenten eine Projektvorlage auswählen und daraus eine Anfrage vorbereiten.", href: "#services" },
  { id: "price", category: "Zusammenarbeit", question: "Was kostet ein Projekt?", keywords: ["preis", "preise", "kosten", "budget", "teuer", "stundensatz", "kostet"], answer: "Es sind keine verbindlichen Preise hinterlegt. Aufwand und Preis hängen von Funktionen, vorhandenen Systemen, Inhalten und Betreuung ab. Roman muss den Umfang persönlich einschätzen; dieser Assistent erstellt kein Angebot.", href: "#contact" },
  { id: "duration", category: "Zusammenarbeit", question: "Wie lange dauert die Umsetzung?", keywords: ["dauer", "wie lange", "frist", "lieferzeit", "fertig", "zeitplan"], answer: "Es gibt keine pauschale Lieferzeit. Umfang, benötigte Inhalte und Schnittstellen bestimmen den Zeitplan. Dein Wunschtermin kann als unverbindliche Angabe in die Anfrage aufgenommen werden." },
  { id: "start", category: "Zusammenarbeit", question: "Was braucht Roman zum Start?", keywords: ["start", "unterlagen", "vorbereitung", "anfangen", "beginn"], answer: "Hilfreich sind dein Ziel, der heutige Ablauf, vorhandene Programme und ein Beispiel für das gewünschte Ergebnis. Zugangsdaten oder vertrauliche Dokumente gehören nicht in diesen Assistenten." },
  { id: "process", category: "Zusammenarbeit", question: "Wie könnte ein Projekt ablaufen?", keywords: ["zusammenarbeit", "projektablauf", "vorgehen", "besprechung"], answer: "Ein möglicher Ablauf: Aufgabe verstehen, Umfang abgrenzen, einen ersten Entwurf prüfen und anschließend die vereinbarten Funktionen umsetzen. Abnahme, Betrieb und Betreuung werden separat geklärt." },
  { id: "maintenance", category: "Betrieb", question: "Wer übernimmt Wartung und Updates?", keywords: ["wartung", "updates", "betreuung", "pflege", "support"], answer: "Updates, Sicherungen und Zuständigkeiten müssen vor dem Betrieb vereinbart werden. Ein Wartungsvertrag oder garantierter Support ist hier nicht zugesagt." },
  { id: "website", category: "Websites", question: "Kann ich meine Website erneuern lassen?", keywords: ["homepage", "website", "webseite", "landingpage", "relaunch", "webdesign"], answer: "Möglich sind ein neuer Auftritt, die Überarbeitung einer bestehenden Website und zusätzliche Funktionen wie Formulare, Rechner oder Kundenbereiche. Die Vorlage „Website erneuern“ hilft, den Bedarf zu sortieren.", href: "#portfolio" },
  { id: "cms", category: "Websites", question: "Kann ich Inhalte selbst bearbeiten?", keywords: ["cms", "inhalte", "payload", "texte ändern", "selbst bearbeiten"], answer: "Ein CMS kann Texte, Bilder und weitere Inhalte pflegbar machen. In mehreren Demos wird Payload CMS mit PostgreSQL eingesetzt. Welche Bereiche du selbst ändern kannst, hängt vom jeweiligen Aufbau ab." },
  { id: "mobile", category: "Websites", question: "Funktioniert die Website auf dem Handy?", keywords: ["handy", "mobil", "smartphone", "responsive", "tablet"], answer: "Layouts lassen sich für Smartphone, Tablet und Desktop auslegen. Eine responsive Website und eine eigenständige mobile App sind unterschiedliche Projektumfänge." },
  { id: "seo", category: "Websites", question: "Wie sieht es mit Suchmaschinen aus?", keywords: ["seo", "google", "suchmaschine", "ranking", "gefunden"], answer: "Klare Seitenstruktur, Metadaten, verständliche Inhalte und Ladezeiten sind technische Grundlagen. Eine bestimmte Platzierung bei Google lässt sich daraus nicht garantieren." },
  { id: "accessibility", category: "Websites", question: "Was ist mit Barrierefreiheit?", keywords: ["barrierefrei", "barrierefreiheit", "tastatur", "screenreader", "a11y"], answer: "Beschriftete Eingaben, Tastaturbedienung, Kontraste und verständliche Strukturen gehören zur Gestaltung. Eine verbindliche Konformitätsaussage erfordert eine Prüfung des konkreten Projekts." },
  { id: "shop", category: "Websites", question: "Sind Online-Zahlungen möglich?", keywords: ["zahlung", "stripe", "checkout", "bezahlen", "shop", "onlineshop"], answer: "Zahlungsdienste können eingebunden werden. Strandgut zeigt eine Buchungsdemo mit Stripe im Testmodus. Produktiver Zahlungsbetrieb, Gebühren, Rückabwicklung und Bedingungen müssen separat eingerichtet werden.", href: "https://strandgut.primaflow.de/" },
  { id: "calculator", category: "Websites", question: "Kann ein Rechner eingebaut werden?", keywords: ["rechner", "berechnung", "pv", "photovoltaik", "solar", "amortisation"], answer: "Ein Rechner kann Eingaben und Ergebnisse anschaulich verbinden. Die PV-Demos zeigen Beispiele; ihre Annahmen ersetzen keine Anlagenplanung. Für einen eigenen Rechner müssen Formeln und Datenquellen geprüft werden.", href: "https://pv-rechner.primaflow.de/dashboard" },
  { id: "trades", category: "Projekte", question: "Was zeigt die Handwerker-Demo?", keywords: ["handwerk", "handwerker", "kundenportal", "backoffice", "lager", "monteur"], answer: "Das Projekt zeigt Website, Backoffice und Kundenportal für Handwerksbetriebe. Es ist eine Demo mit Beispieldaten; die Monteur-App ist in Entwicklung. Die dargestellten Funktionen sind keine pauschale Zusage für ein Kundenprojekt.", href: "https://handwerk.primaflow.de/showcase" },
  { id: "rental", category: "Projekte", question: "Was zeigt MietFuchs?", keywords: ["mietfuchs", "verleih", "miete", "vermietung", "geräteverleih"], answer: "MietFuchs zeigt Verfügbarkeitsprüfung, Mietanfragen und Bestätigung im CMS. Nach Bestätigung wird der Zeitraum belegt. Die Demo arbeitet mit Beispieldaten und ohne Online-Zahlung.", href: "https://mietfuchs.primaflow.de/" },
  { id: "solar", category: "Projekte", question: "Was zeigt Südhang Solar?", keywords: ["südhang", "suedhang", "solarbetrieb", "pvgis", "pdf bericht"], answer: "Die Demo eines fiktiven PV-Betriebs verbindet CMS, PV-Rechner mit Ertragsdaten, PDF-Bericht und Anfrage. Reale Firmeninhalte und eine produktive Mail-Zustellung sind dort noch nicht eingerichtet.", href: "https://suedhang.primaflow.de/showcase" },
  { id: "stay", category: "Projekte", question: "Was zeigt Strandgut?", keywords: ["strandgut", "ferienwohnung", "unterkunft", "ferienunterkunft", "buchung"], answer: "Strandgut zeigt Direktbuchungen für erfundene Ferienunterkünfte mit Kalender, Preisberechnung und Testzahlung. Es können dort keine echten Unterkünfte gebucht werden.", href: "https://strandgut.primaflow.de/" },
  { id: "n8n", category: "Automatisierung", question: "Was ist n8n?", keywords: ["n8n", "workflow", "automatisierung", "automatisieren"], answer: "n8n verbindet Auslöser, Datenverarbeitung und Aktionen zu Workflows. Ein Formular könnte etwa einen Datenbankeintrag und eine Benachrichtigung auslösen. Dafür ist kein LLM erforderlich.", href: "#automation" },
  { id: "integrations", category: "Automatisierung", question: "Kann man meine Programme verbinden?", keywords: ["api", "schnittstelle", "anbindung", "verbinden", "integration", "crm", "excel"], answer: "Das hängt von APIs, Webhooks, Exporten und Berechtigungen der Programme ab. Ohne passende Schnittstelle ist eine Anbindung unter Umständen eingeschränkt. Nenne in deiner Anfrage die Systeme und den gewünschten Datenaustausch." },
  { id: "leads", category: "Automatisierung", question: "Was kann mit eingehenden Anfragen passieren?", keywords: ["anfragen", "leads", "kontaktformular", "eingangsbestätigung", "nachfassen"], answer: "Ein geplanter Ablauf vereinheitlicht Formulardaten, speichert sie und löst Nachrichten aus. Der Website-Entwurf enthält eine n8n-Anbindung; ihre produktive Einrichtung ist hier nicht bestätigt.", href: "#automation" },
  { id: "pdf", category: "Automatisierung", question: "Kann man PDFs automatisch auslesen?", keywords: ["pdf", "dokument", "lieferschein", "rechnung", "ocr", "scan"], answer: "PDFs mit Text lassen sich häufig direkt auslesen; Scans benötigen Texterkennung. Felder müssen anschließend geprüft werden. Die PDF-Verarbeitung ist derzeit ein Konzept: Dieser Assistent nimmt keine Dateien an und verarbeitet keine Dokumente.", href: "#automation" },
  { id: "ai", category: "KI & Daten", question: "Braucht jede Automation KI?", keywords: ["ki", "llm", "sprachmodell", "chatgpt", "künstliche intelligenz"], answer: "Nein. Feste Regeln, Schnittstellen und Texterkennung lösen viele Aufgaben ohne Sprachmodell. Dieser Assistent verwendet ausschließlich hinterlegte Texte und Gesprächsschritte, keine generative KI." },
  { id: "local", category: "KI & Daten", question: "Kann KI auf dem eigenen Server laufen?", keywords: ["lokale ki", "lokales modell", "ollama", "gpu", "lokal betreiben"], answer: "Das ist je nach Modell und Hardware möglich. RAM, Rechenleistung, Antwortzeit und Ergebnisqualität müssen zur Aufgabe passen. Ob dein VPS ausreicht, lässt sich ohne Prüfung nicht zusagen." },
  { id: "privacy", category: "KI & Daten", question: "Bleiben alle Daten auf dem VPS?", keywords: ["daten", "datenschutz", "cloud", "dsgvo", "extern", "vps daten"], answer: "Nicht automatisch. Externe E-Mail-, Zahlungs- oder KI-Dienste erhalten die jeweils übertragenen Daten. Der Assistent antwortet lokal im Browser; erst beim Absenden des Kontaktformulars werden die von dir geprüften Angaben an den Website-Server geschickt." },
  { id: "hosting", category: "Betrieb", question: "Was bedeutet Self-Hosting?", keywords: ["hosting", "self hosted", "selfhosting", "server", "vps", "docker", "proxmox"], answer: "Du betreibst Anwendungen auf eigener oder gemieteter Infrastruktur. Das erlaubt mehr Kontrolle, bringt aber Aufgaben für Updates, Zugänge, Überwachung und Backups mit sich. Website und n8n können im selben privaten Servernetz kommunizieren." },
  { id: "backup", category: "Betrieb", question: "Wie werden Daten gesichert?", keywords: ["backup", "sicherung", "wiederherstellung", "datenverlust"], answer: "Ein Backup-Konzept sollte Datenbank, Dateien und nötige Konfiguration berücksichtigen. Entscheidend sind Aufbewahrung, getrennte Sicherung und getestete Wiederherstellung. Es ist kein bestimmtes Sicherungsintervall pauschal zugesagt." },
  { id: "smart-home", category: "Betrieb", question: "Was macht Roman mit Home Assistant?", keywords: ["home assistant", "smarthome", "smart home", "hausautomation"], answer: "Roman betreibt selbst ein Smart Home mit Home Assistant. Eine mögliche Zusammenarbeit beginnt mit konkreten Geräten, Schnittstellen und deinem gewünschten Ablauf; die Kompatibilität muss geprüft werden." },
  { id: "design", category: "Gestaltung", question: "Sind Grafiken und Videos möglich?", keywords: ["grafik", "grafiken", "video", "videoschnitt", "canva", "davinci"], answer: "Roman erstellt im Rahmen seiner Projekte einfache Grafiken und schneidet kurze Videos, etwa für Anwendungsdemos oder Erklärungen. Umfangreiche Filmproduktion oder spezialisierte Markenentwicklung wird hier nicht angeboten." },
  { id: "contact", category: "Zusammenarbeit", question: "Wie kann ich Roman kontaktieren?", keywords: ["kontakt", "email", "e mail", "telefon", "sprechen", "erreichen"], answer: "Nutze das Kontaktformular oder schreibe an info@primaflow.de. Der Assistent kann eine Projektzusammenfassung vorbereiten, verschickt aber selbst keine Nachricht.", href: "#contact" },
  { id: "bot", category: "Assistent", question: "Was kann dieser Assistent?", keywords: ["chatbot", "assistent", "bot", "speicherst", "gespräch", "chatverlauf"], answer: "Ich zeige hinterlegte Informationen und frage Eckdaten für eine Anfrage ab. Ich bin kein Mensch und kein LLM. Die Unterhaltung bleibt im Arbeitsspeicher dieser Seite und wird nicht automatisch übertragen. Beim Neuladen ist sie weg." },
];

export function normalize(value: string): string {
  return value.toLocaleLowerCase("de").replace(/ß/g, "ss").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
}
export function findAnswers(input: string): KnowledgeEntry[] {
  const query = normalize(input.slice(0, 500));
  if (!query) return [];
  const tokens = query.split(" ");
  const scored = knowledge.map((entry) => {
    const score = entry.keywords.reduce((sum, keyword) => {
      const key = normalize(keyword);
      return sum + ((` ${query} `).includes(` ${key} `) ? (key.includes(" ") ? 4 : 2) : (key.length >= 5 && tokens.some((token) => token.startsWith(key))) ? 1 : 0);
    }, 0) + (normalize(entry.question) === query ? 12 : 0);
    return { entry, score };
  }).filter((item) => item.score >= 2).sort((a, b) => b.score - a.score);
  return scored.slice(0, 3).map((item) => item.entry);
}
export type Summary = { title: string; goal: string; points: { label: string; value: string }[]; open: string[]; note: string };
export type Brief = { interest: Interest; message: string; summary: Summary };
export const BRIEF_EVENT = "primaflow:project-brief";

const goals: Record<string, string> = {
  website: "Du möchtest deine Website neu aufstellen.",
  automation: "Du möchtest wiederkehrende Abläufe automatisieren.",
  inquiries: "Du möchtest Anfragen besser organisieren.",
  documents: "Du möchtest Angaben aus Dokumenten weiterverwenden.",
  rental: "Du möchtest Verleih oder Buchungen digital abwickeln.",
  trades: "Du möchtest dein Handwerksbüro entlasten.",
  calculator: "Du möchtest einen Rechner auf deiner Website.",
  hosting: "Du möchtest Anwendungen auf eigener Infrastruktur betreiben.",
  connections: "Du möchtest Programme miteinander verbinden.",
  "local-ai": "Du möchtest klären, ob und wo KI helfen kann.",
  orientation: "Du suchst einen sinnvollen Einstieg.",
};
// Short headings instead of the full questions, keyed by question id.
const labels: Record<string, string> = {
  timing: "Start", current: "Ausgangslage", goal: "Ziel", source: "Eingang", pain: "Engpass", kind: "Dokumente",
  format: "Format", destination: "Ergebnis", item: "Angebot", confirmation: "Bestätigung", payment: "Online-Zahlung",
  tools: "Heute genutzt", type: "Berechnung", data: "Grundlagen", existing: "Server", service: "Dienste",
  operations: "Betreuung", direction: "Verbindung", api: "Schnittstelle", task: "Aufgabe", chore: "Zeitfresser", privacy: "Datenvorgabe", area: "Baustelle",
};

/** Looks up a topic. Two topics joined with "+" are asked one after the other, with one start date. */
export function findTemplate(id: string | null): ProjectTemplate | undefined {
  const [first, second] = (id ?? "").split("+").map((part) => templates.find((item) => item.id === part));
  if (!first || !second) return first;
  const own = (template: ProjectTemplate) => template.questions.filter((q) => q.id !== timing.id);
  return {
    ...first,
    id: `${first.id}+${second.id}`,
    title: `${first.title} + ${second.title}`,
    interest: "other",
    questions: [...own(first), ...own(second).map((q) => ({ ...q, id: `${second.id}.${q.id}` })), timing],
    recommendation: `${first.recommendation} Das zweite Thema lässt sich danach angehen.`,
  };
}

export function summarize(template: ProjectTemplate | undefined, answers: Record<string, string>, note: string): Summary {
  const questions = template?.questions ?? [];
  const heading = (q: Question) => labels[q.id.split(".").pop() ?? q.id] ?? q.label;
  const known = (id: string) => Boolean(answers[id]) && answers[id] !== "Noch offen";
  return {
    title: template?.title ?? "Projektidee",
    goal: template ? template.id.split("+").map((id) => goals[id]).join(" ") : "Du hast ein eigenes Vorhaben beschrieben.",
    points: questions.filter((q) => known(q.id)).map((q) => ({ label: heading(q), value: answers[q.id] })),
    open: questions.filter((q) => !known(q.id)).map(heading),
    note: note.trim().slice(0, 1500),
  };
}

export function summaryText(summary: Summary): string {
  return [
    "Projektanfrage: " + summary.title,
    summary.goal,
    ...(summary.points.length ? ["", ...summary.points.map((point) => `- ${point.label}: ${point.value}`)] : []),
    ...(summary.open.length ? ["", "Noch offen: " + summary.open.join(", ")] : []),
    ...(summary.note ? ["", "In eigenen Worten:", summary.note] : []),
    "",
    "Vorbereitet mit dem regelbasierten Projekt-Assistenten. Umfang und Machbarkeit sind noch abzustimmen.",
  ].join("\n");
}

export function createBrief(template: ProjectTemplate, answers: Record<string, string>, note: string): Brief {
  const summary = summarize(template, answers, note);
  return { interest: template.interest, summary, message: summaryText(summary) };
}
