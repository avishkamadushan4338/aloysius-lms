import { useState } from 'react';
import { NavLink, Navigate, useParams, useSearchParams } from 'react-router-dom';
import { Icon, type IconName } from '../../components/Icon';
import { PageHead, Ring } from '../../components/ui';
import {
  assignments,
  attendance,
  attendanceNotes,
  attendanceNovember,
  decemberEvents,
  folders,
  otherQuizzes,
  recentFiles,
  warmupQuiz,
} from '../../data/student';
import { useStudent } from './store';

const TOOLS: [string, string, IconName][] = [
  ['calendar', 'Calendar', 'cal'],
  ['assignments', 'Assignments', 'clip'],
  ['quizzes', 'Quizzes & tests', 'quiz'],
  ['files', 'Notes & files', 'folder'],
  ['attendance', 'Attendance', 'attend'],
];

export default function Tools() {
  const { tool = 'calendar' } = useParams();
  const current = TOOLS.find((t) => t[0] === tool);
  if (!current) return <Navigate to="/student/tools" replace />;

  return (
    <div className="page">
      <PageHead eyebrow="Study tools" title={current[1]} />
      <nav className="tabs" aria-label="Study tools">
        {TOOLS.map(([id, label, icon]) => (
          <NavLink key={id} to={`/student/tools/${id}`} className={() => (tool === id ? 'active' : '')}>
            <Icon name={icon} size={17} />
            {label}
          </NavLink>
        ))}
      </nav>
      {tool === 'calendar' && <Calendar />}
      {tool === 'assignments' && <Assignments />}
      {tool === 'quizzes' && <Quizzes />}
      {tool === 'files' && <Files />}
      {tool === 'attendance' && <Attendance />}
    </div>
  );
}

/* ---------- Calendar ---------- */

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function Calendar() {
  const [day, setDay] = useState(3);
  const today = 1;
  // December 2026 starts on a Tuesday; the grid starts on Monday 30 Nov.
  const cells = Array.from({ length: 35 }, (_, i) => i);
  const events = decemberEvents[day] ?? [];
  const weekday = WEEKDAYS[new Date(2026, 11, day).getDay()];

  return (
    <div className="grid cols-17-1">
      <section className="card stack gap-14" style={{ padding: 22 }}>
        <div className="row between">
          <span className="serif" style={{ fontSize: 30 }}>
            December 2026
          </span>
          <span className="muted small">Term 3 ends 19 Dec</span>
        </div>
        <div className="grid label" style={{ gridTemplateColumns: 'repeat(7, minmax(0,1fr))', gap: 6, fontSize: 11, letterSpacing: '.12em', textAlign: 'center' }}>
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(7, minmax(0,1fr))', gap: 6 }}>
          {cells.map((d) => {
            const inMonth = d >= 1 && d <= 31;
            const sel = d === day;
            const has = !!decemberEvents[d];
            return (
              <button
                key={d}
                disabled={!inMonth}
                onClick={() => setDay(d)}
                aria-pressed={sel}
                style={{
                  aspectRatio: '1.25',
                  borderRadius: 12,
                  border: `1px solid ${d === today && !sel ? 'var(--amber)' : 'transparent'}`,
                  background: sel ? 'var(--amber)' : d === today ? 'var(--soft)' : 'var(--surface2)',
                  color: sel ? '#000' : 'var(--text)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  padding: '8px 10px',
                  font: '700 14px var(--font-ui)',
                  opacity: inMonth ? 1 : 0.35,
                }}
              >
                <span>{inMonth ? d : d === 0 ? 30 : d - 31}</span>
                {has && <span style={{ width: 7, height: 7, borderRadius: '50%', background: sel ? '#000' : 'var(--amber)' }} />}
              </button>
            );
          })}
        </div>
      </section>
      <section className="card stack gap-14" style={{ padding: 22 }}>
        <span className="label">
          {weekday} · {day} December
        </span>
        {events.map(([t, k]) => (
          <div key={t} className="row gap-12" style={{ padding: 14, borderRadius: 14, background: 'var(--surface2)', alignItems: 'stretch' }}>
            <span style={{ width: 3, borderRadius: 2, background: 'var(--amber)', flex: 'none' }} />
            <div className="stack gap-4">
              <span className="strong">{t}</span>
              <span className="muted small">{k}</span>
            </div>
          </div>
        ))}
        {!events.length && <div className="empty">Nothing scheduled. Regular timetable.</div>}
        <span className="label" style={{ marginTop: 8 }}>
          This month
        </span>
        {Object.entries(decemberEvents).map(([d, e]) => (
          <button key={d} className="row gap-12 link-like" onClick={() => setDay(Number(d))} style={{ border: 0, background: 'transparent', padding: 0, textAlign: 'left', color: 'var(--text)' }}>
            <span style={{ width: 28, font: '800 15px var(--font-ui)', color: 'var(--accentText)' }}>{d}</span>
            <span style={{ fontSize: 13 }}>{e[0][0]}</span>
          </button>
        ))}
      </section>
    </div>
  );
}

