"use client";

import { useEffect, useState, type FormEvent } from "react";
import { OpenAssistantButton } from "@/components/sections/ProjectAssistant/ProjectAssistant";
import { detectTemplates } from "@/lib/assistantChat";
import styles from "./WorkflowDemo.module.scss";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Starts right away (the visitor just chose this workflow) and counts to `total`. -1 means it was reset. */
function useSteps(total: number) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (step < 0 || step >= total) return;
    const timer = setTimeout(() => setStep(step + 1), reducedMotion() ? 0 : 750);
    return () => clearTimeout(timer);
  }, [step, total]);
  return { step, start: () => setStep(0), reset: () => setStep(-1), running: step >= 0 && step < total, done: step >= total };
}

function Steps({ names, step }: { names: string[]; step: number }) {
  return (
    <ol className={styles.steps}>
      {names.map((name, index) => (
        <li key={name} data-state={step > index ? "done" : step === index ? "active" : "waiting"}>
          <span aria-hidden="true">{step > index ? "✓" : index + 1}</span>{name}
        </li>
      ))}
    </ol>
  );
}

const samples = [
  { name: "Familie Petersen", text: "Wir hätten gern eine neue Website für unseren Malerbetrieb." },
  { name: "Jana Wulf", text: "Ich verleihe Hochzeitsdeko und möchte Buchungen online annehmen." },
  { name: "Autohaus Brandt", text: "Wir tippen jeden Tag Lieferscheine ab. Geht das einfacher?" },
];

function InquiryDemo() {
  const [request, setRequest] = useState(samples[0]);
  const [sent, setSent] = useState(samples[0]);
  const { step, start, reset, running, done } = useSteps(4);
  const topic = detectTemplates(sent.text)[0]?.title ?? "Noch zuordnen";

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!request.text.trim()) return;
    setSent({ name: request.name.trim() || "Ohne Namen", text: request.text.trim() });
    start();
  };
  const edit = (next: typeof request) => { setRequest(next); reset(); };

  return (
    <div className={styles.stage}>
      <form className={styles.input} onSubmit={submit}>
        <h3>Eine Anfrage kommt rein</h3>
        <div className={styles.samples} role="group" aria-label="Beispiel wählen">
          {samples.map((sample) => (
            <button key={sample.name} type="button" aria-pressed={request.text === sample.text} onClick={() => edit(sample)} disabled={running}>{sample.name}</button>
          ))}
        </div>
        <label htmlFor="demo-name">Name</label>
        <input id="demo-name" value={request.name} maxLength={60} onChange={(event) => edit({ ...request, name: event.target.value })} disabled={running} autoComplete="off" />
        <label htmlFor="demo-text">Nachricht. Schreib gern etwas Eigenes.</label>
        <textarea id="demo-text" rows={3} value={request.text} maxLength={300} onChange={(event) => edit({ ...request, text: event.target.value })} disabled={running} />
        <button type="submit" className={styles.run} disabled={running || !request.text.trim()}>{running ? "Läuft …" : done ? "Noch einmal" : "Ablauf starten"}</button>
      </form>

      <div className={styles.output}>
        <h3>Das passiert von allein</h3>
        <Steps step={step} names={["Anfrage annehmen", "Thema erkennen", "In die Übersicht eintragen", "Bescheid geben"]} />
        <div className={styles.results} aria-live="polite">
          {step < 2 && <p className={styles.idle}>{step < 0 ? "Starte den Ablauf und sieh zu, wie sich die Übersicht füllt." : "Einen Moment …"}</p>}
          {step >= 2 && (
            <dl className={styles.record}>
              <div><dt>Von</dt><dd>{sent.name}</dd></div>
              <div><dt>Thema</dt><dd>{topic}</dd></div>
              {step >= 3 && <div><dt>Status</dt><dd><span className={styles.badge}>Neu</span></dd></div>}
            </dl>
          )}
          {done && (
            <>
              <p className={styles.message}><strong>An dich</strong>Neue Anfrage von {sent.name}: {topic}.</p>
              <p className={styles.message}><strong>An {sent.name}</strong>Danke, deine Nachricht ist angekommen. Wir melden uns.</p>
            </>
          )}
        </div>
        {done && <OpenAssistantButton topic="inquiries" className={styles.next} label="So etwas für meinen Betrieb planen" />}
      </div>
    </div>
  );
}

