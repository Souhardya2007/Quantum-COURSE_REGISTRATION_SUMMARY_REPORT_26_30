/* ============ ATTENDANCE TRACKING ============
   Shared logic for marking attendance, auto-marking absences once a class's
   time has passed, and projecting how many classes you need to attend (or
   can safely skip) to hit your target percentage.

   Everything is stored per-person in this browser via localStorage, keyed
   by the routine's ACTIVE_USER_ID — i.e. attendance follows whichever
   routine is currently on screen (your own, or a companion's if you've
   switched to viewing theirs).

   Storage keys used:
     attendanceSettings_<userId>  -> { startDate, endDate, target }
     attendanceMarks_<userId>     -> { "<date>::<code>::<start>": "attended" | "absent" | "cancelled" }
============================================================ */
window.Attendance = (function () {
  var SETTINGS_PREFIX = 'attendanceSettings_';
  var MARKS_PREFIX = 'attendanceMarks_';

  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function toDateStr(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parseDate(s) {
    var parts = s.split('-').map(Number);
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }
  function todayStr() { return toDateStr(new Date()); }
  function addDays(d, n) { var r = new Date(d); r.setDate(r.getDate() + n); return r; }

  function getSettings(userId) {
    try {
      var raw = window.localStorage.getItem(SETTINGS_PREFIX + userId);
      var s = raw ? JSON.parse(raw) : {};
      return {
        startDate: s.startDate || todayStr(),
        endDate: s.endDate || '',
        target: typeof s.target === 'number' && !isNaN(s.target) ? s.target : 75
      };
    } catch (e) {
      return { startDate: todayStr(), endDate: '', target: 75 };
    }
  }

  function saveSettings(userId, settings) {
    window.localStorage.setItem(SETTINGS_PREFIX + userId, JSON.stringify({
      startDate: settings.startDate || todayStr(),
      endDate: settings.endDate || '',
      target: typeof settings.target === 'number' && !isNaN(settings.target) ? settings.target : 75
    }));
  }

  function getMarksMap(userId) {
    try {
      var raw = window.localStorage.getItem(MARKS_PREFIX + userId);
      return raw ? JSON.parse(raw) : {};
    } catch (e) { return {}; }
  }

  function saveMarksMap(userId, map) {
    window.localStorage.setItem(MARKS_PREFIX + userId, JSON.stringify(map));
  }

  function classKey(dateStr, cls) { return dateStr + '::' + cls.code + '::' + cls.start; }

  function getMark(userId, dateStr, cls) {
    var map = getMarksMap(userId);
    return map[classKey(dateStr, cls)] || null;
  }

  // status: 'attended' | 'absent' | 'cancelled' | null (null clears the mark)
  function setMark(userId, dateStr, cls, status) {
    var map = getMarksMap(userId);
    var key = classKey(dateStr, cls);
    if (status) map[key] = status; else delete map[key];
    saveMarksMap(userId, map);
  }

  // Every (date, class) occurrence between startDateStr..endDateStr inclusive,
  // built from the real weekly routine so it reflects your actual timetable.
  function occurrencesInRange(routine, dayOrder, startDateStr, endDateStr) {
    var out = [];
    if (!startDateStr || !endDateStr) return out;
    var cur = parseDate(startDateStr);
    var end = parseDate(endDateStr);
    if (end < cur) return out;
    var guard = 0;
    while (cur <= end && guard < 1200) {
      var dayName = dayOrder[cur.getDay()];
      var list = (routine[dayName] || []).slice().sort(function (a, b) { return a.start.localeCompare(b.start); });
      var dateStr = toDateStr(cur);
      list.forEach(function (c) { out.push({ date: dateStr, cls: c }); });
      cur = addDays(cur, 1);
      guard++;
    }
    return out;
  }

  // Marks any class whose scheduled end time has already passed as 'absent'
  // if nothing has been recorded for it yet. Safe to call on every page load.
  function sweepAutoAbsent(userId, routine, dayOrder) {
    var settings = getSettings(userId);
    var now = new Date();
    var todayS = todayStr();
    var sweepEnd = (settings.endDate && settings.endDate < todayS) ? settings.endDate : todayS;
    if (!settings.startDate || settings.startDate > sweepEnd) return;
    var occ = occurrencesInRange(routine, dayOrder, settings.startDate, sweepEnd);
    var map = getMarksMap(userId);
    var changed = false;
    occ.forEach(function (o) {
      var key = classKey(o.date, o.cls);
      if (map[key]) return;
      var passed;
      if (o.date < todayS) {
        passed = true;
      } else if (o.date === todayS) {
        var parts = o.cls.end.split(':').map(Number);
        var endMin = parts[0] * 60 + parts[1];
        var nowMin = now.getHours() * 60 + now.getMinutes();
        passed = nowMin >= endMin;
      } else {
        passed = false;
      }
      if (passed) { map[key] = 'absent'; changed = true; }
    });
    if (changed) saveMarksMap(userId, map);
  }

  // Overall + per-subject stats across the settings' date range (capped at today).
  function computeStats(userId, routine, dayOrder) {
    var settings = getSettings(userId);
    var todayS = todayStr();
    var statsEnd = (settings.endDate && settings.endDate < todayS) ? settings.endDate : todayS;
    var occ = (settings.startDate && settings.startDate <= statsEnd)
      ? occurrencesInRange(routine, dayOrder, settings.startDate, statsEnd)
      : [];
    var map = getMarksMap(userId);
    var attended = 0, absent = 0, cancelled = 0;
    var bySubject = {};
    occ.forEach(function (o) {
      var status = map[classKey(o.date, o.cls)];
      if (!status) return;
      // Grouped by subject NAME (not the per-day class code) so e.g. Monday's
      // "MATH O401 SD" and Tuesday's "MATH O402 SD" both roll up under one
      // "Mathematics" row instead of showing as two separate subjects just
      // because the room/code differs day to day. Lab vs theory still stay
      // separate rows since they have different subject names (e.g. "Physics"
      // vs "Physics Lab").
      if (!bySubject[o.cls.subject]) bySubject[o.cls.subject] = { subject: o.cls.subject, attended: 0, absent: 0, cancelled: 0 };
      var s = bySubject[o.cls.subject];
      if (status === 'attended') { attended++; s.attended++; }
      else if (status === 'absent') { absent++; s.absent++; }
      else if (status === 'cancelled') { cancelled++; s.cancelled++; }
    });
    var total = attended + absent;
    var percent = total > 0 ? (attended / total * 100) : null;
    Object.keys(bySubject).forEach(function (k) {
      var s = bySubject[k];
      var t = s.attended + s.absent;
      s.total = t;
      s.percent = t > 0 ? (s.attended / t * 100) : null;
    });
    return {
      attended: attended, absent: absent, cancelled: cancelled, total: total, percent: percent,
      bySubject: bySubject, rangeStart: settings.startDate, rangeEnd: statsEnd, target: settings.target
    };
  }

  // How many more classes you need to attend (starting now) to reach target%,
  // or how many you can safely miss and stay at/above target%. Also estimates
  // a real calendar date for the "need to attend" case, walking forward
  // through the actual routine and capped at settings.endDate if set.
  function computeProjection(userId, routine, dayOrder) {
    var settings = getSettings(userId);
    var stats = computeStats(userId, routine, dayOrder);
    var T = settings.target / 100;
    var result = { target: settings.target, currentPercent: stats.percent, mode: 'no-data', classes: 0, projectedDate: null, ranOutOfRange: false };

    if (stats.total === 0) return result;

    if (stats.percent >= settings.target) {
      var y = Math.floor(stats.attended / T - stats.total);
      if (!isFinite(y) || y < 0) y = 0;
      result.mode = 'safe';
      result.classes = y;
      return result;
    }

    if (T >= 1) {
      result.mode = 'impossible';
      return result;
    }

    var x = Math.ceil((T * stats.total - stats.attended) / (1 - T));
    if (!isFinite(x) || x < 0) x = 0;
    result.mode = 'behind';
    result.classes = x;

    if (x > 0) {
      var todayS = todayStr();
      var now = new Date();
      var cap = settings.endDate || null;
      var count = 0, found = null;
      var cur = parseDate(todayS);
      var guard = 0;
      while (guard < 1200) {
        var dateStr = toDateStr(cur);
        if (cap && dateStr > cap) break;
        var dayName = dayOrder[cur.getDay()];
        var list = (routine[dayName] || []).slice().sort(function (a, b) { return a.start.localeCompare(b.start); });
        for (var i = 0; i < list.length; i++) {
          var c = list[i];
          var isFuture = true;
          if (dateStr === todayS) {
            var parts = c.end.split(':').map(Number);
            var endMin = parts[0] * 60 + parts[1];
            var nowMin = now.getHours() * 60 + now.getMinutes();
            isFuture = nowMin < endMin;
          }
          if (isFuture && count < x) { count++; found = dateStr; }
        }
        if (count >= x) break;
        cur = addDays(cur, 1);
        guard++;
      }
      result.projectedDate = count >= x ? found : null;
      result.ranOutOfRange = count < x;
    }
    return result;
  }

  /* ============ ROOM OVERRIDES ============
     Lets a class's room be corrected/added from the UI without touching
     code. Stored per-person (keyed by whichever routine it belongs to) and
     applied by mutating the live routine object in place, so every view
     (widget + full routine) picks up the correction automatically with no
     extra plumbing — they all just read cls.room as usual.
  ============================================================ */
  var ROOM_OVERRIDE_PREFIX = 'roomOverrides_';

  function getRoomOverrides(userId) {
    try {
      var raw = window.localStorage.getItem(ROOM_OVERRIDE_PREFIX + userId);
      return raw ? JSON.parse(raw) : {};
    } catch (e) { return {}; }
  }
  function saveRoomOverrides(userId, map) {
    window.localStorage.setItem(ROOM_OVERRIDE_PREFIX + userId, JSON.stringify(map));
  }
  function roomOverrideKey(dayName, cls) { return dayName + '::' + cls.code + '::' + cls.start; }

  function applyRoomOverrides(routine, userId, dayOrder) {
    if (!routine || !dayOrder) return;
    var map = getRoomOverrides(userId);
    dayOrder.forEach(function (dayName) {
      (routine[dayName] || []).forEach(function (cls) {
        var key = roomOverrideKey(dayName, cls);
        if (Object.prototype.hasOwnProperty.call(map, key)) cls.room = map[key];
      });
    });
  }

  // newRoom '' or '—' clears the override back to the original sheet value
  // on next full data reload (the in-memory object is updated immediately either way).
  function setRoomOverride(userId, routine, dayOrder, dayName, cls, newRoom) {
    var map = getRoomOverrides(userId);
    var key = roomOverrideKey(dayName, cls);
    map[key] = newRoom;
    saveRoomOverrides(userId, map);
    cls.room = newRoom;
  }

  /* ============ HOLIDAYS ============
     Marking a day (or a whole date range, set up in advance) as a holiday
     force-sets every class occurrence in that range to 'cancelled' — so it
     doesn't count against attendance. Removing a holiday clears those
     'cancelled' marks back to unset within that range (does not touch marks
     with any other status, so it won't clobber something you separately and
     deliberately marked).
  ============================================================ */
  var HOLIDAYS_PREFIX = 'holidays_';

  function getHolidays(userId) {
    try {
      var raw = window.localStorage.getItem(HOLIDAYS_PREFIX + userId);
      var list = raw ? JSON.parse(raw) : [];
      return list.slice().sort(function (a, b) { return a.start.localeCompare(b.start); });
    } catch (e) { return []; }
  }
  function saveHolidays(userId, list) {
    window.localStorage.setItem(HOLIDAYS_PREFIX + userId, JSON.stringify(list));
  }

  function addHoliday(userId, routine, dayOrder, startDate, endDate, label) {
    var end = endDate || startDate;
    var list = getHolidays(userId);
    var id = 'h' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
    list.push({ id: id, start: startDate, end: end, label: label || '' });
    saveHolidays(userId, list);

    var occ = occurrencesInRange(routine, dayOrder, startDate, end);
    var map = getMarksMap(userId);
    occ.forEach(function (o) { map[classKey(o.date, o.cls)] = 'cancelled'; });
    saveMarksMap(userId, map);
    return id;
  }

  function removeHoliday(userId, routine, dayOrder, holidayId) {
    var list = getHolidays(userId);
    var h = list.find(function (x) { return x.id === holidayId; });
    if (!h) return;
    saveHolidays(userId, list.filter(function (x) { return x.id !== holidayId; }));

    var occ = occurrencesInRange(routine, dayOrder, h.start, h.end);
    var map = getMarksMap(userId);
    occ.forEach(function (o) {
      var key = classKey(o.date, o.cls);
      if (map[key] === 'cancelled') delete map[key];
    });
    saveMarksMap(userId, map);
  }

  function isHoliday(userId, dateStr) {
    return getHolidays(userId).some(function (h) { return dateStr >= h.start && dateStr <= h.end; });
  }

  // Apply saved room overrides to the live routine data as soon as this
  // module loads (routine-data.js has already set window.ROUTINE by then,
  // since attendance.js is always included right after it).
  if (window.ROUTINE && window.DAY_ORDER && window.ACTIVE_USER_ID) {
    applyRoomOverrides(window.ROUTINE, window.ACTIVE_USER_ID, window.DAY_ORDER);
  }

  return {
    todayStr: todayStr,
    toDateStr: toDateStr,
    parseDate: parseDate,
    addDays: addDays,
    getSettings: getSettings,
    saveSettings: saveSettings,
    getMark: getMark,
    setMark: setMark,
    occurrencesInRange: occurrencesInRange,
    sweepAutoAbsent: sweepAutoAbsent,
    computeStats: computeStats,
    computeProjection: computeProjection,
    setRoomOverride: setRoomOverride,
    getRoomOverrides: getRoomOverrides,
    addHoliday: addHoliday,
    removeHoliday: removeHoliday,
    getHolidays: getHolidays,
    isHoliday: isHoliday
  };
})();
