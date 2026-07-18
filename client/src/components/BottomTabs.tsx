import type { CSSProperties } from 'react';
import { ChatsTabIcon, ImpactTabIcon } from './Icons';
import type { View } from '../types';

const tabStyle = (active: boolean): CSSProperties => ({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 3,
  padding: '8px 0 4px',
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  fontFamily: 'inherit',
  fontSize: 11,
  fontWeight: active ? 700 : 600,
  color: active ? 'var(--accent)' : 'var(--muted)',
});

interface Props {
  view: View;
  onChats: () => void;
  onImpact: () => void;
}

export function BottomTabs({ view, onChats, onImpact }: Props) {
  const chatsActive = view === 'list';
  const impactActive = view === 'impact';
  return (
    <div
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        display: 'flex',
        padding: '6px 10px 28px',
        background: 'color-mix(in oklab, var(--bg) 90%, transparent)',
        backdropFilter: 'blur(14px)',
        borderTop: '1px solid var(--line)',
        zIndex: 15,
      }}
    >
      <button onClick={onChats} style={tabStyle(chatsActive)}>
        <ChatsTabIcon color={chatsActive ? 'var(--accent)' : 'var(--muted)'} />
        Chats
      </button>
      <button onClick={onImpact} style={tabStyle(impactActive)}>
        <ImpactTabIcon color={impactActive ? 'var(--accent)' : 'var(--muted)'} />
        Impact
      </button>
    </div>
  );
}
