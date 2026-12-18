/**
 * Sample data for the student portal, taken from the client prototype.
 * Shapes are typed so the mock can be swapped for API responses later.
 */

export interface Student {
  name: string;
  firstName: string;
  initials: string;
  index: string;
  grade: string;
  classTeacher: string;
}

export interface Course {
  id: string;
  code: string;
  name: string;
  teacher: string;
  progress: number;
  periods: string;
  units: string[];
  group: 'Core' | 'Electives';
}

export interface Recording {
  id: number;
  course: string;
  title: string;
  dur: string;
  date: string;
  watched: number;
}

export type AssignmentStatus = 'todo' | 'submitted' | 'graded';

export interface Assignment {
  id: number;
  code: string;
  subject: string;
  title: string;
  due: string;
  points: number;
  teacher: string;
  status: AssignmentStatus;
  grade?: string;
  feedback?: string;
  brief: string;
}

export interface Conversation {
  id: string;
  name: string;
  initials: string;
  role: string;
  time: string;
  unread: boolean;
}

export interface Message {
  me: boolean;
  text: string;
  time: string;
}

export interface QuizQuestion {
  q: string;
  opts: string[];
  a: number;
}

export const student: Student = {
  name: 'Kavindu Perera',
  firstName: 'Kavindu',
  initials: 'KP',
  index: 'SAC/2016/0472',
  grade: 'Grade 10 · B',
  classTeacher: 'Mrs. Shiromi Perera',
};

export const term = {
  label: 'Term 3 · Week 12',
  note: '18 school days left before the December holidays.',
  today: 'Tuesday · 1 December 2026',
};

export const courses: Course[] = [
  { id: 'math', code: 'MA', name: 'Mathematics', teacher: 'Mr. Ruwan Jayasekara', progress: 72, periods: '7 periods a week', group: 'Core', units: ['Number & indices', 'Algebraic expressions', 'Simultaneous equations', 'Geometry of circles', 'Trigonometry', 'Statistics & graphs'] },
  { id: 'sci', code: 'SC', name: 'Science', teacher: 'Mrs. Dilani Fernando', progress: 64, periods: '6 periods a week', group: 'Core', units: ['Cells & tissues', 'Chemical bonding', 'Motion & force', 'Electricity', 'Ecosystems'] },
  { id: 'eng', code: 'EN', name: 'English Language', teacher: 'Ms. Anne de Silva', progress: 81, periods: '5 periods a week', group: 'Core', units: ['Reading for meaning', 'Formal letters', 'Narrative writing', 'Grammar in context', 'Speaking & listening'] },
  { id: 'sin', code: 'SI', name: 'Sinhala Language & Literature', teacher: 'Mrs. Kumari Wickramasinghe', progress: 58, periods: '5 periods a week', group: 'Core', units: ['Classical poetry', 'Modern prose', 'Grammar', 'Essay writing', 'Drama'] },
  { id: 'his', code: 'HI', name: 'History', teacher: 'Mr. Nalin Gunawardena', progress: 69, periods: '3 periods a week', group: 'Core', units: ['Kandyan kingdom', 'Colonial Ceylon', 'Independence movement', 'Modern Sri Lanka'] },
  { id: 'ict', code: 'IC', name: 'ICT', teacher: 'Mr. Shehan Abeywickrama', progress: 88, periods: '3 periods a week', group: 'Electives', units: ['Data representation', 'Spreadsheets', 'Databases', 'Web pages', 'Programming basics'] },
  { id: 'rel', code: 'RE', name: 'Religion', teacher: 'Mr. Sunil Rathnayake', progress: 75, periods: '2 periods a week', group: 'Core', units: ['Sacred texts', 'Values & ethics', 'Service to community', 'Festivals'] },
  { id: 'com', code: 'BA', name: 'Business & Accounting', teacher: 'Mrs. Priyanka Senanayake', progress: 60, periods: '3 periods a week', group: 'Electives', units: ['Business environment', 'Double entry', 'Trial balance', 'Final accounts'] },
];

export const courseById = (id: string) => courses.find((c) => c.id === id);

/** Index of the unit the student is currently working on. */
export const currentUnit = (c: Course) => Math.min(c.units.length - 1, Math.floor((c.progress / 100) * c.units.length));

export const recordings: Recording[] = [
  { id: 1, course: 'math', title: 'Sine, cosine and tangent', dur: '41:20', date: '30 Nov', watched: 1 },
  { id: 2, course: 'sci', title: 'Electric circuits in practice', dur: '38:05', date: '28 Nov', watched: 0 },
  { id: 3, course: 'eng', title: 'Writing a formal complaint', dur: '35:40', date: '27 Nov', watched: 0.4 },
  { id: 4, course: 'math', title: 'Angles of elevation & depression', dur: '44:12', date: '25 Nov', watched: 0 },
  { id: 5, course: 'his', title: 'The 1948 independence', dur: '32:18', date: '24 Nov', watched: 1 },
  { id: 6, course: 'ict', title: 'Spreadsheet formulas & charts', dur: '29:55', date: '23 Nov', watched: 0.7 },
  { id: 7, course: 'sci', title: 'Ohm’s law — worked problems', dur: '40:02', date: '20 Nov', watched: 0.2 },
  { id: 8, course: 'sin', title: 'Guttila Kavya — verse study', dur: '36:30', date: '19 Nov', watched: 0 },
];

