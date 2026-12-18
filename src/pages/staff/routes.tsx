import type { ReactNode } from 'react';
import { Announcements, SchoolOverview, TermReports } from './Admin';
import { ClassReports, MyClass, Register } from './ClassTeacher';
import { Roles, System, Users } from './Ict';
import { SubjectOverview, SubjectProfile } from './Leader';
import { ContentBuilder, Grading, QuizBuilder, SubjectMarks, TeacherToday } from './Teacher';

export const staffRoutes: { path?: string; index?: boolean; element: ReactNode }[] = [
  { index: true, element: <TeacherToday /> },
  { path: 'content', element: <ContentBuilder /> },
  { path: 'quiz', element: <QuizBuilder /> },
  { path: 'grading', element: <Grading /> },
  { path: 'marks', element: <SubjectMarks /> },
  { path: 'class', element: <MyClass /> },
  { path: 'attendance', element: <Register /> },
  { path: 'reports', element: <ClassReports /> },
  { path: 'subject', element: <SubjectOverview /> },
  { path: 'subject-profile', element: <SubjectProfile /> },
  { path: 'admin', element: <SchoolOverview /> },
  { path: 'admin/reports', element: <TermReports /> },
  { path: 'admin/announcements', element: <Announcements /> },
  { path: 'ict/users', element: <Users /> },
  { path: 'ict/roles', element: <Roles /> },
  { path: 'ict/system', element: <System /> },
];
