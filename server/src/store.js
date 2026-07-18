// Tiny JSON-file-backed store so employee submissions survive server restarts.
// A real deployment would swap this for a database (see the production data model
// note in the handoff README); the interface here is deliberately small.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';
import { seedThreads } from './data.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = join(__dirname, '..', '.data');
const DB_FILE = join(DATA_DIR, 'threads.json');

function load() {
  if (existsSync(DB_FILE)) {
    try {
      return JSON.parse(readFileSync(DB_FILE, 'utf8'));
    } catch {
      // Corrupt file — fall through to a fresh seed rather than crash.
    }
  }
  const fresh = { threads: seedThreads() };
  persist(fresh);
  return fresh;
}

function persist(db) {
  if (!existsSync(DATA_DIR)) mkdirSync(DATA_DIR, { recursive: true });
  writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
}

let db = load();

export function getThread(cat) {
  return db.threads[cat] || [];
}

export function getAllThreads() {
  return db.threads;
}

/** Append a message to a category thread, inserting a TODAY date chip if this is
 *  the first message today for that thread. Returns the created message. */
export function appendMessage(cat, msg) {
  if (!db.threads[cat]) db.threads[cat] = [];
  const withId = { id: randomUUID(), ...msg };
  db.threads[cat].push(withId);
  persist(db);
  return withId;
}

export function insertDateChip(cat, text) {
  if (!db.threads[cat]) db.threads[cat] = [];
  db.threads[cat].push({ kind: 'date', text });
  persist(db);
}

/** True if the thread already has a message-bubble (non-date) marked as sent today. */
export function hasSentToday(cat) {
  return (db.threads[cat] || []).some((m) => m.dir === 'out' && m.when === 'now');
}

export function resetToSeed() {
  db = { threads: seedThreads() };
  persist(db);
  return db;
}
