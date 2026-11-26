import https from 'https';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function resolveProjectId() {
  if (process.env.FIREBASE_PROJECT_ID) return process.env.FIREBASE_PROJECT_ID.trim();
  if (process.argv[3]) return process.argv[3].trim();
  try {
    const rcPath = path.resolve(__dirname, '../.firebaserc');
    const rc = JSON.parse(fs.readFileSync(rcPath, 'utf8'));
    if (rc?.projects?.default) return rc.projects.default;
  } catch {}
  return '';
}

const FIREBASE_PROJECT_ID = resolveProjectId();
if (!FIREBASE_PROJECT_ID) {
  console.error('Missing FIREBASE_PROJECT_ID env var, CLI arg, or .firebaserc default project.');
  process.exit(1);
}
const FIRESTORE_BASE = `https://firestore.googleapis.com/v1/projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents`;

async function fetchFirestore(path_) {
  return new Promise((resolve, reject) => {
    const url = `${FIRESTORE_BASE}/${path_}`;
    https.get(url, (res) => {
      let body = '';
      res.on('data', c => body += c);
      res.on('end', () => {
        try { resolve(JSON.parse(body)); }
        catch (e) { reject(new Error(`JSON parse error: ${e.message}`)); }
      });
    }).on('error', reject);
  });
}

async function run() {
  const email = process.argv[2];
  if (!email) {
    console.error('Usage: node scripts/search_user_rest.mjs <email>');
    process.exit(1);
  }
  console.log(`Checking Firestore for email: ${email}`);

  const collections = ['employees', 'onboarding_submissions', 'users', 'staff_accounts'];
  for (const coll of collections) {
    const data = await fetchFirestore(`${coll}?pageSize=50`);
    if (!data.documents) {
      console.log(`Collection ${coll}: 0 documents (or permission denied)`);
      if (data.error) console.log(`  Error:`, data.error.message);
      continue;
    }
    console.log(`Collection ${coll}: ${data.documents.length} docs`);
    for (const d of data.documents) {
      const json = JSON.stringify(d);
      if (json.toLowerCase().includes(email.toLowerCase())) {
        console.log(`  MATCH IN ${coll}:`, d.name);
      }
    }
  }
}

run().catch(console.error);
