"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import Section from "@/components/layout/Section/Section";
import { BRIEF_EVENT, createBrief, findAnswers, knowledge, templates, type KnowledgeEntry } from "@/lib/projectAssistant";
import styles from "./ProjectAssistant.module.scss";

export default function ProjectAssistant() {
  const [open, setOpen] = useState(false);
  const [panelView, setPanelView] = useState<"project" | "knowledge">("project");
  const [templateId, setTemplateId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [note, setNote] = useState("");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<KnowledgeEntry[]>([]);
  const [asked, setAsked] = useState(false);
  const [transferred, setTransferred] = useState(false);
  const conversationRef = useRef<HTMLDivElement>(null);
  const template = templates.find((item) => item.id === templateId);
  const step = template?.questions.findIndex((q) => !answers[q.id]) ?? -1;
  const question = template && step >= 0 ? template.questions[step] : undefined;
  const brief = template ? createBrief(template, answers, note) : undefined;

  useEffect(() => {
    if (templateId && (!open || panelView === "project")) conversationRef.current?.focus({ preventScroll: true });
  }, [templateId, step, open, panelView]);

  const chooseTemplate = (id: string) => {
    setTemplateId(id); setAnswers({}); setNote(""); setTransferred(false);
  };
  const search = (event: FormEvent) => {
    event.preventDefault(); setResults(findAnswers(query)); setAsked(true);
  };
  const transfer = () => {
    if (!brief) return;
    window.dispatchEvent(new CustomEvent(BRIEF_EVENT, { detail: brief }));
    setTransferred(true);
    setOpen(false);
    document.getElementById("contact")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    document.getElementById("contact-message")?.focus({ preventScroll: true });
  };

  const assistantBody = (
      <div className={styles.layout}>
        <div className={styles.guide}>
          <div className={styles.head}><span className={styles.dot} aria-hidden="true" /><p>Projekt-Assistent <span>/ ohne LLM</span></p></div>
          {!template ? (
            <>
              <h3>Wo möchtest du anfangen?</h3>
              <p>Wähle die Aufgabe, die deinem Vorhaben am nächsten kommt.</p>
              <div className={styles.templates}>{templates.map((item) => (
                <button key={item.id} type="button" onClick={() => chooseTemplate(item.id)}><strong>{item.title}<span aria-hidden="true"> ↗</span></strong><span>{item.description}</span></button>
              ))}</div>
            </>
          ) : (
            <>
              <div className={styles.guideTitle}><h3>{template.title}</h3><button type="button" onClick={() => { setTemplateId(null); setTransferred(false); }}>Anderes Thema</button></div>
              <div ref={conversationRef} tabIndex={-1} aria-live="polite" aria-atomic="true" className={styles.conversation}>
                {question ? (
                  <fieldset key={question.id} className={styles.question}>
                    <legend><span>Frage {step + 1} von {template.questions.length}</span>{question.label}</legend>
                    <div className={styles.options}>{[...question.options, ...(question.options.includes("Noch offen") ? [] : ["Noch offen"])].map((option) => <button key={option} type="button" onClick={() => setAnswers((prev) => ({ ...prev, [question.id]: option }))}>{option}</button>)}</div>
                    {step > 0 && <button className={styles.back} type="button" onClick={() => setAnswers((prev) => { const next = { ...prev }; delete next[template.questions[step - 1].id]; return next; })}>← Vorherige Frage</button>}
                  </fieldset>
                ) : (
                  <div className={styles.result}>
                    <h4>Ein möglicher erster Schritt</h4>
                    <p>{template.recommendation}</p>
                    {template.project && <a href={template.project.href} {...(template.project.href.startsWith("https:") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{template.project.title} ↗</a>}
                    <label htmlFor="assistant-note">Was möchtest du ergänzen? <span>(optional)</span></label>
                    <textarea id="assistant-note" maxLength={1500} rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Zum Beispiel die Programme, mit denen du heute arbeitest. Keine Zugangsdaten oder vertraulichen Angaben." />
                    <details><summary>Deine vorbereitete Anfrage ansehen</summary><pre>{brief?.message}</pre></details>
                    <button className="btn btn--primary" type="button" onClick={transfer} disabled={transferred}>{transferred ? "Ins Formular übernommen" : "Ins Kontaktformular übernehmen"}</button>
                    <p className={styles.hint}>{transferred ? "Übernommen. Bitte prüfe die Angaben im Kontaktformular. Es wurde noch nichts gesendet." : "Überträgt nur die Zusammenfassung in das Formular auf dieser Seite. Name und E-Mail ergänzt du dort. Es wird noch nichts gesendet."}</p>
                    <button className={styles.back} type="button" onClick={() => { setAnswers((prev) => { const next = { ...prev }; delete next[template.questions[template.questions.length - 1].id]; return next; }); setTransferred(false); }}>← Angaben ändern</button>
                  </div>
                )}
              </div>
              {Object.keys(answers).length > 0 && <dl className={styles.answers}>{template.questions.filter((q) => answers[q.id]).map((q) => <div key={q.id}><dt>{q.label}</dt><dd>{answers[q.id]}</dd></div>)}</dl>}
            </>
          )}
        </div>
        <aside className={styles.knowledge} aria-label="Fragen und hinterlegte Antworten">
          <p className={styles.kicker}>Kurz nachgefragt</p><h3>Was möchtest du wissen?</h3>
          <form onSubmit={search} className={styles.search}>
            <label htmlFor="assistant-query">Frage oder Stichwort</label>
            <div><input id="assistant-query" maxLength={500} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="z. B. Kosten, PDF, Datenschutz" /><button type="submit" disabled={!query.trim()} aria-label="Hinterlegte Antworten suchen">Suchen</button></div>
          </form>
          <div className={styles.searchResults} aria-live="polite" aria-atomic="true">
            {asked && (results.length ? <><p className={styles.hint}>Passende hinterlegte Antworten:</p>{results.map((entry) => <article key={entry.id}><h4>{entry.question}</h4><p>{entry.answer}</p>{entry.href && <a href={entry.href} {...(entry.href.startsWith("https:") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>Mehr dazu ↗</a>}</article>)}</> : <p>Dazu habe ich keine passende Antwort hinterlegt. Formuliere deine Frage mit anderen Stichworten oder <a href="#contact">frage Roman direkt</a>.</p>)}
          </div>
          <details className={styles.library}><summary>Alle {knowledge.length} Fragen durchstöbern</summary>{Array.from(new Set(knowledge.map((item) => item.category))).map((category) => <div key={category}><h4>{category}</h4>{knowledge.filter((item) => item.category === category).map((entry) => <details key={entry.id}><summary>{entry.question}</summary><p>{entry.answer}</p>{entry.href && <a href={entry.href} {...(entry.href.startsWith("https:") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>Mehr dazu ↗</a>}</details>)}</div>)}</details>
          <p className={styles.privacy}>Keine Cloud-KI, keine automatische Chatübertragung, kein gespeicherter Chatverlauf. Deine Eingaben bleiben bis zum Absenden des Kontaktformulars auf dieser Seite. Neuladen setzt den Assistenten zurück.</p>
        </aside>
      </div>
  );

  return (
    <Dialog.Root open={open} onOpenChange={setOpen} modal={false}>
      <Section id="assistant" title="Was hast du vor? Lass uns sortieren." className={styles.section}>
        <p className={styles.intro}>Mein Projekt-Assistent hilft dir beim Einstieg. Mit festen Fragen und hinterlegtem Wissen, ohne KI-Modell. Du entscheidest, ob daraus eine Anfrage wird.</p>
        {open ? <div className={styles.inlineNotice}><p>Dein Assistent ist gerade rechts im Chatfenster geöffnet. Deine bisherigen Angaben bleiben beim Wechsel erhalten.</p><button className="btn" type="button" onClick={() => setOpen(false)}>Hier im Abschnitt weitermachen</button></div> : assistantBody}
      </Section>
      <Dialog.Trigger asChild>
        <button type="button" className={styles.launcher} aria-label={open ? "Projekt-Assistent schließen" : "Projekt-Assistent öffnen"}>
          {!open && <span className={styles.launcherLabel}>Eine Idee?</span>}
          {open ? <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg> : <svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M25 5H7a4 4 0 0 0-4 4v11a4 4 0 0 0 4 4h3v5l7-5h8a4 4 0 0 0 4-4V9a4 4 0 0 0-4-4Z" /><path d="m10 17 5-5 6 5" /><circle cx="10" cy="17" r="1.5" /><circle cx="15" cy="12" r="1.5" /><circle cx="21" cy="17" r="1.5" /></svg>}
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Content className={styles.panel} data-view={panelView} aria-describedby="assistant-panel-description" onCloseAutoFocus={(event) => { if (transferred) event.preventDefault(); }}>
          <div className={styles.panelHeader}>
            <div className={styles.avatar} aria-hidden="true">P<span>↗</span></div>
            <div><Dialog.Title className={styles.panelTitle}>Deine Idee. Nächster Schritt.</Dialog.Title><Dialog.Description id="assistant-panel-description" className={styles.panelDescription}>Primaflow · Projekt-Assistent ohne KI-Modell</Dialog.Description></div>
            <Dialog.Close className={styles.close} aria-label="Chatfenster schließen"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg></Dialog.Close>
          </div>
          <div className={styles.panelNav} aria-label="Bereich im Assistenten">
            <button type="button" aria-pressed={panelView === "project"} onClick={() => setPanelView("project")}>Projekt planen</button>
            <button type="button" aria-pressed={panelView === "knowledge"} onClick={() => setPanelView("knowledge")}>Fragen & Antworten</button>
          </div>
          <div className={styles.panelScroll} onClick={(event) => { if ((event.target as HTMLElement).closest('a[href^="#"]')) setOpen(false); }}>
            {assistantBody}
          </div>
          <p className={styles.panelFooter}>Hinterlegte Antworten. Kein Live-Chat mit Roman.</p>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