/* ---------- Assignments ---------- */

function Assignments() {
  const [params, setParams] = useSearchParams();
  const store = useStudent();
  const sel = Number(params.get('a') ?? 0);
  const a = assignments[sel] ?? assignments[0];
  const status = store.statusOf(a.id);
  const files = store.files[a.id] ?? [];
  const label = { todo: 'To do', submitted: 'Submitted', graded: 'Graded' };

  return (
    <div className="grid cols-1-12">
      <section className="card stack gap-4" style={{ padding: 10 }}>
        {assignments.map((x) => {
          const st = store.statusOf(x.id);
          return (
            <button key={x.id} className={`list-btn${x.id === a.id ? ' active' : ''}`} style={{ padding: 14, borderRadius: 14 }} onClick={() => setParams({ a: String(x.id) }, { replace: true })}>
              <div className="code-tile" style={{ width: 42, height: 42 }}>
                {x.code}
              </div>
              <div className="grow stack">
                <span className="strong">{x.title}</span>
                <span className="muted small">
                  {x.subject} · {x.due}
                </span>
              </div>
              <span className={`pill xs ${st === 'todo' ? 'soft' : ''}`} style={st === 'graded' ? { color: 'var(--ok)' } : undefined}>
                {label[st]}
              </span>
            </button>
          );
        })}
      </section>

      <section className="card stack gap-16" style={{ padding: 26 }}>
        <div className="stack gap-6">
          <span className="eyebrow" style={{ letterSpacing: '.16em' }}>
            {a.subject} · {a.due}
          </span>
          <span className="serif" style={{ fontSize: 34, lineHeight: 1.1 }}>
            {a.title}
          </span>
          <span className="muted" style={{ fontSize: 13 }}>
            {a.teacher} · {a.points} marks
          </span>
        </div>
        <p style={{ margin: 0, lineHeight: 1.65 }}>{a.brief}</p>

        {status === 'todo' && (
          <label className="dropzone" style={{ cursor: 'pointer' }}>
            <Icon name="upload" size={26} style={{ color: 'var(--accentText)' }} />
            <span className="strong" style={{ color: 'var(--text)' }}>
              Drop your work here or browse
            </span>
            <span className="small">PDF, Word, images or a photo of your book · up to 25 MB</span>
            <input
              type="file"
              className="sr-only"
              multiple
              accept=".pdf,.doc,.docx,image/*"
              onChange={(e) => {
                Array.from(e.target.files ?? []).forEach((f) => store.addFile(a.id, f.name));
                e.target.value = '';
              }}
            />
          </label>
        )}

        {files.map((f, i) => (
          <div key={f + i} className="row gap-12" style={{ padding: '12px 14px', borderRadius: 12, background: 'var(--surface2)' }}>
            <Icon name="file" size={18} style={{ color: 'var(--accentText)' }} />
            <span className="grow" style={{ font: '700 13px var(--font-ui)' }}>
              {f}
            </span>
          </div>
        ))}

        {status === 'todo' ? (
          <button className={`btn lg ${files.length ? 'btn-amber' : 'btn-muted'}`} disabled={!files.length} onClick={() => store.submit(a.id)}>
            {files.length ? 'Submit assignment' : 'Add a file to submit'}
          </button>
        ) : (
          <div className="row gap-12" style={{ padding: '14px 16px', borderRadius: 12, background: 'var(--soft)' }}>
            <Icon name="check" size={18} style={{ color: 'var(--accentText)' }} />
            <span style={{ font: '700 13px var(--font-ui)' }}>
              {status === 'graded' ? `Graded · ${a.grade} — “${a.feedback}”` : store.submitted[a.id] ? 'Submitted just now · your teacher has been notified' : 'Submitted on time · awaiting marks'}
            </span>
          </div>
        )}
      </section>
    </div>
  );
}

