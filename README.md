# Employee Ainager

A WhatsApp-style app that turns every employee into an "active sensor" for the
organization. Staff share observations, ideas, concerns, customer signals and
confidential whistle-blows through familiar chat threads; an AI "Company
Intelligence" layer acknowledges each input warmly and an anonymized **Impact**
feed closes the loop.

Recreated in **React + Node** from the design handoff.

## Stack

- **client/** — React 18 + Vite + TypeScript. Faithful port of the design tokens,
  copy, seed data and animations. Dev server proxies `/api` → the Node server.
- **server/** — Node + Express REST API with a small JSON-file store
  (`server/.data/threads.json`) so submissions persist across restarts.

## Run

```bash
npm run install:all   # install root + server + client deps
npm run dev           # starts the API (:4000) and the client (:3000)
```

Open http://localhost:3000.

## API

| Method | Path                          | Purpose                                   |
| ------ | ----------------------------- | ----------------------------------------- |
| GET    | `/api/categories`             | Chats-list rows with preview + tick state |
| GET    | `/api/threads/:cat`           | A single thread (messages, copy, banner)  |
| POST   | `/api/threads/:cat/messages`  | Send a text or voice message              |
| POST   | `/api/threads/:cat/ack`       | Append the AI acknowledgment reply        |
| GET    | `/api/impact`                 | Impact-feed cards                         |
| POST   | `/api/reset`                  | Reset the store to seed data (dev)        |

## Notes vs. the prototype

- Read-receipt ticks encode contribution status: single grey = Received, double
  grey = Reviewed, double green + "★ Led to action" = Led to action.
- The ~1.4s AI reply delay lives on the client; in production the reply text and
  status transitions come from the backend synthesis layer.
- Voice waveforms and the photo thumbnail are decorative placeholders — wire them
  to real audio amplitude / an image picker in production.
- Layout uses logical CSS properties and is dark-mode ready; full RTL/Arabic
  localization is the next step (fonts are already loaded).
