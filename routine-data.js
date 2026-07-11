/* ============ SHARED ROUTINE DATA ============
   Single source of truth for the class routine, used by index.html's
   widget button, routine.html, and widget.html — so all three always
   show the exact same schedule.

   Rebuilt from Acharya Prafulla Chandra College's official "Temporary Class
   Routine of Semester-I for Arts Subjects [Academic Session – 2026-27]"
   (full Monday–Saturday sheets), read directly off the "PLS" (Political
   Science) row for a Political Science (Honours) student with
   MDC = Human Development, AEC = English, VAC = Yoga, and SEC = Political
   Science (per the student's own NEP course-registration summary).

   Reading notes from the official sheet:
   - "PLSDSC-I" = the student's own Honours major paper — always included.
   - "PLSSEC-I" = the student's own Skill Enhancement paper, which per their
     course registration is also housed under Political Science — included.
   - "PLSMDC-I" / "PLSMIN-I" entries on the PLS row belong to OTHER students
     who picked Political Science as their MDC elective or Minor — these are
     NOT this student's classes and are excluded. The student's own MDC
     (Human Development) instead runs at the same shared MDC period shown
     on the sheet, with its own room given on a separate MDC room sheet
     (marked "**" in the original — room still TBA).
   - AEC (English) and VAC (Yoga) sessions come from the sheet's rotated
     corner label, which marks which cohort's AEC/VAC period falls on which
     day: "AEC for Arts Honours [DJB-5]" on Mon/Wed/Fri (9–10, our English),
     and Friday's day-long "VAC [Field]" tag for Arts Honours (Yoga, 9–10).
   - Tuesday/Thursday's corner label marks AEC/VAC for the *ARTS GENERAL*
     cohort and *Environmental Science* VAC — neither applies to this
     student, so no AEC/VAC entries are added on those days.
   - Saturday's PLS row only shows LIB and PLSMIN-I (not this student's) —
     so Saturday is a free day.
*/
window.ROUTINE = {
  Sunday: [],
  Monday: [
    { subject: 'English (AEC)', code: 'ENG-AEC', teacher: 'Dept. of English', room: 'DJB-5', start: '09:00', end: '10:00', type: 'theory' },
    { subject: 'Human Development (MDC)', code: 'HMD-MDC', teacher: 'Dept. of HMD', room: 'TBA (see separate MDC room sheet)', start: '10:00', end: '11:00', type: 'theory' },
    { subject: 'Political Science (DSC-I)', code: 'PLS-DSC', teacher: 'Dept. of Pol. Sci', room: 'S53', start: '11:00', end: '12:00', type: 'theory' },
    { subject: 'Political Science (SEC-I)', code: 'PLS-SEC', teacher: 'Dept. of Pol. Sci', room: 'S54', start: '13:00', end: '14:00', type: 'theory' }
  ],
  Tuesday: [
    { subject: 'Political Science (DSC-I)', code: 'PLS-DSC', teacher: 'Dept. of Pol. Sci', room: 'S53', start: '11:00', end: '12:00', type: 'theory' },
    { subject: 'Political Science (SEC-I)', code: 'PLS-SEC', teacher: 'Dept. of Pol. Sci', room: 'S53', start: '13:00', end: '14:00', type: 'theory' },
    { subject: 'Library / Self Study', code: 'LIB', teacher: 'Self', room: 'Library', start: '14:00', end: '15:00', type: 'tutorial' }
  ],
  Wednesday: [
    { subject: 'English (AEC)', code: 'ENG-AEC', teacher: 'Dept. of English', room: 'DJB-5', start: '09:00', end: '10:00', type: 'theory' },
    { subject: 'Human Development (MDC)', code: 'HMD-MDC', teacher: 'Dept. of HMD', room: 'TBA (see separate MDC room sheet)', start: '10:00', end: '11:00', type: 'theory' },
    { subject: 'Political Science (DSC-I)', code: 'PLS-DSC', teacher: 'Dept. of Pol. Sci', room: 'S53', start: '11:00', end: '12:00', type: 'theory' },
    { subject: 'Library / Self Study', code: 'LIB', teacher: 'Self', room: 'Library', start: '12:00', end: '13:00', type: 'tutorial' }
  ],
  Thursday: [
    { subject: 'Political Science (DSC-I)', code: 'PLS-DSC', teacher: 'Dept. of Pol. Sci', room: 'S53', start: '11:00', end: '12:00', type: 'theory' },
    { subject: 'Political Science (SEC-I)', code: 'PLS-SEC', teacher: 'Dept. of Pol. Sci', room: 'S54', start: '13:00', end: '14:00', type: 'theory' }
  ],
  Friday: [
    { subject: 'Yoga (VAC)', code: 'YOG-VAC', teacher: 'Sports Dept.', room: 'Field', start: '09:00', end: '10:00', type: 'theory' },
    { subject: 'Political Science (DSC-I)', code: 'PLS-DSC', teacher: 'Dept. of Pol. Sci', room: 'S64', start: '10:00', end: '11:00', type: 'theory' }
  ],
  Saturday: []
};

window.DAY_ORDER = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