/* ---------- Quizzes ---------- */

function Quizzes() {
  const [params, setParams] = useSearchParams();
  const store = useStudent();
  const [state, setState] = useState<{ i: number; picks: number[]; done: boolean } | null>(() => (params.get('start') ? { i: 0, picks: [], done: false } : null));

  const quit = () => {
    setState(null);
    setParams({}, { replace: true });
  };

  if (!state) {
    return (
      <div className="grid cols-cards" style={{ gap: 16, alignItems: 'stretch' }}>
        <QuizCard subject="Mathematics" title="Trigonometry warm-up" meta="3 questions · 5 min" result={store.quizScore != null ? `Last score ${store.quizScore}/3` : 'Not attempted'} btn="Start" primary onClick={() => setState({ i: 0, picks: [], done: false })} />
        {otherQuizzes.map((q) => (
          <QuizCard key={q.title} {...q} />
        ))}
      </div>
    );
  }

  if (state.done) {
    const score = state.picks.filter((p, i) => p === warmupQuiz[i].a).length;
    return (
      <section className="hero stack gap-14" style={{ maxWidth: 760, width: '100%', margin: '0 auto', borderRadius: 24, padding: 40, alignItems: 'center', textAlign: 'center' }}>
        <span className="eyebrow" style={{ color: 'var(--amber)' }}>
          Quiz complete
        </span>
        <span style={{ font: '600 88px/1 var(--font-display)' }}>
          {score}
          <span style={{ fontSize: 36, color: 'var(--mist)' }}> / {warmupQuiz.length}</span>
        </span>
        <span style={{ color: 'var(--mist)', maxWidth: 420 }}>{score === warmupQuiz.length ? 'Perfect score — you’re ready for Period 3.' : 'Review the lesson notes on trigonometric ratios, then try again.'}</span>
        <div className="row gap-10" style={{ marginTop: 8 }}>
          <button className="btn btn-ghost-light" onClick={() => setState({ i: 0, picks: [], done: false })}>
            Try again
          </button>
          <button className="btn btn-amber" onClick={quit}>
            Back to quizzes
          </button>
        </div>
      </section>
    );
  }

  const Q = warmupQuiz[state.i];
  const pick = state.picks[state.i];
  const last = state.i === warmupQuiz.length - 1;
  const next = () => {
    if (pick == null) return;
    if (!last) setState({ ...state, i: state.i + 1 });
    else {
      const score = state.picks.filter((p, i) => p === warmupQuiz[i].a).length;
      store.setQuizScore(score);
      setState({ ...state, done: true });
    }
  };

  return (
    <section className="card stack gap-20" style={{ maxWidth: 760, width: '100%', margin: '0 auto', borderRadius: 24, padding: 32 }}>
      <div className="row between">
        <span className="eyebrow" style={{ letterSpacing: '.16em' }}>
          Trigonometry warm-up · Question {state.i + 1} of {warmupQuiz.length}
        </span>
        <button className="icon-btn bare" onClick={quit} aria-label="Quit quiz">
          <Icon name="x" size={18} />
        </button>
      </div>
      <div className="bar">
        <span style={{ width: `${((state.i + (pick != null ? 1 : 0)) / warmupQuiz.length) * 100}%` }} />
      </div>
      <span className="serif" style={{ fontSize: 34, lineHeight: 1.15 }}>
        {Q.q}
      </span>
      <div className="stack gap-10" role="radiogroup">
        {Q.opts.map((o, j) => {
          const on = pick === j;
          return (
            <button
              key={o}
              role="radio"
              aria-checked={on}
              className="row gap-14"
              onClick={() => {
                const picks = [...state.picks];
                picks[state.i] = j;
                setState({ ...state, picks });
              }}
              style={{ padding: '16px 18px', borderRadius: 14, border: `1.5px solid ${on ? 'var(--amber)' : 'var(--line)'}`, background: on ? 'var(--soft)' : 'transparent', color: 'var(--text)', textAlign: 'left', font: '600 15px var(--font-ui)' }}
            >
              <span style={{ width: 30, height: 30, borderRadius: 9, background: on ? 'var(--amber)' : 'var(--surface2)', color: on ? '#000' : 'var(--text)', font: '800 13px/30px var(--font-ui)', textAlign: 'center', flex: 'none' }}>{'ABCD'[j]}</span>
              {o}
            </button>
          );
        })}
      </div>
      <div className="row" style={{ justifyContent: 'flex-end' }}>
        <button className={`btn lg ${pick != null ? 'btn-amber' : 'btn-muted'}`} onClick={next} disabled={pick == null}>
          {last ? 'Finish' : 'Next question'}
          <Icon name="arrow" size={16} />
        </button>
      </div>
    </section>
  );
}

