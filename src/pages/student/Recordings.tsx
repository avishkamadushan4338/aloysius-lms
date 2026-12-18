import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Icon } from '../../components/Icon';
import { PageHead } from '../../components/ui';
import { chapters, courseById, recordings, type Recording } from '../../data/student';

const FILTERS = ['All', 'Mathematics', 'Science', 'English Language', 'History', 'ICT'];

const toSeconds = (dur: string) => dur.split(':').reduce((a, b) => a * 60 + Number(b), 0);
const fmt = (x: number) => `${Math.floor(x / 60)}:${String(x % 60).padStart(2, '0')}`;

export default function Recordings() {
  const [params, setParams] = useSearchParams();
  const subject = params.get('subject');
  const filter = subject && FILTERS.includes(subject) ? subject : 'All';
  const playing = recordings.find((r) => String(r.id) === params.get('play'));

  const update = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params);
    Object.entries(patch).forEach(([k, v]) => (v == null ? next.delete(k) : next.set(k, v)));
    setParams(next, { replace: true });
  };

  const list = recordings.filter((r) => filter === 'All' || courseById(r.course)?.name === filter);

  return (
    <div className="page">
      <PageHead eyebrow="Lesson & class recordings" title="Watch it again.">
        <div className="row gap-8 wrap">
          {FILTERS.map((f) => (
            <button key={f} className={`chip${filter === f ? ' active' : ''}`} onClick={() => update({ subject: f === 'All' ? null : f })}>
              {f === 'English Language' ? 'English' : f}
            </button>
          ))}
        </div>
      </PageHead>

      <div className="grid cols-cards">
        {list.map((r) => {
          const c = courseById(r.course)!;
          return (
            <button key={r.id} className="tile-btn stack" style={{ padding: 0, overflow: 'hidden', borderRadius: 18 }} onClick={() => update({ play: String(r.id) })}>
              <div className="hero" style={{ borderRadius: 0, aspectRatio: '16 / 9', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span className="eyebrow" style={{ position: 'absolute', left: 18, top: 14, fontSize: 11, color: 'var(--amber)' }}>
                  {c.name}
                </span>
                <span style={{ position: 'absolute', left: 18, right: 18, bottom: 22, font: '600 24px/1.1 var(--font-display)' }}>{r.title}</span>
                <span style={{ width: 52, height: 52, borderRadius: '50%', background: 'rgba(255,184,0,.95)', color: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 28 }}>
                  <Icon name="playfill" size={22} />
                </span>
                <span style={{ position: 'absolute', right: 12, top: 12, font: '700 11px var(--font-ui)', padding: '3px 8px', borderRadius: 6, background: 'rgba(0,0,0,.6)' }}>{r.dur}</span>
                <span style={{ position: 'absolute', left: 0, bottom: 0, height: 4, width: `${r.watched * 100}%`, background: 'var(--amber)' }} />
              </div>
              <div className="row between muted small" style={{ padding: '14px 18px', width: '100%' }}>
                <span>{c.teacher}</span>
                <span>{r.date}</span>
              </div>
            </button>
          );
        })}
      </div>

      {playing && <Player rec={playing} onClose={() => update({ play: null })} />}
    </div>
  );
}

function Player({ rec, onClose }: { rec: Recording; onClose: () => void }) {
  const course = courseById(rec.course)!;
  const total = toSeconds(rec.dur);
  const [pos, setPos] = useState(rec.watched && rec.watched < 1 ? rec.watched : 0);
  const [playing, setPlaying] = useState(false);

  // Simulated playback until real video sources are connected.
  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => setPos((p) => (p >= 1 ? 0 : p + 0.0015)), 100);
    return () => window.clearInterval(t);
  }, [playing]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="overlay" style={{ background: 'rgba(0,0,0,.72)' }} onClick={onClose}>
      <div className="grid player" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={rec.title}>
        <div className="stack">
          <div className="hero" style={{ borderRadius: 0, aspectRatio: '16 / 9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span className="eyebrow" style={{ position: 'absolute', left: 28, top: 24, color: 'var(--amber)' }}>
              {course.name} · Recorded {rec.date}
            </span>
            <span style={{ position: 'absolute', left: 28, right: 28, bottom: 70, font: '600 40px/1.1 var(--font-display)' }}>{rec.title}</span>
            <button onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause' : 'Play'} style={{ width: 76, height: 76, borderRadius: '50%', border: 0, background: 'var(--amber)', color: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name={playing ? 'pause' : 'playfill'} size={30} />
            </button>
            <div className="row gap-14" style={{ position: 'absolute', left: 28, right: 28, bottom: 26, font: '700 12px var(--font-ui)' }}>
              <span>{fmt(Math.floor(total * pos))}</span>
              <input
                type="range"
                min={0}
                max={1000}
                value={Math.round(pos * 1000)}
                onChange={(e) => setPos(Number(e.target.value) / 1000)}
                aria-label="Seek"
                className="seek"
                style={{ flex: 1, ['--pos' as string]: `${pos * 100}%` }}
              />
              <span>{rec.dur}</span>
            </div>
          </div>
          <div className="row between wrap gap-14" style={{ padding: '22px 28px' }}>
            <div className="stack">
              <span className="card-title">{course.teacher}</span>
              <span className="muted small">Grade 10 B · {rec.date}</span>
            </div>
            <div className="row gap-10">
              <button className="btn btn-ghost sm" style={{ height: 40 }}>
                <Icon name="file" size={16} />
                Lesson notes
              </button>
              <button className="btn btn-ghost sm" style={{ height: 40 }}>
                <Icon name="down" size={16} />
                Download
              </button>
            </div>
          </div>
        </div>
        <div className="stack gap-6 player-side">
          <div className="row between" style={{ marginBottom: 8 }}>
            <span className="label">Chapters</span>
            <button className="icon-btn sm" onClick={onClose} aria-label="Close">
              <Icon name="x" size={16} />
            </button>
          </div>
          {chapters.map(([p, label], i) => {
            const next = chapters[i + 1]?.[0] ?? 1.01;
            const on = pos >= p && pos < next;
            return (
              <button key={label} className="list-btn" style={{ padding: 10, alignItems: 'flex-start', background: on ? 'var(--soft)' : undefined }} onClick={() => setPos(p + 0.001)}>
                <span style={{ font: '800 12px var(--font-ui)', color: 'var(--accentText)', width: 40, flex: 'none', paddingTop: 1 }}>{fmt(Math.floor(total * p))}</span>
                <span style={{ font: '600 13px var(--font-ui)' }}>{label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
