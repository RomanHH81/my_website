# Redesign Nordton – Übergabe (Branch redesign/nordton)

Theme: hallmark "Ink", Akzent Blau (Hue 255) statt Türkis, Hell- und Dunkelmodus (folgt dem System, Umschalter im Header bleibt).
Schrift: Epilogue, selbst gehostet (public/fonts), keine Google-Fonts-Anfragen. Space Mono und Syne werden nicht mehr geladen (Dateien liegen noch in public/fonts).

## Vorher/Nachher (statische Prüfung)
- Floor-Fehler: 25 → 2 (1 davon eine Prüfung der Datenschutzseite, siehe unten), Reflex 2 → 0
- Behalten: Links 7/7, Formularfelder 1/1, Handler 27/28 (nur die Klick-Funktion der Portfolio-Karten wurde durch echte Links ersetzt)

## Textänderungen
- Hero-Headline: "Primaflow / Komplexe Systeme, einfach gelöst." → "Weniger Büroarbeit. Mehr Zeit für dein Geschäft." (Slogan steht jetzt im Footer)
- Hero-Satz: "Automatisierte Workflows, professionelle Websites und smarte Infrastruktur — DSGVO-konform, self-hosted und auf dein Business zugeschnitten." → "Websites und Automatisierung für kleine Unternehmen, DSGVO-konform und self-hosted."
- Hero-Tag "Freelance · Automatisierung · KI · Web" entfällt (Eyebrow)
- Kennzahlen: "100% DSGVO-konform" → "DSGVO-konform / Datenschutz von Anfang an"; "n8n + mehr / Moderne Tech-Stack" → "n8n und mehr / Moderne Werkzeuge"; "Nord DE / Ansässig in Norddeutschland" → "Aus dem Norden / Ansässig in Norddeutschland"
- Leistungen: 6 → 4. "Content & Design" ging in Web-Entwicklung auf, "KI-Integration & Smart Home" in Workflow-Automatisierung. Tippfehler "Kein Cloudabhängigkeit" → "Keine Cloudabhängigkeit". Gedankenstriche durch Kommas ersetzt. Emojis entfernt, Tags als Fließtext.
- Über mich: Überschrift "Hinter den Kulissen" → "Über mich". Terminal-Block entfällt; seine Aussagen (Werte, "Verfügbar für neue Projekte") stehen als normale Liste. "Ich bin Roman — Freelancer" → "Ich bin Roman, Freelancer". "HTML · CSS · JS" → "HTML, CSS, JS".
- Kontakt: Labels in Großbuchstaben → normale Schreibweise; Button "Nachricht senden →" → "Nachricht senden"; "Schreib mir — ich" → "Schreib mir, ich"; "Danke — deine" → "Danke, deine". Neu: E-Mail-Zeile und WhatsApp-Zeile (WhatsApp nur mit Nummer, siehe unten).
- Portfolio: "Dein Projekt hier?" verlinkt jetzt auf #contact. Das Handwerker-Projekt steht als großer Fall oben, die übrigen als Liste.
- Footer: "© 2026 Primaflow · Freelancer · Norddeutschland" → "© 2026 Primaflow, Freelancer in Norddeutschland"
- Impressum/Datenschutz/Modal: nur Satzzeichen (Gedankenstriche → Kommas, Mittelpunkte → Semikolons). Wortlaut unverändert.

## Offen für dich
1. WhatsApp: echte Geschäftsnummer in .env.local als NEXT_PUBLIC_WHATSAPP_NUMBER (Ziffern mit Vorwahl, ohne +) setzen. Ohne Wert bleibt der Button live versteckt, `pnpm dev` zeigt eine Dummynummer. Die Datenschutzerklärung braucht dazu einen Absatz; den Rechtstext habe ich nicht geschrieben.
2. Impressum enthält noch Platzhalter: "[USt-IdNr.]" und den Hinweis "sofern zutreffend, bitte entsprechend anpassen". Das muss vor dem Livegang bereinigt werden.
3. Foto im Über-mich-Teil: noch keins eingebaut.
4. Bei der Datenschutzseite meldet die Prüfung weiter "Datenschutzerklärung ohne overflow-wrap", obwohl die Regel gesetzt ist (vermutlich Fehlalarm, im Browser prüfen).
5. Nicht gemessen: Rendering, Kontraste und Handy-Ansicht des neuen Looks, ein Build (im Arbeitsumfeld nicht möglich). TypeScript und SCSS kompilieren fehlerfrei.
6. Aufräumen: leere/ungenutzte Dateien: skills-lock.json.lock, Space-Mono- und Syne-Schriftdateien, src/app/page.module.scss (ungenutzt, enthält ungültiges Sass).
