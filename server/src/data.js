// Domain constants + seed data, mirrored verbatim from the design prototype so the
// app has parity with the handoff. See design_handoff_employee_ainager/README.md.

export const ORDER = [
  'daily', 'observation', 'idea', 'ain1', 'ain2',
  'market', 'customer', 'signal', 'process', 'concern', 'whistle',
];

export const TYPES = {
  daily: 'Daily feedback',
  observation: 'Observation',
  idea: 'Idea',
  ain1: 'Ainstorming 1 · Product ideas',
  ain2: 'Ainstorming 2 · Marketing ideas',
  market: 'Market info',
  customer: 'Potential customer',
  signal: 'Customer signal',
  process: 'Process issue',
  concern: 'Concern',
  whistle: 'Whistle-blow',
};

// Whistle uses a lock glyph rather than a letter; the client checks isWhistle.
export const INITIAL = {
  daily: 'D', observation: 'O', idea: 'I', ain1: 'A1', ain2: 'A2',
  market: 'M', customer: 'C', signal: 'S', process: 'P', concern: '!', whistle: 'W',
};

export const PLACE = {
  daily: 'How did today go?',
  observation: 'What did you notice today?',
  idea: 'Share an idea…',
  ain1: 'Drop a product idea…',
  ain2: 'Drop a campaign idea…',
  market: 'What’s happening in the market?',
  customer: 'Tell us about a potential customer…',
  signal: 'What are customers saying?',
  process: 'What’s slowing things down?',
  concern: 'What’s worrying you?',
  whistle: 'Share it safely — reaches only the founder.',
};

export const EMPTY = {
  daily: 'A quick pulse on your day — what went well, what dragged. Text or a 30-second voice note.',
  observation: 'Something you saw on the floor, in a meeting, on the road. Small things add up.',
  idea: 'Half-formed is fine. If it could make things better, it belongs here.',
  market: 'Prices, competitors, demand shifts — what you’re hearing out there.',
  customer: 'A lead, a request, a name to follow up. Pass it straight to the team.',
  signal: 'What customers keep asking for or complaining about. Patterns matter.',
  process: 'What slows you down every day — the friction leadership can’t see.',
  concern: 'Say it early. Naming a worry now is how we avoid the crisis later.',
  whistle: 'Anything uncomfortable, shared safely. This reaches only Omar — never your manager.',
};

export const SUB = {
  whistle: 'confidential · only you & Omar',
  ain1: 'monthly brainstorm · your ideas shape it',
  ain2: 'monthly brainstorm · your ideas shape it',
};

const DEFAULT_SUB = 'reads everything · replies with what changed';
export const subFor = (cat) => SUB[cat] || DEFAULT_SUB;

export const bannerFor = (cat) =>
  cat === 'whistle'
    ? 'This whole chat reaches only Omar. Nobody else.'
    : 'Synthesized for leadership. Sensitive notes reach only Omar.';

// AI acknowledgment copy — warm, never "Submitted".
export const REPLY = {
  whistle: 'Received. This stays between you and Omar — thank you for the courage to say it.',
  ain1: 'Love it — added to the product board. It’ll be shared anonymously for the team to build on. 💡',
  ain2: 'Nice — pinned to the campaign board. Keep them coming, the best ones get tested. 💡',
};
const DEFAULT_REPLY =
  'Received, Khalid — added to this week’s picture. Leadership sees the pattern, not a pile of messages. 🙏';
export const replyFor = (cat) => REPLY[cat] || DEFAULT_REPLY;

export const emptyPromptFor = (cat) => EMPTY[cat] || 'Share whatever’s on your mind.';

// Seed threads. Message shape:
//   { dir:'out'|'ai', text?, voice?, when, status?(0|1|2), led?, sensitive?, impact? }
//   date separators: { kind:'date', text }
export function seedThreads() {
  return {
    daily: [], observation: [], market: [], customer: [], concern: [], whistle: [],
    idea: [
      { dir: 'out', text: 'Color-code pallets by dispatch day so drivers stop cross-checking the sheet.', when: '3 wk', status: 1 },
      { dir: 'ai', text: 'Good idea — grouped with 2 similar ones. It’s on the ops shortlist.', when: '3 wk' },
    ],
    signal: [
      { dir: 'out', text: 'Two regular customers asked this week if we deliver to Sharjah now. Second time this month.', when: '1 wk', status: 1 },
      { dir: 'ai', text: 'Noted — that’s the third Sharjah signal this month. Flagged to Sales.', when: '1 wk' },
    ],
    process: [
      { kind: 'date', text: 'EARLIER' },
      { dir: 'out', voice: '0:42', when: '3 days', status: 2, led: true },
      { dir: 'ai', text: 'This matched 7 other reports about the same delay. Thank you for saying it out loud.', when: '2 days', impact: 'Dispatch changed the roll-change routine — late dispatches down 40%.' },
    ],
    ain1: [
      { dir: 'ai', text: 'This month we’re gathering product ideas 💡 What’s one thing customers keep wishing we sold?', when: 'Mon' },
    ],
    ain2: [
      { dir: 'ai', text: 'We’re planning the autumn campaign. What message would make YOU stop scrolling?', when: 'Tue' },
    ],
  };
}

export const IMPACT_CARDS = [
  {
    id: 'packaging',
    accent: true,
    label: 'This week · 8 voices · Warehouse',
    title: 'Packaging changeover routine fixed',
    body: 'Eight people flagged the same shrink-wrap delay on line B. Dispatch changed the roll-change routine — late dispatches are down 40%.',
    metric: '↓ 40% late dispatches',
  },
  {
    id: 'sharjah',
    accent: true,
    label: 'Last month · 5 voices · Drivers & Sales',
    title: 'Sharjah delivery pilot started',
    body: 'Repeated customer signals about Sharjah demand led to a 6-week delivery pilot, starting August.',
    metric: null,
  },
  {
    id: 'refill',
    accent: true,
    label: 'Ainstorming · 23 ideas · company-wide',
    title: 'Refillable packaging line greenlit',
    body: 'A product idea from the warehouse brainstorm got the most reactions — a small refill range launches Q4.',
    metric: null,
  },
  {
    id: 'whistle-policy',
    accent: false,
    label: 'Policy · company-wide',
    title: 'Whistle-blows go straight to Omar',
    body: 'Anything you mark confidential now reaches the founder unedited — no manager in between.',
    metric: null,
  },
];
