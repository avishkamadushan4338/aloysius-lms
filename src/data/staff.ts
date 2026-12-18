/**
 * Sample data for the staff portal, taken from the client prototype.
 */

export type StaffRole = 'teacher' | 'admin' | 'ict';
export type TeacherType = 'subject' | 'class' | 'leader';

export interface ClassStudent {
  name: string;
  index: string;
}

const FIRST = ['Kavindu', 'Sachith', 'Dulaj', 'Ravindu', 'Hasitha', 'Pasindu', 'Chamod', 'Thisara', 'Isuru', 'Senuk', 'Yasiru', 'Dinuja', 'Akila', 'Minuka', 'Lahiru', 'Nimesh', 'Tharindu', 'Vihanga', 'Sandeep', 'Kaveesh'];
const LAST = ['Perera', 'Fernando', 'de Silva', 'Jayasinghe', 'Wickramasinghe', 'Gunawardena', 'Rajapaksha', 'Bandara', 'Dissanayake', 'Senanayake', 'Weerasinghe', 'Kumara', 'Herath'];

/** Grade 10 B class list (38 students), sorted by name. */
export const classList: ClassStudent[] = Array.from({ length: 38 }, (_, i) => ({
  name: `${FIRST[(i * 3) % 20]} ${LAST[(i * 7) % 13]}`,
  index: `SAC/2016/${String(472 + i * 13).padStart(4, '0')}`,
})).sort((a, b) => a.name.localeCompare(b.name));

export const personas = {
  subject: { name: 'Mr. Ruwan Jayasekara', short: 'Mr. Jayasekara', initials: 'RJ', role: 'Subject teacher · Maths' },
  class: { name: 'Mrs. Shiromi Perera', short: 'Mrs. Perera', initials: 'SP', role: 'Class teacher · 10 B' },
  leader: { name: 'Mrs. Nadeesha Ranasinghe', short: 'Mrs. Ranasinghe', initials: 'NR', role: 'Subject leader · Maths' },
  admin: { name: 'Rev. Fr. Principal', short: 'Father', initials: 'PR', role: 'Principal' },
  ict: { name: 'Mr. Shehan Abeywickrama', short: 'Mr. Abeywickrama', initials: 'SA', role: 'ICT Unit' },
};

/* ---------- Teacher: today ---------- */

export const todaysClasses = [
  { time: '7:50', cls: '11 C', topic: 'Revision: Circles', room: 'Room 11C', state: 'done' },
  { time: '9:40', cls: '10 B', topic: 'Angles of elevation', room: 'Room 10B', state: 'next' },
  { time: '11:20', cls: '10 A', topic: 'Trigonometry', room: 'Room 10A', state: '' },
  { time: '12:40', cls: '9 D', topic: 'Algebraic fractions', room: 'Room 9D', state: '' },
];

export const toGrade = [
  { t: 'Problem set 4 · 10 B', done: 14, of: 26 },
  { t: 'Problem set 4 · 10 A', done: 9, of: 31 },
  { t: 'Circles test · 11 C', done: 0, of: 35 },
];

export const classAveragesByClass = [
  { c: '10 A', v: 68 },
  { c: '10 B', v: 72 },
  { c: '11 C', v: 64 },
  { c: '9 D', v: 70 },
];

/* ---------- Teacher: content ---------- */

export type ContentType = 'rec' | 'file' | 'quiz' | 'asg' | 'link' | 'live';

export interface ContentItem {
  type: ContentType;
  title: string;
  meta: string;
  published: boolean;
}

export interface ContentUnit {
  title: string;
  items: ContentItem[];
}

export const defaultUnits: ContentUnit[] = [
  {
    title: 'Trigonometry',
    items: [
      { type: 'rec', title: 'Sine, cosine and tangent — class recording', meta: '41 min · 31 views', published: true },
      { type: 'file', title: 'Trigonometric ratios — notes', meta: 'PDF · 2.4 MB', published: true },
      { type: 'quiz', title: 'Trigonometry warm-up', meta: '3 questions · opens 3 Dec', published: false },
      { type: 'asg', title: 'Problem set 4', meta: 'Due 3 Dec · 26 / 38 submitted', published: true },
    ],
  },
  {
    title: 'Angles of elevation & depression',
    items: [
      { type: 'rec', title: 'Angles of elevation — class recording', meta: '44 min · 12 views', published: true },
      { type: 'link', title: 'GeoGebra: clinometer simulation', meta: 'External link', published: false },
    ],
  },
  { title: 'Statistics & graphs', items: [] },
];

