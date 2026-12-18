import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bar, PageHead } from '../../components/ui';
import { courses, currentUnit } from '../../data/student';

const FILTERS = ['All', 'Core', 'Electives'] as const;

export default function Courses() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');
  const list = courses.filter((c) => filter === 'All' || c.group === filter);

  return (
    <div className="page">
      <PageHead eyebrow="Grade 10 · Term 3 · 2026" title="Modules & courses">
        <div className="row gap-8">
          {FILTERS.map((f) => (
            <button key={f} className={`chip${filter === f ? ' active' : ''}`} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>
      </PageHead>

      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 18 }}>
        {list.map((c) => (
          <Link key={c.id} to={`/student/courses/${c.id}`} className="tile-btn lift stack" style={{ padding: 0, overflow: 'hidden', borderRadius: 20 }}>
            <div className="hero row between" style={{ height: 112, borderRadius: 0, padding: 20, alignItems: 'flex-start' }}>
              <div className="watermark" style={{ right: -40, bottom: -60, fontSize: 150, color: 'rgba(255,184,0,.14)' }}>
                {c.code}
              </div>
              <span className="eyebrow" style={{ fontSize: 11, letterSpacing: '.18em', color: 'var(--amber)' }}>
                {c.units.length} units
              </span>
              <span style={{ font: '700 12px var(--font-ui)', padding: '4px 10px', borderRadius: 999, background: 'rgba(246,240,225,.12)' }}>{c.progress}%</span>
            </div>
            <div className="stack gap-12" style={{ padding: 20 }}>
              <div className="stack gap-4">
                <span style={{ font: '600 26px/1.1 var(--font-display)' }}>{c.name}</span>
                <span className="muted" style={{ fontSize: 13 }}>
                  {c.teacher}
                </span>
              </div>
              <Bar pct={c.progress} />
              <span className="muted small">
                Next: <b style={{ color: 'var(--text)' }}>{c.units[currentUnit(c)]}</b>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
