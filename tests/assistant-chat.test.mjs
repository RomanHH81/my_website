import test from 'node:test';
import assert from 'node:assert/strict';
import { emptyState, respond, startTemplate, summaryReply, chatBrief } from '../src/lib/assistantChat.ts';
import { templates } from '../src/lib/projectAssistant.ts';
import { isValidContact } from '../src/lib/contactService.ts';

test('free text starts the matching topic and keeps the wording for the request', () => {
  const turn = respond(emptyState, 'Ich tippe jeden Tag Lieferscheine ab');
  assert.equal(turn.state.templateId, 'documents');
  assert.ok(turn.reply.chips.length > 1);
  assert.ok(chatBrief(turn.state).message.includes('Lieferscheine ab'));
});
test('a question is answered from the knowledge base without losing the current step', () => {
  const start = startTemplate(emptyState, 'website');
  const turn = respond(start.state, 'Was kostet das?');
  assert.deepEqual(turn.state.answers, {});
  assert.ok(turn.reply.text.includes('keine verbindlichen Preise'));
  assert.ok(turn.reply.text.includes('Was möchtest du an deiner Website ändern?'));
});
test('options and own words both answer a step, the last step offers the form', () => {
  let state = startTemplate(emptyState, 'website').state;
  state = respond(state, 'Gestaltung und Inhalte').state;
  state = respond(state, 'Neue Kunden sollen mich finden').state;
  assert.equal(state.answers.current, 'Gestaltung und Inhalte');
  assert.equal(state.answers.goal, 'Neue Kunden sollen mich finden');
  const done = respond(state, 'Möglichst bald');
  assert.ok(done.reply.chips.some((chip) => chip.transfer));
  assert.equal(done.reply.question, 'Möchtest du mit Roman in Kontakt treten?');
  assert.deepEqual(done.reply.summary.points.map((point) => point.label), ['Änderungswunsch', 'Ziel', 'Start']);
});
test('every topic can be clicked through to an acceptable contact message', () => {
  for (const template of templates) {
    let turn = startTemplate(emptyState, template.id);
    for (let i = 0; i < template.questions.length; i++) turn = respond(turn.state, turn.reply.chips[0].send);
    assert.ok(turn.reply.chips[0].transfer, template.id);
    assert.equal(turn.reply.link, undefined, template.id);
    assert.ok(isValidContact({ name: 'Test Person', email: 'test@example.org', website: '', ...chatBrief(turn.state) }), template.id);
  }
});
test('unknown input is admitted, not answered with an invention', () => {
  const turn = respond(emptyState, 'Bananenkuchen im Weltall');
  assert.equal(turn.state.templateId, null);
  assert.ok(turn.reply.text.includes('keine fertige Antwort'));
});
test('a summary can be made midway and names what is still open', () => {
  const state = respond(startTemplate(emptyState, 'website').state, 'Gestaltung und Inhalte').state;
  const { summary } = summaryReply(state);
  assert.equal(summary.goal, 'Du möchtest deine Website neu aufstellen.');
  assert.deepEqual(summary.open, ['Ziel', 'Start']);
});
test('a sentence with two topics asks about both and keeps both in the summary', () => {
  let turn = respond(emptyState, 'ich will meine website updates und ein paar abläuft automatisieren');
  assert.equal(turn.state.templateId, 'website+automation');
  for (let i = 0; i < 5; i++) turn = respond(turn.state, turn.reply.chips[0].send);
  assert.equal(turn.reply.summary.title, 'Website erneuern + Abläufe automatisieren');
  assert.deepEqual(turn.reply.summary.points.map((point) => point.label), ['Änderungswunsch', 'Ziel', 'Zeitfresser', 'Heute genutzt', 'Start']);
  assert.equal(chatBrief(turn.state).interest, 'other');
});
test('a calculator for the website counts as one topic', () => {
  assert.equal(respond(emptyState, 'Ich hätte gern einen Rechner auf meiner Website').state.templateId, 'calculator');
});
