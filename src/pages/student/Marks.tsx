import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../../components/Icon';
import { PageHead } from '../../components/ui';
import { GRADES, gradeOf } from '../../data/grades';
import { classAverages, classRanks, classSize, courses, student, subjectRanks, teacherRemarks, termMarks } from '../../data/student';

export function termReport(term: number) {
  const marks = termMarks[term];
  const total = marks.reduce((a, b) => a + b, 0);
  const counts = Object.fromEntries(GRADES.map((g) => [g, 0])) as Record<string, number>;
  marks.forEach((m) => counts[gradeOf(m)]++);
  const rank = classRanks[term];
  const prev = classRanks[term - 1];
  return {
    marks,
    total,
    avg: (total / marks.length).toFixed(1),
    classAvg: (classAverages.reduce((a, b) => a + b, 0) / classAverages.length).toFixed(1),
    rank,
    rankMove: prev ? `Up ${prev - rank} place${prev - rank === 1 ? '' : 's'} from Term ${term}` : 'First term of 2026',
    counts,
  };
}

const COLS = 'minmax(0,1.6fr) 70px 60px minmax(0,1.4fr) 70px';

export default function Marks() {
  const [term, setTerm] = useState(2);
  const rep = termReport(term);

  return (
    <div className="page">
      <PageHead eyebrow="Term test reports · 2026" title="Marks & progress">
        <div className="row gap-10 wrap">
          <div className="segmented" role="tablist">
            {[0, 1, 2].map((t) => (
              <button key={t} role="tab" aria-selected={term === t} className={term === t ? 'active' : ''} onClick={() => setTerm(t)}>
                Term {t + 1}
              </button>
            ))}
          </div>
          <Link to="/report-card" target="_blank" className="btn btn-ghost" style={{ borderRadius: 12, background: 'var(--surface)', fontSize: 13 }}>
            <Icon name="down" size={16} />
            Report card PDF
          </Link>
        </div>
      </PageHead>

      <div className="grid cols-kpi">
        <div className="kpi hero-kpi">
          <span className="label">Class rank</span>
          <span className="value">
            {rep.rank}
            <small> / {classSize}</small>
          </span>
          <span className="muted small">{rep.rankMove}</span>
        </div>
        <div className="kpi">
          <span className="label">Average</span>
          <span className="value">{rep.avg}</span>
          <span className="muted small">Class average {rep.classAvg}</span>
        </div>
        <div className="kpi">
          <span className="label">Total</span>
          <span className="value">{rep.total}</span>
          <span className="muted small">out of {rep.marks.length * 100} · {rep.marks.length} subjects</span>
        </div>
        <div className="kpi">
          <span className="label">Grades</span>
          <div className="row gap-8" style={{ marginTop: 6 }}>
            {GRADES.map((g) => (
              <div key={g} className="stack" style={{ flex: 1, alignItems: 'center', gap: 2, padding: '8px 0', borderRadius: 10, background: g === 'A' ? 'var(--amber)' : 'var(--surface2)', color: g === 'A' ? '#000' : rep.counts[g] ? 'var(--text)' : 'var(--muted)' }}>
                <span style={{ font: '800 20px var(--font-ui)' }}>{rep.counts[g]}</span>
                <span style={{ font: '700 11px var(--font-ui)' }}>{g}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid cols-16-1">
        <div className="card flush">
          <div className="table-head" style={{ gridTemplateColumns: COLS }}>
            <span>Subject</span>
            <span>Mark</span>
            <span>Grade</span>
            <span>vs class</span>
            <span style={{ textAlign: 'right' }}>Rank</span>
          </div>
          {courses.map((c, i) => {
            const m = rep.marks[i];
            const g = gradeOf(m);
            return (
              <div key={c.id} className="table-row" style={{ gridTemplateColumns: COLS, borderBottom: '1px solid var(--line)' }}>
                <div className="stack">
                  <span className="strong">{c.name}</span>
                  <span className="muted small">{c.teacher}</span>
                </div>
                <span style={{ font: '800 18px var(--font-ui)' }}>{m}</span>
                <span className={`grade${g === 'A' ? ' a' : ''}`}>{g}</span>
                <div className="bar thick" style={{ overflow: 'visible' }}>
                  <span style={{ width: `${m}%` }} />
                  <i style={{ position: 'absolute', top: -4, bottom: -4, width: 2, left: `${classAverages[i]}%`, background: 'var(--text)', opacity: 0.6 }} title={`Class average ${classAverages[i]}`} />
                </div>
                <span className="muted" style={{ textAlign: 'right', font: '700 13px var(--font-ui)' }}>
                  #{subjectRanks[term][i]}
                </span>
              </div>
            );
          })}
          <div className="row gap-8 muted small" style={{ padding: '12px 22px' }}>
            <span style={{ width: 2, height: 12, background: 'var(--text)', opacity: 0.6 }} />
            Marker shows the class average
          </div>
        </div>

        <div className="stack gap-16">
          <div className="card stack gap-16" style={{ padding: 22 }}>
            <span className="card-title">Average across terms</span>
            <div className="row gap-16" style={{ alignItems: 'flex-end', height: 160 }}>
              {termMarks.map((m, i) => {
                const a = m.reduce((x, y) => x + y, 0) / m.length;
                return (
                  <div key={i} className="stack gap-8" style={{ flex: 1, alignItems: 'center', height: '100%', justifyContent: 'flex-end' }}>
                    <span style={{ font: '800 13px var(--font-ui)' }}>{a.toFixed(1)}</span>
                    <div style={{ width: '100%', height: `${((a - 50) / 50) * 100}%`, borderRadius: '10px 10px 4px 4px', background: i === term ? 'var(--amber)' : 'var(--surface2)' }} />
                    <span className="muted" style={{ font: '700 12px var(--font-ui)' }}>
                      T{i + 1}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="card stack gap-10" style={{ padding: 22 }}>
            <span className="label">Class teacher’s remarks</span>
            <span style={{ font: 'italic 500 21px/1.35 var(--font-display)' }}>{teacherRemarks[term]}</span>
            <span className="muted small">— {student.classTeacher}, Grade 10 B</span>
          </div>
        </div>
      </div>
    </div>
  );
}
