"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { BRIEF_EVENT, summaryText, type Brief, type Summary } from "@/lib/projectAssistant";
import Section from "@/components/layout/Section/Section";
import { Text, Flex, Grid, Box, TextField, TextArea, Select } from "@radix-ui/themes";
import ContactChannels from "@/components/ui/ContactChannels/ContactChannels";
import styles from "./Contact.module.scss";

// Felder, die wir an /api/contact (und damit an n8n) senden.
// Reihenfolge & Namen müssen mit dem n8n-Workflow (n8n/workflows/lead-handling.json)
// übereinstimmen — sonst greift die "Set"-Node ins Leere.
type ContactPayload = {
  name: string;
  email: string;
  interest: string; // automation | web | design | infra | other
  message: string;
  website: string; // Honeypot — muss leer bleiben, fuer Menschen unsichtbar
};

const initialState: ContactPayload = {
  name: "",
  email: "",
  interest: "",
  message: "",
  website: "",
};

export default function Contact() {
  const [form, setForm] = useState<ContactPayload>(initialState);
  const [status, setStatus] = useState<
    | { kind: "idle" }
    | { kind: "submitting" }
    | { kind: "ok" }
    | { kind: "error"; message: string }
  >({ kind: "idle" });
  const sectionRef = useRef<HTMLDivElement>(null);

  const [summary, setSummary] = useState<Summary | null>(null);
  const summaryBlock = summary ? summaryText(summary) : "";
  useEffect(() => {
    const receive = (event: Event) => {
      const brief = (event as CustomEvent<Brief>).detail;
      if (!brief?.summary || !["web", "automation", "infra", "design", "other"].includes(brief.interest)) return;
      setSummary(brief.summary);
      setStatus({ kind: "idle" });
    };
    window.addEventListener(BRIEF_EVENT, receive);
    return () => window.removeEventListener(BRIEF_EVENT, receive);
  }, []);


  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.12 },
    );

    const reveals = sectionRef.current?.querySelectorAll(".reveal") ?? [];
    reveals.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const update = <K extends keyof ContactPayload>(key: K, value: ContactPayload[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status.kind === "submitting") return; // Doppel-Submit verhindern

    const message = [form.message.trim(), summaryBlock].filter(Boolean).join("\n\n");
    if (message.length > 6000) {
      setStatus({ kind: "error", message: "Deine Nachricht und die Chat-Zusammenfassung sind zusammen zu lang. Kürze bitte die Nachricht oder entferne die Zusammenfassung." });
      return;
    }

    setStatus({ kind: "submitting" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, message }),
      });
      if (!res.ok) {
        const detail = await res.json().catch(() => null);
        throw new Error(typeof detail?.error === "string" ? detail.error : "Der Versand ist gerade nicht möglich.");
      }
      setStatus({ kind: "ok" });
      setForm(initialState);
      setSummary(null);
    } catch (err) {
      setStatus({
        kind: "error",
        message: err instanceof Error ? err.message : "Unbekannter Fehler",
      });
    }
  };

  const submitting = status.kind === "submitting";
  const submitted = status.kind === "ok";

  return (
    <Section
      id="contact"
      title="Lass uns reden."
      className={styles.contact}
    >
      <div ref={sectionRef}>
        <div className={styles.contactCard}>
          {!submitted && (
            <div className={`${styles.intro} ${summary ? styles.introWithBrief : ""}`}>
            <p className={`${styles.sub} reveal`}>
              Du hast ein Projekt, ein Problem oder eine Idee? Schreib mir.
              Ich melde mich persönlich bei dir.
            </p>
            <ContactChannels />
            {summary && (
              <div id="chat-summary" className={styles.brief} role="status">
                <div className={styles.briefHead}>
                  <span>✦ Aus deinem Chat</span>
                  <button type="button" onClick={() => setSummary(null)} disabled={submitting}>Entfernen</button>
                </div>
                <strong>{summary.title}</strong>
                <p>{summary.goal}</p>
                {summary.points.length > 0 && <dl>{summary.points.map((point) => <div key={point.label}><dt>{point.label}</dt><dd>{point.value}</dd></div>)}</dl>}
                {summary.open.length > 0 && <p className={styles.briefOpen}>Noch offen: {summary.open.join(", ")}</p>}
                {summary.note && <blockquote>{summary.note}</blockquote>}
              </div>
            )}
            </div>
          )}

          {submitted ? (
            // Kein `reveal` hier: der IntersectionObserver läuft nur beim Mount und
            // würde dieses nachträglich gerenderte Element nie sichtbar schalten.
            <div className={styles.success}>
              <p>Danke, deine Nachricht ist angekommen!</p>
              <p className={styles.successHint}>
                Deine Anfrage wurde an die Verarbeitung übergeben.
                Ich schaue sie mir persönlich an.
              </p>
            </div>
          ) : (
            <form id="contact-form" className={`${styles.form} reveal`} onSubmit={handleSubmit} noValidate>
              {/* Honeypot: fuer Menschen unsichtbar (off-screen, nicht display:none,
                  damit simple Bot-Checks es trotzdem ausfuellen), fuer Screenreader
                  per aria-hidden ausgeblendet. */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={form.website}
                onChange={(e) => update("website", e.target.value)}
                style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", opacity: 0 }}
              />
              <Grid columns={{ initial: "1", md: "2" }} gap="4" mb="4">
                <Flex direction="column" gap="1">
                  <Text size="2" weight="bold" className={styles.label}>Name</Text>
                  <TextField.Root
                    id="contact-name"
                    aria-label="Name"
                    maxLength={120}
                    placeholder="Max Mustermann"
                    required
                    size="3"
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    disabled={submitting}
                  />
                </Flex>
                <Flex direction="column" gap="1">
                  <Text size="2" weight="bold" className={styles.label}>E-Mail</Text>
                  <TextField.Root
                    type="email"
                    aria-label="E-Mail"
                    maxLength={254}
                    placeholder="max@beispiel.de"
                    required
                    size="3"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    disabled={submitting}
                  />
                </Flex>
              </Grid>

              <Flex direction="column" gap="1" mb="4">
                <Text size="2" weight="bold" className={styles.label}>Ich interessiere mich für … (optional)</Text>
                <Select.Root
                  size="3"
                  value={form.interest}
                  onValueChange={(v) => update("interest", v === "none" ? "" : v)}
                  disabled={submitting}
                >
                  <Select.Trigger aria-label="Interesse (optional)" placeholder="Keine Angabe" />
                  <Select.Content>
                    <Select.Item value="none">Keine Angabe</Select.Item>
                    <Select.Item value="automation">Workflow-Automatisierung</Select.Item>
                    <Select.Item value="web">Web-Entwicklung</Select.Item>
                    <Select.Item value="design">Content & Design</Select.Item>
                    <Select.Item value="infra">Infrastruktur & Hosting</Select.Item>
                    <Select.Item value="other">Mehreres / Noch unklar</Select.Item>
                  </Select.Content>
                </Select.Root>
              </Flex>

              <Flex direction="column" gap="1" mb="6">
                <Text size="2" weight="bold" className={styles.label}>{summary ? "Möchtest du noch etwas ergänzen? (optional)" : "Nachricht"}</Text>
                <TextArea
                  id="contact-message"
                  aria-label="Nachricht"
                  maxLength={Math.max(0, 6000 - (summaryBlock ? summaryBlock.length + 2 : 0))}
                  placeholder={summary ? "Zum Beispiel, wann ich dich am besten erreiche …" : "Kurze Beschreibung deines Projekts oder deiner Anfrage …"}
                  size="3"
                  required={!summary}
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  disabled={submitting}
                />
              </Flex>

              {status.kind === "error" && (
                <Box mb="4" className={styles.errorBox} role="alert">
                  <Text size="2" color="red">
                    {status.message} <a href="mailto:info@primaflow.de">E-Mail öffnen</a>
                  </Text>
                </Box>
              )}

              <p className={styles.successHint}>Erst mit „Nachricht senden“ werden deine Angaben an den Website-Server und die eingerichtete Anfrageverarbeitung übermittelt. <a href="/datenschutz">Datenschutz</a></p>
              <Flex justify="end" mt="5">
                <button type="submit" className="btn btn--primary" disabled={submitting}>
                  {submitting ? "Wird gesendet …" : "Nachricht senden"}
                </button>
              </Flex>
            </form>
          )}
        </div>
      </div>
    </Section>
  );
}
