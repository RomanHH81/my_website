"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { createPortal } from "react-dom";
import * as Dialog from "@radix-ui/react-dialog";
import { FLOATING_DOCK_ID } from "@/components/layout/FloatingDock/FloatingDock";
import { chatBrief, emptyState, greeting, hasContent, respond, startTemplate, summaryReply, type BotReply, type Chip, type Turn } from "@/lib/assistantChat";
import { BRIEF_EVENT, findTemplate } from "@/lib/projectAssistant";
import styles from "./ProjectAssistant.module.scss";

const OPEN_EVENT = "primaflow:open-assistant";
const noSubscription = () => () => {};
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

type Message = { id: number; from: "bot"; reply: BotReply } | { id: number; from: "user"; text: string };
const firstMessage: Message = { id: 0, from: "bot", reply: greeting };

export function OpenAssistantButton({ label = "Projekt-Assistent starten", className = "btn", topic }: { label?: string; className?: string; topic?: string }) {
  return <button type="button" className={className} onClick={() => window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: topic }))}>{label}</button>;
}

/** Writes a reply word by word. Screen readers get the whole text at once. */
function TypedText({ text, onDone }: { text: string; onDone: () => void }) {
  const [length, setLength] = useState(0);
  const parts = text.split(/(?<=\s)/);
  const finished = length >= parts.length;

  useEffect(() => {
    if (finished) {
      onDone();
      return;
    }
    const timer = setTimeout(() => setLength(reducedMotion() ? parts.length : length + 1), 24);
    return () => clearTimeout(timer);
  }, [length, finished, parts.length, onDone]);

  return (
    <>
      <span className={styles.srOnly}>{text}</span>
      <span aria-hidden="true">{parts.slice(0, length).join("")}{!finished && <span className={styles.caret} />}</span>
    </>
  );
}

