import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { templates, knowledge, findAnswers, createBrief } from '../src/lib/projectAssistant.ts';
import { isValidContact, forwardContact } from '../src/lib/contactService.ts';

const lead = { name: 'Test Person', email: 'test@example.org', interest: 'automation', message: 'Bitte einen Ablauf für Anfragen prüfen.', website: '' };
test('all published questions can be found as the first result', () => {
  for (const entry of knowledge) assert.equal(findAnswers(entry.question)[0]?.id, entry.id, entry.question);
});
test('common requests find useful answers, unknown input does not invent an answer', () => {
  for (const [input, id] of [['Was kostet das?', 'price'], ['Lieferschein PDF auslesen', 'pdf'], ['Datenschutz und Cloud', 'privacy'], ['Mietfuchs', 'rental']]) {
    assert.ok(findAnswers(input).some((entry) => entry.id === id), input);
  }
  assert.deepEqual(findAnswers('Quantenphysik und Bananenkuchen'), []);
  assert.deepEqual(findAnswers(''), []);
});
test('every template creates an accepted contact payload even when all answers are open', () => {
  for (const template of templates) {
    const brief = createBrief(template, {}, 'Bitte zunächst Möglichkeiten besprechen.');
    assert.ok(isValidContact({ ...lead, ...brief }), template.id);
    assert.ok(brief.message.includes('Noch offen'));
    assert.ok(brief.message.includes('Machbarkeit'));
  }
});
test('brief contains the choices and limits the optional note', () => {
  const template = templates[0];
  const brief = createBrief(template, { current: 'Noch keine Website' }, 'X'.repeat(2000));
  assert.ok(brief.message.includes('Noch keine Website'));
  assert.ok(!brief.message.includes('X'.repeat(1501)));
});
test('contact accepts no topic but rejects unknown topics, malformed email and oversized values', () => {
  assert.equal(isValidContact(lead), true);
  assert.equal(isValidContact({ ...lead, interest: '' }), true);
  assert.equal(isValidContact({ ...lead, interest: undefined }), false);
  for (const override of [{ interest: 'arbitrary-workflow' }, { email: 'x@x\ny.z' }, { name: 'x' }, { message: 'x'.repeat(6001) }, { website: {} }]) assert.equal(isValidContact({ ...lead, ...override }), false);
});
test('disabled or incomplete n8n configuration makes no network call and returns unavailable', async () => {
  const forbidden = async () => { assert.fail('Unexpected network request'); };
  for (const config of [{}, { enabled: 'false', url: 'http://n8n:5678/webhook/test', secret: 'test' }, { enabled: 'true', url: 'http://n8n:5678/webhook/test' }, { enabled: 'true', url: 'file:///tmp/test', secret: 'test' }]) {
    assert.equal((await forwardContact(lead, config, forbidden)).status, 503);
  }
});
const config = { enabled: 'true', url: 'http://n8n:5678/webhook/test', secret: 'test-only-secret' };
test('n8n handoff uses a server secret, bounded timeout, no redirects and only necessary data', async () => {
  const result = await forwardContact(lead, config, async (url, init) => {
    assert.equal(url.hostname, 'n8n');
    assert.equal(init.headers['X-Webhook-Secret'], config.secret);
    assert.equal(init.redirect, 'error');
    assert.ok(init.signal instanceof AbortSignal);
    const payload = JSON.parse(init.body);
    assert.equal(payload.message, lead.message);
    assert.equal(payload.website, undefined);
    assert.equal(payload.userAgent, undefined);
    assert.equal(payload.source, 'primaflow.de');
    return new Response('{}', { status: 200 });
  });
  assert.equal(result.status, 200);
});
test('n8n failure is never reported as a successful delivery', async () => {
  assert.equal((await forwardContact(lead, config, async () => new Response('private upstream details', { status: 500 }))).status, 502);
  const failure = await forwardContact(lead, config, async () => { throw new Error('private upstream details'); });
  assert.equal(failure.status, 502);
  assert.ok(!failure.error.includes('private upstream details'));
});
test('workflow is inactive, authenticates the webhook and acknowledges only after database insert', () => {
  const workflow = JSON.parse(readFileSync(new URL('../n8n/workflows/project-inquiry.json', import.meta.url), 'utf8'));
  assert.equal(workflow.active, false);
  const webhook = workflow.nodes.find((node) => node.type === 'n8n-nodes-base.webhook');
  assert.equal(webhook.parameters.authentication, 'headerAuth');
  assert.equal(webhook.parameters.responseMode, 'responseNode');
  const database = workflow.nodes.find((node) => node.type === 'n8n-nodes-base.postgres');
  assert.ok(database.parameters.query.includes('$1'));
  assert.ok(database.parameters.options.queryReplacement);
  assert.equal(workflow.connections[database.name].main[0][0].node, 'Speicherung bestaetigen');
});
