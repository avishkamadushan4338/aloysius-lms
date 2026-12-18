import { useState } from 'react';
import { Crest } from '../../components/Brand';
import { Bar } from '../../components/ui';
import { alerts, attendanceByGrade, audiences, classReports, pastAnnouncements, schoolKpis, type ReportStatus } from '../../data/staff';
import { useToast } from '../../lib/toast';
import { Kpi } from './ClassTeacher';
import { StaffPage } from './StaffPage';

const TONE = { ok: 'var(--ok)', warn: 'var(--amber)', bad: 'var(--bad)' } as const;

/* ---------- School overview ---------- */

export function SchoolOverview() {
  const flash = useToast();
  return (
    <StaffPage eyebrow="Term 3 · Week 12" title="School overview" cta={{ label: 'Export summary', icon: 'file', onClick: () => flash('Summary exported') }}>
      <div className="grid cols-kpi">
        {schoolKpis.map((k, i) => (
          <Kpi key={k.label} hero={i === 0} label={k.label} value={k.v} sub={k.sub} />
        ))}
      </div>
      <div className="grid cols-16-1">
        <section className="card stack gap-16" style={{ padding: 22 }}>
          <div className="row between">
            <span className="card-title">Attendance today by grade</span>
            <span className="muted" style={{ fontSize: 13 }}>
              Target 90%
            </span>
          </div>
          <div className="row gap-8" style={{ alignItems: 'flex-end', height: 220 }}>
            {attendanceByGrade.map((v, i) => (
              <div key={i} className="stack gap-6" style={{ flex: 1, alignItems: 'center', height: '100%', justifyContent: 'flex-end' }}>
                <span style={{ font: '800 11px var(--font-ui)' }}>{v}%</span>
                <div style={{ width: '100%', height: `${((v - 70) / 30) * 100}%`, borderRadius: '8px 8px 3px 3px', background: v < 90 ? 'var(--bad)' : 'var(--brand)' }} title={`Grade ${i + 1}: ${v}%`} />
                <span className="muted" style={{ font: '700 11px var(--font-ui)' }}>
                  {i + 1}
                </span>
              </div>
            ))}
          </div>
          <span className="muted small">Grades below the 90% target are shown in red.</span>
        </section>
        <section className="card stack gap-4" style={{ padding: 22 }}>
          <span className="card-title" style={{ marginBottom: 8 }}>
            Needs attention
          </span>
          {alerts.map((a) => (
            <div key={a.t} className="row gap-12 divider-top" style={{ padding: '12px 0', alignItems: 'flex-start' }}>
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: TONE[a.tone], flex: 'none', marginTop: 5 }} />
              <div className="stack">
                <span className="strong">{a.t}</span>
                <span className="muted small">{a.s}</span>
              </div>
            </div>
          ))}
        </section>
      </div>
    </StaffPage>
  );
}

/* ---------- Term reports ---------- */

const COLS = 'minmax(0,.8fr) minmax(0,1.4fr) minmax(0,1.2fr) 130px 140px';

export function TermReports() {
  const flash = useToast();
  const [status, setStatus] = useState<Record<number, ReportStatus>>({});
  const statusOf = (i: number) => status[i] ?? classReports[i].status;
  const pub = classReports.filter((_, i) => statusOf(i) === 'pub').length;
  const ready = classReports.filter((_, i) => statusOf(i) === 'ready').length;

  return (
    <StaffPage eyebrow="Term test reports" title="Term reports">
      <section className="card row gap-16 wrap" style={{ padding: '18px 22px' }}>
        <div className="stack">
          <span className="card-title">Term 3 · 2026</span>
          <span className="muted" style={{ fontSize: 13 }}>
            {pub} published · {ready} ready · {classReports.length - pub - ready} pending
          </span>
        </div>
        <span className="grow" />
        <button
          className={`btn ${ready ? 'btn-brand' : 'btn-muted'}`}
          disabled={!ready}
          onClick={() => {
            const next = { ...status };
            classReports.forEach((_, i) => statusOf(i) === 'ready' && (next[i] = 'pub'));
            setStatus(next);
            flash(`${ready} classes published`);
          }}
        >
          Publish all ready
        </button>
      </section>
      <section className="card flush">
        <div className="table-head" style={{ gridTemplateColumns: COLS }}>
          <span>Class</span>
          <span>Class teacher</span>
          <span>Marks entered</span>
          <span>Status</span>
          <span />
        </div>
        {classReports.map((r, i) => {
          const st = statusOf(i);
          return (
            <div key={r.cls} className="table-row" style={{ gridTemplateColumns: COLS }}>
              <span className="strong">Grade {r.cls}</span>
              <span className="muted">{r.teacher}</span>
              <div className="row gap-10">
                <Bar pct={(r.done / 38) * 100} brand={r.done === 38} style={{ flex: 1 }} />
                <span className="muted small" style={{ width: 44 }}>
                  {r.done} / 38
                </span>
              </div>
              <span>
                <span className={`pill xs ${st === 'pub' ? 'ok' : st === 'ready' ? 'warn' : ''}`}>{st === 'pub' ? 'Published' : st === 'ready' ? 'Ready' : 'Marks pending'}</span>
              </span>
              <button
                className="btn xs btn-ghost"
                onClick={() => {
                  if (st === 'ready') {
                    setStatus({ ...status, [i]: 'pub' });
                    flash(`Grade ${r.cls} reports published to students & parents`);
                  } else if (st === 'pending') flash(`Reminder sent to ${r.teacher}`);
                  else window.open('/report-card', '_blank');
                }}
              >
                {st === 'pub' ? 'View reports' : st === 'ready' ? 'Publish' : 'Remind teacher'}
              </button>
            </div>
          );
        })}
      </section>
    </StaffPage>
  );
}