const fields = [
  { label: "Lieferant", value: "Nordholz Baustoffe" },
  { label: "Lieferdatum", value: "12.03.2026" },
  { label: "Position 1", value: "40 × Dachlatte 3 m" },
  { label: "Position 2", value: "12 × Schraubenpaket" },
];

function DocumentDemo() {
  const { step, start, reset, running, done } = useSteps(fields.length);
  const [amount, setAmount] = useState("");
  const [approved, setApproved] = useState(false);

  const restart = () => { setAmount(""); setApproved(false); if (done) { reset(); } else { start(); } };
  const approve = (event: FormEvent) => { event.preventDefault(); if (amount.trim()) setApproved(true); };
  const mark = (index: number) => (step > index ? "read" : undefined);

  return (
    <div className={styles.stage}>
      <div className={styles.input}>
        <h3>Ein Lieferschein als PDF</h3>
        <div className={styles.paper}>
          <p className={styles.paperHead}><mark data-state={mark(0)}>Nordholz Baustoffe</mark></p>
          <p>Lieferschein vom <mark data-state={mark(1)}>12.03.2026</mark></p>
          <ul>
            <li><mark data-state={mark(2)}>40 × Dachlatte 3 m</mark></li>
            <li><mark data-state={mark(3)}>12 × Schraubenpaket</mark></li>
            <li><mark data-state={done ? "unsure" : undefined}><span className={styles.smudge}>18</span> × Dämmplatte</mark></li>
          </ul>
        </div>
        <button type="button" className={styles.run} onClick={restart} disabled={running}>{running ? "Liest …" : done ? "Zurücksetzen" : "Lieferschein auslesen"}</button>
      </div>

      <div className={styles.output}>
        <h3>Daraus wird eine Tabelle</h3>
        <div className={styles.results} aria-live="polite">
          {step < 1 && <p className={styles.idle}>{step < 0 ? "Vier Angaben sind gut lesbar. Bei einer brauchst du kurz hinzuschauen." : "Einen Moment …"}</p>}
          {step >= 1 && (
            <dl className={styles.record}>
              {fields.slice(0, step).map((field) => <div key={field.label}><dt>{field.label}</dt><dd>{field.value}</dd></div>)}
              {done && approved && <div><dt>Position 3</dt><dd>{amount.trim()} × Dämmplatte</dd></div>}
            </dl>
          )}
          {done && !approved && (
            <form className={styles.check} onSubmit={approve}>
              <label htmlFor="demo-amount">Die Menge bei „Dämmplatte“ ist verwischt. Was steht da?</label>
              <div>
                <input id="demo-amount" inputMode="numeric" maxLength={4} value={amount} onChange={(event) => setAmount(event.target.value.replace(/\D/g, ""))} placeholder="Menge" autoComplete="off" />
                <button type="submit" disabled={!amount}>Freigeben</button>
              </div>
            </form>
          )}
          {approved && <p className={styles.message}><strong>Freigegeben</strong>Fünf Angaben übernommen, eine davon hast du geprüft.</p>}
        </div>
        {approved && <OpenAssistantButton topic="documents" className={styles.next} label="So etwas für meinen Betrieb planen" />}
      </div>
    </div>
  );
}

export default function WorkflowDemo() {
  const [active, setActive] = useState<"inquiry" | "document" | null>(null);
  return (
    <div className={styles.demo} data-open={active !== null} data-glow>
      <div className={styles.switch} role="group" aria-label="Ablauf wählen">
        <button type="button" aria-pressed={active === "inquiry"} onClick={() => setActive("inquiry")}>Anfrage bearbeiten</button>
        <button type="button" aria-pressed={active === "document"} onClick={() => setActive("document")}>Lieferschein auslesen</button>
      </div>
      {active === "inquiry" && <InquiryDemo />}
      {active === "document" && <DocumentDemo />}
      {active && <p className={styles.honest}>Nachgestellt mit Beispieldaten. Alles läuft nur in deinem Browser, es wird nichts gesendet oder gespeichert.</p>}
    </div>
  );
}