export const chapters: [number, string][] = [
  [0, 'Recap of last lesson'],
  [0.15, 'Key definitions'],
  [0.35, 'Worked example 1'],
  [0.6, 'Worked example 2'],
  [0.82, 'Homework & questions'],
];

export const assignments: Assignment[] = [
  { id: 0, code: 'MA', subject: 'Mathematics', title: 'Trigonometry problem set 4', due: 'Due Thu, 3 Dec', points: 20, teacher: 'Mr. Ruwan Jayasekara', status: 'todo', brief: 'Complete questions 1–12 from page 84 of the textbook. Show every step and draw a labelled triangle for each question. A photo of your exercise book is fine.' },
  { id: 1, code: 'SC', subject: 'Science', title: 'Circuit practical write-up', due: 'Due Mon, 7 Dec', points: 30, teacher: 'Mrs. Dilani Fernando', status: 'todo', brief: 'Write up Monday’s practical: aim, apparatus, method, a results table, a graph of V against I, and a short conclusion on Ohm’s law.' },
  { id: 2, code: 'EN', subject: 'English Language', title: 'Formal letter to the Municipal Council', due: 'Due Wed, 9 Dec', points: 25, teacher: 'Ms. Anne de Silva', status: 'todo', brief: 'Write a formal letter (250–300 words) to the Galle Municipal Council about a public issue in your area. Use the layout covered in class.' },
  { id: 3, code: 'HI', subject: 'History', title: 'Timeline: road to independence', due: 'Submitted 26 Nov', points: 15, teacher: 'Mr. Nalin Gunawardena', status: 'submitted', brief: 'Create an illustrated timeline of key events from 1915 to 1948.' },
  { id: 4, code: 'IC', subject: 'ICT', title: 'Class marks spreadsheet', due: 'Graded 20 Nov', points: 20, teacher: 'Mr. Shehan Abeywickrama', status: 'graded', grade: '18 / 20', feedback: 'Clear formulas and tidy layout.', brief: 'Build a spreadsheet that calculates totals, averages and ranks for a class of 10 students.' },
];

/** Term test marks, indexed [term][course] in the order of `courses`. */
export const termMarks: number[][] = [
  [78, 70, 74, 66, 72, 85, 80, 64],
  [81, 73, 79, 68, 70, 88, 82, 69],
  [86, 76, 82, 71, 75, 91, 84, 72],
];
export const classAverages = [62, 58, 65, 60, 59, 70, 72, 55];
export const subjectRanks = [
  [5, 9, 6, 11, 8, 2, 7, 10],
  [4, 8, 5, 10, 9, 2, 6, 8],
  [3, 6, 4, 9, 7, 1, 6, 7],
];
export const classRanks = [7, 5, 4];
export const classSize = 38;
export const teacherRemarks = [
  'A steady start to the year. Kavindu should spend more time on Sinhala essay practice.',
  'Good improvement across most subjects. Keep up the consistent effort in Mathematics and ICT.',
  'An excellent term — Kavindu has moved up to 4th in class. Continued focus on Sinhala and Business will make him a strong O/L candidate.',
];
export const principalRemark = 'Commendable progress. Keep up the discipline and effort into the new year.';

export const attendance = { pct: 94, present: 112, absent: 5, late: 3, required: 80 };
export const attendanceNotes = [
  { date: '12 Nov', what: 'Absent', note: 'Medical note received' },
  { date: '18 Nov', what: 'Late 7:52', note: 'Train delay' },
];
/** November 2026 school days: p = present, a = absent, l = late. */
export const attendanceNovember: { d: number; s: 'p' | 'a' | 'l' }[] = [2, 3, 4, 5, 6, 9, 10, 11, 12, 13, 16, 17, 18, 19, 20, 23, 24, 25, 26, 27, 30].map((d) => ({
  d,
  s: d === 12 || d === 26 ? 'a' : d === 18 ? 'l' : 'p',
}));

export const conversations: Conversation[] = [
  { id: 'math', name: 'Mr. Ruwan Jayasekara', initials: 'RJ', role: 'Mathematics · Grade 10 B', time: '8:12', unread: true },
  { id: 'class', name: 'Grade 10 B · Class group', initials: '10B', role: '38 students · Mrs. Shiromi Perera', time: '7:45', unread: true },
  { id: 'sci', name: 'Mrs. Dilani Fernando', initials: 'DF', role: 'Science', time: 'Mon', unread: true },
  { id: 'ct', name: 'Mrs. Shiromi Perera', initials: 'SP', role: 'Class teacher', time: 'Fri', unread: false },
  { id: 'ict', name: 'ICT Society', initials: 'IS', role: 'Club · 64 members', time: 'Thu', unread: false },
];

