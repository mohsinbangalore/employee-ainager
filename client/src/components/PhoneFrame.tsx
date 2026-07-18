import type { ReactNode } from 'react';

interface Props {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  children: ReactNode;
}

/**
 * Demo device frame. The production app renders full-screen; this bezel is a
 * mockup aid only (per the handoff). On small screens it fills the viewport.
 */
export function PhoneFrame({ theme, onToggleTheme, children }: Props) {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 14,
        padding: 24,
      }}
    >
      <div
        style={{
          width: 'min(402px, 100vw)',
          height: 'min(874px, 100vh)',
          maxHeight: 874,
          background: 'var(--bg)',
          color: 'var(--ink)',
          borderRadius: 44,
          overflow: 'hidden',
          position: 'relative',
          boxShadow: '0 30px 80px rgba(0,0,0,0.35), 0 0 0 10px #0b0b0d, 0 0 0 12px #24242a',
        }}
        data-theme={theme}
      >
        {children}
      </div>

      <button
        onClick={onToggleTheme}
        style={{
          border: '1px solid rgba(0,0,0,0.15)',
          background: 'rgba(255,255,255,0.7)',
          borderRadius: 999,
          padding: '7px 16px',
          fontSize: 13,
          fontWeight: 600,
          cursor: 'pointer',
          color: '#333',
        }}
      >
        {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
      </button>
    </div>
  );
}
