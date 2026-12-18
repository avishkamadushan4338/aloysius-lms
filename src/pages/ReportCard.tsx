import { useNavigate } from 'react-router-dom';
import { Crest, Wordmark } from '../components/Brand';
import { Icon } from '../components/Icon';
import { GRADE_SCALE, gradeOf } from '../data/grades';
import { attendance, classAverages, classSize, courses, principalRemark, student, subjectRanks, teacherRemarks, termMarks } from '../data/student';
import { termReport } from './student/Marks';
import './report-card.css';

/** Printable Term 3 progress report (A4). "Save as PDF" from the print dialog produces the PDF. */
export default function ReportCard() {
  const navigate = useNavigate();
  const term = 2;
  const rep = termReport(term);

  return (
    <div className="rc-wrap" data-theme="light">
      <div className="rc-actions">
        <button className="btn btn-ghost sm" onClick={() => (window.history.length > 1 ? navigate(-1) : navigate('/'))}>
          Back
        </button>
        <button className="btn btn-brand sm" onClick={() => window.print()}>
          <Icon name="print" size={16} />
          Print or save as PDF
        </button>
      </div>

      <article className="rc-page">
        <header className="rc-head">
          <div className="row gap-16">
            <Crest size={64} alt="St. Aloysius' College crest" />
            <div className="stack gap-4">
              <span className="rc-school">St. Aloysius' College</span>
              <span className="rc-tiny">GALLE · SRI LANKA · EST. 1895</span>
            </div>
          </div>
          <div className="stack gap-6" style={{ alignItems: 'flex-end' }}>
            <Wordmark size={26} color="#0A2E0F" />
            <span className="rc-tiny" style={{ fontSize: 8 }}>
              LEARNING MANAGEMENT SYSTEM
            </span>
          </div>
        </header>

        <div className="row between" style={{ alignItems: 'flex-end' }}>
          <div className="stack gap-4">
            <span className="rc-eyebrow">TERM 3 TEST · 2026</span>
            <h1 className="rc-title">Student Progress Report</h1>
          </div>
          <span className="rc-small">Issued 14 December 2026</span>
        </div>

        <div className="rc-ids">
          {[
            ['Student', student.name],
            ['Index no.', student.index],
            ['Class', student.grade],
            ['Class teacher', student.classTeacher],
          ].map(([k, v]) => (
            <div key={k}>
              <span className="rc-label">{k}</span>
              <b>{v}</b>
            </div>
          ))}
        </div>

        <div className="rc-kpis">
          <div className="rc-kpi dark">
            <span className="rc-label">Class rank</span>
            <span className="rc-big">
              {rep.rank} <small>/ {classSize}</small>
            </span>
            <span className="rc-small">{rep.rankMove}</span>
          </div>
          <div className="rc-kpi">
            <span className="rc-label">Average</span>
            <span className="rc-big">{rep.avg}</span>
            <span className="rc-small">Class average {rep.classAvg}</span>
          </div>
          <div className="rc-kpi">
            <span className="rc-label">Total</span>
            <span className="rc-big">
              {rep.total} <small>/ {courses.length * 100}</small>
            </span>
            <span className="rc-small">{courses.length} subjects</span>
          </div>
          <div className="rc-kpi">
            <span className="rc-label">Attendance</span>
            <span className="rc-big">{attendance.pct}%</span>
            <span className="rc-small">
              {attendance.present} present · {attendance.absent} absent · {attendance.late} late
            </span>
          </div>
        </div>

        <table className="rc-table">
          <thead>
            <tr>
              <th style={{ textAlign: 'left' }}>Subject</th>
              <th>T1</th>
              <th>T2</th>
              <th>T3</th>
              <th>Grade</th>
              <th>Class avg</th>
              <th>Rank</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c, i) => {
              const g = gradeOf(termMarks[term][i]);
              return (
                <tr key={c.id}>
                  <td style={{ textAlign: 'left' }}>
                    <b>{c.name}</b>
                    <span className="rc-small" style={{ display: 'block' }}>
                      {c.teacher}
                    </span>
                  </td>
                  <td>{termMarks[0][i]}</td>
                  <td>{termMarks[1][i]}</td>
                  <td>
                    <b>{termMarks[term][i]}</b>
                  </td>
                  <td>
                    <span className={`grade sm${g === 'A' ? ' a' : ''}`}>{g}</span>
                  </td>
                  <td>{classAverages[i]}</td>
                  <td>
                    <b>{subjectRanks[term][i]}</b>
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={7} className="rc-small" style={{ textAlign: 'left' }}>
                {GRADE_SCALE}
              </td>
            </tr>
          </tfoot>
        </table>

        <div className="rc-remarks">
          <div>
            <span className="rc-label">Class teacher’s remarks</span>
            <p>{teacherRemarks[term]}</p>
          </div>
          <div>
            <span className="rc-label">Principal’s remarks</span>
            <p>{principalRemark}</p>
          </div>
        </div>

        <div className="rc-signs">
          {[
            ['Class Teacher', student.classTeacher],
            ['Principal', "St. Aloysius' College, Galle"],
            ['Parent / Guardian', 'Please sign and return by 18 Dec'],
          ].map(([k, v]) => (
            <div key={k}>
              <b>{k}</b>
              <span className="rc-small">{v}</span>
            </div>
          ))}
        </div>

        <footer className="rc-foot">
          <span>Generated by Lumina LMS · lumina.staloysius.lk</span>
          <span>Next term begins 5 January 2027</span>
        </footer>
      </article>
    </div>
  );
}
