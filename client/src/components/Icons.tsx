// Single-path / stroke icons recolored via currentColor, ported from the prototype.
import type { CSSProperties } from 'react';

interface IconProps {
  size?: number;
  color?: string;
  style?: CSSProperties;
}

export function SearchIcon({ size = 20, color = 'currentColor', style }: IconProps) {
  return (
    <svg width={(size * 16) / 20} height={(size * 16) / 20} viewBox="0 0 20 20" style={style}>
      <circle cx="8.5" cy="8.5" r="6" fill="none" stroke={color} strokeWidth="1.8" />
      <path d="M13 13l4 4" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function DotsIcon({ color = '#fff', style }: IconProps) {
  return (
    <svg width="4" height="18" viewBox="0 0 4 18" style={style}>
      <circle cx="2" cy="2" r="2" fill={color} />
      <circle cx="2" cy="9" r="2" fill={color} />
      <circle cx="2" cy="16" r="2" fill={color} />
    </svg>
  );
}

export function LockIcon({ size = 12, color = 'var(--accent)', style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" style={style}>
      <rect x="2.5" y="5" width="7" height="5.5" rx="1" fill="none" stroke={color} strokeWidth="1.3" />
      <path d="M4 5V3.5a2 2 0 0 1 4 0V5" fill="none" stroke={color} strokeWidth="1.3" />
    </svg>
  );
}

export function TicksIcon({
  size = 16,
  color = 'var(--tickmuted)',
  double = false,
  style,
}: IconProps & { double?: boolean }) {
  const h = (size * 11) / 16;
  return (
    <svg width={size} height={h} viewBox="0 0 16 11" style={{ flexShrink: 0, ...style }}>
      <path d="M1 6l2.6 3L9 2.5" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      {double && (
        <path d="M6.5 6l2.6 3L15 2.5" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  );
}

export function VoiceGlyph({ size = 13, color = 'var(--muted)', style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" style={{ flexShrink: 0, ...style }}>
      <rect x="5.5" y="1" width="5" height="9" rx="2.5" fill={color} />
      <path d="M3 8a5 5 0 0 0 10 0M8 13v2.5" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function PencilIcon({ style }: IconProps) {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" style={style}>
      <path d="M4 20l1-4.5L15.5 5a2.1 2.1 0 0 1 3 3L8 18.5 3.5 20z" fill="none" stroke="#fff" strokeWidth="1.9" strokeLinejoin="round" />
    </svg>
  );
}

export function BackChevron({ style }: IconProps) {
  return (
    <svg width="12" height="20" viewBox="0 0 12 20" style={style}>
      <path d="M10 2L2 10l8 8" stroke="#fff" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PlayTriangle({ w = 12, h = 13, style }: IconProps & { w?: number; h?: number }) {
  return (
    <svg width={w} height={h} viewBox="0 0 9 10" style={style}>
      <path d="M1 1l7 4-7 4z" fill="#fff" />
    </svg>
  );
}

export function PlusIcon({ color = 'currentColor', style }: IconProps) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" style={style}>
      <path d="M10 4v12M4 10h12" stroke={color} strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

export function CameraIcon({ color = 'currentColor', style }: IconProps) {
  return (
    <svg width="19" height="17" viewBox="0 0 19 17" style={style}>
      <rect x="1" y="3.5" width="17" height="12.5" rx="2.5" fill="none" stroke={color} strokeWidth="1.6" />
      <path d="M6 3.5l1.3-2.3h4.4L13 3.5" fill="none" stroke={color} strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="9.5" cy="9.7" r="3.2" fill="none" stroke={color} strokeWidth="1.6" />
    </svg>
  );
}

export function SendIcon({ style }: IconProps) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" style={style}>
      <path d="M3 11L19 4l-4 15-4-6-8-2z" fill="#fff" />
    </svg>
  );
}

export function MicIcon({ style }: IconProps) {
  return (
    <svg width="20" height="20" viewBox="0 0 16 16" style={style}>
      <rect x="5.5" y="1" width="5" height="9" rx="2.5" fill="#fff" />
      <path d="M3 8a5 5 0 0 0 10 0M8 13v2.5" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function TrashIcon({ color = 'currentColor', style }: IconProps) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" style={style}>
      <path
        d="M3 4.5h12M6 4.5V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1.5M4.5 4.5l1 10a1 1 0 0 0 1 .9h5a1 1 0 0 0 1-.9l1-10"
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CloseIcon({ size = 10, color = 'currentColor', style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" style={style}>
      <path d="M1 1l10 10M11 1L1 11" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function ChatsTabIcon({ color = 'currentColor', style }: IconProps) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" style={style}>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h9A2.5 2.5 0 0 1 18 5.5v6A2.5 2.5 0 0 1 15.5 14H8l-4 4z" fill="none" stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

export function ImpactTabIcon({ color = 'currentColor', style }: IconProps) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" style={style}>
      <rect x="11" y="2.5" width="12" height="12" rx="3" transform="rotate(45 11 2.5)" fill="none" stroke={color} strokeWidth="1.8" />
    </svg>
  );
}