function QuizCard({ subject, title, meta, result, btn, primary, onClick }: { subject: string; title: string; meta: string; result: string; btn: string; primary?: boolean; onClick?: () => void }) {
  return (
    <div className="card stack gap-14" style={{ padding: 22 }}>
      <div className="row between">
        <span className="eyebrow" style={{ fontSize: 11, letterSpacing: '.16em' }}>
          {subject}
        </span>
        <span className="muted small">{meta}</span>
      </div>
      <span className="serif" style={{ fontSize: 26, lineHeight: 1.1 }}>
        {title}
      </span>
      <div className="row between" style={{ marginTop: 'auto' }}>
        <span className="muted" style={{ font: '700 13px var(--font-ui)' }}>
          {result}
        </span>
        <button className={`btn sm ${primary ? 'btn-amber' : 'btn-ghost'}`} style={{ height: 38 }} onClick={onClick}>
          {btn}
        </button>
      </div>
    </div>
  );
}

/* ---------- Files ---------- */

function Files() {
  return (
    <div className="grid cols-1-300">
      <div className="stack gap-16">
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: 14 }}>
          {folders.map(([name, count]) => (
            <button key={name} className="tile-btn stack gap-12">
              <Icon name="folder" size={26} style={{ color: 'var(--accentText)' }} />
              <div className="stack">
                <span className="strong">{name}</span>
                <span className="muted small">{count} files</span>
              </div>
            </button>
          ))}
        </div>
        <div className="card flush">
          <div className="card-title" style={{ padding: '16px 20px', borderBottom: '1px solid var(--line)' }}>
            Recent
          </div>
          {recentFiles.map((f) => (
            <div key={f.name} className="table-row" style={{ gridTemplateColumns: 'minmax(0,1fr) 140px 90px 40px', padding: '12px 20px', borderBottom: '1px solid var(--line)' }}>
              <div className="row gap-12" style={{ minWidth: 0 }}>
                <div className="code-tile sm" style={{ fontSize: 10 }}>
                  {f.ext}
                </div>
                <span className="ellipsis" style={{ font: '700 13px var(--font-ui)' }}>
                  {f.name}
                </span>
              </div>
              <span className="muted small">{f.where}</span>
              <span className="muted small">{f.size}</span>
              <button className="icon-btn bare" style={{ width: 32, height: 32 }} aria-label={`Download ${f.name}`}>
                <Icon name="down" size={17} />
              </button>
            </div>
          ))}
        </div>
      </div>
      <div className="stack gap-16">
        <button className="btn btn-amber lg">
          <Icon name="upload" size={17} />
          Upload notes
        </button>
        <div className="card tight stack gap-12">
          <span className="label">Storage</span>
          <span className="serif" style={{ fontSize: 32, lineHeight: 1 }}>
            1.4 GB <span className="muted" style={{ fontSize: 18 }}>of 5 GB</span>
          </span>
          <div className="bar thick">
            <span style={{ width: '28%' }} />
          </div>
          <span className="muted small">Teacher-shared files don't count towards your space.</span>
        </div>
      </div>
    </div>
  );
}

