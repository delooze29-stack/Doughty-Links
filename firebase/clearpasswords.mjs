// Removes the scrambled passwords from before PINs. Prints counts only: this project's logs are public.
import admin from 'firebase-admin';
const sa = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
if (sa.project_id !== 'scoreker-5531f') { console.log('::error::That key is for a different Firebase project, so nothing was changed.'); process.exit(1); }
admin.initializeApp({ credential: admin.credential.cert(sa) });
const db = admin.firestore(), keys = await db.collection('kfl_keys').get();
const pins = new Set(keys.docs.filter(d => d.id.startsWith('pin_')).map(d => d.id.slice(4)));
const old = keys.docs.filter(d => !d.id.startsWith('pin_')), noPin = old.filter(d => !pins.has(d.id));
const say = `${old.length} old passwords found. ${old.length - noPin.length} of those players already have a PIN, ${noPin.length} do not.`;
if (process.env.DRY_RUN === 'true') { console.log(`::notice title=RESULT::COUNT ONLY. ${say} Nothing was deleted.`); process.exit(0); }
for (const d of old) { const b = db.batch(); b.delete(d.ref); if (!pins.has(d.id)) b.delete(db.collection('kfl_players').doc(d.id)); await b.commit(); }
console.log(`::notice title=RESULT::DONE. ${say} The old passwords are gone, and players without a PIN can join again under the same name.`);
