# n8n-Workflows für primaflow.de

Lokale Workflow-Entwürfe für das Kontaktformular und den Projekt-Assistenten.
Die n8n-Instanz läuft laut Projektinhaber auf demselben VPS wie die Website.
Die Einrichtung dieser Workflows auf dem VPS wurde hier nicht geprüft oder vorgenommen.

## Enthaltene Workflows

| Datei | Zweck | Trigger |
|---|---|---|
| `lead-handling.json` | Speichert jeden Lead in Postgres, benachrichtigt primaflow intern, schickt dem Absender eine Auto-Reply-Mail | HTTP POST von primaflow.de `/api/contact` |

## 1. Postgres-Tabelle anlegen

Vor dem ersten Workflow-Start brauchst du die `leads`-Tabelle.
Das SQL-Schema ist simpel und n8n-agnostisch:

```sql
CREATE TABLE IF NOT EXISTS leads (
  id            BIGSERIAL PRIMARY KEY,
  name          TEXT        NOT NULL,
  email         TEXT        NOT NULL,
  interest      TEXT        NOT NULL,
  message       TEXT        NOT NULL,
  source        TEXT,
  submitted_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  user_agent    TEXT,
  referer       TEXT
);

CREATE INDEX IF NOT EXISTS idx_leads_submitted_at ON leads (submitted_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_email        ON leads (email);
```

Das kannst du direkt in deiner Postgres-Instanz ausführen — egal ob
self-hosted Postgres, Supabase, Neon oder Netcup-Container. n8n's
Postgres-Node spricht Standard-Postgres-Wire-Protocol, die Auth ist
per User/Password (kein OAuth nötig).

## 2. n8n-Credentials anlegen

Im n8n-UI unter **Settings → Credentials** zwei Einträge erstellen —
die Namen müssen **exakt** so lauten, weil das Workflow-JSON sie
über den Namen referenziert:

### `Primaflow Postgres`

- **Typ:** Postgres
- **Host:** `localhost` (wenn n8n + DB im selben Container) oder
  `db` / dein Container-Name (wenn beides im selben Docker-Network)
- **Database:** `primaflow`
- **User:** `n8n`
- **Password:** siehe `docker-compose.yml` / `.env`
- **Port:** `5432`
- **SSL:** aus (wenn beide im privaten Docker-Netz laufen)

### `Primaflow SMTP`

- **Typ:** SMTP
- **Host:** z. B. `smtp.resend.com` (Resend) ODER `smtp.mailbox.org`
  (DSGVO) ODER dein eigener Mailserver
- **Port:** `465` (SSL) oder `587` (STARTTLS)
- **User / Password:** wie vom Provider
- **SSL/TLS:** an
- **Sender-Default:** `noreply@primaflow.de` (muss beim Provider
  als verifizierte Absender-Adresse hinterlegt sein!)

> **Wichtig:** Das Workflow-JSON referenziert die Credentials über
> den Namen (`Primaflow Postgres` / `Primaflow SMTP`). Wenn du
> die Credentials anders benennst, öffne den importierten
> Workflow, klick auf den jeweiligen Node und wähle unten die
> richtige Credential aus.

## 3. Workflow importieren

1. n8n-UI → **Workflows** → oben rechts **„Import from File"**
2. `lead-handling.json` auswählen → importieren
3. **Active-Schalter rechts oben aktivieren** (sonst läuft der
   Webhook nicht!)
4. Die Webhook-URL steht jetzt unter dem Webhook-Node:
   `https://n8n.primaflow.de/webhook/primaflow-lead`
5. Diese URL als Env-Var in primaflow.de hinterlegen:

```bash
# .env.local (lokal) + in Vercel-Env-Vars (Production)
N8N_WEBHOOK_URL="https://n8n.primaflow.de/webhook/primaflow-lead"
```

## 4. Testlauf

Schnellster Sanity-Check ohne die Website zu bemühen — direkt curl
gegen den Webhook:

```bash
curl -X POST https://n8n.primaflow.de/webhook/primaflow-lead \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@beispiel.de",
    "interest": "web",
    "message": "Das ist ein Test-Lead aus dem README.",
    "source": "primaflow.de",
    "submittedAt": "2026-07-20T20:00:00.000Z",
    "userAgent": "curl/8.0",
    "referer": null
  }'
```

Wenn alles passt:
- Postgres `leads`-Tabelle enthält eine neue Zeile
- Du bekommst eine Mail an `info@primaflow.de`
- `test@beispiel.de` bekommt die Auto-Reply

## 5. Webhook absichern

Der Webhook-Node verlangt **Header Auth**. Nach dem Import in n8n ein
Credential vom Typ „Header Auth" mit dem Namen `Primaflow Webhook Secret`
anlegen (Name: `X-Webhook-Secret`, Value: derselbe Wert wie
`N8N_WEBHOOK_SECRET` der Website) und im Webhook-Node auswählen. Ohne
dieses Credential bleibt der Webhook offen — die URL steht in diesem
öffentlichen Repo, und der Workflow verschickt Mails an beliebige
Adressen. Zusätzlich möglich:

- **IP-Whitelist im Reverse-Proxy:** n8n.primaflow.de ist nur per
  Vercel-IP-Range erreichbar (in Nginx Proxy Manager konfigurierbar)
- **Captcha im Formular:** hCaptcha oder Cloudflare Turnstile vor
  dem Submit einbauen (zusätzlicher Refactor am Form-Component)

## Architektur-Notiz

