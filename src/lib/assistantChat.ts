// Conversation logic of the assistant. Pure functions, no network, no language model.
import { findAnswers, findTemplate, normalize, summarize, summaryText, templates, type Brief, type ProjectTemplate, type Summary } from "./projectAssistant.ts";

export type ChatState = { templateId: string | null; answers: Record<string, string>; notes: string[] };
export type Chip = { label: string; hint?: string; send?: string; templateId?: string; transfer?: boolean; summarize?: boolean; write?: boolean };
export type BotReply = { text: string; chips?: Chip[]; link?: { title: string; href: string }; cards?: boolean; summary?: Summary; question?: string };
export type Turn = { state: ChatState; reply: BotReply };

export const emptyState: ChatState = { templateId: null, answers: {}, notes: [] };

export const greeting: BotReply = {
  text: "Moin! Wo möchtest du anfangen? Wähl ein Thema oder schreib mir einfach, was du vorhast.",
  cards: true,
  chips: templates.map((item) => ({ label: item.title, hint: item.description, templateId: item.id })),
};

// Word stems per topic. Stems shorter than four letters must match a whole word.
const intents: [string, string[]][] = [
  ["documents", ["pdf", "dokument", "lieferschein", "rechnung", "scan", "beleg"]],
  ["rental", ["verleih", "vermiet", "miet", "buchung", "buchen", "reservier", "ferienwohnung"]],
  ["trades", ["handwerk", "monteur", "baustelle", "auftrag", "auftrage", "lager"]],
  ["calculator", ["rechner", "kalkul", "berechn", "konfigurator"]],
  ["local-ai", ["ki", "llm", "chatgpt", "ollama", "sprachmodell", "kunstliche"]],
  ["hosting", ["hosting", "hosten", "server", "vps", "nextcloud", "proxmox", "docker"]],
  ["website", ["website", "webseite", "homepage", "internetseite", "landingpage", "relaunch"]],
  ["inquiries", ["anfrage", "posteingang", "nachfass", "lead"]],
  ["connections", ["schnittstelle", "api", "verbind", "excel", "crm", "kalender", "abtippen", "synchron"]],
  ["orientation", ["beratung", "unsicher", "keine ahnung", "keine idee"]],
  ["automation", ["automatisier", "automation", "ablauf", "workflow"]],
];

/** All topics named in a sentence, in the order they are mentioned. */
export function detectTemplates(input: string): ProjectTemplate[] {
  const text = normalize(input);
  const words = text.split(" ");
  const position = (stem: string) =>
    stem.includes(" ") ? text.indexOf(stem) : text.indexOf(words.find((word) => (stem.length < 4 ? word === stem : word.startsWith(stem))) ?? "\n");
  const hits = new Map<string, number>();
  for (const [id, stems] of intents) {
    const found = stems.map(position).filter((index) => index >= 0);
    if (found.length) hits.set(id, Math.min(...found));
  }
  // A calculator already implies the website, and a specific automation topic beats the general one.
  if (hits.has("calculator")) hits.delete("website");
  if (["documents", "inquiries", "connections"].some((id) => hits.has(id))) hits.delete("automation");
  return [...hits].sort((a, b) => a[1] - b[1]).flatMap(([id]) => templates.filter((item) => item.id === id));
}

const questionStart = /^(was|wie|wer|wo|wann|warum|wieso|weshalb|welche[rs]?|kann|kannst|konnt\w*|gibt|ist|sind|macht|machst|bietet|habt|hast|bleib\w*|brauch\w*|funktioniert|geht)\b/;
const isQuestion = (input: string) => input.trim().endsWith("?") || questionStart.test(normalize(input));

const nextQuestion = (template: ProjectTemplate, answers: Record<string, string>) => template.questions.find((q) => !answers[q.id]);

const currentTemplate = (state: ChatState) => findTemplate(state.templateId);

export const hasContent = (state: ChatState) => state.notes.length > 0 || Object.keys(state.answers).length > 0;

export function summaryReply(state: ChatState, lead = "Hier ist deine Zusammenfassung."): BotReply {
  const template = currentTemplate(state);
  return {
    text: lead,
    summary: summarize(template, state.answers, state.notes.join("\n")),
    link: template?.project,
    question: "Möchtest du mit Roman in Kontakt treten?",
    chips: [{ label: "Ja, Kontakt aufnehmen", transfer: true }, { label: "Noch etwas ergänzen", write: true }],
  };
}

