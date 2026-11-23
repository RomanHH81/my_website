# Primaflow – Audit Stufe 1 (nur gelesen, kein Code geändert)

Stand: 23.11.2026 · Werkzeuge: hallmark sloplint, impeccable detect (nur Quellcode), Vercel Web Interface Guidelines (stichprobenartig)
Grenze: Nur statische Prüfung. Kontrast, echte Schriftgrößen im Browser und das Verhalten bei 375 px sind noch NICHT gemessen (impeccable nennt das selbst einen Undercount).

## Hoch (passt zu deinem Eindruck "langweilig / zu Nerd")
1. Look = typisches "Dev-Portfolio": Neon-Blau/Türkis/Violett, Terminal-Block (whoami), Space Mono. Passt nicht zur Zielgruppe Kleinbetriebe.
2. Emojis als Icons (Services.tsx 6x, Header.tsx Sonne): wirkt unfertig, uneinheitlich.
3. Sehr kleine Schrift: 22 Stellen mit font-size < 1rem, Variablen $fs-xs (0.62rem) / $fs-sm (0.65rem) / $fs-base (0.78rem) im Einsatz. Labels im Kontaktformular nutzen Radix size="1" in Großbuchstaben.
4. Fokus: Kein eigenes :focus-visible im Code (Radix liefert nur für seine eigenen Komponenten Ringe). Tastaturnutzer sehen evtl. nicht, wo sie sind. Im Browser prüfen.
5. Texte: "100% DSGVO-konform" (Hero.tsx:9) ist eine absolute Aussage; Zeile "Self-hosted / Deine Daten, dein Server" ebenfalls belegen.

## Mittel
6. globals.css: overflow-x: hidden auf html/body (bricht position: sticky) und Standardvorlage mit Arial + eigener prefers-color-scheme-Logik, die neben dem Radix-Theme-Umschalter läuft (zwei Quellen für Hell/Dunkel).
7. Eigener Cursor (CustomCursor.tsx): nur Maus, bringt auf dem Handy nichts, läuft über mousemove.
8. prefers-reduced-motion nur an 2 Stellen; Einblend-Effekte (.reveal) prüfen.
9. Contact.module.scss:100: border-left-Balken (typisches KI-Muster) → Vollrahmen, Tönung oder Icon.
10. Hero: Pfeil im Button-Label ("Projekt anfragen →"), Hero-Absatz 14 Wörter, Slogan als Hauptzeile statt Nutzen.
11. Gedankenstriche und Mittelpunkt-Ketten in Texten ("Freelancer · Automatisierer · Webentwickler", Footer, Hero-Tag).
12. :active / :disabled Zustände fehlen im eigenen CSS.
13. Datenschutzseite: Überschrift ohne overflow-wrap (lange Wörter auf kleinen Displays).

## Gut (behalten)
- Bilder haben aussagekräftige alt-Texte; Formularfelder haben Labels; Honeypot und Rate-Limit sind vorhanden; Header-Buttons haben min-height 44 px; Syne ExtraBold hat Charakter für große Überschriften.

## Offen für den nächsten Schritt
- Live-Rendering bei 375 / 768 / 1280 px mit Screenshots, Kontrastmessung, Tastaturtest.
- Security-Audit (cloudflare) für api/contact und n8n-Webhook, falls gewünscht.

## Hinweis Installation
Die Skills liegen unter .claude/skills/ (hallmark, impeccable, frontend-design, web-design-guidelines). Der Installer hat zusätzlich skills-lock.json und mehrere skills-lock.json.lock*-Reste angelegt; die .lock-Dateien können gelöscht werden.

---
## Ergänzung: Rendering-Messung (www.primaflow.de, 23.11.2026)
Methode: Live-Seite im Browser, Desktop (3440 px breit) plus eingebettetes Fenster mit 375 px. Im Hellmodus gemessen (Standard, wenn das System hell ist) und Dunkelmodus per Sichtprüfung. 768 px nicht gemessen (Messung brach ab).

**Kritisch**
- Kontrast im Hellmodus: Das Cyan #00d1ff auf Weiß hat nur 1,82:1 (nötig: 4,5:1 bei Text, 3:1 bei großem Text). Betroffen: "einfach gelöst." in der Hero-Headline, alle vier Kennzahlen unter dem Hero (100 %, Self-hosted, n8n + mehr, Nord DE), kleine Labels ("Was ich mache", "Wer ich bin", "Projekte"), der Hero-Tag. Der Text "Zum Inhalt springen" (weiß auf Cyan) hat ebenfalls 1,82:1.
- Im Dunkelmodus sieht dasselbe Cyan gut aus; das Problem entsteht erst im Hellmodus. Das Design wurde offenbar für Dunkel gebaut.

**Schrift**
- Mehr als 90 Textstellen kleiner als 14 px (häufig 11 bis 12,8 px), darunter Navigation, Tags, Formular-Labels ("NAME", "E-MAIL") und Footer. Fließtext selbst liegt bei 16 px (gut).
- Platzhaltertext "Bitte wählen" im Formular: 4,45:1 (knapp unter 4,5).

**Mobil (375 px)**
- Kein seitliches Überlaufen. Formular, Header und Hell/Dunkel-Schalter funktionieren.
- Touch-Ziele zu klein: Nav-Links und Footer-Links nur ca. 17 px hoch, Hell/Dunkel-Schalter 40x47 / "Zum Inhalt springen" 40 px, Formularfelder 38 px hoch (Ziel mindestens 44 px).
- Button "Nachricht senden →" bricht auf zwei Zeilen um, der Pfeil steht allein.

**Fokus**
- Von 19 bis 20 geprüften bedienbaren Elementen zeigen 3 beim Tastaturfokus keinen sichtbaren Ring.

**Gut**
- lang="de", viewport korrekt, h1 vorhanden, Skip-Link vorhanden, kein Layoutbruch bei 375 px.