Die primaflow.de-Website ist **dumm** — sie weiß nicht, was n8n tut
oder wie der Lead verarbeitet wird. Sie schickt nur einen POST ab
und prüft, ob 200 zurückkommt. Alle Geschäftslogik (Spam-Filter,
Lead-Scoring, CRM-Sync, Follow-up-Sequenzen) gehört in n8n. So
bleibt die Website klein und du kannst den Workflow jederzeit
erweitern, ohne das Frontend anzufassen.


## Projekt-Assistent: neue Anfrageverarbeitung (lokal vorbereitet)

`workflows/project-inquiry.json` ist ein zusätzlicher, inaktiver Importentwurf.
Er ersetzt bei Verwendung den bisherigen `lead-handling.json`-Endpunkt; nicht beide
für dieselbe Anfrage aufrufen.

Der Assistent funktioniert ohne n8n und ohne LLM vollständig im Browser. Er sendet
keine einzelnen Fragen, Antworten oder Suchbegriffe. Erst die vom Besucher ins
Kontaktformular übernommene, dort editierbare Zusammenfassung wird zusammen mit
Name, E-Mail und gewähltem Thema nach Klick auf „Nachricht senden“ übermittelt.
Es gibt keinen PDF-Upload und keine KI-Verarbeitung.

### Vorgesehener Ablauf

1. Webhook `POST /webhook/primaflow-project-inquiry` mit Header Auth.
2. Pflichtfelder und Längen prüfen; nur erlaubte Themen übernehmen.
3. Anfrage in der oben beschriebenen Tabelle `leads` speichern. SQL-Werte werden
   als Query-Parameter gebunden, nicht in den SQL-Text eingesetzt.
4. Erst nach erfolgreichem Insert mit `{"accepted": true}` antworten.
5. Interne Text-Mail an Roman schicken. Keine automatische Mail an den Besucher.

Die Bestätigung bedeutet „gespeichert“, nicht „Benachrichtigung zugestellt“.
Scheitert die Mail nach dem Insert, bleibt die Anfrage in der Datenbank.
Fehlerüberwachung und Wiederaufnahme der internen Benachrichtigung müssen für den
VPS-Betrieb eingerichtet werden. Bei einem Timeout nach dem Speichern kann ein
erneuter Versand eine doppelte Anfrage erzeugen; es gibt noch keine persistente
Idempotenz-Verwaltung. Die Website wiederholt daher nicht automatisch.

### Einrichtung auf dem VPS, wenn die Veröffentlichung ansteht

- Tabelle `leads` aus dem vorhandenen Schema anlegen oder prüfen.
- JSON in n8n importieren. Der Workflow ist inaktiv und enthält keine Credentials.
- Am Webhook ein Header-Auth-Credential auswählen: Header `X-Webhook-Secret`, Wert
  ein eigener geheimer Wert. Ohne gültiges Credential darf der Workflow nicht
  aktiviert werden.
- Am Postgres-Node die Datenbank-Credentials auswählen.
- Am Mail-Node SMTP-Credentials, zulässigen Absender und internen Empfänger prüfen.
- Website und n8n können im gemeinsamen privaten Docker-Netz kommunizieren:
  `http://n8n:5678/webhook/primaflow-project-inquiry` ist nur ein Beispiel.
  Der Service-Name muss zur tatsächlichen Konfiguration passen. `localhost`
  im Website-Container bezeichnet nicht den n8n-Container.
- Bei einer öffentlichen Verbindung HTTPS verwenden. Den n8n-Editor nicht für die
  Website freigeben; die Website braucht nur den konkreten Webhook.
- Servervariablen `N8N_WEBHOOK_URL`, `N8N_WEBHOOK_SECRET` und nach einem kontrollierten
  Test `N8N_CONTACT_ENABLED=true` setzen. Keine dieser Variablen bekommt ein
  `NEXT_PUBLIC_`-Präfix. Solange `enabled` nicht exakt `true` ist, wird nichts gesendet.
- Workflow aktivieren und Zustellung, Datenbankeintrag, Fehlerfall und Timeout mit
  Testdaten prüfen. In dieser Änderung wurde kein produktiver Webhook aufgerufen.

Erfolgreiche und fehlgeschlagene Ausführungsdaten werden im neuen Entwurf nicht
in der n8n-Ausführungshistorie gespeichert. Manuelle Testausführungen können dennoch
Daten zeigen/speichern. Aufbewahrung, Backups, Logs und die Datenschutzerklärung
müssen zur tatsächlichen Einrichtung passen.

Der API-Endpunkt begrenzt die Payload auf 16 KiB, validiert Felder und erlaubt
fünf Anfragen pro IP in zehn Minuten. Das vorhandene Rate-Limit liegt im Speicher
eines Website-Prozesses; bei mehreren Instanzen und hinter einem Proxy müssen
IP-Header und ein gemeinsamer Rate-Limit-Speicher passend konfiguriert werden.

### Weitere sinnvolle Ausbauschritte

- Themen aus dem Formular gezielt verschiedenen Bearbeitungslisten zuordnen.
- Interne Erinnerung für unbearbeitete Anfragen, sobald eine Statusverwaltung existiert.
- Fehlerworkflow für fehlgeschlagene interne Benachrichtigungen.
- PDF-Verarbeitung als eigener Ablauf mit Upload-Prüfung, separatem Speicher und
  ausdrücklicher Freigabe. Der Assistent behauptet nicht, dass dieser Ablauf läuft.

Quellen für die Import-Konfiguration:
[Webhook](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/),
[Respond to Webhook](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.respondtowebhook/).
