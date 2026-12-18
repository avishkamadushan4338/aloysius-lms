import { createContext, useContext, useState, type ReactNode } from 'react';
import { classList, defaultUnits, type ContentUnit, type StaffRole, type TeacherType } from '../../data/staff';

export type Mark = 'P' | 'A' | 'L';

interface StaffState {
  role: StaffRole;
  teacherType: TeacherType;
  units: ContentUnit[];
  register: Record<number, Mark>;
  registerSubmitted: boolean;
}

interface StaffStore extends StaffState {
  setRole: (r: StaffRole) => void;
  setTeacherType: (t: TeacherType) => void;
  setUnits: (u: ContentUnit[]) => void;
  setMark: (i: number, m: Mark) => void;
  markAllPresent: () => void;
  submitRegister: () => void;
  markOf: (i: number) => Mark;
  registerSummary: { p: number; a: number; l: number };
}

const Ctx = createContext<StaffStore>(null as unknown as StaffStore);

/** Seed register: two absentees and one late arrival. */
const seedMark = (i: number): Mark => (i === 6 || i === 21 ? 'A' : i === 13 ? 'L' : 'P');

export function StaffStoreProvider({ children }: { children: ReactNode }) {
  const [s, set] = useState<StaffState>({ role: 'teacher', teacherType: 'subject', units: defaultUnits, register: {}, registerSubmitted: false });
  const markOf = (i: number) => s.register[i] ?? seedMark(i);
  const summary = { p: 0, a: 0, l: 0 };
  classList.forEach((_, i) => {
    const m = markOf(i);
    if (m === 'P') summary.p++;
    else if (m === 'A') summary.a++;
    else summary.l++;
  });

  return (
    <Ctx.Provider
      value={{
        ...s,
        setRole: (role) => set((p) => ({ ...p, role })),
        setTeacherType: (teacherType) => set((p) => ({ ...p, teacherType })),
        setUnits: (units) => set((p) => ({ ...p, units })),
        setMark: (i, m) => set((p) => ({ ...p, register: { ...p.register, [i]: m }, registerSubmitted: false })),
        markAllPresent: () => set((p) => ({ ...p, register: Object.fromEntries(classList.map((_, i) => [i, 'P' as Mark])), registerSubmitted: false })),
        submitRegister: () => set((p) => ({ ...p, registerSubmitted: true })),
        markOf,
        registerSummary: summary,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export const useStaff = () => useContext(Ctx);
