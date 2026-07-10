/* ============ SHARED ROUTINE DATA ============
   Single source of truth for the class routine, used by routine.html
   and widget.html so both always show the same schedule.

   Rebuilt from Acharya Prafulla Chandra College's official "Temporary Class Routine
   of Semester-I, Academic Session 2026-27" for a Political Science (Honours) student
   with MDC = Human Development, AEC = English, VAC = Yoga, SEC = Political Science.

   Only entries directly confirmed in the uploaded routine sheets are included below.
   The uploaded PDF contained full Mon/Tue/Wed/Thu/Fri/Sat sheets for the
   Economics-Geography-HumanDevelopment-PhysicalEducation cohort, but only the
   WEDNESDAY and FRIDAY sheets for the Arts-Honours cohort (Bengali/Education/English/
   History/Journalism/Philosophy/PoliticalScience/Sanskrit) that Political Science
   belongs to. Tuesday and Saturday sheets for that Arts-Honours cohort were NOT part
   of the upload, so Political Science's own DSC/SEC timing on those two days could not
   be verified and has been left out rather than guessed. */
window.ROUTINE = {
  Sunday: [],
  Monday: [
    { subject: 'English (AEC)', code: 'ENG-AEC', teacher: 'Dept. of English', room: 'DJB-5', start: '09:00', end: '10:00', type: 'theory' },
    { subject: 'Human Development (MDC)', code: 'HMD-MDC', teacher: 'Dept. of HMD', room: 'TBA (see separate MDC room sheet)', start: '10:00', end: '11:00', type: 'theory' }
  ],
  Tuesday: [
    /* Not confirmable: the Arts-Honours (incl. Political Science) Tuesday sheet
       was not included in the uploaded PDF — only the Economics/Geography/HMD/PED
       Tuesday sheet was, and it has no Political Science entries. */
  ],
  Wednesday: [
    { subject: 'English (AEC)', code: 'ENG-AEC', teacher: 'Dept. of English', room: 'DJB-5', start: '09:00', end: '10:00', type: 'theory' },
    { subject: 'Political Science (DSC-I)', code: 'PLS-DSC', teacher: 'Dept. of Pol. Sci', room: 'S53', start: '11:00', end: '12:00', type: 'theory' },
    { subject: 'Library / Self Study', code: 'LIB', teacher: 'Self', room: 'Library', start: '12:00', end: '13:00', type: 'tutorial' }
  ],
  Thursday: [
    { subject: 'Human Development (MDC)', code: 'HMD-MDC', teacher: 'Dept. of HMD', room: 'TBA (see separate MDC room sheet)', start: '10:00', end: '11:00', type: 'theory' }
  ],
  Friday: [
    { subject: 'Yoga (VAC)', code: 'YOG-VAC', teacher: 'Sports Dept.', room: 'Field', start: '09:00', end: '10:00', type: 'theory' },
    { subject: 'Political Science (DSC-I)', code: 'PLS-DSC', teacher: 'Dept. of Pol. Sci', room: 'S64', start: '10:00', end: '11:00', type: 'theory' }
  ],
  Saturday: [
    /* Not confirmable: the Arts-Honours (incl. Political Science) Saturday sheet
       was not included in the uploaded PDF — only the Economics/Geography/HMD/PED
       Saturday sheet was, and it has no Political Science entries. */
  ]
};

window.DAY_ORDER = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
