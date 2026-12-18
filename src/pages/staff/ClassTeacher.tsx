import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { gradeOf } from '../../data/grades';
import { classList, remarkChips, studentAttendance, studentAverage, studentSubjectMark, subjectTeachers } from '../../data/staff';
import { useToast } from '../../lib/toast';
import { StaffPage } from './StaffPage';
import { useStaff, type Mark } from './store';

export function Kpi({ label, value, sub, hero }: { label: string; value: string; sub: string; hero?: boolean }) {
  return (
    <div className={`kpi${hero ? ' hero-kpi' : ''}`} style={hero ? { background: 'var(--forest)' } : undefined}>
      <span className="label" style={{ fontSize: 11 }}>
        {label}
      </span>
      <span className="value" style={{ fontSize: 44 }}>
        {value}
      </span>
      <span className="muted small">{sub}</span>
    </div>
  );
}

const ranked = classList
  .map((s, i) => ({ ...s, i, avg: studentAverage(i), att: studentAttendance(i) }))
  .sort((a, b) => b.avg - a.avg);
const rankOf: Record<number, number> = {};
ranked.forEach((r, k) => (rankOf[r.i] = k + 1));
const flagOf = (r: { avg: number; att: number }) => (r.att < 80 ? 'Low attendance' : r.avg < 50 ? 'Needs support' : '');

/* ---------- My class ---------- */

export function MyClass() {
  const flash = useToast();
  const { registerSummary: sum } = useStaff();
  const flagged = ranked.filter((r) => flagOf(r)).length;

  return (
    <StaffPage eyebrow="Class teacher · Grade 10 B" title="My class">
      <div className="grid cols-kpi">
        <Kpi hero label="Students" value="38" sub="Grade 10 B · Room 10B" />
        <Kpi label="Present today" value={`${sum.p + sum.l} / 38`} sub={`${sum.a} absent · ${sum.l} late`} />
        <Kpi label="Class average" value="68.9" sub="Term 3 · up 2.1" />
        <Kpi label="Needs attention" value={String(flagged)} sub="Attendance or marks" />
      </div>

      <div className="grid cols-13-1">
        <section className="card flush">
          <div className="row between" style={{ padding: '18px 22px', borderBottom: '1px solid var(--line)' }}>
            <span className="card-title">Students</span>
            <span className="muted" style={{ fontSize: 13 }}>
              Term 3 · sorted by rank
            </span>
          </div>
          <div style={{ maxHeight: 620, overflow: 'auto' }}>
            {ranked.map((r, k) => {
              const flag = flagOf(r);
              return (
                <div key={r.index} className="table-row" style={{ gridTemplateColumns: '44px minmax(0,1fr) 70px 50px 130px', padding: '10px 22px' }}>
                  <span className="muted strong">#{k + 1}</span>
                  <span className="strong ellipsis">{r.name}</span>
                  <span style={{ fontSize: 13 }}>{r.avg} avg</span>
                  <span style={{ fontSize: 13, color: r.att < 80 ? 'var(--bad)' : 'var(--muted)', fontWeight: 700 }}>{r.att}%</span>
                  <span style={{ textAlign: 'right' }}>{flag && <span className={`pill xs ${r.att < 80 ? 'bad' : 'warn'}`}>{flag}</span>}</span>
                </div>
              );
            })}
          </div>
        </section>

        <div className="stack gap-16">
          <section className="card stack gap-4" style={{ padding: 22 }}>
            <span className="card-title" style={{ marginBottom: 8 }}>
              Subject teachers · marks entry
            </span>
            {subjectTeachers.map((s) => {
              const done = s.entered === 38;
              return (
                <div key={s.subject} className="row gap-12 divider-top" style={{ padding: '10px 0' }}>
                  <div className="grow stack">
                    <span className="strong">{s.subject}</span>
                    <span className="muted small">{s.teacher}</span>
                  </div>
                  <span className={`pill xs ${done ? 'ok' : 'warn'}`}>{done ? 'Complete' : `${s.entered} / 38`}</span>
                  <button className="btn xs btn-ghost" onClick={() => flash(done ? `${s.subject} marks opened` : `Reminder sent to ${s.teacher}`)}>
                    {done ? 'View' : 'Remind'}
                  </button>
                </div>
              );
            })}
          </section>
          <section className="hero stack gap-10" style={{ padding: 22, background: 'var(--forest)' }}>
            <span className="eyebrow" style={{ fontSize: 11, color: 'var(--amber)' }}>
              Parents · Grade 10 B
            </span>
            <span style={{ fontSize: 14, color: '#D9DED6' }}>Send a message or SMS to every parent in the class, or to selected families.</span>
            <button className="btn btn-amber sm" style={{ alignSelf: 'flex-start' }} onClick={() => flash('Message to 38 parents drafted')}>
              Message parents
            </button>
          </section>
        </div>
      </div>
    </StaffPage>
  );
}

