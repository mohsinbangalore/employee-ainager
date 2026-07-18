import express from 'express';
import cors from 'cors';
import {
  ORDER, TYPES, INITIAL, IMPACT_CARDS,
  subFor, bannerFor, replyFor, emptyPromptFor, PLACE,
} from './data.js';
import * as store from './store.js';

const app = express();
app.use(cors());
app.use(express.json());

const isRealMsg = (m) => !m.kind;

/** Build the preview row shown for a category on the Chats list. */
function categoryRow(cat) {
  const list = store.getThread(cat).filter(isRealMsg);
  const last = list[list.length - 1];
  const isWhistle = cat === 'whistle';

  let preview = 'Tap to share what you noticed';
  let time = '';
  let showTicks = false;
  let tickStatus = 0;
  let tickDouble = false;
  let showVoiceIcon = false;

  if (last) {
    time = last.when || '';
    if (last.dir === 'out') {
      showTicks = true;
      tickStatus = last.status ?? 0;
      tickDouble = tickStatus >= 1;
      if (last.voice) {
        showVoiceIcon = true;
        preview = `Voice note (${last.voice})`;
      } else {
        preview = last.sensitive ? 'Confidential note' : last.text;
      }
    } else {
      preview = last.text;
    }
  }

  return {
    id: cat,
    label: TYPES[cat],
    initial: INITIAL[cat],
    isWhistle,
    time,
    preview,
    showTicks,
    tickStatus,
    tickDouble,
    showVoiceIcon,
  };
}

// ── Categories (Chats list) ────────────────────────────────────────────────
app.get('/api/categories', (_req, res) => {
  res.json(ORDER.map(categoryRow));
});

// ── A single thread ────────────────────────────────────────────────────────
app.get('/api/threads/:cat', (req, res) => {
  const { cat } = req.params;
  if (!TYPES[cat]) return res.status(404).json({ error: 'Unknown category' });
  const messages = store.getThread(cat);
  res.json({
    cat,
    title: TYPES[cat],
    initial: INITIAL[cat],
    isWhistle: cat === 'whistle',
    sub: subFor(cat),
    banner: bannerFor(cat),
    placeholder: PLACE[cat],
    emptyPrompt: emptyPromptFor(cat),
    isEmpty: messages.filter(isRealMsg).length === 0,
    messages,
  });
});

// ── Send a message (text or voice note) ────────────────────────────────────
app.post('/api/threads/:cat/messages', (req, res) => {
  const { cat } = req.params;
  if (!TYPES[cat]) return res.status(404).json({ error: 'Unknown category' });

  const { text, voice, sensitive, dept, urgency, photo } = req.body || {};
  const hasText = typeof text === 'string' && text.trim().length > 0;
  if (!hasText && !voice) {
    return res.status(400).json({ error: 'Message needs text or a voice note' });
  }

  const dateChipInserted = !store.hasSentToday(cat);
  if (dateChipInserted) store.insertDateChip(cat, 'TODAY');

  const message = store.appendMessage(cat, {
    dir: 'out',
    when: 'now',
    status: 0,
    sensitive: !!sensitive || cat === 'whistle',
    voice: voice || null,
    text: hasText ? text.trim() : '',
    dept: dept || null,
    urgency: urgency || null,
    photo: !!photo,
  });

  res.status(201).json({ message, dateChipInserted });
});

// ── AI acknowledgment ──────────────────────────────────────────────────────
// The client shows typing dots for ~1.4s, then requests this. In production the
// reply + status transitions come from the backend synthesis layer.
app.post('/api/threads/:cat/ack', (req, res) => {
  const { cat } = req.params;
  if (!TYPES[cat]) return res.status(404).json({ error: 'Unknown category' });
  const message = store.appendMessage(cat, {
    dir: 'ai',
    when: 'now',
    text: replyFor(cat),
  });
  res.status(201).json({ message });
});

// ── Impact feed ────────────────────────────────────────────────────────────
app.get('/api/impact', (_req, res) => {
  res.json(IMPACT_CARDS);
});

// ── Dev convenience: reset to seed ─────────────────────────────────────────
app.post('/api/reset', (_req, res) => {
  store.resetToSeed();
  res.json({ ok: true });
});

app.get('/api/health', (_req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Employee Ainager API listening on http://localhost:${PORT}`);
});
