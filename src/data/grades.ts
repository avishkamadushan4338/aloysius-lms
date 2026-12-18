/** Sri Lankan G.C.E. O/L grading scale used on term reports. */
export type Grade = 'A' | 'B' | 'C' | 'S' | 'W';

export const GRADES: Grade[] = ['A', 'B', 'C', 'S', 'W'];

export function gradeOf(mark: number): Grade {
  if (mark >= 75) return 'A';
  if (mark >= 65) return 'B';
  if (mark >= 50) return 'C';
  if (mark >= 35) return 'S';
  return 'W';
}

export const GRADE_SCALE = 'Grading: A 75–100 · B 65–74 · C 50–64 · S 35–49 · W 0–34';

export const initialsOf = (name: string) =>
  name
    .replace(/^(Mr|Mrs|Ms|Dr|Rev)\.\s/, '')
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