export const contentTypes: { id: ContentType; label: string; sub: string; drop: string }[] = [
  { id: 'rec', label: 'Recording', sub: 'Upload class video', drop: 'Drop a video file (MP4, up to 4 GB)' },
  { id: 'file', label: 'Notes / file', sub: 'PDF, slides, docs', drop: 'Drop PDF, PowerPoint or Word files' },
  { id: 'asg', label: 'Assignment', sub: 'Collect submissions', drop: 'Attach a brief or worksheet (optional)' },
  { id: 'quiz', label: 'Quiz', sub: 'Open quiz builder', drop: 'You’ll continue in the quiz builder' },
  { id: 'link', label: 'Link', sub: 'Website or video', drop: 'Paste a URL' },
  { id: 'live', label: 'Live class', sub: 'Schedule online', drop: 'Pick a date and time — link is generated' },
];

/* ---------- Teacher: quiz builder ---------- */

export type QuestionType = 'mcq' | 'tf' | 'short';

export interface QuizQuestionDraft {
  type: QuestionType;
  text: string;
  opts: string[];
  a: number;
  pts: number;
}

export const defaultQuestions: QuizQuestionDraft[] = [
  { type: 'mcq', text: 'In a right-angled triangle, sin θ is equal to…', opts: ['Opposite ÷ Hypotenuse', 'Adjacent ÷ Hypotenuse', 'Opposite ÷ Adjacent', 'Hypotenuse ÷ Opposite'], a: 0, pts: 2 },
  { type: 'mcq', text: 'What is the value of tan 45°?', opts: ['0', '1', '√3', '1 ÷ √3'], a: 1, pts: 2 },
  { type: 'tf', text: 'cos 60° = 0.5', opts: ['True', 'False'], a: 0, pts: 1 },
];

/* ---------- Class teacher ---------- */

export const subjectTeachers: { subject: string; teacher: string; entered: number }[] = [
  { subject: 'Mathematics', teacher: 'Mr. Ruwan Jayasekara', entered: 38 },
  { subject: 'Science', teacher: 'Mrs. Dilani Fernando', entered: 38 },
  { subject: 'English Language', teacher: 'Ms. Anne de Silva', entered: 36 },
  { subject: 'Sinhala', teacher: 'Mrs. Kumari Wickramasinghe', entered: 38 },
  { subject: 'History', teacher: 'Mr. Nalin Gunawardena', entered: 38 },
  { subject: 'ICT', teacher: 'Mr. Shehan Abeywickrama', entered: 38 },
  { subject: 'Religion', teacher: 'Mr. Sunil Rathnayake', entered: 30 },
  { subject: 'Business & Accounting', teacher: 'Mrs. Priyanka Senanayake', entered: 38 },
];

/** Deterministic sample averages and attendance for the class list. */
export const studentAverage = (i: number) => 48 + ((i * 29 + 11) % 46);
export const studentAttendance = (i: number) => 78 + ((i * 17 + 5) % 22);
export const studentSubjectMark = (i: number, j: number) => 40 + ((i * 13 + j * 29) % 58);

export const remarkChips = ['Excellent progress this term.', 'Should read more widely.', 'A helpful member of the class.', 'Needs to improve attendance.', 'Must revise regularly for the O/L.'];

/* ---------- Subject leader ---------- */

export const coverage = [
  { t: 'Mr. Ruwan Jayasekara', cls: 'Grade 10 A, 10 B, 11 C', v: 76 },
  { t: 'Mrs. Kanchana Peiris', cls: 'Grade 10 C, 10 D', v: 61 },
  { t: 'Mr. Dinesh Rodrigo', cls: 'Grade 11 A, 11 B', v: 70 },
  { t: 'Ms. Sewwandi Alwis', cls: 'Grade 11 D', v: 54 },
];

