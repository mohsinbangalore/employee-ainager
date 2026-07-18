import type { CSSProperties } from 'react';
import { LockIcon, PlayTriangle, TicksIcon } from './Icons';
import type { Message } from '../types';

// Decorative static waveform, matching the prototype's bar heights.
const WAVE_HEIGHTS = [9, 15, 11, 18, 8, 14, 10, 16, 12, 17, 9, 13, 15, 10, 18, 11];

const tickColor = (status: 0 | 1 | 2 = 0) => (status === 2 ? 'var(--accent)' : 'var(--tickmuted)');

export function MessageBubble({ m }: { m: Message }) {
  const out = m.dir === 'out';

  const rowStyle: CSSProperties = {
    display: 'flex',
    justifyContent: out ? 'flex-end' : 'flex-start',
    animation: 'eaPop .25s ease-out',
  };
  const bubbleStyle: CSSProperties = {
    maxWidth: '80%',
    background: out ? 'var(--out)' : 'var(--in)',
    color: 'var(--ink)',
    borderRadius: out ? '15px 15px 5px 15px' : '15px 15px 15px 5px',
    padding: '8px 11px 5px',
    boxShadow: '0 1px 1px rgba(0,0,0,0.08)',
  };

  return (
    <div style={rowStyle}>
      <div style={bubbleStyle}>
        {m.sensitive && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              marginBottom: 3,
              fontSize: 10.5,
              fontWeight: 700,
              color: 'var(--muted)',
            }}
          >
            <LockIcon size={9} color="currentColor" />
            Only Omar can see this
          </div>
        )}

        {m.voice && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '2px 0 3px', minWidth: 180 }}>
            <span
              style={{
                width: 34,
                height: 34,
                borderRadius: 99,
                background: 'var(--accent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <PlayTriangle w={12} h={13} />
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 2.5, flex: 1, height: 22 }}>
              {WAVE_HEIGHTS.map((h, i) => (
                <span
                  key={i}
                  style={{
                    display: 'block',
                    width: 3,
                    height: h,
                    borderRadius: 2,
                    background: 'color-mix(in oklab, var(--accent) 55%, var(--muted))',
                    flexShrink: 0,
                  }}
                />
              ))}
            </span>
            <span style={{ fontSize: 11.5, color: 'var(--muted)', flexShrink: 0 }}>{m.voice}</span>
          </div>
        )}

        {m.text && <div style={{ fontSize: 14.5, lineHeight: 1.42, color: 'var(--ink)' }}>{m.text}</div>}

        {m.impact && (
          <div
            style={{
              marginTop: 8,
              background: 'var(--out)',
              borderRadius: 10,
              padding: '9px 11px',
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
            }}
          >
            <span
              style={{
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: '0.3px',
                textTransform: 'uppercase',
                color: 'var(--accent)',
              }}
            >
              Result
            </span>
            <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink)' }}>{m.impact}</span>
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 5, marginTop: 3 }}>
          {m.led && (
            <span
              style={{
                fontSize: 10,
                fontWeight: 800,
                letterSpacing: '0.3px',
                textTransform: 'uppercase',
                color: 'var(--accent)',
                marginInlineEnd: 'auto',
              }}
            >
              ★ Led to action
            </span>
          )}
          <span style={{ fontSize: 10.5, color: 'var(--muted)' }}>{m.when}</span>
          {out && <TicksIcon size={16} color={tickColor(m.status)} double={(m.status ?? 0) >= 1} />}
        </div>
      </div>
    </div>
  );
}
