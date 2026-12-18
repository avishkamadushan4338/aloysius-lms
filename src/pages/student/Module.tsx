import { useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { Icon, type IconName } from '../../components/Icon';
import { Bar } from '../../components/ui';
import { courseById, currentUnit, recordings } from '../../data/student';
import { initialsOf } from '../../data/grades';

const LESSONS: [IconName, string, string][] = [
  ['video', 'Class recording', '40 min · watch'],
  ['file', 'Lesson notes', 'PDF · 2.4 MB'],
  ['quiz', 'Practice quiz', '10 questions'],
  ['clip', 'Homework', 'Submit online'],
];

export default function Module() {
  const { courseId = '' } = useParams();
  const course = courseById(courseId);
  const navigate = useNavigate();
  const [openUnit, setOpenUnit] = useState(() => (course ? currentUnit(course) : 0));

  if (!course) return <Navigate to="/student/courses" replace />;

  const done = Math.floor((course.progress / 100) * course.units.length);
  const rec = recordings.find((r) => r.course === course.id) ?? recordings[0];
  const conv = ['math', 'sci'].includes(course.id) ? course.id : 'ct';

  const openLesson = (j: number) => {
    if (j === 0) navigate(`/student/recordings?play=${rec.id}`);
    else if (j === 2) navigate('/student/tools/quizzes');
    else if (j === 3) navigate('/student/tools/assignments');
  };

  return (
    <div className="page">
      <nav className="row gap-8 muted" style={{ font: '600 13px var(--font-ui)' }} aria-label="Breadcrumb">
        <Link to="/student/courses">Courses</Link>
        <Icon name="chev" size={14} />
        <span style={{ color: 'var(--text)' }}>{course.name}</span>
      </nav>

      <section className="hero row gap-24 wrap" style={{ padding: 32, borderRadius: 24, alignItems: 'flex-end' }}>
        <div className="watermark" style={{ right: 20, top: -40, fontSize: 260, color: 'rgba(255,184,0,.1)' }}>
          {course.code}
        </div>
        <div className="stack gap-10" style={{ flex: 1, minWidth: 260 }}>
          <span className="eyebrow" style={{ color: 'var(--amber)' }}>
            Grade 10 · {course.units.length} units · {course.units.length * 4} lessons
          </span>
          <h1 style={{ font: '600 54px/1 var(--font-display)', margin: 0 }}>{course.name}</h1>
          <span style={{ color: 'var(--mist)' }}>
            {course.teacher} · {course.periods}
          </span>
        </div>
        <div className="stack gap-10" style={{ minWidth: 240 }}>
          <div className="row between" style={{ font: '700 13px var(--font-ui)' }}>
            <span>Course progress</span>
            <span style={{ color: 'var(--amber)' }}>{course.progress}%</span>
          </div>
          <Bar pct={course.progress} thick style={{ background: 'rgba(246,240,225,.14)' }} />
          <div className="row gap-10" style={{ marginTop: 6 }}>
            <Link className="btn btn-amber sm" style={{ height: 42 }} to={`/student/messages/${conv}`}>
              <Icon name="chat" size={16} />
              Message teacher
            </Link>
            <Link className="btn btn-ghost-light sm" style={{ height: 42 }} to={`/student/recordings?subject=${encodeURIComponent(course.name)}`}>
              Recordings
            </Link>
          </div>
        </div>
      </section>

      <div className="grid cols-1-side">
        <div className="stack gap-12">
          {course.units.map((title, i) => {
            const isDone = i < done;
            const isNow = i === done;
            const open = openUnit === i;
            return (
              <div key={title} className="card flush" style={{ borderRadius: 18, borderColor: isNow ? 'rgba(255,184,0,.45)' : undefined }}>
                <button className="list-btn" style={{ padding: '18px 20px', gap: 16, borderRadius: 0, background: 'transparent' }} onClick={() => setOpenUnit(open ? -1 : i)} aria-expanded={open}>
                  <div className="code-tile" style={{ background: isDone ? 'var(--amber)' : isNow ? 'var(--soft)' : 'var(--surface2)', color: isDone ? '#000' : isNow ? 'var(--accentText)' : 'var(--muted)', fontSize: 14 }}>
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <div className="grow stack">
                    <span style={{ font: '600 22px/1.15 var(--font-display)' }}>{title}</span>
                    <span className="muted small">4 lessons · {isDone ? 4 : isNow ? 2 : 0} completed</span>
                  </div>
                  <span className="pill" style={{ color: isDone ? 'var(--ok)' : isNow ? 'var(--accentText)' : 'var(--muted)' }}>
                    {isDone ? 'Completed' : isNow ? 'In progress' : 'Upcoming'}
                  </span>
                  <Icon name="chev" size={18} style={{ color: 'var(--muted)', transform: open ? 'rotate(90deg)' : 'none', transition: 'transform .2s' }} />
                </button>
                {open && (
                  <div className="stack" style={{ padding: '0 20px 14px' }}>
                    {LESSONS.map(([icon, label, meta], j) => {
                      const ld = isDone || (isNow && j < 2);
                      return (
                        <button key={label} className="list-btn divider-top" style={{ borderRadius: 0 }} onClick={() => openLesson(j)}>
                          <div className="code-tile sm">
                            <Icon name={icon} size={16} />
                          </div>
                          <div className="grow stack">
                            <span className="strong">
                              {label} — {title}
                            </span>
                            <span className="muted small">{meta}</span>
                          </div>
                          <span
                            style={{ width: 24, height: 24, borderRadius: '50%', border: `1.5px solid ${ld ? 'var(--amber)' : 'var(--line)'}`, background: ld ? 'var(--amber)' : 'transparent', color: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}
                            aria-label={ld ? 'Completed' : 'Not started'}
                          >
                            {ld && <Icon name="check" size={13} />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <aside className="stack gap-16">
          <div className="card tight stack gap-14" style={{ borderRadius: 18 }}>
            <span className="label">Your teacher</span>
            <div className="row gap-12">
              <div className="avatar" style={{ width: 46, height: 46, fontSize: 15 }}>
                {initialsOf(course.teacher)}
              </div>
              <div className="stack">
                <span className="strong">{course.teacher}</span>
                <span className="muted small">Usually replies within a day</span>
              </div>
            </div>
          </div>
          <div className="card tight stack gap-12" style={{ borderRadius: 18 }}>
            <span className="label">Coming up</span>
            {[
              { d: 3, t: `${course.units[Math.min(done, course.units.length - 1)]} — homework due`, k: 'Assignment' },
              { d: 8, t: 'Unit test', k: 'In class · 40 min' },
              { d: 14, t: 'Term 3 report day', k: 'Whole school' },
            ].map((x) => (
              <div key={x.d} className="row gap-12">
                <div className="stack" style={{ width: 44, flex: 'none', alignItems: 'center', padding: '6px 0', borderRadius: 10, background: 'var(--surface2)' }}>
                  <span style={{ font: '800 16px/1 var(--font-ui)' }}>{x.d}</span>
                  <span className="muted" style={{ font: '700 10px var(--font-ui)' }}>
                    DEC
                  </span>
                </div>
                <div className="stack">
                  <span style={{ font: '700 13px var(--font-ui)' }}>{x.t}</span>
                  <span className="muted small">{x.k}</span>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