/* ---------- Attendance ---------- */

function Attendance() {
  // November 2026 begins on a Sunday, so the Mon–Fri grid starts on the 2nd.
  const days = [...attendanceNovember, ...Array.from({ length: 4 }, () => null)];
  return (
    <div className="grid cols-1-14">
      <section className="card stack gap-16" style={{ padding: 26, alignItems: 'center' }}>
        <Ring pct={attendance.pct} size={200} thickness={18}>
          <span className="serif" style={{ fontSize: 56, lineHeight: 1 }}>
            {attendance.pct}%
          </span>
          <span className="muted small">Term 3</span>
        </Ring>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(3, minmax(0,1fr))', gap: 10, width: '100%' }}>
          {(
            [
              [attendance.present, 'Present'],
              [attendance.absent, 'Absent'],
              [attendance.late, 'Late'],
            ] as const
          ).map(([n, l]) => (
            <div key={l} className="stack" style={{ padding: 14, borderRadius: 14, background: 'var(--surface2)', alignItems: 'center' }}>
              <span style={{ font: '800 22px var(--font-ui)' }}>{n}</span>
              <span className="muted small">{l}</span>
            </div>
          ))}
        </div>
        <span className="muted" style={{ fontSize: 13, textAlign: 'center' }}>
          You're above the {attendance.required}% needed to sit the O/L examination.
        </span>
      </section>
      <section className="card stack gap-16" style={{ padding: 26 }}>
        <div className="row between wrap gap-10">
          <span className="serif" style={{ fontSize: 30 }}>
            November 2026
          </span>
          <div className="row gap-14 muted small">
            <span className="row gap-6">
              <i style={{ width: 10, height: 10, borderRadius: 3, background: 'var(--amber)' }} />
              Present
            </span>
            <span className="row gap-6">
              <i style={{ width: 10, height: 10, borderRadius: 3, background: 'var(--bad)' }} />
              Absent
            </span>
            <span className="row gap-6">
              <i style={{ width: 10, height: 10, borderRadius: 3, border: '1.5px solid var(--amber)' }} />
              Late
            </span>
          </div>
        </div>
        <div className="grid label" style={{ gridTemplateColumns: 'repeat(5, minmax(0,1fr))', gap: 8, fontSize: 11, letterSpacing: '.12em', textAlign: 'center' }}>
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(5, minmax(0,1fr))', gap: 8 }}>
          {days.map((x, i) => (
            <div
              key={i}
              title={x ? `${x.d} Nov · ${x.s === 'p' ? 'Present' : x.s === 'a' ? 'Absent' : 'Late'}` : undefined}
              style={{
                height: 46,
                borderRadius: 10,
                background: !x ? 'var(--surface2)' : x.s === 'p' ? 'var(--amber)' : x.s === 'a' ? 'var(--bad)' : 'transparent',
                border: `1.5px solid ${x?.s === 'l' ? 'var(--amber)' : 'transparent'}`,
                color: x?.s === 'l' ? 'var(--text)' : '#000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                font: '800 13px var(--font-ui)',
              }}
            >
              {x?.d}
            </div>
          ))}
        </div>
        <div className="stack gap-8" style={{ marginTop: 4 }}>
          {attendanceNotes.map((n) => (
            <div key={n.date} className="row between" style={{ padding: '12px 14px', borderRadius: 12, background: 'var(--surface2)', fontSize: 13 }}>
              <span>
                <b>{n.date}</b> · {n.what}
              </span>
              <span className="muted">{n.note}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
