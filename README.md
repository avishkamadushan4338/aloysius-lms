# aloysius-lms

**Lumina** — the learning management system for St. Aloysius' College, Galle.

This is a front-end implementation of the client's Lumina prototype (brand mark, student portal, staff portal and report card), built with React, TypeScript and Vite. All data is sample data from the prototype; there is no backend yet.

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check and production build into dist/
npm run preview    # serve the production build
```

Node 20 or newer is required.

### Demo sign-in

| Portal  | ID                                   | Password            |
| ------- | ------------------------------------ | ------------------- |
| Student | an index number, e.g. `SAC/2016/0472` | any, 6+ characters  |
| Staff   | a staff ID, e.g. `T-0142` or `S-0004` | any, 6+ characters  |

In the staff portal, the sidebar switcher (Teacher / Admin / ICT Unit, and the teacher type) lets you preview every role. In production the role would come from the signed-in account.

## What's included

**Brand** — the "lit i" lumina wordmark, the college crest, the black-to-forest gradient, amber and ivory palette, and Cormorant Garamond with Manrope. Light and dark themes, remembered per device.

**Student portal** (`/student`)

- Activity: next class, attendance ring, due work, today's timetable, continue learning, class feed
- Courses and module pages with units and lessons
- Recordings with a player and chapters
- Messages with teachers, class groups and clubs
- Marks & progress by term, and a printable report card (`/report-card`, print or save as PDF)
- Tools: calendar, assignments with file upload and submit, quizzes (playable warm-up quiz), notes & files, attendance

**Staff portal** (`/staff`)

- Subject teacher: today, class content builder (add/publish content), quiz builder, grading, subject marks entry with grades and ranks
- Class teacher: my class, attendance register, class report remarks
- Subject leader: subject overview with approvals, subject content, subject profile
- Admin: school overview, term report publishing, announcements
- ICT unit: users & accounts, roles & permissions, system & storage

## Project structure

```
src/
  assets/            crest and campus photo
  components/        AppShell (sidebar + top bar), Brand (wordmark, crest), Icon sprite, small UI pieces
  data/              typed sample data (student.ts, staff.ts) and the O/L grading scale
  lib/               auth (demo sign-in), theme, toast
  pages/
    Login.tsx
    ReportCard.tsx
    student/         student portal screens and in-memory store
    staff/           staff portal screens, role switcher and store
  styles/            design tokens, components and layout
```

## Next steps

- Connect a backend: replace `resolveAccount` in `src/lib/auth.tsx` and the files in `src/data/` with API calls.
- Real video hosting for recordings and file storage for submissions.
- Server-side PDF generation for report cards if print-to-PDF isn't enough.
