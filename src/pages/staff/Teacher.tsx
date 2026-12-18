import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Icon, type IconName } from '../../components/Icon';
import { Bar, Modal, Toggle } from '../../components/ui';
import { gradeOf, initialsOf } from '../../data/grades';
import {
  classAveragesByClass,
  classList,
  contentTypes,
  defaultQuestions,
  personas,
  todaysClasses,
  toGrade,
  type ContentType,
  type QuestionType,
  type QuizQuestionDraft,
} from '../../data/staff';
import { useToast } from '../../lib/toast';
import { StaffPage } from './StaffPage';
import { useStaff } from './store';

const TYPE_ICON: Record<ContentType, IconName> = { rec: 'video', file: 'file', quiz: 'quiz', asg: 'clip', link: 'link', live: 'live' };

/* ---------- Today ---------- */

export function TeacherToday() {
  const navigate = useNavigate();
  const quick: [string, string, IconName, string][] = [
    ['Add content', 'Recording, notes, link', 'upload', '/staff/content?add=0'],
    ['New quiz', 'Auto-marked MCQ', 'quiz', '/staff/quiz'],
    ['Enter marks', 'Term 3 · Grade 10 B', 'table', '/staff/marks'],
    ['Take register', 'Grade 10 B · 7:30', 'attend', '/staff/attendance'],
  ];

  return (
    <StaffPage eyebrow="Wednesday · 2 December 2026" title={`Good morning, ${personas.subject.short}.`} cta={{ label: 'Add content', icon: 'plus', onClick: () => navigate('/staff/content?add=0') }}>
      <div className="grid cols-kpi" style={{ gap: 14 }}>
        {quick.map(([label, sub, icon, to]) => (
          <button key={label} className="tile-btn row gap-14" onClick={() => navigate(to)}>
            <div className="code-tile warn">
              <Icon name={icon} size={20} />
            </div>
            <div className="stack">
              <span style={{ font: '800 14px var(--font-ui)' }}>{label}</span>
              <span className="muted small">{sub}</span>
            </div>
          </button>
        ))}
      </div>

      <div className="grid cols-auto" style={{ alignItems: 'stretch' }}>
        <section className="card stack gap-4" style={{ padding: 22 }}>
          <div className="row between" style={{ marginBottom: 8 }}>
            <span className="card-title">Today's classes</span>
            <span className="muted" style={{ fontSize: 13 }}>
              Wednesday, 2 December
            </span>
          </div>
          {todaysClasses.map((c) => (
            <div key={c.time} className="row gap-14" style={{ padding: 12, borderRadius: 12, background: c.state === 'next' ? 'var(--warnBg)' : 'transparent' }}>
              <span className="muted" style={{ width: 56, flex: 'none', font: '700 12px var(--font-ui)' }}>
                {c.time}
              </span>
              <div className="grow stack">
                <span style={{ font: '800 14px var(--font-ui)' }}>
                  Grade {c.cls} · {c.topic}
                </span>
                <span className="muted small">{c.room}</span>
              </div>
              {c.state === 'done' ? (
                <span className="btn xs btn-ghost" style={{ height: 34, fontSize: 12 }}>
                  Register taken
                </span>
              ) : (
                <button className="btn xs btn-brand" style={{ height: 34, fontSize: 12 }} onClick={() => navigate('/staff/attendance')}>
                  Take register
                </button>
              )}
            </div>
          ))}
        </section>

        <section className="card stack gap-14" style={{ padding: 22 }}>
          <div className="row between">
            <span className="card-title">Needs grading</span>
            <button className="link-btn" onClick={() => navigate('/staff/grading')}>
              Open
            </button>
          </div>
          {toGrade.map((g) => (
            <div key={g.t} className="stack gap-6">
              <div className="row between" style={{ fontSize: 13 }}>
                <span className="strong">{g.t}</span>
                <span className="muted">
                  {g.done} / {g.of} graded
                </span>
              </div>
              <Bar pct={(g.done / g.of) * 100} brand />
            </div>
          ))}
          <div className="stack gap-10 divider-top" style={{ marginTop: 6, paddingTop: 14 }}>
            <span className="card-title">Class averages · Term 3</span>
            {classAveragesByClass.map((a) => (
              <div key={a.c} className="row gap-12" style={{ fontSize: 13 }}>
                <span style={{ width: 44, fontWeight: 800 }}>{a.c}</span>
                <Bar pct={a.v} thick style={{ flex: 1 }} />
                <span style={{ width: 32, textAlign: 'right', fontWeight: 700 }}>{a.v}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </StaffPage>
  );
}

/* ---------- Class / subject content ---------- */

export function ContentBuilder() {
  const staff = useStaff();
  const flash = useToast();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const leader = staff.role === 'teacher' && staff.teacherType === 'leader';
  const classes = leader ? ['10', '11'] : ['10 A', '10 B', '11 C', '9 D'];
  const [cls, setCls] = useState(leader ? '10' : '10 B');
  const addUnit = params.get('add');
  const units = staff.units;

  let pub = 0;
  let draft = 0;
  units.forEach((u) => u.items.forEach((it) => (it.published ? pub++ : draft++)));

  const togglePublish = (ui: number, ii: number) => {
    const next = units.map((u) => ({ ...u, items: [...u.items] }));
    const it = next[ui].items[ii];
    next[ui].items[ii] = { ...it, published: !it.published };
    staff.setUnits(next);
    flash(it.published ? 'Moved to drafts' : 'Published — students notified');
  };

  return (
    <StaffPage
      eyebrow={leader ? 'Mathematics · O/L section · shared with all classes' : `Mathematics · Grade ${cls}`}
      title={leader ? 'Subject content' : 'Class content'}
      cta={{
        label: 'New unit',
        icon: 'plus',
        onClick: () => {
          staff.setUnits([...units, { title: `Unit ${units.length + 1} — untitled`, items: [] }]);
          flash('Unit added');
        },
      }}
    >
      <div className="row gap-8 wrap">
        {classes.map((c) => (
          <button key={c} className={`chip brand${cls === c ? ' active' : ''}`} onClick={() => setCls(c)}>
            Grade {c}
          </button>
        ))}
      </div>

      <div className="row gap-20 wrap" style={{ alignItems: 'flex-start' }}>
        <div className="stack gap-14" style={{ flex: '3 1 540px', minWidth: 0 }}>
          {units.map((u, ui) => (
            <section key={ui} className="card flush" style={{ borderRadius: 18 }}>
              <div className="row gap-14 wrap" style={{ padding: '16px 20px', borderBottom: '1px solid var(--line)' }}>
                <Icon name="drag" size={16} style={{ color: 'var(--muted)' }} />
                <div className="code-tile" style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--forest)', color: 'var(--amber)' }}>
                  {String(ui + 1).padStart(2, '0')}
                </div>
                <div className="stack" style={{ flex: '1 1 180px', minWidth: 0 }}>
                  <span className="serif" style={{ fontSize: 22, lineHeight: 1.1 }}>
                    {u.title}
                  </span>
                  <span className="muted small">{u.items.length ? `${u.items.length} items` : 'Empty — add a recording, notes or a quiz'}</span>
                </div>
                <button className="btn sm btn-outline-brand" style={{ fontSize: 12 }} onClick={() => setParams({ add: String(ui) })}>
                  <Icon name="plus" size={14} />
                  Add content
                </button>
              </div>
              {u.items.map((it, ii) => (
                <div key={ii} className="row gap-14" style={{ padding: '12px 20px', borderBottom: '1px solid var(--line)' }}>
                  <div className="code-tile sm warn">
                    <Icon name={TYPE_ICON[it.type]} size={16} />
                  </div>
                  <div className="grow stack">
                    <span className="strong">{it.title}</span>
                    <span className="muted small">{it.meta}</span>
                  </div>
                  <span className={`pill xs ${it.published ? 'ok' : ''}`}>{it.published ? 'Published' : 'Draft'}</span>
                  <button className="btn xs btn-ghost" onClick={() => togglePublish(ui, ii)}>
                    {it.published ? 'Unpublish' : 'Publish'}
                  </button>
                </div>
              ))}
            </section>
          ))}
        </div>

        <aside className="stack gap-14" style={{ flex: '1 1 260px' }}>
          <div className="stack gap-6" style={{ borderRadius: 18, background: 'var(--forest)', color: 'var(--ivory)', padding: 20 }}>
            <span className="eyebrow" style={{ fontSize: 11, color: 'var(--amber)' }}>
              Grade {cls} · Mathematics
            </span>
            <span className="serif" style={{ fontSize: 30, lineHeight: 1.05 }}>
              {pub + draft} items
            </span>
            <span style={{ fontSize: 13, color: '#D9DED6' }}>
              {pub} published · {draft} drafts · 38 students enrolled
            </span>
          </div>
          <div className="card tight stack gap-10" style={{ borderRadius: 18 }}>
            <span className="label" style={{ fontSize: 11 }}>
              Student engagement · this week
            </span>
            {[
              ['Watched latest recording', '31 / 38'],
              ['Opened lesson notes', '35 / 38'],
              ['Completed practice quiz', '27 / 38'],
            ].map(([k, v]) => (
              <div key={k} className="row between" style={{ fontSize: 13 }}>
                <span>{k}</span>
                <b>{v}</b>
              </div>
            ))}
          </div>
        </aside>
      </div>

      {addUnit != null && units[Number(addUnit)] && (
        <AddContentModal
          unitIndex={Number(addUnit)}
          cls={cls}
          onClose={() => setParams({})}
          onQuiz={() => navigate('/staff/quiz')}
          onSave={(type, title, published) => {
            const ui = Number(addUnit);
            const next = units.map((u) => ({ ...u, items: [...u.items] }));
            const label = contentTypes.find((c) => c.id === type)!.label;
            next[ui].items.push({ type, title: title || `${label} — ${next[ui].title}`, meta: 'Just added', published });
            staff.setUnits(next);
            setParams({});
            flash(published ? 'Published — students notified' : 'Saved as draft');
          }}
        />
      )}
    </StaffPage>
  );
}

function AddContentModal({ unitIndex, cls, onClose, onSave, onQuiz }: { unitIndex: number; cls: string; onClose: () => void; onSave: (t: ContentType, title: string, published: boolean) => void; onQuiz: () => void }) {
  const staff = useStaff();
  const [type, setType] = useState<ContentType>('rec');
  const [title, setTitle] = useState('');
  const def = contentTypes.find((c) => c.id === type)!;

  return (
    <Modal onClose={onClose}>
      <div className="row between" style={{ alignItems: 'flex-start' }}>
        <div className="stack gap-4">
          <span className="eyebrow">Add to {staff.units[unitIndex].title}</span>
          <span className="serif" style={{ fontSize: 32, lineHeight: 1 }}>
            New content
          </span>
        </div>
        <button className="icon-btn sm" onClick={onClose} aria-label="Close">
          <Icon name="x" size={16} />
        </button>
      </div>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(3, minmax(0,1fr))', gap: 10 }}>
        {contentTypes.map((c) => (
          <button
            key={c.id}
            className="stack gap-6"
            onClick={() => (c.id === 'quiz' ? onQuiz() : setType(c.id))}
            style={{ padding: 14, borderRadius: 14, border: `1.5px solid ${type === c.id ? 'var(--brand)' : 'var(--line)'}`, background: type === c.id ? 'var(--warnBg)' : 'var(--surface)', color: 'var(--text)', textAlign: 'left' }}
          >
            <Icon name={TYPE_ICON[c.id]} size={20} style={{ color: 'var(--accentText)' }} />
            <span style={{ font: '800 13px var(--font-ui)' }}>{c.label}</span>
            <span className="muted" style={{ fontSize: 11 }}>
              {c.sub}
            </span>
          </button>
        ))}
      </div>
      <label className="field">
        <span>Title</span>
        <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Angles of elevation — class recording" />
      </label>
      <div className="dropzone row" style={{ flexDirection: 'row', justifyContent: 'flex-start', textAlign: 'left', padding: 18 }}>
        <Icon name="upload" size={22} style={{ color: 'var(--accentText)' }} />
        <div className="stack">
          <span className="strong" style={{ color: 'var(--text)' }}>
            {def.drop}
          </span>
          <span className="small">Students in Grade {cls} are notified when published</span>
        </div>
      </div>
      <div className="row gap-10" style={{ justifyContent: 'flex-end' }}>
        <button className="btn btn-ghost" onClick={() => onSave(type, title, false)}>
          Save draft
        </button>
        <button className="btn btn-brand" onClick={() => onSave(type, title, true)}>
          Publish
        </button>
      </div>
    </Modal>
  );
}

/* ---------- Quiz builder ---------- */

export function QuizBuilder() {
  const flash = useToast();
  const [qs, setQs] = useState<QuizQuestionDraft[]>(defaultQuestions);
  const [opts, setOpts] = useState({ shuffle: true, show: true, late: false });

  const setQ = (i: number, patch: Partial<QuizQuestionDraft>) => setQs((p) => p.map((q, j) => (j === i ? { ...q, ...patch } : q)));
  const setType = (i: number, t: QuestionType) => {
    const q = qs[i];
    if (t === 'tf') setQ(i, { type: t, opts: ['True', 'False'], a: 0 });
    else if (t === 'short') setQ(i, { type: t, opts: [] });
    else setQ(i, { type: t, opts: q.opts.length === 4 ? q.opts : ['', '', '', ''], a: 0 });
  };

  return (
    <StaffPage eyebrow="New quiz · draft" title="Quiz builder" cta={{ label: 'Publish quiz', icon: 'check', onClick: () => flash('Quiz published to Grade 10 A and 10 B') }}>
      <div className="grid cols-side-1">
        <section className="card stack gap-12" style={{ padding: 20 }}>
          <span className="label" style={{ fontSize: 11 }}>
            Settings
          </span>
          <label className="field">
            <span>Title</span>
            <input className="input" defaultValue="Trigonometry warm-up" />
          </label>
          <label className="field">
            <span>Assign to</span>
            <input className="input" defaultValue="Grade 10 A, Grade 10 B" />
          </label>
          <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <label className="field">
              <span>Time limit</span>
              <input className="input" defaultValue="10 min" />
            </label>
            <label className="field">
              <span>Attempts</span>
              <input className="input" defaultValue="2" />
            </label>
          </div>
          <label className="field">
            <span>Opens</span>
            <input className="input" defaultValue="3 Dec 2026, 7:30 am" />
          </label>
          <Toggle label="Shuffle questions" on={opts.shuffle} onFlip={() => setOpts({ ...opts, shuffle: !opts.shuffle })} />
          <Toggle label="Show answers after submit" on={opts.show} onFlip={() => setOpts({ ...opts, show: !opts.show })} />
          <Toggle label="Allow late attempts" on={opts.late} onFlip={() => setOpts({ ...opts, late: !opts.late })} />
          <div className="row between divider-top strong" style={{ paddingTop: 12 }}>
            <span>{qs.length} questions</span>
            <span>{qs.reduce((a, q) => a + q.pts, 0)} marks</span>
          </div>
        </section>

        <div className="stack gap-14">
          {qs.map((q, i) => (
            <section key={i} className="card stack gap-14" style={{ padding: 20 }}>
              <div className="row gap-12 wrap">
                <span style={{ font: '800 13px var(--font-ui)', color: 'var(--accentText)' }}>Q{i + 1}</span>
                <div className="segmented sm">
                  {(
                    [
                      ['mcq', 'Multiple choice'],
                      ['tf', 'True / False'],
                      ['short', 'Short answer'],
                    ] as const
                  ).map(([t, label]) => (
                    <button key={t} className={q.type === t ? 'active' : ''} onClick={() => setType(i, t)}>
                      {label}
                    </button>
                  ))}
                </div>
                <span className="grow" />
                <span className="muted" style={{ fontSize: 13 }}>
                  {q.pts} marks
                </span>
                <button className="icon-btn bare" style={{ width: 32, height: 32 }} onClick={() => setQs(qs.filter((_, j) => j !== i))} aria-label={`Delete question ${i + 1}`}>
                  <Icon name="trash" size={16} />
                </button>
              </div>
              <input className="input" style={{ height: 48, fontSize: 16, fontWeight: 500 }} value={q.text} onChange={(e) => setQ(i, { text: e.target.value })} placeholder="Type the question…" />
              {q.type === 'short' ? (
                <div className="empty">Short answer: students type a response; you mark it by hand in Grading.</div>
              ) : (
                <div className="grid" style={{ gridTemplateColumns: `repeat(${q.type === 'tf' ? 2 : 3}, minmax(0,1fr))`, gap: 10 }}>
                  {q.opts.map((o, j) => {
                    const correct = q.a === j;
                    return (
                      <div key={j} className="row gap-10" style={{ padding: '0 12px', height: 48, borderRadius: 12, border: `1px solid ${correct ? 'var(--ok)' : 'var(--line)'}`, background: correct ? 'var(--okBg)' : 'var(--surface)' }}>
                        <button
                          onClick={() => setQ(i, { a: j })}
                          title="Mark correct"
                          aria-label={`Mark option ${j + 1} correct`}
                          aria-pressed={correct}
                          style={{ width: 24, height: 24, borderRadius: '50%', border: `1.5px solid ${correct ? 'var(--ok)' : 'var(--toggleOff)'}`, background: correct ? 'var(--ok)' : 'transparent', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none', padding: 0 }}
                        >
                          {correct && <Icon name="check" size={13} />}
                        </button>
                        <input
                          value={o}
                          onChange={(e) => setQ(i, { opts: q.opts.map((x, k) => (k === j ? e.target.value : x)) })}
                          placeholder={`Option ${j + 1}`}
                          style={{ flex: 1, minWidth: 0, border: 0, outline: 0, background: 'transparent', font: '600 14px var(--font-ui)', color: 'var(--text)' }}
                        />
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          ))}
          <button className="dropzone row" style={{ flexDirection: 'row', justifyContent: 'center', padding: 18, font: '800 14px var(--font-ui)', color: 'var(--text)' }} onClick={() => setQs([...qs, { type: 'mcq', text: '', opts: ['', '', '', ''], a: 0, pts: 2 }])}>
            <Icon name="plus" size={16} />
            Add question
          </button>
        </div>
      </div>
    </StaffPage>
  );
}

/* ---------- Grading ---------- */

const SUBMISSIONS = classList.slice(0, 26).map((s, i) => ({
  ...s,
  when: i < 4 ? `Submitted 3 Dec, 8:${10 + i * 7}` : `Submitted 2 Dec, ${14 + (i % 6)}:${String((i * 13) % 60).padStart(2, '0')}`,
  late: i === 5,
}));

export function Grading() {
  const flash = useToast();
  const [sel, setSel] = useState(0);
  const [grades, setGrades] = useState<Record<number, { mark?: string; fb?: string; done?: boolean }>>({});
  const cur = grades[sel] ?? {};
  const setCur = (patch: { mark?: string; fb?: string; done?: boolean }) => setGrades((g) => ({ ...g, [sel]: { ...g[sel], ...patch } }));
  const gradedCount = Object.values(grades).filter((g) => g.done).length;
  const nextIdx = () => {
    for (let k = 1; k <= SUBMISSIONS.length; k++) {
      const j = (sel + k) % SUBMISSIONS.length;
      if (!grades[j]?.done) return j;
    }
    return sel;
  };
  const sub = SUBMISSIONS[sel];

  return (
    <StaffPage eyebrow="Assignments" title="Grading">
      <div className="grid cols-410-1">
        <section className="card flush">
          <div className="stack" style={{ padding: '18px 18px 14px', borderBottom: '1px solid var(--line)' }}>
            <span className="card-title">Trigonometry problem set 4</span>
            <span className="muted" style={{ fontSize: 13 }}>
              Grade 10 B · due 3 Dec · {gradedCount} of {SUBMISSIONS.length} graded
            </span>
          </div>
          <div className="stack" style={{ maxHeight: 640, overflow: 'auto' }}>
            {SUBMISSIONS.map((s, i) => {
              const g = grades[i];
              return (
                <button key={s.index} className={`list-btn warm${sel === i ? ' active' : ''}`} style={{ borderRadius: 0, borderBottom: '1px solid var(--line)', padding: '10px 18px' }} onClick={() => setSel(i)}>
                  <div className="avatar sm" style={{ background: 'var(--surface2)', color: 'var(--text)' }}>
                    {initialsOf(s.name)}
                  </div>
                  <div className="grow stack">
                    <span className="strong">{s.name}</span>
                    <span className="muted small">{s.when}</span>
                  </div>
                  <span className={`pill xs ${g?.done ? 'ok' : s.late ? 'bad' : 'warn'}`}>{g?.done ? `${g.mark} / 20` : s.late ? 'Late' : 'To grade'}</span>
                </button>
              );
            })}
          </div>
        </section>

        <div className="stack gap-16">
          <section className="card stack gap-16" style={{ padding: 20 }}>
            <div className="row between wrap gap-10">
              <div className="stack">
                <span className="serif" style={{ fontSize: 28, lineHeight: 1.1 }}>
                  {sub.name}
                </span>
                <span className="muted" style={{ fontSize: 13 }}>
                  {sub.when.replace('Submitted ', 'Submitted ')} · 2 files
                </span>
              </div>
              <div className="row gap-8">
                <span className="pill" style={{ color: 'var(--text)' }}>
                  trig_set4.pdf
                </span>
                <span className="pill" style={{ color: 'var(--text)' }}>
                  page2.jpg
                </span>
              </div>
            </div>
            <div className="stack gap-6 muted" style={{ height: 300, borderRadius: 14, background: 'var(--surface2)', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
              <Icon name="file" size={28} />
              <span className="strong">Submission preview</span>
              <span style={{ fontSize: 13 }}>Annotate, highlight and comment directly on the page</span>
            </div>
          </section>

          <section className="card grid" style={{ padding: 20, gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
            <div className="stack gap-10">
              <span className="strong" style={{ fontSize: 13 }}>
                Mark
              </span>
              <div className="row gap-10">
                <input
                  className="input"
                  aria-label="Mark out of 20"
                  value={cur.mark ?? ''}
                  onChange={(e) => setCur({ mark: e.target.value.replace(/[^0-9]/g, '').slice(0, 2) })}
                  placeholder="–"
                  inputMode="numeric"
                  style={{ width: 80, height: 56, textAlign: 'center', fontSize: 22, fontWeight: 800, borderColor: 'var(--brand)' }}
                />
                <span style={{ font: '700 18px var(--font-ui)' }}>/ 20</span>
              </div>
              <div className="row gap-6 wrap">
                {[20, 18, 16, 14, 12, 10].map((v) => (
                  <button key={v} className="btn xs btn-ghost" style={{ minWidth: 34 }} onClick={() => setCur({ mark: String(v) })}>
                    {v}
                  </button>
                ))}
              </div>
            </div>
            <div className="stack gap-10">
              <span className="strong" style={{ fontSize: 13 }}>
                Feedback to student
              </span>
              <textarea className="textarea" rows={3} style={{ minHeight: 96 }} value={cur.fb ?? ''} onChange={(e) => setCur({ fb: e.target.value })} placeholder="What went well, what to improve…" />
              <div className="row gap-6 wrap">
                {['Clear working', 'Label your diagrams', 'Check units', 'Excellent effort'].map((t) => (
                  <button key={t} className="chip sm" onClick={() => setCur({ fb: `${cur.fb ? cur.fb + ' ' : ''}${t}.` })}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div className="row gap-10" style={{ gridColumn: '1 / -1', justifyContent: 'flex-end' }}>
              <button className="btn btn-ghost" onClick={() => setSel(nextIdx())}>
                Skip
              </button>
              <button
                className="btn btn-brand"
                onClick={() => {
                  if (!cur.mark) return flash('Enter a mark first');
                  setGrades((g) => ({ ...g, [sel]: { ...cur, done: true } }));
                  flash(`Returned to ${sub.name}`);
                  setSel(nextIdx());
                }}
              >
                Return to student &amp; next
              </button>
            </div>
          </section>
        </div>
      </div>
    </StaffPage>
  );
}

/* ---------- Subject marks ---------- */

const MARK_COLS = '40px minmax(0,1.4fr) minmax(0,1fr) 90px 60px 60px';

export function SubjectMarks() {
  const flash = useToast();
  const [marks, setMarks] = useState<Record<number, string>>(() => Object.fromEntries(classList.map((_, i) => [i, i < 30 ? String(42 + ((i * 37) % 55)) : ''])));
  const [submitted, setSubmitted] = useState(false);

  const vals = classList.map((_, i) => (marks[i] === '' || isNaN(Number(marks[i])) ? null : Number(marks[i])));
  const sorted = vals.filter((v): v is number => v != null).sort((a, b) => b - a);
  const entered = sorted.length;
  const avg = entered ? (sorted.reduce((a, b) => a + b, 0) / entered).toFixed(1) : '–';
  const missing = classList.length - entered;
  const invalid = vals.some((v) => v != null && v > 100);

  return (
    <StaffPage eyebrow="Term test reports" title="Enter subject marks">
      <section className="card row gap-16 wrap" style={{ padding: '18px 22px' }}>
        <div className="stack">
          <span className="card-title">Grade 10 B · Mathematics</span>
          <span className="muted" style={{ fontSize: 13 }}>
            Term 3 test · out of 100
          </span>
        </div>
        <span className="pill" style={{ color: 'var(--text)' }}>
          {entered} / {classList.length} entered · class average {avg}
        </span>
        <span className="grow" />
        <button
          className={`btn ${submitted ? '' : missing || invalid ? 'btn-muted' : 'btn-brand'}`}
          style={submitted ? { background: 'var(--okBg)', color: 'var(--ok)' } : undefined}
          disabled={submitted || !!missing || invalid}
          onClick={() => {
            setSubmitted(true);
            flash('Marks submitted to sectional head');
          }}
        >
          {submitted ? 'Submitted to sectional head' : invalid ? 'Marks must be 0–100' : missing ? `${missing} marks missing` : 'Submit marks'}
        </button>
      </section>

      <section className="card flush">
        <div className="table-head" style={{ gridTemplateColumns: MARK_COLS }}>
          <span>#</span>
          <span>Student</span>
          <span>Index no.</span>
          <span>Mark</span>
          <span>Grade</span>
          <span>Rank</span>
        </div>
        {classList.map((s, i) => {
          const v = vals[i];
          const bad = v != null && v > 100;
          const g = v == null ? '–' : gradeOf(v);
          return (
            <div key={s.index} className="table-row" style={{ gridTemplateColumns: MARK_COLS, padding: '8px 22px' }}>
              <span className="muted">{i + 1}</span>
              <span className="strong ellipsis">{s.name}</span>
              <span className="muted" style={{ fontSize: 13 }}>
                {s.index}
              </span>
              <input
                className="input"
                aria-label={`Mark for ${s.name}`}
                inputMode="numeric"
                value={marks[i]}
                disabled={submitted}
                onChange={(e) => setMarks({ ...marks, [i]: e.target.value.replace(/[^0-9]/g, '').slice(0, 3) })}
                placeholder="–"
                style={{ height: 36, width: 72, textAlign: 'center', borderColor: bad ? 'var(--bad)' : v == null ? 'var(--amber)' : undefined }}
              />
              <span className={`grade sm${g === 'A' ? ' a' : ''}`}>{g}</span>
              <span className="muted strong">{v == null ? '–' : `#${sorted.indexOf(v) + 1}`}</span>
            </div>
          );
        })}
      </section>
    </StaffPage>
  );
}
