/* ============ SHARED ROUTINE DATA + LOGIN ============
   Single source of truth for the class routine, used by index.html's
   widget button, routine.html, and widget.html — so all three always
   show the exact same schedule.

   This file now supports TWO people sharing the same app install. On
   first load it asks for a User ID (a native browser prompt, which is
   synchronous — so window.ROUTINE is guaranteed to be ready before any
   other script on the page runs). The ID is then remembered in this
   browser via localStorage, so it is only asked once per device. Use
   window.switchRoutineUser() (wired to a button in the UI) to forget it
   and ask again.

   USERS registry — add more people here later if needed by copying one
   of the blocks below and giving it a new ID.
============================================================ */
window.ROUTINE_USERS = {

  /* ---------- QUANTUM0106 ----------
     Rebuilt from Acharya Prafulla Chandra College's official "Temporary
     Class Routine of Semester-I for Arts Subjects [Academic Session –
     2026-27]" (full Monday–Saturday sheets), read directly off the
     "PLS" (Political Science) row for a Political Science (Honours)
     student with MDC = Human Development, AEC = English, VAC = Yoga,
     and SEC = Political Science (per the student's own NEP course-
     registration summary).

     Reading notes from the official sheet:
     - "PLSDSC-I" = the student's own Honours major paper — always included.
     - "PLSSEC-I" = the student's own Skill Enhancement paper, which per
       their course registration is also housed under Political Science
       — included.
     - "PLSMDC-I" / "PLSMIN-I" entries on the PLS row belong to OTHER
       students who picked Political Science as their MDC elective or
       Minor — these are NOT this student's classes and are excluded.
       The student's own MDC (Human Development) instead runs at the
       same shared MDC period shown on the sheet, with its own room
       given on a separate MDC room sheet (marked "**" in the original
       — room still TBA).
     - AEC (English) and VAC (Yoga) sessions come from the sheet's
       rotated corner label, which marks which cohort's AEC/VAC period
       falls on which day: "AEC for Arts Honours [DJB-5]" on Mon/Wed/Fri
       (9–10, our English), and Friday's day-long "VAC [Field]" tag for
       Arts Honours (Yoga, 9–10).
     - Tuesday/Thursday's corner label marks AEC/VAC for the *ARTS
       GENERAL* cohort and *Environmental Science* VAC — neither applies
       to this student, so no AEC/VAC entries are added on those days.
     - Saturday's PLS row only shows LIB and PLSMIN-I (not this
       student's) — so Saturday is a free day.
  */
  QUANTUM0106: {
    displayName: 'Quantum',
    programLabel: 'Political Science (H) · Acharya Prafulla Chandra College',
    routine: {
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
    }
  },

  /* ---------- SOUHARDYA0106 ----------
     Transcribed from "SEC/BTECH/SEM-1/ROUTINE: A.Y. 2026-27/V1", Netaji
     Subhash Engineering College — the CSE Section C row only, read
     directly off the official Monday–Friday routine sheets and
     corrected against the physical sheet where the scan was unclear.

     Reading notes:
     - Only CSE Section C's row is included; other sections on the same
       sheet are not this student's classes.
     - RECESS periods and empty cells are not added as entries (kept
       consistent with how free periods are handled for the other user
       on this app — only real sessions appear).
     - Each entry's "code" field is the exact text as printed on the
       routine sheet (subject + room + faculty initials all run
       together on the original sheet with no separator, so it is kept
       verbatim rather than guessed apart into separate teacher/room
       values that could be wrong). "subject" is a plain-language label
       for the general course area only, using standard, unambiguous
       B.Tech 1st-year subject abbreviations (MATH, PH, EE, ENG,
       INDCONS = Indian Constitution, AUTO CAD, GRAPH LAB).
     - No Saturday sheet was provided for this routine, so Saturday is
       left blank; check with your section if you have a Saturday class.
  */
  SOUHARDYA0106: {
    displayName: 'Souhardya',
    programLabel: 'CSE Section C · Netaji Subhash Engineering College',
    routine: {
      Sunday: [],
      Monday: [
        { subject: 'Indian Constitution', code: 'INDCONS O401', teacher: '—', room: 'O401', start: '09:20', end: '10:10', type: 'theory' },
        { subject: 'Mathematics', code: 'MATH O401 SD', teacher: 'SD', room: 'O401', start: '10:10', end: '11:00', type: 'theory' },
        { subject: 'Electrical Engineering', code: 'EE O401 RD', teacher: 'RD', room: 'O401', start: '11:00', end: '11:50', type: 'theory' },
        { subject: 'Electrical Engineering', code: 'EE O401 RD', teacher: 'RD', room: 'O401', start: '11:50', end: '12:40', type: 'theory' },
        { subject: 'AutoCAD', code: 'AUTO CAD', teacher: '—', room: 'O404', start: '13:30', end: '14:20', type: 'project' },
        { subject: 'AutoCAD', code: 'AUTO CAD', teacher: '—', room: 'O404', start: '14:20', end: '15:10', type: 'project' }
      ],
      Tuesday: [
        { subject: 'Physics', code: 'PH O402 SRK', teacher: 'SRK', room: 'O402', start: '09:20', end: '10:10', type: 'theory' },
        { subject: 'English', code: 'ENG O402', teacher: '—', room: 'O402', start: '10:10', end: '11:00', type: 'theory' },
        { subject: 'Electrical Engineering Lab', code: 'EE LAB PSP SD SAB SUJB', teacher: 'PSP / SD / SAB / SUJB', room: '—', start: '11:00', end: '11:50', type: 'lab' },
        { subject: 'Electrical Engineering Lab', code: 'EE LAB PSP SD SAB SUJB', teacher: 'PSP / SD / SAB / SUJB', room: '—', start: '11:50', end: '12:40', type: 'lab' },
        { subject: 'Mathematics', code: 'MATH O402 SD', teacher: 'SD', room: 'O402', start: '13:30', end: '14:20', type: 'theory' },
        { subject: 'Mathematics', code: 'MATH O402 SD', teacher: 'SD', room: 'O402', start: '14:20', end: '15:10', type: 'theory' }
      ],
      Wednesday: [
        { subject: 'Physics Lab', code: 'PH LAB SK SRK', teacher: 'SK / SRK', room: '—', start: '09:20', end: '10:10', type: 'lab' },
        { subject: 'Physics Lab', code: 'PH LAB SK SRK', teacher: 'SK / SRK', room: '—', start: '10:10', end: '11:00', type: 'lab' },
        { subject: 'Physics', code: 'PH H502 SRK', teacher: 'SRK', room: 'H502', start: '11:00', end: '11:50', type: 'theory' },
        { subject: 'Physics', code: 'PH H502 SK', teacher: 'SK', room: 'H502', start: '11:50', end: '12:40', type: 'theory' },
        { subject: 'NCC / NSS / Yoga', code: 'NCC/NSS/YOGA', teacher: '—', room: '—', start: '13:30', end: '14:20', type: 'tutorial' },
        { subject: 'NCC / NSS / Yoga', code: 'NCC/NSS/YOGA', teacher: '—', room: '—', start: '14:20', end: '15:10', type: 'tutorial' },
        { subject: 'NCC / NSS / Yoga', code: 'NCC/NSS/YOGA', teacher: '—', room: '—', start: '15:10', end: '16:00', type: 'tutorial' }
      ],
      Thursday: [
        { subject: 'Physics', code: 'PH O304 SRK', teacher: 'SRK', room: 'O304', start: '09:20', end: '10:10', type: 'theory' },
        { subject: 'Physics', code: 'PH O304 SK', teacher: 'SK', room: 'O304', start: '10:10', end: '11:00', type: 'theory' },
        { subject: 'Electrical Engineering', code: 'EE O304 SHD', teacher: 'SHD', room: 'O304', start: '11:00', end: '11:50', type: 'theory' },
        { subject: 'Electrical Engineering', code: 'EE O304 SHD', teacher: 'SHD', room: 'O304', start: '11:50', end: '12:40', type: 'theory' },
        { subject: 'Mathematics', code: 'MATH O304 SD', teacher: 'SD', room: 'O304', start: '12:40', end: '13:30', type: 'theory' }
      ],
      Friday: [
        { subject: 'Indian Constitution', code: 'INDCONS O401', teacher: '—', room: 'O401', start: '09:20', end: '10:10', type: 'theory' },
        { subject: 'English', code: 'ENG O401', teacher: '—', room: 'O401', start: '10:10', end: '11:00', type: 'theory' },
        { subject: 'Graphics Lab', code: 'GRAPH LAB', teacher: '—', room: '—', start: '11:00', end: '11:50', type: 'lab' },
        { subject: 'Graphics Lab', code: 'GRAPH LAB', teacher: '—', room: '—', start: '11:50', end: '12:40', type: 'lab' },
        { subject: 'Mathematics', code: 'MATH O401 SD', teacher: 'SD', room: 'O401', start: '12:40', end: '13:30', type: 'theory' }
      ],
      Saturday: []
    }
  }

};

