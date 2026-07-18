import type { ImpactCard } from '../types';

interface Props {
  cards: ImpactCard[];
}

export function Impact({ cards }: Props) {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ background: 'var(--head)', padding: '52px 18px 12px', flexShrink: 0, color: '#fff' }}>
        <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.2px' }}>Impact</div>
        <div style={{ fontSize: 13, opacity: 0.85, marginTop: 2 }}>
          What changed because people spoke up · anonymized
        </div>
      </div>

      <div
        style={{
          flex: 1,
          overflow: 'auto',
          padding: '16px 16px 100px',
          display: 'flex',
          flexDirection: 'column',
          gap: 13,
        }}
      >
        {cards.map((card) => (
          <div
            key={card.id}
            style={{
              background: 'var(--card)',
              border: '1px solid var(--line)',
              borderRadius: 16,
              padding: 16,
              display: 'flex',
              flexDirection: 'column',
              gap: 9,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: 99,
                  background: card.accent ? 'var(--accent)' : 'var(--sysink)',
                }}
              />
              <span
                style={{
                  fontSize: 11.5,
                  fontWeight: 700,
                  letterSpacing: '0.4px',
                  textTransform: 'uppercase',
                  color: 'var(--muted)',
                }}
              >
                {card.label}
              </span>
            </div>
            <div style={{ fontSize: 16, fontWeight: 700, lineHeight: 1.35 }}>{card.title}</div>
            <div style={{ fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.55 }}>{card.body}</div>
            {card.metric && (
              <div
                style={{
                  display: 'inline-flex',
                  alignSelf: 'flex-start',
                  alignItems: 'center',
                  gap: 6,
                  background: 'var(--out)',
                  color: 'var(--accent)',
                  fontSize: 12.5,
                  fontWeight: 700,
                  padding: '6px 11px',
                  borderRadius: 999,
                  marginTop: 2,
                }}
              >
                {card.metric}
              </div>
            )}
          </div>
        ))}

        <div
          style={{
            fontSize: 12,
            color: 'var(--muted)',
            textAlign: 'center',
            lineHeight: 1.5,
            padding: '6px 14px',
          }}
        >
          Names are never shown here. Patterns are — so everyone sees that speaking up works.
        </div>
      </div>
    </div>
  );
}
