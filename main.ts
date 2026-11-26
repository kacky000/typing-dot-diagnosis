// Your AI Therapist's Diagnosis: one clinical, deadpan finding about the human on the couch.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const line = 'After six sessions, my clinical finding is that your attachment style is "typing…" for nine minutes, then "lol".';
if ([...line].length > 200) throw new Error('entry is over 200 characters');
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line);