/* ============ LOGIN GATE ============
   window.prompt/alert are synchronous (they block the page), so by the
   time this script finishes, window.ROUTINE is guaranteed to be set
   correctly before routine.html / widget.html's own <script> runs.
============================================================ */
(function () {
  var OWN_KEY = 'routineUserId';
  var COMPANION_KEY = 'routineCompanionId';
  var VIEW_MODE_KEY = 'routineViewMode'; // 'own' | 'companion'
  var users = window.ROUTINE_USERS;

  function normalize(id) {
    return (id || '').trim().toUpperCase();
  }

  function knownIds() {
    return Object.keys(users).join(' or ');
  }

  function askOwnId() {
    var id = null;
    while (!id) {
      var entered = window.prompt(
        'Enter your User ID to load your class routine (' + knownIds() + '):'
      );
      if (entered === null) {
        // Can't leave the app without knowing whose routine to show.
        continue;
      }
      var candidate = normalize(entered);
      if (users[candidate]) {
        id = candidate;
      } else {
        window.alert('User ID "' + entered.trim() + '" not recognized. Please enter ' + knownIds() + '.');
      }
    }
    return id;
  }

  // Asks once, during first-time setup only. Blank / Cancel = skip, no companion.
  // Returns '' if skipped, or a valid companion ID different from ownId.
  function askCompanionId(ownId) {
    while (true) {
      var entered = window.prompt(
        'Optional: enter a companion\'s User ID to also be able to view their routine ' +
        '(' + knownIds() + '). Leave blank and press OK, or press Cancel, to skip.'
      );
      if (entered === null || entered.trim() === '') return '';
      var candidate = normalize(entered);
      if (candidate === ownId) {
        window.alert('That\'s your own User ID. Enter a different one, or leave blank to skip.');
        continue;
      }
      if (users[candidate]) return candidate;
      window.alert('User ID "' + entered.trim() + '" not recognized. Please enter ' + knownIds() + ', or leave blank to skip.');
    }
  }

  var storedOwn = normalize(window.localStorage.getItem(OWN_KEY));
  var isFirstSetup = !users[storedOwn];
  var ownId = isFirstSetup ? askOwnId() : storedOwn;
  if (isFirstSetup) {
    window.localStorage.setItem(OWN_KEY, ownId);
  }

  var companionId;
  if (isFirstSetup) {
    // Only ask about a companion the very first time this device is set up.
    companionId = askCompanionId(ownId);
    window.localStorage.setItem(COMPANION_KEY, companionId);
  } else {
    companionId = normalize(window.localStorage.getItem(COMPANION_KEY));
    if (companionId && !users[companionId]) companionId = ''; // stale/invalid, ignore
  }

  var ownUser = users[ownId];
  var companionUser = companionId ? users[companionId] : null;

  var viewMode = window.localStorage.getItem(VIEW_MODE_KEY) === 'companion' && companionUser
    ? 'companion'
    : 'own';

  var activeUser = viewMode === 'companion' ? companionUser : ownUser;

  // The routine currently on screen (own or companion's, depending on toggle).
  var activeUserId = viewMode === 'companion' ? companionId : ownId;

  window.ROUTINE = activeUser.routine;
  window.VIEWING_COMPANION = viewMode === 'companion';
  window.ACTIVE_USER_ID = activeUserId;
  window.ACTIVE_USER_NAME = activeUser.displayName;
  window.ACTIVE_USER_PROGRAM = activeUser.programLabel;

  // The person actually logged in on this device (always, regardless of toggle).
  window.CURRENT_USER_ID = ownId;
  window.CURRENT_USER_NAME = ownUser.displayName;
  window.CURRENT_USER_PROGRAM = ownUser.programLabel;

  // The companion, if one has been configured (null otherwise).
  window.COMPANION_USER_ID = companionId || null;
  window.COMPANION_USER_NAME = companionUser ? companionUser.displayName : null;
  window.COMPANION_USER_PROGRAM = companionUser ? companionUser.programLabel : null;

  // Call from a "switch user" button to forget everything (own ID + companion)
  // and go through setup again on next load.
  window.switchRoutineUser = function () {
    window.localStorage.removeItem(OWN_KEY);
    window.localStorage.removeItem(COMPANION_KEY);
    window.localStorage.removeItem(VIEW_MODE_KEY);
    window.location.reload();
  };

  // Call to add/change/remove the companion without resetting your own login.
  window.setCompanionUser = function () {
    var newCompanionId = askCompanionId(ownId);
    window.localStorage.setItem(COMPANION_KEY, newCompanionId);
    if (!newCompanionId) window.localStorage.setItem(VIEW_MODE_KEY, 'own');
    window.location.reload();
  };

  // Call from a "View companion's routine" / "View my routine" toggle button.
  window.toggleCompanionView = function () {
    if (!window.COMPANION_USER_ID) {
      window.setCompanionUser();
      return;
    }
    var next = viewMode === 'companion' ? 'own' : 'companion';
    window.localStorage.setItem(VIEW_MODE_KEY, next);
    window.location.reload();
  };
})();

window.DAY_ORDER = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
