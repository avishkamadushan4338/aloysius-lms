import { createContext, useContext, useState, type ReactNode } from 'react';
import { assignments, conversations, threads as seedThreads, type AssignmentStatus, type Message } from '../../data/student';

/**
 * In-memory state for the student portal: things the student changes while
 * using the app (messages sent, work submitted, quiz results).
 */
interface StudentState {
  threads: Record<string, Message[]>;
  read: Record<string, boolean>;
  files: Record<number, string[]>;
  submitted: Record<number, boolean>;
  quizScore: number | null;
}

interface StudentStore extends StudentState {
  send: (conv: string, text: string) => void;
  markRead: (conv: string) => void;
  addFile: (asg: number, name: string) => void;
  submit: (asg: number) => void;
  setQuizScore: (n: number) => void;
  statusOf: (asg: number) => AssignmentStatus;
  unreadCount: (exclude?: string) => number;
  todoCount: number;
}

const Ctx = createContext<StudentStore>(null as unknown as StudentStore);

export function StudentStoreProvider({ children }: { children: ReactNode }) {
  const [s, set] = useState<StudentState>({ threads: seedThreads, read: {}, files: {}, submitted: {}, quizScore: null });

  const statusOf = (i: number): AssignmentStatus => (s.submitted[i] ? 'submitted' : assignments[i].status);

  const value: StudentStore = {
    ...s,
    send: (conv, text) =>
      set((p) => ({ ...p, threads: { ...p.threads, [conv]: [...p.threads[conv], { me: true, text, time: 'Now' }] } })),
    markRead: (conv) => set((p) => (p.read[conv] ? p : { ...p, read: { ...p.read, [conv]: true } })),
    addFile: (asg, name) => set((p) => ({ ...p, files: { ...p.files, [asg]: [...(p.files[asg] || []), name] } })),
    submit: (asg) => set((p) => ({ ...p, submitted: { ...p.submitted, [asg]: true } })),
    setQuizScore: (n) => set((p) => ({ ...p, quizScore: n })),
    statusOf,
    unreadCount: (exclude) => conversations.filter((c) => c.unread && !s.read[c.id] && c.id !== exclude).length,
    todoCount: assignments.filter((a) => statusOf(a.id) === 'todo').length,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useStudent = () => useContext(Ctx);