/* ---------- Announcements ---------- */

export function Announcements() {
  const flash = useToast();
  const [title, setTitle] = useState('Carol service — Friday 18 December');
  const [body, setBody] = useState('All students are invited to the annual Carol service in the main hall at 6:30 pm. Parents are warmly welcome.');
  const [aud, setAud] = useState<Record<string, boolean>>({ School: true, Parents: true });
  const [sms, setSms] = useState(true);
  const [posted, setPosted] = useState<typeof pastAnnouncements>([]);
  const label = audiences.filter((a) => aud[a]).map((a) => (a === 'School' ? 'Whole school' : a)).join(', ') || 'No audience';
  const list = [...posted, ...pastAnnouncements];

  return (
    <StaffPage eyebrow="Communications" title="Announcements">
      <div className="grid cols-1-12" style={{ gridTemplateColumns: 'minmax(0,1.2fr) minmax(0,1fr)' }}>
        <section className="card stack gap-16" style={{ padding: 22 }}>
          <label className="field">
            <span>Title</span>
            <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} />
          </label>
          <div className="field">
            <span>Audience</span>
            <div className="row gap-8 wrap">
              {audiences.map((a) => (
                <button key={a} className={`chip sm brand${aud[a] ? ' active' : ''}`} aria-pressed={!!aud[a]} onClick={() => setAud({ ...aud, [a]: !aud[a] })}>
                  {a === 'School' ? 'Whole school' : a}
                </button>
              ))}
            </div>
          </div>
          <label className="field">
            <span>Message</span>
            <textarea className="textarea" style={{ minHeight: 160 }} value={body} onChange={(e) => setBody(e.target.value)} />
          </label>
          <div className="row gap-12 wrap">
            <button className="row gap-10" role="switch" aria-checked={sms} onClick={() => setSms(!sms)} style={{ border: 0, background: 'transparent', padding: 0, color: 'var(--text)', font: '600 13px var(--font-ui)' }}>
              <span className={`switch${sms ? ' on' : ''}`} />
              Also send SMS to parents
            </button>
            <span className="grow" />
            <span className="muted small">Send now</span>
            <button
              className="btn btn-brand"
              disabled={!title.trim() || label === 'No audience'}
              onClick={() => {
                setPosted([{ t: title, a: label, w: 'Just now' }, ...posted]);
                flash('Announcement posted');
              }}
            >
              Post announcement
            </button>
          </div>
        </section>

        <aside className="stack gap-12">
          <span className="label" style={{ fontSize: 11 }}>
            Preview · student activity feed
          </span>
          <div className="card stack gap-10" style={{ padding: 20 }}>
            <div className="row gap-10">
              <Crest size={28} />
              <span className="muted small">Principal's office · {label}</span>
            </div>
            <span className="serif" style={{ fontSize: 24, lineHeight: 1.15 }}>
              {title || 'Untitled announcement'}
            </span>
            <span style={{ lineHeight: 1.6 }}>{body}</span>
          </div>
          <span className="label" style={{ fontSize: 11, marginTop: 8 }}>
            Recent
          </span>
          {list.map((a, i) => (
            <div key={a.t + i} className="row between gap-12" style={{ padding: '12px 14px', borderRadius: 12, background: 'var(--surface)', border: '1px solid var(--line)' }}>
              <div className="stack">
                <span className="strong">{a.t}</span>
                <span className="muted small">{a.a}</span>
              </div>
              <span className="muted small" style={{ whiteSpace: 'nowrap' }}>
                {a.w}
              </span>
            </div>
          ))}
        </aside>
      </div>
    </StaffPage>
  );
}
