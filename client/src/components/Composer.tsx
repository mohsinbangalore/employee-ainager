import type { CSSProperties } from 'react';
import {
  PlusIcon, CameraIcon, SendIcon, MicIcon, TrashIcon, CloseIcon, PlayTriangle, LockIcon,
} from './Icons';

export type RecState = 'idle' | 'recording' | 'recorded';

interface Props {
  draft: string;
  placeholder: string;
  rec: RecState;
  recLabel: string;
  photo: boolean;
  sensitive: boolean;
  canSend: boolean;
  onDraft: (v: string) => void;
  onOpenSheet: () => void;
  onTogglePhoto: () => void;
  onDeleteRec: () => void;
  onStopRec: () => void;
  onMicOrSend: () => void;
}

// Recorded-preview waveform (static) and live-recording waveform heights.
const PREVIEW_BARS = [9, 15, 11, 18, 8, 13, 10];
const liveBar = (i: number): CSSProperties => ({
  display: 'block',
  width: 3,
  height: Math.round(6 + Math.abs(Math.sin(i * 1.3)) * 16),
  borderRadius: 2,
  background: 'var(--accent)',
  animation: 'eaWave 1s ease-in-out infinite',
  animationDelay: `${i * 0.06}s`,
  transformOrigin: 'bottom',
  flexShrink: 0,
});

const sendBtn: CSSProperties = {
  width: 46,
  height: 46,
  borderRadius: 99,
  border: 'none',
  cursor: 'pointer',
  flexShrink: 0,
  background: 'var(--accent)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
};

export function Composer(props: Props) {
  const { rec } = props;

  return (
    <div
      style={{
        flexShrink: 0,
        background: 'var(--bg)',
        padding: '8px 10px 10px',
        borderTop: '1px solid var(--line)',
      }}
    >
      {rec === 'recording' ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '6px 6px' }}>
          <button
            onClick={props.onDeleteRec}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 6, color: 'var(--muted)', display: 'flex' }}
          >
            <TrashIcon />
          </button>
          <span
            style={{ width: 11, height: 11, borderRadius: 99, background: '#E5484D', animation: 'eaPulse 1s infinite', flexShrink: 0 }}
          />
          <span style={{ fontSize: 15, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{props.recLabel}</span>
          <span style={{ display: 'flex', alignItems: 'flex-end', gap: 2, flex: 1, height: 24, overflow: 'hidden' }}>
            {Array.from({ length: 14 }, (_, i) => (
              <span key={i} style={liveBar(i)} />
            ))}
          </span>
          <button
            onClick={props.onStopRec}
            style={{ ...sendBtn, boxShadow: 'none' }}
          >
            <span style={{ width: 15, height: 15, borderRadius: 4, background: '#fff' }} />
          </button>
        </div>
      ) : (
        <>
          {rec === 'recorded' && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                background: 'var(--out)',
                borderRadius: 14,
                padding: '7px 10px',
                marginBottom: 8,
              }}
            >
              <span
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 99,
                  background: 'var(--accent)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <PlayTriangle w={11} h={12} />
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 2.5, flex: 1 }}>
                {PREVIEW_BARS.map((h, i) => (
                  <span key={i} style={{ width: 3, height: h, borderRadius: 2, background: 'var(--accent)' }} />
                ))}
              </span>
              <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--accent)' }}>{props.recLabel}</span>
              <button
                onClick={props.onDeleteRec}
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 99,
                  border: 'none',
                  background: 'transparent',
                  color: 'var(--muted)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <CloseIcon />
              </button>
            </div>
          )}

          {props.photo && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                background: 'var(--search)',
                borderRadius: 14,
                padding: '7px 10px',
                marginBottom: 8,
              }}
            >
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 9,
                  flexShrink: 0,
                  background:
                    'repeating-linear-gradient(45deg,var(--out),var(--out) 5px,var(--bg) 5px,var(--bg) 10px)',
                }}
              />
              <span style={{ flex: 1, fontSize: 12.5, color: 'var(--muted)', fontFamily: 'ui-monospace,monospace' }}>
                photo attached
              </span>
              <button
                onClick={props.onTogglePhoto}
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 99,
                  border: 'none',
                  background: 'transparent',
                  color: 'var(--muted)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <CloseIcon />
              </button>
            </div>
          )}

          {props.sensitive && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 7,
                marginBottom: 8,
                fontSize: 12,
                fontWeight: 700,
                color: 'var(--accent)',
              }}
            >
              <LockIcon size={12} color="currentColor" />
              Confidential · this note reaches only Omar
            </div>
          )}

          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8 }}>
            <div
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'flex-end',
                gap: 6,
                background: 'var(--search)',
                borderRadius: 22,
                padding: '6px 8px 6px 12px',
              }}
            >
              <button
                onClick={props.onOpenSheet}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '6px 4px', color: 'var(--muted)', display: 'flex', alignSelf: 'center' }}
              >
                <PlusIcon />
              </button>
              <textarea
                value={props.draft}
                onChange={(e) => props.onDraft(e.target.value)}
                rows={1}
                placeholder={props.placeholder}
                style={{
                  flex: 1,
                  resize: 'none',
                  border: 'none',
                  background: 'none',
                  outline: 'none',
                  fontFamily: 'inherit',
                  fontSize: 15,
                  lineHeight: 1.35,
                  color: 'var(--ink)',
                  padding: '8px 0',
                  maxHeight: 90,
                }}
              />
              <button
                onClick={props.onTogglePhoto}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '6px 4px', color: 'var(--muted)', display: 'flex', alignSelf: 'center' }}
              >
                <CameraIcon />
              </button>
            </div>
            <button onClick={props.onMicOrSend} style={sendBtn} aria-label={props.canSend ? 'Send' : 'Record voice note'}>
              {props.canSend ? <SendIcon /> : <MicIcon />}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
