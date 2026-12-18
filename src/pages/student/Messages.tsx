import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Icon } from '../../components/Icon';
import { conversations } from '../../data/student';
import { useStudent } from './store';

export default function Messages() {
  const { convId = 'math' } = useParams();
  const store = useStudent();
  const [draft, setDraft] = useState('');
  const end = useRef<HTMLDivElement>(null);
  const conv = conversations.find((c) => c.id === convId);
  const thread = store.threads[convId] ?? [];

  useEffect(() => {
    if (conv) store.markRead(conv.id);
  }, [convId]);

  useEffect(() => {
    end.current?.scrollIntoView({ block: 'end' });
  }, [thread.length, convId]);

  if (!conv) return <Navigate to="/student/messages" replace />;

  const send = () => {
    const t = draft.trim();
    if (!t) return;
    store.send(conv.id, t);
    setDraft('');
  };

  return (
    <div className="card flush grid messages">
      <div className="stack" style={{ borderRight: '1px solid var(--line)', minHeight: 0 }}>
        <div className="stack gap-4" style={{ padding: '22px 20px 14px' }}>
          <h1 style={{ font: '600 32px/1 var(--font-display)', margin: 0 }}>Messages</h1>
          <span className="muted small">Teachers, class groups and clubs</span>
        </div>
        <div className="stack gap-4" style={{ flex: 1, overflow: 'auto', padding: '0 10px 10px' }}>
          {conversations.map((c) => {
            const t = store.threads[c.id];
            const last = t[t.length - 1];
            const on = c.id === conv.id;
            return (
              <Link key={c.id} to={`/student/messages/${c.id}`} className={`list-btn${on ? ' active' : ''}`}>
                <div className={`avatar${on ? ' amber' : ''}`}>{c.initials}</div>
                <div className="grow stack" style={{ gap: 1 }}>
                  <div className="row between gap-8">
                    <span className="strong ellipsis">{c.name}</span>
                    <span className="muted" style={{ fontSize: 11, flex: 'none' }}>
                      {c.time}
                    </span>
                  </div>
                  <span className="muted small ellipsis">
                    {last.me ? 'You: ' : ''}
                    {last.text}
                  </span>
                </div>
                {c.unread && !on && !store.read[c.id] && <span style={{ width: 9, height: 9, borderRadius: '50%', background: 'var(--amber)', flex: 'none' }} aria-label="Unread" />}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="stack" style={{ minHeight: 0 }}>
        <div className="row gap-14" style={{ height: 76, flex: 'none', padding: '0 24px', borderBottom: '1px solid var(--line)' }}>
          <div className="avatar">{conv.initials}</div>
          <div className="stack">
            <span className="card-title">{conv.name}</span>
            <span className="muted small">{conv.role}</span>
          </div>
        </div>
        <div className="stack gap-12" style={{ flex: 1, overflow: 'auto', padding: 24 }}>
          <div className="label" style={{ alignSelf: 'center', fontSize: 11 }}>
            Today
          </div>
          {thread.map((m, i) => (
            <div key={i} className="stack gap-4" style={{ alignItems: m.me ? 'flex-end' : 'flex-start' }}>
              <div style={{ maxWidth: '62%', padding: '12px 16px', borderRadius: 16, background: m.me ? 'var(--amber)' : 'var(--surface2)', color: m.me ? '#000' : 'var(--text)' }}>{m.text}</div>
              <span className="muted" style={{ fontSize: 11 }}>
                {m.time}
              </span>
            </div>
          ))}
          <div ref={end} />
        </div>
        <form
          className="row gap-10"
          style={{ padding: '16px 20px', borderTop: '1px solid var(--line)' }}
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
        >
          <button type="button" className="icon-btn bare" style={{ border: '1px solid var(--line)', width: 44, height: 44 }} aria-label="Attach a file">
            <Icon name="plus" size={18} />
          </button>
          <input className="input filled grow" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Write a message…" aria-label="Message" />
          <button type="submit" className="btn btn-amber" style={{ borderRadius: 12 }}>
            <Icon name="send" size={16} />
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
