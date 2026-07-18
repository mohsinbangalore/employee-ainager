import { SearchIcon, DotsIcon, LockIcon, TicksIcon, VoiceGlyph, PencilIcon } from '../components/Icons';
import type { CategoryRow } from '../types';

const tickColor = (status: 0 | 1 | 2) => (status === 2 ? 'var(--accent)' : 'var(--tickmuted)');

interface Props {
  rows: CategoryRow[];
  onOpen: (cat: string) => void;
  onCompose: () => void;
}

export function ChatsList({ rows, onOpen, onCompose }: Props) {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ background: 'var(--head)', padding: '52px 18px 12px', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: '#fff' }}>
          <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.2px' }}>Ainager</div>
          <div style={{ display: 'flex', gap: 20, alignItems: 'center', opacity: 0.95 }}>
            <SearchIcon size={20} color="#fff" />
            <DotsIcon />
          </div>
        </div>
      </div>

      {/* List */}
      <div style={{ flex: 1, overflow: 'auto', background: 'var(--bg)', paddingBottom: 96 }}>
        <div style={{ padding: '12px 14px 6px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              background: 'var(--search)',
              borderRadius: 999,
              padding: '10px 16px',
            }}
          >
            <SearchIcon size={16} color="var(--muted)" />
            <span style={{ fontSize: 14.5, color: 'var(--muted)' }}>Search</span>
          </div>
        </div>

        <div
          style={{
            padding: '6px 16px 4px',
            fontSize: 11.5,
            fontWeight: 700,
            letterSpacing: '0.5px',
            textTransform: 'uppercase',
            color: 'var(--muted)',
          }}
        >
          Share what you noticed
        </div>

        {rows.map((c) => (
          <button
            key={c.id}
            onClick={() => onOpen(c.id)}
            style={{
              width: '100%',
              textAlign: 'start',
              background: 'none',
              border: 'none',
              fontFamily: 'inherit',
              cursor: 'pointer',
              padding: 0,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '11px 16px', background: 'var(--card)' }}>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 99,
                  flexShrink: 0,
                  background: 'var(--out)',
                  color: 'var(--accent)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 17,
                  fontWeight: 800,
                }}
              >
                {c.isWhistle ? <LockIcon size={21} color="var(--accent)" /> : c.initial}
              </div>
              <div
                style={{
                  flex: 1,
                  minWidth: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 3,
                  borderBottom: '1px solid var(--line)',
                  paddingBottom: 11,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                  <span style={{ fontSize: 15.5, fontWeight: 700 }}>{c.label}</span>
                  <span style={{ fontSize: 11.5, color: 'var(--muted)', flexShrink: 0 }}>{c.time}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  {c.showTicks && <TicksIcon size={15} color={tickColor(c.tickStatus)} double={c.tickDouble} />}
                  {c.showVoiceIcon && <VoiceGlyph size={13} />}
                  <span
                    style={{
                      fontSize: 13.5,
                      color: 'var(--muted)',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      flex: 1,
                    }}
                  >
                    {c.preview}
                  </span>
                </div>
              </div>
            </div>
          </button>
        ))}

        <div
          style={{
            textAlign: 'center',
            padding: '22px 30px',
            fontSize: 12.5,
            color: 'var(--muted)',
            lineHeight: 1.55,
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <LockIcon size={11} color="var(--muted)" /> Your messages help leadership confront reality early.
          </span>
        </div>
      </div>

      {/* FAB */}
      <button
        onClick={onCompose}
        style={{
          position: 'absolute',
          bottom: 104,
          right: 18,
          width: 60,
          height: 60,
          borderRadius: 20,
          border: 'none',
          background: 'var(--accent)',
          cursor: 'pointer',
          boxShadow: '0 6px 18px rgba(0,0,0,0.22)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 20,
        }}
      >
        <PencilIcon />
      </button>
    </div>
  );
}
