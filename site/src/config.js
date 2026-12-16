// Site settings. Edit this file to change the term, courses, instructors, or class schedule.

export const OWNER = 'MendozaRoycpe';
export const REPO = 'CPE22S1-VAULT';
export const BRANCH = 'main';
export const REPO_URL = `https://github.com/${OWNER}/${REPO}`;

export const TERM = 'Second Semester · SY 2026–2027';
export const TERM_SHORT = 'Second Semester, SY 2026–2027';
export const SECTION = 'CPE21S1';

// One entry per course folder in the repository.
// Every course folder has the same six head folders (see FOLDERS and STRUCTURE.md at the repo root).
export const COURSES = [
  { code: 'CPE 011A', title: 'Database Management', who: 'Engr. Robin Valenzuela', when: 'Wed, Sat · 5218', folder: 'CPE 011A - Database Management' },
  { code: 'CPE 013', title: 'Logic Circuits and Design', who: 'Engr. Lloyd Aldrin T. Pornobi', when: 'Tue, Thu · 5424, 5426', folder: 'CPE 013 - Logic Circuits and Design' },
  { code: 'CPE 015A', title: 'Optimization Techniques', who: 'Engr. Ji Han Gang', when: 'Sat · 5310A', folder: 'CPE 015A - Optimization Techniques' },
  { code: 'CPE 021A', title: 'Computer Architecture and Organization', who: 'Engr. Leah Belaya', when: 'Fri · 3201', folder: 'CPE 021A - Computer Architecture and Organization' },
  { code: 'CPE 111', title: 'IoT and Applications', who: 'Engr. Lloyd Aldrin Pornobi', when: 'Wed, Fri · 5424, 5426', folder: 'CPE 111 - IoT and Applications' },
  { code: 'CPE 18A', title: 'Emerging Technologies 1 in CPE', who: 'Engr. Ji Han Gang', when: 'Wed · 3201', folder: 'CPE 18A - Emerging Technologies 1 in CPE' },
  { code: 'CPE 302', title: 'Computer Networks', who: 'Noel Jason Lusung', when: 'Sat · 5202, 5206', folder: 'CPE 302 - Computer Networks' },
  { code: 'GEC 002', title: 'Reading in Philippine History', who: 'Dr. Ernesto Pamo, LPT', when: 'Tue, Thu · 5402', folder: 'GEC 002 - Reading in Philippine History' },
  { code: 'MATH 020', title: 'Numerical Methods', who: 'Jose Grayson Atun', when: 'Tue, Thu · 5306', folder: 'MATH 020 - Numerical Methods' },
  { code: 'PATHFIT 4', title: 'PathFit 4', who: 'Instructor not yet provided', when: 'Fri · 2F', folder: 'PATHFIT 4 - PathFit 4' }
];

// The six head folders inside every course folder. Keep in sync with .github/scripts/build_structure.py.
export const FOLDERS = {
  intro: 'Course Intro',
  raw: 'Lectures and Reviewers/Raw',
  finalized: 'Lectures and Reviewers/Finalized',
  reviewers: 'Lectures and Reviewers/Reviewers',
  seatworks: 'Seatworks',
  labs: 'Laboratories',
  quizzes: 'Quiz and Exams',
  files: 'Files'
};

// Weekly timetable, Philippine time: [start, end, course code, room]. Monday has no classes.
export const SCHEDULE = {
  Tuesday: [['07:30', '10:30', 'CPE 013', '5424'], ['10:30', '12:00', 'MATH 020', '5306'], ['12:00', '13:30', 'GEC 002', '5402']],
  Wednesday: [['07:30', '10:30', 'CPE 18A', '3201'], ['10:30', '13:30', 'CPE 111', '5424'], ['13:30', '16:30', 'CPE 011A', '5218']],
  Thursday: [['07:30', '10:30', 'CPE 013', '5426'], ['10:30', '12:00', 'MATH 020', '5306'], ['12:00', '13:30', 'GEC 002', '5402']],
  Friday: [['07:30', '10:30', 'CPE 021A', '3201'], ['10:30', '12:30', 'CPE 111', '5426'], ['13:30', '15:30', 'PATHFIT 4', '2F']],
  Saturday: [['07:30', '10:30', 'CPE 011A', '5218'], ['10:30', '12:30', 'CPE 302', '5202'], ['13:30', '16:30', 'CPE 302', '5206'], ['16:30', '19:30', 'CPE 015A', '5310A']]
};