export const approvalQueue = [
  { icon: 'file', t: 'Angles of elevation — worksheet', who: 'Mr. Dinesh Rodrigo', g: 'Grade 11', k: 'PDF' },
  { icon: 'quiz', t: 'Statistics revision quiz', who: 'Mrs. Kanchana Peiris', g: 'Grade 10', k: '15 questions' },
  { icon: 'video', t: 'Circle theorems — class recording', who: 'Ms. Sewwandi Alwis', g: 'Grade 11', k: '38 min' },
] as const;

export const defaultSyllabus: [string, string][] = [
  ['Number & indices', '3 weeks'],
  ['Algebraic expressions', '4 weeks'],
  ['Simultaneous equations', '3 weeks'],
  ['Geometry of circles', '4 weeks'],
  ['Trigonometry', '5 weeks'],
  ['Statistics & graphs', '3 weeks'],
];

export const subjectTeacherChips = [
  { i: 'RJ', n: 'R. Jayasekara', c: '10A·10B·11C' },
  { i: 'KP', n: 'K. Peiris', c: '10C·10D' },
  { i: 'DR', n: 'D. Rodrigo', c: '11A·11B' },
  { i: 'SA', n: 'S. Alwis', c: '11D' },
];

/* ---------- Admin ---------- */

export const schoolKpis = [
  { label: 'Students', v: '2,140', sub: 'Grades 1–13' },
  { label: 'Attendance today', v: '92.4%', sub: '+1.2% vs last week' },
  { label: 'Active on Lumina', v: '87%', sub: 'Students signed in this week' },
  { label: 'Staff', v: '118', sub: '104 teaching · 14 support' },
];

export const attendanceByGrade = [96, 95, 94, 95, 93, 92, 91, 90, 88, 93, 92, 86, 89];

export const alerts = [
  { tone: 'bad', t: '14 students below 80% attendance', s: 'Mostly Grades 12–13 · parents notified' },
  { tone: 'warn', t: 'Term 3 marks: 9 classes incomplete', s: 'Report day is 14 December' },
  { tone: 'warn', t: 'Grade 12 attendance down 4% this week', s: 'A/L practical exams in progress' },
  { tone: 'ok', t: '96% of lessons have recordings', s: 'Up from 81% in Term 2' },
] as const;

export type ReportStatus = 'pub' | 'ready' | 'pending';

export const classReports: { cls: string; teacher: string; done: number; status: ReportStatus }[] = [
  { cls: '10 A', teacher: 'Mrs. Nadeesha Ranasinghe', done: 38, status: 'ready' },
  { cls: '10 B', teacher: 'Mrs. Shiromi Perera', done: 38, status: 'pub' },
  { cls: '10 C', teacher: 'Mr. Kasun Liyanage', done: 31, status: 'pending' },
  { cls: '10 D', teacher: 'Ms. Hiruni Abeysekara', done: 38, status: 'ready' },
  { cls: '11 A', teacher: 'Mr. Chaminda Silva', done: 36, status: 'pending' },
  { cls: '11 B', teacher: 'Mrs. Ayesha Mendis', done: 38, status: 'ready' },
  { cls: '11 C', teacher: 'Mr. Ruwan Jayasekara', done: 38, status: 'pub' },
  { cls: '12 Sci', teacher: 'Dr. Mahesh Gamage', done: 22, status: 'pending' },
  { cls: '12 Com', teacher: 'Mrs. Thilini Kodikara', done: 34, status: 'ready' },
  { cls: '13 Art', teacher: 'Mr. Upul Hettiarachchi', done: 30, status: 'ready' },
];

export const audiences = ['School', 'Grades 1–5', 'Grades 6–11', 'Grades 12–13', 'Parents', 'Staff'];

export const pastAnnouncements = [
  { t: 'Term 3 report day — 14 December', a: 'Whole school, Parents', w: '28 Nov' },
  { t: 'Sports meet results', a: 'Whole school', w: '20 Nov' },
  { t: 'A/L practical exam timetable', a: 'Grades 12–13', w: '15 Nov' },
];

/* ---------- ICT ---------- */

export type UserTab = 'Students' | 'Teachers' | 'Staff';

