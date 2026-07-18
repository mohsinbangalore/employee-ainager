import type { CategoryRow, Thread, Message, ImpactCard } from './types';

async function json<T>(res: Response): Promise<T> {
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json() as Promise<T>;
}

export interface SendPayload {
  text?: string;
  voice?: string | null;
  sensitive?: boolean;
  dept?: string;
  urgency?: string;
  photo?: boolean;
}

export const api = {
  categories: () => fetch('/api/categories').then((r) => json<CategoryRow[]>(r)),

  thread: (cat: string) => fetch(`/api/threads/${cat}`).then((r) => json<Thread>(r)),

  send: (cat: string, payload: SendPayload) =>
    fetch(`/api/threads/${cat}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }).then((r) => json<{ message: Message; dateChipInserted: boolean }>(r)),

  ack: (cat: string) =>
    fetch(`/api/threads/${cat}/ack`, { method: 'POST' }).then((r) =>
      json<{ message: Message }>(r),
    ),

  impact: () => fetch('/api/impact').then((r) => json<ImpactCard[]>(r)),
};
