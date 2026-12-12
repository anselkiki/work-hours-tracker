/* Work Hours Tracker - UI layer. All data stays in this browser (localStorage). */
(function () {
  'use strict';
  var C = window.Core;
  var KEY = 'wht.v1';
  var $ = function (id) { return document.getElementById(id); };

  /* ---------------- i18n ---------------- */
  var I18N = {
    en: {
      appName: 'Work Hours', subtitle: 'Hours & salary tracker', thisWeek: 'This week', currentWeek: 'Current week',
      addPeriods: 'Add work periods', addManual: '+ Add manually', startDate: "First line's date", datingMode: 'Dates',
      modeConsec: 'One line per day (consecutive)', modeSame: 'All on the same day', clear: 'Clear',
      bulkPh: '12:33pm to 9:09pm\n12:12pm to 8:12pm\n12:09pm to 8:09pm\n\nOptional date per line:\n2026-12-05 9am to 5pm   |   5/12 9:00 to 17:00',
      bulkHint: 'Paste or type one period per line. AM/PM, 24-hour and overnight shifts are understood. Press Ctrl+Enter to add.',
      addN: function (n) { return n ? 'Add ' + n + (n === 1 ? ' period' : ' periods') : 'Add'; },
      history: 'Weekly history', exportWeek: 'Export week (CSV)', exportAll: 'Export all',
      date: 'Date', start: 'Start', end: 'End', duration: 'Duration', earnings: 'Earnings', breakMin: 'Break (min)',
      rate: 'Hourly rate', save: 'Save', cancel: 'Cancel', delete: 'Delete', edit: 'Edit', add: 'Add',
      settings: 'Settings', currency: 'Currency', weekStart: 'Week starts on', breakDefault: 'Default break (min)',
      language: 'Language', theme: 'Theme', themeAuto: 'Auto', themeLight: 'Light', themeDark: 'Dark', timeFmt: 'Time format',
      daysOff: 'Days off (skipped when auto-dating pasted lines)',
      applyAll: 'Also apply the new rate / break to all existing records',
      backup: 'Backup', bkExport: 'Download backup', bkImport: 'Restore backup', bkWipe: 'Delete all data',
      bkHint: 'Your data lives only in this app on this computer. Download a backup now and then.',
      footer: 'Works offline · Your data never leaves this device',
      hoursWeek: 'Hours this week', earningsWeek: 'Earnings this week', workDays: 'Working days', hourlyWage: 'Hourly wage',
      avgDaily: 'avg / day', perHour: '/h', days: 'days',
      month: 'Month', monthHours: 'Hours', monthEarnings: 'Earnings', monthDays: 'Working days', monthAvg: 'Average / day',
      dailyHours: 'Daily hours', total: 'Total', dayTotal: 'Day total', noRecords: 'No records', addForDay: 'Add for this day',
      lineBad: "Couldn't read a time range", lineZero: 'Start and end are the same', lineDate: 'Invalid date',
      dupSkip: 'duplicate - skipped', overnight: 'overnight', willAdd: 'new',
      added: function (n, s) { return 'Added ' + n + (n === 1 ? ' period' : ' periods') + (s ? ' (' + s + ' duplicate skipped)' : ''); },
      onlyDups: 'Nothing added: all periods already exist', saved: 'Saved', deleted: 'Record deleted', undo: 'Undo', restored: 'Restored',
      errSame: 'Start and end cannot be the same.', errDup: 'This exact period already exists on that date.',
      errRate: 'Enter a valid hourly rate.', errDate: 'Choose a date.', errTime: 'Choose start and end times.',
      newRec: 'New work period', editRec: 'Edit work period',
      confirmWipe: 'Delete ALL records and settings? This cannot be undone.', wiped: 'All data deleted',
      confirmImport: 'Restore backup? Records that do not already exist will be added.',
      imported: function (n) { return 'Restored ' + n + ' records'; }, badFile: 'That file is not a valid backup',
      install: 'Install app', gross: 'incl. break', csvHead: ['Date', 'Day', 'Start', 'End', 'Break (min)', 'Hours', 'Duration', 'Rate', 'Earnings'],
      totalRow: 'TOTAL', prevWeek: 'Previous week', nextWeek: 'Next week', storageWarn: 'Could not save data - storage may be full or blocked.'
    },
    ar: {
      appName: 'ساعات العمل', subtitle: 'متتبع الساعات والراتب', thisWeek: 'هذا الأسبوع', currentWeek: 'الأسبوع الحالي',
      addPeriods: 'إضافة فترات العمل', addManual: '+ إضافة يدوية', startDate: 'تاريخ أول سطر', datingMode: 'التواريخ',
      modeConsec: 'سطر لكل يوم (أيام متتالية)', modeSame: 'الكل في نفس اليوم', clear: 'مسح',
      bulkPh: '12:33pm to 9:09pm\n12:12pm to 8:12pm\n12:09pm to 8:09pm\n\nيمكن كتابة تاريخ لكل سطر:\n2026-12-05 9am to 5pm   |   5/12 9:00 to 17:00',
      bulkHint: 'الصق أو اكتب فترة في كل سطر. يدعم صيغة AM/PM و24 ساعة والورديات التي تعبر منتصف الليل. اضغط Ctrl+Enter للإضافة.',
      addN: function (n) { return n ? 'إضافة ' + n + (n === 1 ? ' فترة' : ' فترات') : 'إضافة'; },
      history: 'السجل الأسبوعي', exportWeek: 'تصدير الأسبوع (CSV)', exportAll: 'تصدير الكل',
      date: 'التاريخ', start: 'البداية', end: 'النهاية', duration: 'المدة', earnings: 'الأجر', breakMin: 'الاستراحة (دقيقة)',
      rate: 'سعر الساعة', save: 'حفظ', cancel: 'إلغاء', delete: 'حذف', edit: 'تعديل', add: 'إضافة',
      settings: 'الإعدادات', currency: 'العملة', weekStart: 'بداية الأسبوع', breakDefault: 'الاستراحة الافتراضية (دقيقة)',
      language: 'اللغة', theme: 'المظهر', themeAuto: 'تلقائي', themeLight: 'فاتح', themeDark: 'داكن', timeFmt: 'صيغة الوقت',
      daysOff: 'أيام الإجازة (تُتخطى عند توزيع التواريخ تلقائيًا)',
      applyAll: 'طبّق السعر / الاستراحة الجديدة على كل السجلات الحالية أيضًا',
      backup: 'النسخ الاحتياطي', bkExport: 'تنزيل نسخة احتياطية', bkImport: 'استعادة نسخة', bkWipe: 'حذف كل البيانات',
      bkHint: 'بياناتك محفوظة داخل هذا التطبيق على هذا الجهاز فقط. حمّل نسخة احتياطية من وقت لآخر.',
      footer: 'يعمل بدون إنترنت · بياناتك لا تغادر جهازك',
      hoursWeek: 'ساعات هذا الأسبوع', earningsWeek: 'أجر هذا الأسبوع', workDays: 'أيام العمل', hourlyWage: 'أجر الساعة',
      avgDaily: 'متوسط / يوم', perHour: '/ساعة', days: 'أيام',
      month: 'الشهر', monthHours: 'الساعات', monthEarnings: 'الأجر', monthDays: 'أيام العمل', monthAvg: 'المتوسط / يوم',
      dailyHours: 'الساعات اليومية', total: 'الإجمالي', dayTotal: 'إجمالي اليوم', noRecords: 'لا توجد سجلات', addForDay: 'إضافة لهذا اليوم',
      lineBad: 'تعذّرت قراءة الفترة الزمنية', lineZero: 'البداية والنهاية متطابقتان', lineDate: 'تاريخ غير صالح',
      dupSkip: 'مكرر - تم تخطيه', overnight: 'ليلية', willAdd: 'جديد',
      added: function (n, s) { return 'تمت إضافة ' + n + (n === 1 ? ' فترة' : ' فترات') + (s ? ' (تخطي ' + s + ' مكرر)' : ''); },
      onlyDups: 'لم تتم الإضافة: كل الفترات موجودة بالفعل', saved: 'تم الحفظ', deleted: 'تم حذف السجل', undo: 'تراجع', restored: 'تمت الاستعادة',
      errSame: 'لا يمكن أن تتطابق البداية والنهاية.', errDup: 'هذه الفترة موجودة بالفعل في نفس التاريخ.',
      errRate: 'أدخل سعر ساعة صحيحًا.', errDate: 'اختر تاريخًا.', errTime: 'اختر وقت البداية والنهاية.',
      newRec: 'فترة عمل جديدة', editRec: 'تعديل فترة العمل',
      confirmWipe: 'حذف كل السجلات والإعدادات؟ لا يمكن التراجع.', wiped: 'تم حذف كل البيانات',
      confirmImport: 'استعادة النسخة؟ ستُضاف السجلات غير الموجودة فقط.',
      imported: function (n) { return 'تمت استعادة ' + n + ' سجل'; }, badFile: 'الملف ليس نسخة احتياطية صالحة',
      install: 'تثبيت التطبيق', gross: 'شامل الاستراحة', csvHead: ['التاريخ', 'اليوم', 'البداية', 'النهاية', 'الاستراحة (دقيقة)', 'الساعات', 'المدة', 'السعر', 'الأجر'],
      totalRow: 'الإجمالي', prevWeek: 'الأسبوع السابق', nextWeek: 'الأسبوع التالي', storageWarn: 'تعذّر حفظ البيانات - قد تكون المساحة ممتلئة أو محجوبة.'
    }
  };

  /* ---------------- icons ---------------- */
  var ICON = {
    left: '<svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>',
    right: '<svg viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>',
    edit: '<svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/></svg>',
    trash: '<svg viewBox="0 0 24 24"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    gear: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/></svg>',
    sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/></svg>'
  };

  /* ---------------- state ---------------- */
  var DEFAULTS = { rate: 30, currency: 'EGP', weekStart: 6, breakMin: 0, lang: 'en', theme: 'auto', use24: false, daysOff: [] };
  var state = load();
  var ui = {
    weekAnchor: C.todayYmd(),         // any date inside the viewed week
    month: C.monthKey(C.todayYmd()),  // month shown in the month panel
    editId: null, baseTouched: false, lastDeleted: null
  };

  function load() {
    var data = { records: [], settings: {} };
    try {
      var raw = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (raw && Array.isArray(raw.records)) data.records = raw.records.filter(validRec);
      if (raw && raw.settings) data.settings = raw.settings;
    } catch (e) {}
    data.settings = Object.assign({}, DEFAULTS, data.settings);
    return data;
  }
  function validRec(r) {
    return r && C.parseYmd(r.date) && Number.isFinite(r.start) && Number.isFinite(r.end) && Number.isFinite(r.rate) && r.start !== r.end;
  }
  var warned = false;
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); }
    catch (e) { if (!warned) { warned = true; toast(t('storageWarn')); } }
  }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  var S = function () { return state.settings; };
  function t(k) { return I18N[S().lang][k]; }
  function isAr() { return S().lang === 'ar'; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function cur() { return isAr() && S().currency.toUpperCase() === 'EGP' ? 'ج.م' : S().currency; }
  function money(v) { return C.fmtMoney(v); }
  function dur(m) { return C.fmtDuration(m, S().lang); }
  function tm(m) { return C.fmtTime(m, S().use24, S().lang); }

  /* date formatting */
  function loc() { return isAr() ? 'ar-EG-u-nu-latn' : 'en-US'; }
  function utcDate(ymd) { var p = C.parseYmd(ymd); return new Date(Date.UTC(p.y, p.m - 1, p.d)); }
  function fmtDay(ymd, opts) { opts.timeZone = 'UTC'; return new Intl.DateTimeFormat(loc(), opts).format(utcDate(ymd)); }

  /* ---------------- derived ---------------- */
  function viewDays() { return C.weekDays(ui.weekAnchor, S().weekStart); }
  function viewRecords() { var d = viewDays(); return C.inRange(state.records, d[0], d[6]); }

  /* ---------------- render ---------------- */
  function render() {
    applyChrome();
    renderCards();
    renderMonth();
    renderChart();
    renderTable();
    renderPreview();
  }

  function applyChrome() {
    var s = S(), root = document.documentElement;
    root.lang = s.lang; root.dir = isAr() ? 'rtl' : 'ltr';
    var dark = s.theme === 'dark' || (s.theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
    root.dataset.theme = dark ? 'dark' : 'light';
    var meta = document.querySelector('meta[name=theme-color]'); if (meta) meta.content = dark ? '#0b0f19' : '#f4f5f9';
    document.title = t('appName');
    document.querySelectorAll('[data-i18n]').forEach(function (el) { var v = t(el.dataset.i18n); if (typeof v === 'string') el.textContent = v; });
    var ph = t('bulkPh'); $('bulk').placeholder = ph;
    $('subtitle').textContent = t('subtitle');
    $('langBtn').textContent = isAr() ? 'EN' : 'ع';
    $('themeBtn').innerHTML = dark ? ICON.sun : ICON.moon;
    $('settingsBtn').innerHTML = ICON.gear;
    $('prevWeek').innerHTML = ICON.left; $('nextWeek').innerHTML = ICON.right;
    $('prevWeek').setAttribute('aria-label', t('prevWeek')); $('nextWeek').setAttribute('aria-label', t('nextWeek'));
    $('settingsBtn').setAttribute('aria-label', t('settings')); $('installBtn').textContent = t('install');
    var d = viewDays();
    $('weekRange').textContent = fmtDay(d[0], { day: 'numeric', month: 'short' }) + ' – ' + fmtDay(d[6], { day: 'numeric', month: 'short', year: 'numeric' });
    var cur0 = C.weekStartOf(C.todayYmd(), s.weekStart) === d[0];
    $('weekChip').textContent = cur0 ? t('currentWeek') : '';
    $('todayBtn').hidden = cur0;
    if (!ui.baseTouched) $('baseDate').value = suggestBase();
  }

  /** First empty day in the viewed week, otherwise the week's first day. */
  function suggestBase() {
    var d = viewDays(), have = {};
    viewRecords().forEach(function (r) { have[r.date] = 1; });
    for (var i = 0; i < 7; i++) if (!have[d[i]]) return d[i];
    return d[0];
  }

  function renderCards() {
    var sum = C.summarize(viewRecords());
    var c = cur();
    $('cards').innerHTML =
      card(t('hoursWeek'), dur(sum.minutes), '', C.fmtHoursDecimal(sum.minutes) + ' h') +
      card(t('earningsWeek'), money(sum.earnings), c, '') +
      card(t('workDays'), String(sum.days), '', sum.days ? t('avgDaily') + ': ' + dur(sum.avgMinutes) : t('noRecords')) +
      card(t('hourlyWage'), money(S().rate), c + t('perHour'), '');
  }
  function card(label, big, unit, sub) {
    return '<div class="card"><div class="lbl">' + esc(label) + '</div><div class="big">' + esc(big) +
      (unit ? '<small>' + esc(unit) + '</small>' : '') + '</div><div class="sub">' + esc(sub || ' ') + '</div></div>';
  }

  function renderMonth() {
    var sum = C.summarize(C.inMonth(state.records, ui.month));
    var label = fmtDay(ui.month + '-01', { month: 'long', year: 'numeric' });
    $('monthPanel').innerHTML =
      '<div class="panel-head"><h2>' + esc(t('month')) + '</h2><div class="monthnav">' +
      '<button class="icon-btn" data-m="-1" aria-label="' + esc(t('prevWeek')) + '">' + ICON.left + '</button><strong>' + esc(label) + '</strong>' +
      '<button class="icon-btn" data-m="1" aria-label="' + esc(t('nextWeek')) + '">' + ICON.right + '</button></div></div>' +
      '<div class="stats3">' +
      stat(t('monthHours'), dur(sum.minutes), C.fmtHoursDecimal(sum.minutes) + ' h') +
      stat(t('monthEarnings'), money(sum.earnings), cur()) +
      stat(t('monthDays'), String(sum.days), '') +
      '</div><p class="hint muted">' + esc(t('monthAvg')) + ': ' + esc(dur(sum.avgMinutes)) + '</p>';
  }
  function stat(l, v, u) { return '<div class="stat"><div class="lbl">' + esc(l) + '</div><div class="val">' + esc(v) + (u ? '<small>' + esc(u) + '</small>' : '') + '</div></div>'; }

  function renderChart() {
    var days = viewDays(), by = C.groupByDate(viewRecords()), today = C.todayYmd();
    var mins = days.map(function (d) { return C.summarize(by[d] || []).minutes; });
    var max = Math.max.apply(null, mins.concat([60]));
    $('chartPanel').innerHTML = '<div class="panel-head"><h2>' + esc(t('dailyHours')) + '</h2></div><div class="bars">' +
      days.map(function (d, i) {
        var h = mins[i] ? Math.max(4, Math.round(mins[i] / max * 100)) : 0;
        return '<div class="bar' + (mins[i] ? '' : ' empty') + (d === today ? ' today' : '') + '" title="' + esc(dur(mins[i])) + '">' +
          '<span class="v">' + (mins[i] ? C.fmtHoursDecimal(mins[i]) : '') + '</span>' +
          '<div class="col" style="height:' + (h || 3) + '%"></div>' +
          '<span class="d">' + esc(fmtDay(d, { weekday: 'short' })) + '</span></div>';
      }).join('') + '</div>';
  }

  function renderTable() {
    var days = viewDays(), by = C.groupByDate(viewRecords()), today = C.todayYmd();
    var html = '<div class="tr head"><div>' + esc(t('date')) + '</div><div>' + esc(t('start')) + '</div><div>' + esc(t('end')) +
      '</div><div>' + esc(t('duration')) + '</div><div>' + esc(t('earnings')) + '</div><div></div></div>';
    days.forEach(function (d) {
      var list = by[d] || [];
      var dayCell = '<div class="day"><strong>' + esc(fmtDay(d, { weekday: 'long' })) + '</strong><span>' + esc(fmtDay(d, { day: 'numeric', month: 'short' })) + '</span></div>';
      var cls = d === today ? ' today' : '';
      if (!list.length) {
        html += '<div class="tr empty' + cls + '">' + dayCell + '<div class="acts"><button class="icon-btn" data-add="' + d + '" title="' + esc(t('addForDay')) + '" aria-label="' + esc(t('addForDay')) + '">' + ICON.plus + '</button></div></div>';
        return;
      }
      list.forEach(function (r, i) {
        var mn = C.recMinutes(r);
        html += '<div class="tr rec' + cls + '">' +
          (i === 0 ? dayCell : '<div class="day"><span>&nbsp;</span></div>') +
          '<div><span class="mobile-lbl">' + esc(t('start')) + '</span>' + esc(tm(r.start)) + '</div>' +
          '<div><span class="mobile-lbl">' + esc(t('end')) + '</span>' + esc(tm(r.end)) + (r.end < r.start ? '<span class="xmid">+1</span>' : '') + '</div>' +
          '<div><span class="mobile-lbl">' + esc(t('duration')) + '</span>' + esc(dur(mn)) + (r.breakMin ? '<span class="xmid" title="' + esc(t('gross')) + '">−' + r.breakMin + 'm</span>' : '') + '</div>' +
          '<div class="money"><span class="mobile-lbl">' + esc(t('earnings')) + '</span>' + esc(money(C.recEarnings(r))) + ' ' + esc(cur()) + '</div>' +
          '<div class="acts"><button class="icon-btn" data-edit="' + r.id + '" title="' + esc(t('edit')) + '" aria-label="' + esc(t('edit')) + '">' + ICON.edit + '</button>' +
          '<button class="icon-btn del" data-del="' + r.id + '" title="' + esc(t('delete')) + '" aria-label="' + esc(t('delete')) + '">' + ICON.trash + '</button></div></div>';
      });
      if (list.length > 1) {
        var ds = C.summarize(list);
        html += '<div class="tr sub"><div>' + esc(t('dayTotal')) + '</div><div></div><div></div><div>' + esc(dur(ds.minutes)) + '</div><div class="money">' + esc(money(ds.earnings)) + ' ' + esc(cur()) + '</div><div></div></div>';
      }
    });
    var ws = C.summarize(viewRecords());
    html += '<div class="tr total"><div>' + esc(t('total')) + '</div><div></div><div></div><div>' + esc(dur(ws.minutes)) + '</div><div class="money">' + esc(money(ws.earnings)) + ' ' + esc(cur()) + '</div><div></div></div>';
    $('table').innerHTML = html;
  }

  /* ---------------- bulk entry ---------------- */
  function bulkOpts() {
    return {
      baseDate: $('baseDate').value || C.todayYmd(), mode: $('modeSel').value, daysOff: S().daysOff,
      rate: S().rate, breakMin: S().breakMin, existing: state.records
    };
  }
  function renderPreview() {
    var text = $('bulk').value, ul = $('preview');
    if (!text.trim()) { ul.innerHTML = ''; setAddBtn(0); return; }
    var items = C.parseBulk(text, bulkOpts());
    var n = 0;
    ul.innerHTML = items.map(function (it) {
      if (!it.ok) {
        var msg = it.error === 'zero' ? t('lineZero') : it.error === 'badDate' ? t('lineDate') : t('lineBad');
        return '<li><span class="tag err">!</span><span class="src">' + esc(it.text) + '</span><span class="res bad">' + esc(msg) + '</span></li>';
      }
      var r = it.rec, d = fmtDay(r.date, { weekday: 'short', day: 'numeric', month: 'short' });
      if (it.dup) return '<li><span class="tag warn">=</span><span class="src">' + esc(it.text) + '</span><span class="muted">' + esc(d) + '</span><span class="res dup">' + esc(t('dupSkip')) + '</span></li>';
      n++;
      return '<li><span class="tag">' + esc(t('willAdd')) + '</span><span class="src">' + esc(it.text) + '</span><span class="muted">' + esc(d) + '</span>' +
        (it.crossesMidnight ? '<span class="tag">' + esc(t('overnight')) + '</span>' : '') +
        '<span class="res">' + esc(dur(it.minutes)) + ' · ' + esc(money(C.earnings(it.minutes, r.rate))) + ' ' + esc(cur()) + '</span></li>';
    }).join('');
    setAddBtn(n);
  }
  function setAddBtn(n) { var b = $('addBulk'); b.textContent = t('addN')(n); b.disabled = !n; }

  function addBulk() {
    var items = C.parseBulk($('bulk').value, bulkOpts());
    var good = items.filter(function (i) { return i.ok && !i.dup; }), skipped = items.filter(function (i) { return i.ok && i.dup; }).length;
    if (!good.length) { if (skipped) toast(t('onlyDups')); return; }
    good.forEach(function (i) { i.rec.id = uid(); state.records.push(i.rec); });
    save();
    var sorted = C.sortRecords(good.map(function (i) { return i.rec; }));
    ui.weekAnchor = sorted[0].date; ui.month = C.monthKey(sorted[0].date);
    $('bulk').value = ''; ui.baseTouched = false;
    render();
    toast(t('added')(good.length, skipped));
  }

  /* ---------------- add / edit dialog ---------------- */
  function openEdit(id, presetDate) {
    ui.editId = id || null;
    var r = id ? state.records.filter(function (x) { return x.id === id; })[0] : null;
    $('editTitle').textContent = r ? t('editRec') : t('newRec');
    $('fDate').value = r ? r.date : (presetDate || suggestBase());
    $('fStart').value = r ? C.minToHHMM(r.start) : '';
    $('fEnd').value = r ? C.minToHHMM(r.end) : '';
    $('fBreak').value = r ? r.breakMin || 0 : S().breakMin;
    $('fRate').value = r ? r.rate : S().rate;
    $('fDelete').hidden = !r; $('fErr').textContent = '';
    updateCalc();
    $('editDlg').showModal();
    if (!r) $('fStart').focus();
  }
  function readForm() {
    return { date: $('fDate').value, start: C.hhmmToMin($('fStart').value), end: C.hhmmToMin($('fEnd').value),
      breakMin: Math.max(0, Math.round(+$('fBreak').value || 0)), rate: parseFloat($('fRate').value) };
  }
  function updateCalc() {
    var f = readForm(), el = $('fCalc');
    if (f.start === null || f.end === null || f.start === f.end || !(f.rate >= 0)) { el.textContent = ' '; return; }
    var mn = C.netMinutes(f.start, f.end, f.breakMin);
    el.textContent = dur(mn) + '  ·  ' + money(C.earnings(mn, f.rate)) + ' ' + cur() + (f.end < f.start ? '  ·  ' + t('overnight') : '');
  }
  function saveEdit(ev) {
    ev.preventDefault();
    var f = readForm(), err = $('fErr');
    if (!C.parseYmd(f.date)) return void (err.textContent = t('errDate'));
    if (f.start === null || f.end === null) return void (err.textContent = t('errTime'));
    if (f.start === f.end) return void (err.textContent = t('errSame'));
    if (!(f.rate >= 0)) return void (err.textContent = t('errRate'));
    var key = C.dupKey(f);
    var clash = state.records.some(function (r) { return r.id !== ui.editId && C.dupKey(r) === key; });
    if (clash) return void (err.textContent = t('errDup'));
    if (ui.editId) {
      var r = state.records.filter(function (x) { return x.id === ui.editId; })[0];
      if (r) Object.assign(r, f);
    } else { f.id = uid(); state.records.push(f); }
    save();
    ui.weekAnchor = f.date; ui.month = C.monthKey(f.date); ui.baseTouched = false;
    $('editDlg').close(); render(); toast(t('saved'));
  }
  function deleteRecord(id) {
    var i = state.records.findIndex(function (x) { return x.id === id; });
    if (i < 0) return;
    var rec = state.records.splice(i, 1)[0];
    save(); render();
    toast(t('deleted'), t('undo'), function () { state.records.push(rec); save(); render(); toast(t('restored')); });
  }

  /* ---------------- toast ---------------- */
  var toastTimer, toastCb;
  function toast(msg, actLabel, cb) {
    $('toastMsg').textContent = msg;
    var a = $('toastAct'); a.hidden = !actLabel; a.textContent = actLabel || ''; toastCb = cb || null;
    $('toast').hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { $('toast').hidden = true; }, actLabel ? 7000 : 3200);
  }
  $('toastAct').addEventListener('click', function () { $('toast').hidden = true; if (toastCb) toastCb(); toastCb = null; });

  /* ---------------- settings ---------------- */
  function openSettings() {
    var s = S();
    $('sRate').value = s.rate; $('sCur').value = s.currency; $('sBreak').value = s.breakMin;
    $('sLang').value = s.lang; $('sTheme').value = s.theme; $('sFmt').value = s.use24 ? '24' : '12';
    $('sApply').checked = false;
    var names = []; for (var i = 0; i < 7; i++) names.push(fmtDay('2026-12-06', { weekday: 'long' }) && fmtDay(C.addDays('2026-12-06', i), { weekday: 'long' })); // index = weekday (0=Sun)
    $('sWeek').innerHTML = names.map(function (n, i) { return '<option value="' + i + '">' + esc(n) + '</option>'; }).join('');
    $('sWeek').value = s.weekStart;
    $('sDaysOff').innerHTML = names.map(function (n, i) {
      return '<label><input type="checkbox" value="' + i + '"' + (s.daysOff.indexOf(i) >= 0 ? ' checked' : '') + '>' + esc(n) + '</label>';
    }).join('');
    $('setDlg').showModal();
  }
  function saveSettings(ev) {
    ev.preventDefault();
    var rate = parseFloat($('sRate').value);
    if (!(rate >= 0)) return;
    var s = S(), brk = Math.max(0, Math.round(+$('sBreak').value || 0));
    if ($('sApply').checked) state.records.forEach(function (r) { r.rate = rate; r.breakMin = brk; });
    s.rate = rate; s.breakMin = brk; s.currency = $('sCur').value.trim() || 'EGP';
    s.weekStart = +$('sWeek').value; s.lang = $('sLang').value; s.theme = $('sTheme').value; s.use24 = $('sFmt').value === '24';
    s.daysOff = Array.prototype.map.call($('sDaysOff').querySelectorAll('input:checked'), function (i) { return +i.value; });
    save(); $('setDlg').close(); ui.baseTouched = false; render(); toast(t('saved'));
  }

  /* ---------------- export / backup ---------------- */
  function download(name, text, type) {
    var blob = new Blob([text], { type: type }), a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function csvFor(list) {
    var rows = [t('csvHead')];
    C.sortRecords(list).forEach(function (r) {
      var mn = C.recMinutes(r);
      rows.push([r.date, fmtDay(r.date, { weekday: 'long' }), tm(r.start), tm(r.end), r.breakMin || 0,
        (mn / 60).toFixed(4), dur(mn), r.rate, C.roundMoney(C.earnings(mn, r.rate)).toFixed(2)]);
    });
    var s = C.summarize(list);
    rows.push([t('totalRow'), '', '', '', '', (s.minutes / 60).toFixed(4), dur(s.minutes), '', C.roundMoney(s.earnings).toFixed(2)]);
    return '﻿' + C.toCsv(rows); // BOM so Excel reads Arabic correctly
  }
  function exportWeek() { var d = viewDays(); download('work-hours_' + d[0] + '_to_' + d[6] + '.csv', csvFor(viewRecords()), 'text/csv;charset=utf-8'); }
  function exportAll() { download('work-hours_all.csv', csvFor(state.records), 'text/csv;charset=utf-8'); }
  function exportBackup() {
    download('work-hours-backup_' + C.todayYmd() + '.json', JSON.stringify({ app: 'work-hours-tracker', version: 1, records: state.records, settings: state.settings }, null, 2), 'application/json');
  }
  function importBackup(file) {
    var fr = new FileReader();
    fr.onload = function () {
      try {
        var d = JSON.parse(fr.result);
        if (!d || !Array.isArray(d.records)) throw 0;
        if (!confirm(t('confirmImport'))) return;
        var have = {}; state.records.forEach(function (r) { have[C.dupKey(r)] = 1; });
        var n = 0;
        d.records.filter(validRec).forEach(function (r) {
          if (have[C.dupKey(r)]) return;
          have[C.dupKey(r)] = 1; state.records.push({ id: uid(), date: r.date, start: r.start, end: r.end, breakMin: r.breakMin || 0, rate: r.rate }); n++;
        });
        save(); render(); toast(t('imported')(n));
      } catch (e) { toast(t('badFile')); }
    };
    fr.readAsText(file);
  }

  /* ---------------- events ---------------- */
  $('prevWeek').onclick = function () { ui.weekAnchor = C.addDays(viewDays()[0], -7); ui.baseTouched = false; render(); };
  $('nextWeek').onclick = function () { ui.weekAnchor = C.addDays(viewDays()[0], 7); ui.baseTouched = false; render(); };
  $('todayBtn').onclick = function () { ui.weekAnchor = C.todayYmd(); ui.month = C.monthKey(ui.weekAnchor); ui.baseTouched = false; render(); };
  $('monthPanel').addEventListener('click', function (e) {
    var b = e.target.closest('[data-m]'); if (b) { ui.month = C.addMonths(ui.month, +b.dataset.m); renderMonth(); }
  });
  $('table').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.edit) openEdit(b.dataset.edit);
    else if (b.dataset.del) deleteRecord(b.dataset.del);
    else if (b.dataset.add) openEdit(null, b.dataset.add);
  });
  $('bulk').addEventListener('input', renderPreview);
  $('bulk').addEventListener('keydown', function (e) { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); addBulk(); } });
  $('baseDate').addEventListener('input', function () { ui.baseTouched = true; renderPreview(); });
  $('modeSel').addEventListener('change', renderPreview);
  $('addBulk').onclick = addBulk;
  $('clearBulk').onclick = function () { $('bulk').value = ''; ui.baseTouched = false; render(); $('bulk').focus(); };
  $('manualBtn').onclick = function () { openEdit(null); };
  $('editForm').addEventListener('submit', saveEdit);
  ['fDate', 'fStart', 'fEnd', 'fBreak', 'fRate'].forEach(function (id) { $(id).addEventListener('input', updateCalc); });
  $('fCancel').onclick = function () { $('editDlg').close(); };
  $('fDelete').onclick = function () { var id = ui.editId; $('editDlg').close(); deleteRecord(id); };
  $('settingsBtn').onclick = openSettings;
  $('sCancel').onclick = function () { $('setDlg').close(); };
  $('setForm').addEventListener('submit', saveSettings);
  $('langBtn').onclick = function () { S().lang = isAr() ? 'en' : 'ar'; save(); render(); };
  $('themeBtn').onclick = function () {
    var dark = document.documentElement.dataset.theme === 'dark';
    S().theme = dark ? 'light' : 'dark'; save(); render();
  };
  $('exportWeek').onclick = exportWeek; $('exportAll').onclick = exportAll;
  $('bkExport').onclick = exportBackup;
  $('bkImport').onclick = function () { $('bkFile').click(); };
  $('bkFile').onchange = function (e) { if (e.target.files[0]) importBackup(e.target.files[0]); e.target.value = ''; };
  $('bkWipe').onclick = function () {
    if (!confirm(t('confirmWipe'))) return;
    state = { records: [], settings: Object.assign({}, DEFAULTS, { lang: S().lang, theme: S().theme }) };
    save(); $('setDlg').close(); ui.baseTouched = false; render(); toast(t('wiped'));
  };
  [$('editDlg'), $('setDlg')].forEach(function (d) {
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); }); // click on backdrop
  });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () { if (S().theme === 'auto') render(); });
  // refresh "today" highlight when the app stays open past midnight
  setInterval(function () { if (!document.hidden) renderChart(); }, 60000);

  /* ---------------- PWA ---------------- */
  var deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); deferredPrompt = e;
    if (!matchMedia('(display-mode: standalone)').matches) $('installBtn').hidden = false;
  });
  $('installBtn').onclick = function () {
    if (!deferredPrompt) return;
    deferredPrompt.prompt(); deferredPrompt.userChoice.then(function () { deferredPrompt = null; $('installBtn').hidden = true; });
  };
  window.addEventListener('appinstalled', function () { $('installBtn').hidden = true; });
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
  // Ask the browser not to evict our data under storage pressure.
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}

  /* ---------------- go ---------------- */
  render();
  setTimeout(function () { document.querySelector('.app').classList.remove('boot'); }, 800);
  // expose for automated tests
  window.__wht = { state: function () { return state; } };
})();
