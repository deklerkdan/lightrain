#!/usr/bin/env node
// Streams client for Claude (and you). Talks to the same Apps Script backend as index.html.
// The private key is read from the STREAMS_KEY environment variable. It is never stored in the repo.
//
//   node tools/streams.mjs load [force]
//   node tools/streams.mjs add '[{"text":"Call the plumber","project":"Lightrain"}]'
//   node tools/streams.mjs save <id> '{"status":"open"}'      (fields: status, rest, list, feature, text, header, link, due ...)
//   node tools/streams.mjs done <id>
//   node tools/streams.mjs merge <keepId> <otherId>
//   node tools/streams.mjs unmerge <id>
//   node tools/streams.mjs notSame <idA> <idB>
//   node tools/streams.mjs call <fn> '[arg1, arg2]'            (raw escape hatch)
//
// Deleting a task is save with {"status":"deleted"}; backburner is {"status":"backburner"}.

const API = 'https://script.google.com/macros/s/AKfycbx3B2jZwZ33yQZ4MDTIReCe1GN8KnaCvuVybSaOZ7C_7dfIBHvMWmd-ZBjY6NFuaH6LnQ/exec';
const KEY = process.env.STREAMS_KEY || '';
if (!KEY) { console.error('STREAMS_KEY is not set. Add it to the environment (settings, not chat).'); process.exit(2); }

const json = s => { try { return JSON.parse(s); } catch (e) { console.error('Not valid JSON: ' + s); process.exit(2); } };
const [cmd, ...a] = process.argv.slice(2);

let fn, args;
switch (cmd) {
  case 'load': fn = 'load'; args = [a[0] === 'force']; break;
  case 'add': fn = 'add'; args = [json(a[0] || '[]')]; break;
  case 'save': fn = 'save'; args = [a[0], json(a[1] || '{}')]; break;
  case 'done': case 'unmerge': fn = cmd; args = [a[0]]; break;
  case 'merge': case 'notSame': fn = cmd; args = [a[0], a[1]]; break;
  case 'call': fn = a[0]; args = json(a[1] || '[]'); break;
  default: console.error('Usage: see the comment at the top of this file.'); process.exit(2);
}

const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ fn, args: [KEY, ...args] }), redirect: 'follow' });
const res = await r.json();
if (!res || res.ok !== true) { console.error('Error: ' + ((res && res.error) || 'unknown')); process.exit(1); }
console.log(JSON.stringify(res.result, null, 2));
