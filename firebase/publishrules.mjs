// Puts firestore.rules live. Run only from the "Publish rules" button, after the tests pass.
import admin from 'firebase-admin';
import { readFileSync } from 'node:fs';
const sa = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
if (sa.project_id !== 'scoreker-5531f') { console.log('::error::That key is for a different Firebase project, so nothing was changed.'); process.exit(1); }
const { access_token } = await admin.credential.cert(sa).getAccessToken();
const H = { Authorization: `Bearer ${access_token}`, 'Content-Type': 'application/json' };
const base = `https://firebaserules.googleapis.com/v1/projects/${sa.project_id}`;
const source = { files: [{ name: 'firestore.rules', content: readFileSync(new URL('../firestore.rules', import.meta.url), 'utf8') }] };
const stop = (m, x) => { console.log(`::error::${m} ${JSON.stringify(x).slice(0, 400)}`); process.exit(1); };
const chk = await (await fetch(`${base}:test`, { method: 'POST', headers: H, body: JSON.stringify({ source }) })).json();
const bad = (chk.issues || []).filter(i => i.severity === 'ERROR');
if (chk.error || bad.length) stop('Firebase rejected the rules:', chk.error || bad);
if (process.env.DRY_RUN === 'true') { console.log('::notice title=RESULT::CHECK ONLY. The rules are valid and the key works. Nothing was published.'); process.exit(0); }
const was = await (await fetch(`${base}/releases/cloud.firestore`, { headers: H })).json();
const rs = await (await fetch(`${base}/rulesets`, { method: 'POST', headers: H, body: JSON.stringify({ source }) })).json();
if (!rs.name) stop('Could not save the rules:', rs);
const rel = await (await fetch(`${base}/releases/cloud.firestore`, { method: 'PATCH', headers: H, body: JSON.stringify({ release: { name: `projects/${sa.project_id}/releases/cloud.firestore`, rulesetName: rs.name } }) })).json();
if (!rel.rulesetName) stop('Could not publish:', rel);
console.log(`::notice title=RESULT::PUBLISHED at ${rel.updateTime}. To undo, go back to ${was.rulesetName || 'the previous version'}.`);
