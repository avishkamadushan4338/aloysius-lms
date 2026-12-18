import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { AppShell, type NavEntry } from '../../components/AppShell';
import { useAuth } from '../../lib/auth';
import { student, term } from '../../data/student';
import { StudentStoreProvider, useStudent } from './store';

function Shell() {
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const store = useStudent();
  const openConv = pathname.startsWith('/student/messages') ? pathname.split('/')[3] || 'math' : undefined;
  const unread = store.unreadCount(openConv);

  const nav: NavEntry[] = [
    { to: '/student', label: 'Activity', icon: 'home', end: true },
    { to: '/student/courses', label: 'Courses', icon: 'book' },
    { to: '/student/recordings', label: 'Recordings', icon: 'video' },
    { to: '/student/messages', label: 'Messages', icon: 'chat', badge: unread || undefined },
    { to: '/student/marks', label: 'Marks', icon: 'chart' },
    { to: '/student/tools', label: 'Tools', icon: 'tool', badge: store.todoCount || undefined },
  ];

  return (
    <AppShell
      nav={nav}
      user={{ name: student.name, initials: student.initials, role: student.grade }}
      onSignOut={() => {
        signOut();
        navigate('/login');
      }}
      searchPlaceholder="Search courses, recordings, files…"
      sidebarFoot={
        <div className="term-card">
          <span className="eyebrow">{term.label}</span>
          <span style={{ font: '600 13px var(--font-ui)', color: 'var(--ivory)' }}>{term.note}</span>
        </div>
      }
    >
      <Outlet />
    </AppShell>
  );
}

export default function StudentLayout() {
  return (
    <StudentStoreProvider>
      <Shell />
    </StudentStoreProvider>
  );
}
