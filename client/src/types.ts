export type Dir = 'out' | 'ai';

export interface Message {
  id?: string;
  kind?: 'date';
  dir?: Dir;
  text?: string;
  voice?: string | null;
  when?: string;
  status?: 0 | 1 | 2; // 0 Received · 1 Reviewed · 2 Led to action
  led?: boolean;
  sensitive?: boolean;
  impact?: string;
}

export interface CategoryRow {
  id: string;
  label: string;
  initial: string;
  isWhistle: boolean;
  time: string;
  preview: string;
  showTicks: boolean;
  tickStatus: 0 | 1 | 2;
  tickDouble: boolean;
  showVoiceIcon: boolean;
}

export interface Thread {
  cat: string;
  title: string;
  initial: string;
  isWhistle: boolean;
  sub: string;
  banner: string;
  placeholder: string;
  emptyPrompt: string;
  isEmpty: boolean;
  messages: Message[];
}

export interface ImpactCard {
  id: string;
  accent: boolean;
  label: string;
  title: string;
  body: string;
  metric: string | null;
}

export type View = 'list' | 'thread' | 'impact';