/* ---------- Attendance register ---------- */

const MARKS: [Mark, string, string, string][] = [
  ['P', 'Present', 'var(--brand)', '#fff'],
  ['A', 'Absent', 'var(--bad)', '#fff'],
  ['L', 'Late', 'var(--amber)', '#000'],
];

export function Register() {
  const flash = useToast();
  const staff = useStaff();
  const sum = staff.registerSummary;

  return (
    <StaffPage eyebrow="Daily register" title="Attendance">
      <div className="grid cols-1-300">
        <section className="card flush">
          <div className="row between wrap gap-10" style={{ padding: '18px 22px', borderBottom: '1px solid var(--line)' }}>
            <div className="stack">
              <span className="card-title">Grade 10 B · Morning register</span>
              <span className="muted" style={{ fontSize: 13 }}>
                Wednesday, 2 December 2026 · 7:30 am
              </span>
            </div>
            <button className="btn sm btn-ghost" onClick={staff.markAllPresent}>
              Mark all present
            </button>
          </div>
          {classList.map((s, i) => (
            <div key={s.index} className="table-row" style={{ gridTemplateColumns: '36px minmax(0,1fr) auto', padding: '8px 22px' }}>
              <span className="muted">{i + 1}</span>
              <span className="strong ellipsis">{s.name}</span>
              <div className="row gap-6" role="radiogroup" aria-label={`Attendance for ${s.name}`}>
                {MARKS.map(([k, label, bg, fg]) => {
                  const on = staff.markOf(i) === k;
                  return (
                    <button
                      key={k}
                      role="radio"
                      aria-checked={on}
                      onClick={() => staff.setMark(i, k)}
                      style={{ height: 32, padding: '0 12px', borderRadius: 8, border: `1px solid ${on ? bg : 'var(--line)'}`, background: on ? bg : 'var(--surface)', color: on ? fg : 'var(--muted)', font: '700 12px var(--font-ui)' }}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </section>

        <aside className="stack gap-14" style={{ position: 'sticky', top: 96 }}>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
            {(
              [
                [sum.p, 'Present'],
                [sum.a, 'Absent'],
                [sum.l, 'Late'],
              ] as const
            ).map(([n, l]) => (
              <div key={l} className="card stack" style={{ padding: 14, alignItems: 'center', borderRadius: 14 }}>
                <span style={{ font: '800 24px var(--font-ui)', color: l === 'Absent' && n ? 'var(--bad)' : undefined }}>{n}</span>
                <span className="muted small">{l}</span>
              </div>
            ))}
          </div>
          <div className="empty">Parents of absent students receive an SMS automatically at 9:00 am once the register is submitted.</div>
          <button
            className="btn lg btn-brand"
            style={staff.registerSubmitted ? { background: 'var(--okBg)', color: 'var(--ok)' } : undefined}
            onClick={() => {
              staff.submitRegister();
              flash(`Register submitted · ${sum.a} absence SMS queued`);
            }}
          >
            {staff.registerSubmitted ? 'Register submitted ✓' : 'Submit register'}
          </button>
        </aside>
      </div>
    </StaffPage>
  );
}

/* ---------- Class reports ---------- */

export function ClassReports() {
  const flash = useToast();
  const navigate = useNavigate();
  const [sel, setSel] = useState(0);
  const [remarks, setRemarks] = useState<Record<number, string>>({});
  const hasRemark = (i: number) => !!remarks[i] || (i < 12 && remarks[i] !== '');
  const remarkOf = (i: number) => remarks[i] ?? (i < 12 ? 'A consistent and well-mannered student. Keep up the good work in the coming term.' : '');
  const done = classList.filter((_, i) => hasRemark(i)).length;
  const s = classList[sel];
  const remark = remarkOf(sel);

  return (
    <StaffPage
      eyebrow="Term 3 · Report cards"
      title="Class reports"
      cta={{ label: 'Submit to principal', icon: 'check', onClick: () => flash(done < 38 ? `${38 - done} remarks still needed` : 'Class reports submitted to principal') }}
    >
      <div className="grid cols-side-1">
        <section className="card flush">
          <div className="stack" style={{ padding: '18px 18px 14px', borderBottom: '1px solid var(--line)' }}>
            <span className="card-title">Grade 10 B · Term 3</span>
            <span className="muted" style={{ fontSize: 13 }}>
              {done} of 38 remarks written
            </span>
          </div>
          <div style={{ maxHeight: 640, overflow: 'auto' }}>
            {classList.map((st, i) => (
              <button key={st.index} className={`list-btn warm${sel === i ? ' active' : ''}`} style={{ borderRadius: 0, borderBottom: '1px solid var(--line)', padding: '12px 18px' }} onClick={() => setSel(i)}>
                <span className="grow strong">{st.name}</span>
                <span className={`pill xs ${hasRemark(i) ? 'ok' : ''}`}>{hasRemark(i) ? 'Ready' : 'Remark needed'}</span>
              </button>
            ))}
          </div>
        </section>

        <div className="stack gap-16">
          <section className="card stack gap-16" style={{ padding: 22 }}>
            <div className="row between wrap gap-14">
              <div className="stack">
                <span className="serif" style={{ fontSize: 30, lineHeight: 1.1 }}>
                  {s.name}
                </span>
                <span className="muted" style={{ fontSize: 13 }}>
                  {s.index} · Grade 10 B
                </span>
              </div>
              <div className="row gap-10">
                {[
                  [`#${rankOf[sel]}`, 'Class rank'],
                  [studentAverage(sel).toFixed(1), 'Average'],
                  [`${studentAttendance(sel)}%`, 'Attendance'],
                ].map(([v, l]) => (
                  <div key={l} className="stack" style={{ padding: '10px 14px', borderRadius: 12, background: 'var(--surface2)', alignItems: 'center', minWidth: 84 }}>
                    <span style={{ font: '800 18px var(--font-ui)' }}>{v}</span>
                    <span className="muted" style={{ fontSize: 11 }}>
                      {l}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 8 }}>
              {subjectTeachers.map((t, j) => {
                const m = studentSubjectMark(sel, j);
                const g = gradeOf(m);
                return (
                  <div key={t.subject} className="row between" style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid var(--line)', fontSize: 13 }}>
                    <span>{t.subject}</span>
                    <span className="row gap-8 strong">
                      {m} <span className={`grade sm${g === 'A' ? ' a' : ''}`}>{g}</span>
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="card stack gap-12" style={{ padding: 22 }}>
            <label className="field">
              <span>Class teacher's remark</span>
              <textarea className="textarea" value={remark} onChange={(e) => setRemarks({ ...remarks, [sel]: e.target.value })} placeholder="A short, specific comment for the report card…" />
            </label>
            <div className="row gap-6 wrap">
              {remarkChips.map((t) => (
                <button key={t} className="chip sm" onClick={() => setRemarks({ ...remarks, [sel]: `${remark ? remark + ' ' : ''}${t}` })}>
                  {t}
                </button>
              ))}
            </div>
            <div className="row gap-10" style={{ justifyContent: 'flex-end' }}>
              <button className="btn btn-ghost" onClick={() => navigate('/report-card')}>
                Preview report card
              </button>
              <button
                className="btn btn-brand"
                onClick={() => {
                  flash(`Saved · ${s.name}`);
                  setSel((sel + 1) % classList.length);
                }}
              >
                Save &amp; next student
              </button>
            </div>
          </section>
        </div>
      </div>
    </StaffPage>
  );
}
