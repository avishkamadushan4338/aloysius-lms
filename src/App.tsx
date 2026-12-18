import type { ReactNode } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth, type Portal } from './lib/auth';
import Login from './pages/Login';
import ReportCard from './pages/ReportCard';
import StudentLayout from './pages/student/StudentLayout';
import Activity from './pages/student/Activity';
import Courses from './pages/student/Courses';
import Module from './pages/student/Module';
import Recordings from './pages/student/Recordings';
import Messages from './pages/student/Messages';
import Marks from './pages/student/Marks';
import Tools from './pages/student/Tools';
import { staffRoutes } from './pages/staff/routes';
import StaffLayout from './pages/staff/StaffLayout';

function RequireAuth({ portal, children }: { portal?: Portal; children: ReactNode }) {
  const { session } = useAuth();
  if (!session) return <Navigate to="/login" replace />;
  if (portal && session.portal !== portal) return <Navigate to={`/${session.portal}`} replace />;
  return <>{children}</>;
}

export default function App() {
  const { session } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/student"
        element={
          <RequireAuth portal="student">
            <StudentLayout />
          </RequireAuth>
        }
      >
        <Route index element={<Activity />} />
        <Route path="courses" element={<Courses />} />
        <Route path="courses/:courseId" element={<Module />} />
        <Route path="recordings" element={<Recordings />} />
        <Route path="messages" element={<Messages />} />
        <Route path="messages/:convId" element={<Messages />} />
        <Route path="marks" element={<Marks />} />
        <Route path="tools" element={<Tools />} />
        <Route path="tools/:tool" element={<Tools />} />
      </Route>
      <Route
        path="/staff"
        element={
          <RequireAuth portal="staff">
            <StaffLayout />
          </RequireAuth>
        }
      >
        {staffRoutes.map((r) => (r.index ? <Route key="index" index element={r.element} /> : <Route key={r.path} path={r.path} element={r.element} />))}
      </Route>
      <Route
        path="/report-card"
        element={
          <RequireAuth>
            <ReportCard />
          </RequireAuth>
        }
      />
      <Route path="*" element={<Navigate to={session ? `/${session.portal}` : '/login'} replace />} />
    </Routes>
  );
}
