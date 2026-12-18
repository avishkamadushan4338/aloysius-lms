import { Link, useNavigate } from 'react-router-dom';
import { Icon } from '../../components/Icon';
import { Bar, Ring } from '../../components/ui';
import { activityFeed, assignments, attendance, courses, currentUnit, student, term, timetableToday } from '../../data/student';

export default function Activity() {
  const navigate = useNavigate();
  const dueSoon = assignments.filter((a) => a.status === 'todo').slice(0, 3);

  return (
    <div className="page">
      <div className="page-head">
        <div className="titles">
          <span className="eyebrow">{term.today}</span>
          <h1 className="display">Good morning, {student.firstName}.</h1>
        </div>
        <div className="muted">
          You have <b style={{ color: 'var(--text)' }}>{dueSoon.length} tasks</b> due this week and <b style={{ color: 'var(--text)' }}>2 new recordings</b>.
        </div>
      </div>

      <div className="grid cols-2-1" style={{ alignItems: 'stretch' }}>
        <section className="hero stack gap-20" style={{ padding: '28px 30px' }}>
          <div className="glow" />
          <div className="row gap-10">
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--amber)' }} />
            <span className="eyebrow" style={{ color: 'var(--amber)' }}>
              Next class · starts in 18 min
            </span>
          </div>
          <div className="stack gap-6">
            <span style={{ font: '600 40px/1.05 var(--font-display)' }}>Mathematics — Trigonometric ratios</span>
            <span style={{ color: 'var(--mist)' }}>Period 3 · 9:40–10:20 · Room 10B · Mr. Ruwan Jayasekara</span>
          </div>
          <div className="row gap-12 wrap">
            <Link className="btn btn-amber" to="/student/courses/math">
              Open module <Icon name="arrow" size={16} />
            </Link>
            <Link className="btn btn-ghost-light" to="/student/tools/quizzes?start=1">
              Warm-up quiz · 3 questions
            </Link>
          </div>
        </section>

        <section className="card stack gap-16">
          <div className="row between">
            <span className="card-title">Attendance</span>
            <Link className="link-btn" to="/student/tools/attendance">
              Details
            </Link>
          </div>
          <div className="row gap-16">
            <Ring pct={attendance.pct} size={96} thickness={10}>
              <span style={{ font: '800 22px var(--font-ui)' }}>{attendance.pct}%</span>
            </Ring>
            <div className="stack gap-4 muted" style={{ fontSize: 13 }}>
              <span>
                <b style={{ color: 'var(--text)' }}>{attendance.present}</b> days present
              </span>
              <span>
                <b style={{ color: 'var(--text)' }}>{attendance.absent}</b> absent · <b style={{ color: 'var(--text)' }}>{attendance.late}</b> late
              </span>
              <span>Required: {attendance.required}%</span>
            </div>
          </div>
        </section>
      </div>

      <div className="grid cols-13-1">
        <section className="card stack gap-6">
          <div className="row between" style={{ marginBottom: 8 }}>
            <span className="card-title">Due this week</span>
            <Link className="link-btn" to="/student/tools/assignments">
              All assignments
            </Link>
          </div>
          {dueSoon.map((a, i) => (
            <button key={a.id} className="list-btn" style={{ margin: '0 -12px', width: 'calc(100% + 24px)' }} onClick={() => navigate(`/student/tools/assignments?a=${a.id}`)}>
              <div className="code-tile">{a.code}</div>
              <div className="grow stack">
                <span className="strong">{a.title}</span>
                <span className="muted" style={{ fontSize: 13 }}>
                  {a.subject}
                </span>
              </div>
              <span className="pill" style={{ color: i === 0 ? 'var(--accentText)' : undefined }}>
                {a.due.replace('Due ', '')}
              </span>
            </button>
          ))}
        </section>

        <section className="card stack gap-4">
          <div className="row between" style={{ marginBottom: 10 }}>
            <span className="card-title">Today</span>
            <span className="muted" style={{ fontSize: 13 }}>
              {timetableToday.length} periods
            </span>
          </div>
          {timetableToday.map((p) => (
            <div key={p.time} className="row gap-14" style={{ padding: '8px 12px', borderRadius: 10, background: p.state === 'next' ? 'var(--soft)' : 'transparent' }}>
              <span className="muted" style={{ width: 72, flex: 'none', font: '600 12px var(--font-ui)' }}>
                {p.time}
              </span>
              <span style={{ width: 3, height: 22, borderRadius: 2, flex: 'none', background: p.state === 'next' ? 'var(--amber)' : p.state === 'done' ? 'var(--muted)' : 'var(--line)' }} />
              <span className="grow" style={{ font: '700 13px var(--font-ui)' }}>
                {p.subject}
              </span>
              <span className="muted small">{p.state === 'done' ? 'Done' : p.state === 'next' ? 'Next' : ''}</span>
            </div>
          ))}
        </section>
      </div>

      <section className="stack gap-14">
        <div className="row between">
          <span className="card-title">Continue learning</span>
          <Link className="link-btn" to="/student/courses">
            All courses
          </Link>
        </div>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16 }}>
          {courses.slice(0, 3).map((c) => (
            <Link key={c.id} to={`/student/courses/${c.id}`} className="tile-btn stack gap-14" style={{ padding: 20 }}>
              <div className="row between">
                <span className="eyebrow" style={{ letterSpacing: '.14em' }}>
                  {c.name}
                </span>
                <span style={{ font: '800 13px var(--font-ui)' }}>{c.progress}%</span>
              </div>
              <span style={{ font: '600 22px/1.15 var(--font-display)' }}>{c.units[currentUnit(c)]}</span>
              <Bar pct={c.progress} />
            </Link>
          ))}
        </div>
      </section>

      <section className="card stack gap-4">
        <span className="card-title" style={{ marginBottom: 10 }}>
          Latest from your classes
        </span>
        {activityFeed.map((f) => (
          <div key={f.what} className="row gap-14 divider-top" style={{ padding: '12px 0' }}>
            <div className="code-tile sm" style={{ width: 36, height: 36 }}>
              <Icon name={f.icon} size={17} />
            </div>
            <span className="grow">
              <b>{f.who}</b> <span className="muted">{f.what}</span>
            </span>
            <span className="muted small" style={{ whiteSpace: 'nowrap' }}>
              {f.when}
            </span>
          </div>
        ))}
      </section>
    </div>
  );
}
