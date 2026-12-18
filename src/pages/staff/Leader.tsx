import { useState } from 'react';
import { Icon } from '../../components/Icon';
import { approvalQueue, coverage, defaultSyllabus, subjectTeacherChips } from '../../data/staff';
import { useToast } from '../../lib/toast';
import { Kpi } from './ClassTeacher';
import { StaffPage } from './StaffPage';

const EXPECTED = 72;

/* ---------- Subject overview ---------- */

export function SubjectOverview() {
  const flash = useToast();
  const [decisions, setDecisions] = useState<Record<number, 'ok' | 'no'>>({});
  const pending = approvalQueue.length - Object.keys(decisions).length;

  return (
    <StaffPage eyebrow="Subject leader · Mathematics · Grades 10–11" title="Subject overview">
      <div className="grid cols-kpi">
        <Kpi hero label="Classes" value="8" sub="Grades 10–11 · 4 teachers" />
        <Kpi label="Subject average" value="66.2" sub="Term 3 · O/L section" />
        <Kpi label="Shared content" value="142" sub="Recordings, notes, quizzes" />
        <Kpi label="Pending approval" value={String(pending)} sub="From subject teachers" />
      </div>

      <div className="grid cols-auto">
        <section className="card stack gap-16" style={{ padding: 22 }}>
          <div className="row between">
            <span className="card-title">Syllabus coverage by teacher</span>
            <span className="muted" style={{ fontSize: 13 }}>
              Expected by now: {EXPECTED}%
            </span>
          </div>
          {coverage.map((c) => {
            const color = c.v >= EXPECTED ? 'var(--ok)' : c.v >= 60 ? 'var(--accentText)' : 'var(--bad)';
            return (
              <div key={c.t} className="stack gap-8">
                <div className="row between">
                  <div className="stack">
                    <span className="strong">{c.t}</span>
                    <span className="muted small">{c.cls}</span>
                  </div>
                  <span style={{ font: '800 16px var(--font-ui)', color }}>{c.v}%</span>
                </div>
                <div className="bar thick" style={{ overflow: 'visible' }}>
                  <span style={{ width: `${c.v}%`, background: color }} />
                  <i style={{ position: 'absolute', top: -4, bottom: -4, width: 2, left: `${EXPECTED}%`, background: 'var(--text)', opacity: 0.5 }} title="Expected coverage" />
                </div>
              </div>
            );
          })}
        </section>

        <section className="card stack gap-4" style={{ padding: 22 }}>
          <div className="stack" style={{ marginBottom: 8 }}>
            <span className="card-title">Waiting for your approval</span>
            <span className="muted" style={{ fontSize: 13 }}>
              Shared to all classes once approved
            </span>
          </div>
          {approvalQueue.map((a, i) => {
            const d = decisions[i];
            return (
              <div key={a.t} className="row gap-12 divider-top wrap" style={{ padding: '12px 0' }}>
                <div className="code-tile sm warn">
                  <Icon name={a.icon} size={16} />
                </div>
                <div className="grow stack" style={{ minWidth: 180 }}>
                  <span className="strong">{a.t}</span>
                  <span className="muted small">
                    {a.who} · {a.g} · {a.k}
                  </span>
                </div>
                {d ? (
                  <span className={`pill xs ${d === 'ok' ? 'ok' : ''}`}>{d === 'ok' ? 'Approved · shared' : 'Returned'}</span>
                ) : (
                  <div className="row gap-6">
                    <button
                      className="btn xs btn-ghost"
                      onClick={() => {
                        setDecisions({ ...decisions, [i]: 'no' });
                        flash(`Returned to ${a.who} with comments`);
                      }}
                    >
                      Return
                    </button>
                    <button
                      className="btn xs btn-brand"
                      onClick={() => {
                        setDecisions({ ...decisions, [i]: 'ok' });
                        flash(`Approved · shared with all ${a.g} classes`);
                      }}
                    >
                      Approve
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </section>
      </div>
    </StaffPage>
  );
}

/* ---------- Subject profile ---------- */

export function SubjectProfile() {
  const flash = useToast();
  const [desc, setDesc] = useState(
    'Mathematics at St. Aloysius’ builds the reasoning and problem-solving needed for the G.C.E. O/L examination. Each unit has class recordings, notes, practice quizzes and past-paper questions.',
  );
  const [syllabus, setSyllabus] = useState(defaultSyllabus);

  return (
    <StaffPage eyebrow="Subject leader · Mathematics" title="Subject profile" cta={{ label: 'Save profile', icon: 'check', onClick: () => flash('Subject profile saved · visible to all Grade 10–11 students') }}>
      <div className="grid cols-16-1">
        <div className="stack gap-16">
          <section className="card stack gap-14" style={{ padding: 22 }}>
            <span className="label" style={{ fontSize: 11 }}>
              About the subject
            </span>
            <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <label className="field">
                <span>Subject</span>
                <input className="input" defaultValue="Mathematics" />
              </label>
              <label className="field">
                <span>Section</span>
                <input className="input" defaultValue="O/L · Grades 10–11" />
              </label>
            </div>
            <label className="field">
              <span>Description shown to students</span>
              <textarea className="textarea" value={desc} onChange={(e) => setDesc(e.target.value)} />
            </label>
            <label className="field">
              <span>Textbooks &amp; resources</span>
              <input className="input" defaultValue="NIE Mathematics Grade 10 & 11 textbooks · Past papers 2015–2025" />
            </label>
          </section>

          <section className="card stack gap-8" style={{ padding: 22 }}>
            <div className="row between" style={{ marginBottom: 4 }}>
              <span className="label" style={{ fontSize: 11 }}>
                Syllabus · Grade 10
              </span>
              <button className="btn xs btn-ghost" onClick={() => setSyllabus([...syllabus, ['New unit', '— weeks']])}>
                <Icon name="plus" size={13} />
                Add unit
              </button>
            </div>
            {syllabus.map(([t, w], i) => (
              <div key={i} className="row gap-12" style={{ padding: '10px 12px', borderRadius: 12, background: 'var(--surface2)' }}>
                <Icon name="drag" size={15} style={{ color: 'var(--muted)' }} />
                <span style={{ font: '800 13px var(--font-ui)', color: 'var(--accentText)', width: 24 }}>{String(i + 1).padStart(2, '0')}</span>
                <span className="grow strong">{t}</span>
                <span className="muted small">{w}</span>
              </div>
            ))}
          </section>

          <section className="card stack gap-12" style={{ padding: 22 }}>
            <span className="label" style={{ fontSize: 11 }}>
              Assessment weighting
            </span>
            <div className="row" style={{ height: 12, borderRadius: 6, overflow: 'hidden' }}>
              <span style={{ width: '70%', height: '100%', background: 'var(--brand)' }} />
              <span style={{ width: '20%', height: '100%', background: 'var(--amber)' }} />
              <span style={{ width: '10%', height: '100%', background: 'var(--mist)' }} />
            </div>
            <div className="row gap-20 wrap" style={{ fontSize: 13 }}>
              <span>
                <b>70%</b> Term tests
              </span>
              <span>
                <b>20%</b> Assignments
              </span>
              <span>
                <b>10%</b> Quizzes
              </span>
            </div>
          </section>

          <section className="card stack gap-12" style={{ padding: 22 }}>
            <span className="label" style={{ fontSize: 11 }}>
              Subject teachers
            </span>
            <div className="row gap-8 wrap">
              {subjectTeacherChips.map((t) => (
                <span key={t.i} className="row gap-8" style={{ padding: '6px 12px 6px 6px', borderRadius: 999, background: 'var(--surface2)', fontSize: 13 }}>
                  <span className="avatar sm amber" style={{ width: 26, height: 26, fontSize: 10 }}>
                    {t.i}
                  </span>
                  {t.n} · {t.c}
                </span>
              ))}
            </div>
          </section>
        </div>

        <aside className="stack gap-12" style={{ position: 'sticky', top: 96 }}>
          <span className="label" style={{ fontSize: 11 }}>
            Preview · what students see
          </span>
          <div className="card flush">
            <div className="hero stack gap-6" style={{ borderRadius: 0, padding: 22 }}>
              <div className="watermark" style={{ right: -20, bottom: -50, fontSize: 160 }}>
                MA
              </div>
              <span className="eyebrow" style={{ fontSize: 11, color: 'var(--amber)' }}>
                Grade 10 · {syllabus.length} units
              </span>
              <span className="serif" style={{ fontSize: 34, lineHeight: 1 }}>
                Mathematics
              </span>
              <span style={{ fontSize: 13, color: 'var(--mist)' }}>Subject leader · Mrs. Nadeesha Ranasinghe</span>
            </div>
            <div className="stack gap-12" style={{ padding: 22 }}>
              <span style={{ lineHeight: 1.6 }}>{desc}</span>
              <span className="muted small">Term tests 70% · Assignments 20% · Quizzes 10%</span>
            </div>
          </div>
        </aside>
      </div>
    </StaffPage>
  );
}
