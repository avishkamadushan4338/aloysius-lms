import { useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { AppShell, type NavEntry } from '../../components/AppShell';
import { personas, type StaffRole, type TeacherType } from '../../data/staff';
import { useAuth } from '../../lib/auth';
import { StaffStoreProvider, useStaff } from './store';

const NAV: Record<'subject' | 'class' | 'leader' | 'admin' | 'ict', NavEntry[]> = {
  subject: [
    { to: '/staff', label: 'Today', icon: 'home', end: true },
    { to: '/staff/content', label: 'Class content', icon: 'book' },
    { to: '/staff/quiz', label: 'Quiz builder', icon: 'quiz' },
    { to: '/staff/grading', label: 'Grading', icon: 'pen', badge: 12 },
    { to: '/staff/marks', label: 'Subject marks', icon: 'table' },
  ],
  class: [
    { to: '/staff/class', label: 'My class', icon: 'users' },
    { to: '/staff/attendance', label: 'Attendance', icon: 'attend' },
    { to: '/staff/reports', label: 'Class reports', icon: 'file' },
  ],
  leader: [
    { to: '/staff/subject', label: 'Subject overview', icon: 'chart' },
    { to: '/staff/content', label: 'Subject content', icon: 'book', badge: 3 },
    { to: '/staff/subject-profile', label: 'Subject profile', icon: 'pen' },
  ],
  admin: [
    { to: '/staff/admin', label: 'School overview', icon: 'chart', end: true },
    { to: '/staff/admin/reports', label: 'Term reports', icon: 'file' },
    { to: '/staff/admin/announcements', label: 'Announcements', icon: 'mega' },
  ],
  ict: [
    { to: '/staff/ict/users', label: 'Users & accounts', icon: 'users' },
    { to: '/staff/ict/roles', label: 'Roles & permissions', icon: 'shield' },
    { to: '/staff/ict/system', label: 'System & storage', icon: 'server' },
  ],
};

const SEARCH: Record<StaffRole, string> = {
  teacher: 'Search students, content, classes…',
  admin: 'Search classes, staff, students…',
  ict: 'Search users, logs, settings…',
};

/** Which sidebar a deep link belongs to, so the nav matches the page. */
function viewForPath(path: string): { role: StaffRole; type?: TeacherType } | null {
  if (path.startsWith('/staff/admin')) return { role: 'admin' };
  if (path.startsWith('/staff/ict')) return { role: 'ict' };
  if (/^\/staff\/(class|attendance|reports)/.test(path)) return { role: 'teacher', type: 'class' };
  if (/^\/staff\/subject/.test(path)) return { role: 'teacher', type: 'leader' };
  if (/^\/staff(\/(quiz|grading|marks))?$/.test(path)) return { role: 'teacher', type: 'subject' };
  return null;
}

function Shell() {
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const staff = useStaff();

  useEffect(() => {
    const v = viewForPath(pathname.replace(/\/$/, ''));
    if (!v) return;
    if (v.role !== staff.role) staff.setRole(v.role);
    if (v.type && v.type !== staff.teacherType) staff.setTeacherType(v.type);
  }, [pathname]);
  const navKey = staff.role === 'teacher' ? staff.teacherType : staff.role;
  const me = personas[navKey];

  const pickRole = (r: StaffRole) => {
    staff.setRole(r);
    navigate(NAV[r === 'teacher' ? staff.teacherType : r][0].to);
  };
  const pickType = (t: TeacherType) => {
    staff.setTeacherType(t);
    navigate(NAV[t][0].to);
  };

  return (
    <AppShell
      nav={NAV[navKey]}
      user={me}
      tagline="STAFF PORTAL"
      searchPlaceholder={SEARCH[staff.role]}
      onSignOut={() => {
        signOut();
        navigate('/login');
      }}
      sidebarTop={
        <>
          {/* Demo switcher: in production the role comes from the signed-in account. */}
          <div className="role-switch" role="tablist" aria-label="View as">
            {(
              [
                ['teacher', 'Teacher'],
                ['admin', 'Admin'],
                ['ict', 'ICT Unit'],
              ] as const
            ).map(([id, label]) => (
              <button key={id} role="tab" aria-selected={staff.role === id} className={staff.role === id ? 'active' : ''} onClick={() => pickRole(id)}>
                {label}
              </button>
            ))}
          </div>
          {staff.role === 'teacher' && (
            <div className="stack gap-6" style={{ marginTop: -10 }}>
              <span className="side-label">TEACHER TYPE</span>
              <div className="type-switch">
                {(
                  [
                    ['class', 'Class teacher'],
                    ['subject', 'Subject teacher'],
                    ['leader', 'Subject leader'],
                  ] as const
                ).map(([id, label]) => (
                  <button key={id} className={staff.teacherType === id ? 'active' : ''} onClick={() => pickType(id)}>
                    {label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      }
    >
      <Outlet />
    </AppShell>
  );
}

export default function StaffLayout() {
  return (
    <StaffStoreProvider>
      <Shell />
    </StaffStoreProvider>
  );
}