export default function ProjectAssistant() {
  const [open, setOpen] = useState(false);
  const dock = useSyncExternalStore(noSubscription, () => document.getElementById(FLOATING_DOCK_ID), () => null);
  const [messages, setMessages] = useState<Message[]>([firstMessage]);
  const [chat, setChat] = useState(emptyState);
  const [draft, setDraft] = useState("");
  const [thinking, setThinking] = useState(false);
  const [typedId, setTypedId] = useState(-1);
  const transferringFocus = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const nextId = useRef(1);
  const last = messages[messages.length - 1];

  useEffect(() => {
    const show = (event: Event) => {
      setOpen(true);
      const template = findTemplate((event as CustomEvent<string | undefined>).detail ?? null);
      if (!template) return;
      clearTimeout(timer.current);
      setThinking(false);
      setChat((previous) => startTemplate(previous, template.id).state);
      setMessages((previous) => [
        ...previous,
        { id: nextId.current++, from: "user", text: template.title },
        { id: nextId.current++, from: "bot", reply: startTemplate(emptyState, template.id).reply },
      ]);
    };
    window.addEventListener(OPEN_EVENT, show);
    return () => {
      window.removeEventListener(OPEN_EVENT, show);
      clearTimeout(timer.current);
    };
  }, []);

  // Keep the start of the newest message in view.
  useEffect(() => {
    const log = logRef.current;
    const newest = log?.lastElementChild as HTMLElement | null;
    if (!open || !log || !newest || messages.length < 2) return;
    // A summary ends with the question whether to get in touch, so show its end.
    const summary = last.from === "bot" && last.reply.summary && !thinking;
    log.scrollTop = summary ? log.scrollHeight : newest.offsetTop - 12;
  }, [open, messages, last, thinking, typedId]);

  const answer = (said: string, turn: Turn) => {
    setMessages((previous) => [...previous, { id: nextId.current++, from: "user", text: said }]);
    setChat(turn.state);
    setThinking(true);
    timer.current = setTimeout(() => {
      setThinking(false);
      setMessages((previous) => [...previous, { id: nextId.current++, from: "bot", reply: turn.reply }]);
    }, reducedMotion() ? 0 : 500 + Math.min(turn.reply.text.length * 3, 700));
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const said = draft.trim();
    if (!said || thinking) return;
    setDraft("");
    answer(said, respond(chat, said));
  };

  const transfer = () => {
    window.dispatchEvent(new CustomEvent(BRIEF_EVENT, { detail: chatBrief(chat) }));
    transferringFocus.current = true;
    setOpen(false);
    // On narrow screens show the transferred summary before the form.
    const narrow = window.matchMedia("(max-width: 60rem)").matches;
    requestAnimationFrame(() => {
      const target = narrow ? "chat-summary" : "contact";
      (document.getElementById(target) ?? document.getElementById("contact"))?.scrollIntoView({ behavior: reducedMotion() ? "instant" : "smooth" });
    });
    if (window.matchMedia("(pointer: fine)").matches) document.getElementById("contact-name")?.focus({ preventScroll: true });
  };

  const pick = (chip: Chip) => {
    if (chip.transfer) return transfer();
    if (chip.write) return inputRef.current?.focus();
    if (thinking) return;
    if (chip.summarize) return answer(chip.label, { state: chat, reply: summaryReply(chat) });
    if (chip.templateId) return answer(chip.label, startTemplate(chat, chip.templateId));
    answer(chip.label, respond(chat, chip.send ?? chip.label));
  };

  const restart = () => {
    clearTimeout(timer.current);
    setThinking(false);
    setChat(emptyState);
    setMessages([{ ...firstMessage, id: nextId.current++ }]);
    setDraft("");
    if (logRef.current) logRef.current.scrollTop = 0;
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen} modal={false}>
      {dock && createPortal(
        <Dialog.Trigger asChild>
          <button type="button" className={styles.launcher} aria-label={open ? "Projekt-Assistent schließen" : "Projekt-Assistent öffnen"}>
            {!open && <span className={styles.launcherLabel} style={{ position: "absolute", top: "auto", left: "auto", right: "50%", bottom: "calc(100% + 12px)", transform: "translateX(50%)" }}>Eine Idee?</span>}
            {open ? <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg> : <svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M25 5H7a4 4 0 0 0-4 4v11a4 4 0 0 0 4 4h3v5l7-5h8a4 4 0 0 0 4-4V9a4 4 0 0 0-4-4Z" /><path d="m10 17 5-5 6 5" /><circle cx="10" cy="17" r="1.5" /><circle cx="15" cy="12" r="1.5" /><circle cx="21" cy="17" r="1.5" /></svg>}
          </button>
        </Dialog.Trigger>,
        dock,
      )}
      <Dialog.Portal container={dock}>
        <Dialog.Content
          className={styles.panel}
          aria-describedby="assistant-panel-description"
          onOpenAutoFocus={(event) => {
            // On touch screens focusing the field would open the keyboard over the topics.
            if (!window.matchMedia("(pointer: fine)").matches) return;
            event.preventDefault();
            inputRef.current?.focus();
          }}
          onCloseAutoFocus={(event) => { if (transferringFocus.current) { event.preventDefault(); transferringFocus.current = false; } }}
        >
          <div className={styles.panelHeader}>
            <div className={styles.avatar} aria-hidden="true">✦</div>
            <div>
              <Dialog.Title className={styles.panelTitle}>Primaflow Assistent</Dialog.Title>
              <Dialog.Description id="assistant-panel-description" className={styles.panelDescription}><span className={styles.online} aria-hidden="true" />Automatischer Chat · antwortet sofort</Dialog.Description>
            </div>
            <button type="button" className={styles.iconButton} onClick={restart} aria-label="Neues Gespräch" title="Neues Gespräch"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v4h4" /></svg></button>
            <Dialog.Close className={styles.iconButton} aria-label="Chatfenster schließen"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg></Dialog.Close>
          </div>
          <div ref={logRef} className={styles.log} role="log" aria-live="polite" onClick={(event) => { if ((event.target as HTMLElement).closest('a[href^="#"]')) setOpen(false); }}>
            {messages.map((message) => {
              if (message.from === "user") return <p key={message.id} className={styles.user}>{message.text}</p>;
              const { reply } = message;
              const typing = message === last && typedId !== message.id;
              return (
                <div key={message.id} className={styles.turn}>
                  <p className={styles.bot}>{typing ? <TypedText text={reply.text} onDone={() => setTypedId(message.id)} /> : reply.text}</p>
                  {!typing && reply.summary && (
                    <div className={styles.summary}>
                      <strong>{reply.summary.title}</strong>
                      <p>{reply.summary.goal}</p>
                      {reply.summary.points.length > 0 && <dl>{reply.summary.points.map((point) => <div key={point.label}><dt>{point.label}</dt><dd>{point.value}</dd></div>)}</dl>}
                      {reply.summary.open.length > 0 && <p className={styles.open}>Noch offen: {reply.summary.open.join(", ")}</p>}
                      {reply.summary.note && <blockquote>{reply.summary.note}</blockquote>}
                    </div>
                  )}
                  {!typing && reply.link && <a className={styles.link} href={reply.link.href} {...(reply.link.href.startsWith("https:") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{reply.link.title} ↗</a>}
                  {!typing && reply.question && <p className={styles.bot}>{reply.question}</p>}
                  {!typing && message === last && !thinking && reply.chips && reply.chips.length > 0 && (
                    <div className={reply.cards ? styles.cards : styles.chips}>
                      {reply.chips.map((chip) => (
                        <button key={chip.label} type="button" className={chip.transfer ? styles.primary : undefined} onClick={() => pick(chip)}>
                          {chip.label}
                          {chip.hint && <span>{chip.hint}</span>}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            {thinking && <p className={styles.thinking}><span className={styles.srOnly}>Antwort wird geschrieben</span><i aria-hidden="true" /><i aria-hidden="true" /><i aria-hidden="true" /></p>}
          </div>
          {hasContent(chat) && !thinking && last.from === "bot" && !last.reply.summary && !last.reply.chips?.some((chip) => chip.summarize) && (
            <button type="button" className={styles.summarize} onClick={() => pick({ label: "Zusammenfassen", summarize: true })}>✦ Zusammenfassen</button>
          )}
          <form className={styles.composer} onSubmit={submit}>
            <input ref={inputRef} value={draft} maxLength={500} onChange={(event) => setDraft(event.target.value)} aria-label="Deine Nachricht" placeholder="Schreib, was du vorhast …" enterKeyHint="send" />
            <button type="submit" disabled={!draft.trim() || thinking} aria-label="Nachricht senden"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" /></svg></button>
          </form>
          <p className={styles.panelFooter}>Automatische Antworten. An Roman geht erst etwas, wenn du das Formular absendest.</p>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