export const threads: Record<string, Message[]> = {
  math: [
    { me: false, text: 'Good morning Kavindu. Today we start angles of elevation. Please bring a protractor.', time: '8:10' },
    { me: false, text: 'Problem set 4 is due on Thursday — questions 1 to 12.', time: '8:12' },
  ],
  class: [
    { me: false, text: 'Reminder: Carol service practice is on Friday after school in the main hall.', time: '7:40' },
    { me: false, text: 'Please return the signed term report slips by 14 December.', time: '7:45' },
  ],
  sci: [
    { me: true, text: 'Miss, can we use the graph paper from the lab for the write-up?', time: 'Mon 16:20' },
    { me: false, text: 'Yes, of course. Attach a photo of the graph if you type the rest.', time: 'Mon 17:02' },
  ],
  ct: [
    { me: false, text: 'Well done on your Term 3 results, Kavindu. Rank 4 this time!', time: 'Fri 13:10' },
    { me: true, text: 'Thank you Miss!', time: 'Fri 13:25' },
  ],
  ict: [{ me: false, text: 'Coding club meets Thursday at 2:30 in Lab 2. We’re building the sports meet scoreboard.', time: 'Thu 11:00' }],
};

/** December 2026 school calendar, keyed by day of month. */
export const decemberEvents: Record<number, [string, string][]> = {
  3: [['Trigonometry problem set 4 due', 'Mathematics · Assignment']],
  7: [['Circuit practical write-up due', 'Science · Assignment']],
  9: [['Formal letter due', 'English · Assignment']],
  10: [['English oral assessment', 'Period 4 · Room 10B']],
  14: [['Term 3 report day', 'Parents meet class teachers · 8:00–12:00']],
  18: [['Carol service', 'Main hall · 6:30 pm']],
  19: [['Term 3 ends', 'School closes for December holidays']],
};

export const warmupQuiz: QuizQuestion[] = [
  { q: 'In a right-angled triangle, sin θ is equal to…', opts: ['Opposite ÷ Hypotenuse', 'Adjacent ÷ Hypotenuse', 'Opposite ÷ Adjacent', 'Hypotenuse ÷ Opposite'], a: 0 },
  { q: 'What is the value of tan 45°?', opts: ['0', '1', '√3', '1 ÷ √3'], a: 1 },
  { q: 'If cos θ = 0.6 and the hypotenuse is 10 cm, the adjacent side is…', opts: ['6 cm', '8 cm', '4 cm', '16 cm'], a: 0 },
];

export const otherQuizzes = [
  { subject: 'Science', title: 'Cell structure check', meta: '10 questions', result: 'Score 8 / 10', btn: 'Review' },
  { subject: 'ICT', title: 'Spreadsheet functions', meta: '12 questions', result: 'Score 11 / 12', btn: 'Review' },
  { subject: 'English', title: 'Term 3 grammar test', meta: 'Opens 8 Dec · 30 min', result: 'Scheduled', btn: 'Remind me' },
];

export const timetableToday: { time: string; subject: string; state: '' | 'done' | 'next' }[] = [
  { time: '7:30', subject: 'Assembly', state: 'done' },
  { time: '7:50', subject: 'English Language', state: 'done' },
  { time: '8:30', subject: 'Science', state: 'done' },
  { time: '9:40', subject: 'Mathematics', state: 'next' },
  { time: '10:20', subject: 'Interval', state: '' },
  { time: '10:40', subject: 'History', state: '' },
  { time: '11:20', subject: 'ICT · Lab 2', state: '' },
  { time: '12:40', subject: 'Sinhala', state: '' },
];

export const activityFeed = [
  { icon: 'video', who: 'Mr. Ruwan Jayasekara', what: 'uploaded a recording — Sine, cosine and tangent', when: 'Yesterday' },
  { icon: 'chart', who: 'Term 3 results', what: 'are now available. You ranked 4th in class.', when: 'Fri' },
  { icon: 'clip', who: 'Mr. Shehan Abeywickrama', what: 'graded Class marks spreadsheet — 18 / 20', when: 'Thu' },
  { icon: 'file', who: 'Mrs. Dilani Fernando', what: 'shared Circuit practical worksheet.pdf', when: 'Mon' },
] as const;

export const folders: [string, number][] = [
  ['Mathematics', 24],
  ['Science', 31],
  ['English', 18],
  ['History', 12],
  ['ICT', 15],
  ['My notes', 9],
];

export const recentFiles = [
  { ext: 'PDF', name: 'Trigonometry — formula sheet.pdf', where: 'Mathematics', size: '420 KB' },
  { ext: 'PDF', name: 'Circuit practical worksheet.pdf', where: 'Science', size: '1.1 MB' },
  { ext: 'DOC', name: 'Formal letter — model answer.docx', where: 'English', size: '86 KB' },
  { ext: 'JPG', name: 'History timeline draft.jpg', where: 'My notes', size: '2.4 MB' },
  { ext: 'XLS', name: 'Class marks spreadsheet.xlsx', where: 'ICT', size: '34 KB' },
];