function ask(template: ProjectTemplate, state: ChatState, lead: string): BotReply {
  const question = nextQuestion(template, state.answers);
  if (question) {
    const options = question.options.includes("Noch offen") ? question.options : [...question.options, "Noch offen"];
    return { text: `${lead} ${question.label}`.trim(), chips: options.map((option) => ({ label: option, send: option })) };
  }
  return summaryReply(state, `Danke, das reicht für den Anfang. ${template.recommendation}`);
}

export function startTemplate(state: ChatState, id: string, lead = "Gern."): Turn {
  const template = findTemplate(id) ?? templates[templates.length - 1];
  const next = { ...state, templateId: template.id, answers: {} };
  return { state: next, reply: ask(template, next, lead) };
}

function matchOption(input: string, options: string[]): string | undefined {
  const text = normalize(input);
  const exact = options.find((option) => normalize(option) === text);
  if (exact || text.length < 4) return exact;
  const close = options.filter((option) => ` ${normalize(option)} `.includes(` ${text} `) || ` ${text} `.includes(` ${normalize(option)} `));
  return close.length === 1 ? close[0] : undefined;
}

export function respond(state: ChatState, raw: string): Turn {
  const input = raw.trim().slice(0, 500);
  const text = normalize(input);
  const template = currentTemplate(state);
  const question = template && nextQuestion(template, state.answers);
  const repeat = (lead: string): BotReply => (template ? ask(template, state, lead) : { text: lead });

  if (/^(hi|hallo|hey|moin|servus|guten (morgen|tag|abend))( zusammen| roman)?$/.test(text)) {
    return { state, reply: question ? repeat("Moin! Wir waren gerade hier:") : { ...greeting, text: "Moin! Schön, dass du da bist. Erzähl mir, was du vorhast, oder wähl ein Thema." } };
  }
  if (/^(danke|dankeschon|vielen dank|super danke|tschuss|ciao)$/.test(text)) {
    return { state, reply: { text: "Gern! Wenn noch etwas ist, schreib einfach." } };
  }

  if (question && template) {
    const option = matchOption(input, [...question.options, "Noch offen"]);
    if (!option && isQuestion(input)) {
      const answer = findAnswers(input)[0];
      const notes = answer ? state.notes : [...state.notes, input];
      const reply = repeat(`${answer ? answer.answer : "Das kann ich nicht sicher beantworten. Ich habe die Frage für Roman notiert."}\n\nZurück zu deinem Vorhaben:`);
      return { state: { ...state, notes }, reply };
    }
    const answers = { ...state.answers, [question.id]: option ?? input };
    const next = { ...state, answers };
    return { state: next, reply: ask(template, next, option ? "Alles klar." : "Verstanden, das habe ich notiert.") };
  }

  const found = findAnswers(input)[0];
  const topics = detectTemplates(input).slice(0, 2);
  const intent = topics[0];
  const noted = { ...state, notes: [...state.notes, input] };
  const summaryChip: Chip = { label: "Zusammenfassen", summarize: true };

  if (found && (isQuestion(input) || !intent || template)) {
    const chips: Chip[] = template ? [summaryChip] : intent ? [{ label: `Fragen zu „${intent.title}“`, templateId: intent.id }] : [];
    return { state, reply: { text: found.answer, link: found.href ? { title: "Mehr dazu", href: found.href } : undefined, chips } };
  }
  if (template) {
    return { state: noted, reply: summaryReply(noted, "Ist ergänzt. Das ist der neue Stand:") };
  }
  if (topics.length > 1) {
    return startTemplate(noted, `${topics[0].id}+${topics[1].id}`, `Ich höre zwei Themen: „${topics[0].title}“ und „${topics[1].title}“. Ich frage zu beiden kurz nach.`);
  }
  if (intent) return startTemplate(noted, intent.id, `Klingt nach „${intent.title}“. Ich frage kurz nach.`);
  return {
    state: noted,
    reply: {
      text: "Dafür habe ich keine fertige Antwort. Ich habe deine Nachricht notiert: Ich kann sie für Roman zusammenfassen, dann antwortet dir Roman persönlich.",
      chips: [summaryChip, { label: "Gemeinsam eingrenzen", templateId: "orientation" }],
    },
  };
}

export function chatBrief(state: ChatState): Brief {
  const template = currentTemplate(state);
  const summary = summarize(template, state.answers, state.notes.join("\n"));
  return { interest: template?.interest ?? "other", summary, message: summaryText(summary) };
}
