import type { CSSProperties } from 'react';

const DEPTS = ['Warehouse', 'Drivers', 'Sales', 'Office'];
const URGENCIES: { value: string; label: string }[] = [
  { value: 'Low', label: 'Can wait' },
  { value: 'Normal', label: 'Normal' },
  { value: 'High', label: 'Urgent' },
];

const chip = (selected: boolean): CSSProperties => ({
  whiteSpace: 'nowrap',
  padding: '7px 13px',
  borderRadius: 999,
  fontSize: 13,
  fontWeight: 600,
  fontFamily: 'inherit',
  cursor: 'pointer',
  flexShrink: 0,
  transition: 'all .15s',
  border: `1px solid ${selected ? 'var(--accent)' : 'var(--line)'}`,
  background: selected ? 'var(--accent)' : 'var(--card)',
  color: selected ? '#fff' : 'var(--ink)',
});

const sectionLabel: CSSProperties = {
  fontSize: 11.5,
  fontWeight: 700,
  letterSpacing: '0.4px',
  textTransform: 'uppercase',
  color: 'var(--muted)',
};

interface Props {
  dept: string;
  urgency: string;
  sensitive: boolean;
  onDept: (d: string) => void;
  onUrgency: (u: string) => void;
  onToggleSensitive: () => void;
  onClose: () => void;
}

export function AttachSheet({
  dept,
  urgency,
  sensitive,
  onDept,
  onUrgency,
  onToggleSensitive,
  onClose,
}: Props) {
  return (
    <>
      <div
        onClick={onClose}
        style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.35)', zIndex: 40 }}
      />
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 41,
          background: 'var(--bg)',
          borderRadius: '22px 22px 0 0',
          padding: '14px 18px 34px',
          animation: 'eaSheet .25s ease-out',
          boxShadow: '0 -8px 30px rgba(0,0,0,0.2)',
        }}
      >
        <div style={{ width: 38, height: 4, borderRadius: 99, background: 'var(--line)', margin: '0 auto 14px' }} />
        <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 12 }}>Add detail</div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={sectionLabel}>Department</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
            {DEPTS.map((d) => (
              <button key={d} onClick={() => onDept(d)} style={chip(dept === d)}>
                {d}
              </button>
            ))}
          </div>

          <div style={{ ...sectionLabel, marginTop: 6 }}>Urgency</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
            {URGENCIES.map((u) => (
              <button key={u.value} onClick={() => onUrgency(u.value)} style={chip(urgency === u.value)}>
                {u.label}
              </button>
            ))}
          </div>

          <div
            onClick={onToggleSensitive}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              background: 'var(--search)',
              borderRadius: 14,
              padding: '13px 14px',
              marginTop: 10,
              cursor: 'pointer',
            }}
          >
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>Mark as confidential</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.4 }}>
                For uncomfortable truths. Reaches only the founder — never in team reports.
              </div>
            </div>
            <div
              style={{
                width: 46,
                height: 28,
                borderRadius: 99,
                background: sensitive ? 'var(--accent)' : 'var(--line)',
                position: 'relative',
                flexShrink: 0,
                transition: 'background .2s',
              }}
            >
              <span
                style={{
                  position: 'absolute',
                  top: 3,
                  insetInlineStart: sensitive ? 21 : 3,
                  width: 22,
                  height: 22,
                  borderRadius: 99,
                  background: '#fff',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.25)',
                  transition: 'all .2s',
                }}
              />
            </div>
          </div>

          <button
            onClick={onClose}
            style={{
              marginTop: 8,
              width: '100%',
              padding: 14,
              borderRadius: 14,
              border: 'none',
              background: 'var(--accent)',
              color: '#fff',
              fontFamily: 'inherit',
              fontSize: 15,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Done
          </button>
        </div>
      </div>
    </>
  );
}
