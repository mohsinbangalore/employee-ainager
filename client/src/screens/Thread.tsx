import { useEffect, useRef, useState } from 'react';
import { api } from '../api';
import type { Message, Thread as ThreadData } from '../types';
import { BackChevron, DotsIcon, LockIcon } from '../components/Icons';
import { MessageBubble } from '../components/MessageBubble';
import { Composer, type RecState } from '../components/Composer';
import { AttachSheet } from '../components/AttachSheet';

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

interface Props {
  cat: string;
  onBack: () => void;
}

export function Thread({ cat, onBack }: Props) {
  const [data, setData] = useState<ThreadData | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [aiTyping, setAiTyping] = useState(false);

  const [draft, setDraft] = useState('');
  const [rec, setRec] = useState<RecState>('idle');
  const [recSec, setRecSec] = useState(0);
  const [photo, setPhoto] = useState(false);
  const [sensitive, setSensitive] = useState(cat === 'whistle');
  const [sheet, setSheet] = useState(false);
  const [dept, setDept] = useState('Warehouse');
  const [urgency, setUrgency] = useState('Normal');

  const scrollRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const ackRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Load the thread.
  useEffect(() => {
    let alive = true;
    api.thread(cat).then((t) => {
      if (!alive) return;
      setData(t);
      setMessages(t.messages);
    });
    return () => {
      alive = false;
    };
  }, [cat]);

  // Auto-scroll to bottom on mount and every update (scrollTop, never scrollIntoView).
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, aiTyping]);

  // Cleanup timers on unmount.
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (ackRef.current) clearTimeout(ackRef.current);
    };
  }, []);

  const startTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => setRecSec((s) => s + 1), 1000);
  };
  const stopTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
  };

  const canSend = draft.trim().length > 0 || rec === 'recorded';

  const micOrSend = async () => {
    if (!canSend) {
      if (rec === 'idle') {
        setRecSec(0);
        setRec('recording');
        startTimer();
      }
      return;
    }
    stopTimer();
    if (ackRef.current) clearTimeout(ackRef.current);

    const isVoice = rec === 'recorded';
    const payload = {
      text: isVoice ? '' : draft.trim(),
      voice: isVoice ? fmt(recSec) : null,
      sensitive: sensitive || cat === 'whistle',
      dept,
      urgency,
      photo,
    };

    // Reset composer immediately (confidential resets to true only for whistle).
    setDraft('');
    setRec('idle');
    setRecSec(0);
    setPhoto(false);
    setSensitive(cat === 'whistle');

    const { message, dateChipInserted } = await api.send(cat, payload);
    setMessages((prev) => [
      ...prev,
      ...(dateChipInserted ? [{ kind: 'date' as const, text: 'TODAY' }] : []),
      message,
    ]);

    setAiTyping(true);
    ackRef.current = setTimeout(async () => {
      const { message: reply } = await api.ack(cat);
      setAiTyping(false);
      setMessages((prev) => [...prev, reply]);
    }, 1400);
  };

  if (!data) {
    return <div style={{ height: '100%', background: 'var(--wall)' }} />;
  }

  const isEmpty = messages.filter((m) => !m.kind).length === 0;

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div
        style={{
          background: 'var(--head)',
          padding: '52px 12px 10px',
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          color: '#fff',
          zIndex: 10,
        }}
      >
        <button
          onClick={onBack}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 6, display: 'flex', alignItems: 'center' }}
        >
          <BackChevron />
        </button>
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 99,
            flexShrink: 0,
            background: 'var(--accent)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontSize: 15,
            fontWeight: 800,
          }}
        >
          {data.isWhistle ? <LockIcon size={18} color="#fff" /> : data.initial}
        </div>
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: 15.5, fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {data.title}
          </span>
          <span style={{ fontSize: 11.5, opacity: 0.8, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {data.sub}
          </span>
        </div>
        <DotsIcon style={{ opacity: 0.95, flexShrink: 0 }} />
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        style={{
          flex: 1,
          overflow: 'auto',
          backgroundColor: 'var(--wall)',
          backgroundImage: 'radial-gradient(color-mix(in oklab,var(--ink) 8%,transparent) 1px,transparent 1px)',
          backgroundSize: '22px 22px',
          padding: '12px 12px 8px',
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}
      >
        <div
          style={{
            alignSelf: 'center',
            background: 'var(--sys)',
            color: 'var(--sysink)',
            fontSize: 11.5,
            lineHeight: 1.45,
            textAlign: 'center',
            padding: '8px 14px',
            borderRadius: 10,
            maxWidth: '86%',
            boxShadow: '0 1px 1px rgba(0,0,0,0.05)',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <LockIcon size={10} color="currentColor" /> {data.banner}
          </span>
        </div>

        {isEmpty && (
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 11,
              textAlign: 'center',
              padding: 24,
            }}
          >
            <div
              style={{
                width: 66,
                height: 66,
                borderRadius: 99,
                background: 'var(--out)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent)',
                fontSize: 24,
                fontWeight: 800,
              }}
            >
              {data.isWhistle ? <LockIcon size={26} color="var(--accent)" /> : data.initial}
            </div>
            <div style={{ fontSize: 17, fontWeight: 700, color: 'var(--ink)' }}>{data.title}</div>
            <div style={{ fontSize: 13.5, lineHeight: 1.55, color: 'var(--muted)', maxWidth: 250 }}>
              {data.emptyPrompt}
            </div>
          </div>
        )}

        {messages.map((m, i) =>
          m.kind === 'date' ? (
            <div
              key={`date-${i}`}
              style={{
                alignSelf: 'center',
                background: 'var(--sys)',
                color: 'var(--sysink)',
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.3px',
                padding: '5px 12px',
                borderRadius: 8,
                margin: '4px 0',
              }}
            >
              {m.text}
            </div>
          ) : (
            <MessageBubble key={m.id ?? `m-${i}`} m={m} />
          ),
        )}

        {aiTyping && (
          <div
            style={{
              alignSelf: 'flex-start',
              background: 'var(--in)',
              borderRadius: '14px 14px 14px 4px',
              padding: '12px 14px',
              boxShadow: '0 1px 1px rgba(0,0,0,0.08)',
              display: 'flex',
              gap: 4,
            }}
          >
            <span style={{ width: 7, height: 7, borderRadius: 99, background: 'var(--muted)', animation: 'eaPulse 1s infinite' }} />
            <span style={{ width: 7, height: 7, borderRadius: 99, background: 'var(--muted)', animation: 'eaPulse 1s infinite .2s' }} />
            <span style={{ width: 7, height: 7, borderRadius: 99, background: 'var(--muted)', animation: 'eaPulse 1s infinite .4s' }} />
          </div>
        )}
      </div>

      <Composer
        draft={draft}
        placeholder={data.placeholder}
        rec={rec}
        recLabel={fmt(recSec)}
        photo={photo}
        sensitive={sensitive}
        canSend={canSend}
        onDraft={setDraft}
        onOpenSheet={() => setSheet(true)}
        onTogglePhoto={() => setPhoto((p) => !p)}
        onDeleteRec={() => {
          stopTimer();
          setRec('idle');
          setRecSec(0);
        }}
        onStopRec={() => {
          stopTimer();
          setRec('recorded');
        }}
        onMicOrSend={micOrSend}
      />

      {sheet && (
        <AttachSheet
          dept={dept}
          urgency={urgency}
          sensitive={sensitive}
          onDept={setDept}
          onUrgency={setUrgency}
          onToggleSensitive={() => setSensitive((s) => !s)}
          onClose={() => setSheet(false)}
        />
      )}
    </div>
  );
}
