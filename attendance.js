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
      if (!bySubject[o.cls.code]) bySubject[o.cls.code] = { subject: o.cls.subject, attended: 0, absent: 0, cancelled: 0 };
      var s = bySubject[o.cls.code];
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
    computeProjection: computeProjection
  };
})();