export const userTabs: { id: UserTab; count: string }[] = [
  { id: 'Students', count: '2,140' },
  { id: 'Teachers', count: '104' },
  { id: 'Staff', count: '14' },
];

export const users: Record<UserTab, [string, string, string, string][]> = {
  Students: classList.slice(0, 12).map((s, i) => [s.name, s.index, 'Grade 10 B', i % 5 === 0 ? `Today, 7:4${i}` : i % 3 === 0 ? 'Yesterday' : `${i + 2} days ago`]),
  Teachers: [
    ['Ruwan Jayasekara', 'T-0142', 'Mathematics', 'Today, 7:12'],
    ['Dilani Fernando', 'T-0088', 'Science', 'Today, 7:30'],
    ['Anne de Silva', 'T-0153', 'Subject teacher · English', 'Yesterday'],
    ['Shiromi Perera', 'T-0067', 'Class teacher · 10 B', 'Today, 7:05'],
    ['Nalin Gunawardena', 'T-0101', 'History', '3 days ago'],
    ['Mahesh Gamage', 'T-0019', 'Physics · Sectional head', 'Today, 6:58'],
    ['Nadeesha Ranasinghe', 'T-0031', 'Subject leader · Maths', 'Today, 7:15'],
  ],
  Staff: [
    ['Shehan Abeywickrama', 'S-0004', 'ICT Unit · Admin', 'Today, 6:45'],
    ['Principal', 'S-0001', 'Principal', 'Today, 7:20'],
    ['Malini Jayawardena', 'S-0012', 'Office · Records', 'Yesterday'],
    ['Roshan Peiris', 'S-0009', 'ICT Unit', 'Today, 7:02'],
  ],
};

export const roles: [string, string][] = [
  ['Student', '2,140'],
  ['Subject teacher', '96'],
  ['Class teacher', '72'],
  ['Subject leader', '14'],
  ['Sectional head', '8'],
  ['Principal & admin', '4'],
  ['ICT Unit', '3'],
  ['Parent', '1,920'],
];

export const permissionGroups: [string, string[]][] = [
  ['Content', ['View course content', 'Add & edit course content', 'Upload recordings', 'Delete content']],
  ['Assessment', ['Take quizzes & submit work', 'Create quizzes & assignments', 'Enter term marks', 'Publish term reports']],
  ['People', ['Message teachers', 'Message whole classes', 'Post school announcements', 'Manage user accounts']],
  ['System', ['View attendance', 'Mark attendance', 'View audit log', 'Change roles & permissions']],
];

/** Default permission indexes (flattened across groups) for each role in `roles`. */
export const defaultPermissions: number[][] = [
  [0, 4, 8, 12],
  [0, 1, 2, 5, 6, 8, 9, 12],
  [0, 8, 9, 12, 13],
  [0, 1, 2, 3, 5, 6, 8, 12],
  [0, 1, 2, 5, 6, 7, 8, 9, 12, 13],
  [0, 3, 6, 7, 8, 9, 10, 12, 14],
  [0, 1, 2, 3, 8, 11, 12, 14, 15],
  [0, 8, 12],
];

export const services = [
  { n: 'Sign-in & accounts', s: 'Operational', tone: 'ok' },
  { n: 'Video streaming', s: 'Operational', tone: 'ok' },
  { n: 'File storage', s: 'Operational', tone: 'ok' },
  { n: 'SMS gateway', s: 'Degraded · delays ~5 min', tone: 'warn' },
  { n: 'Email', s: 'Operational', tone: 'ok' },
  { n: 'Nightly backup', s: 'Completed 02:41', tone: 'ok' },
] as const;

export const auditLog = [
  { t: '8:12', who: 'R. Jayasekara', what: 'published "Angles of elevation — class recording" to 10 B' },
  { t: '7:58', who: 'S. Abeywickrama', what: 'reset password for SAC/2016/0511' },
  { t: '7:40', who: 'S. Perera', what: 'submitted morning register for 10 B' },
  { t: '7:21', who: 'Principal', what: 'published Term 3 reports for Grade 11 C' },
  { t: '6:58', who: 'M. Gamage', what: 'changed role of T-0203 to Sectional head' },
  { t: '02:41', who: 'System', what: 'nightly backup completed (2.3 TB)' },
];
