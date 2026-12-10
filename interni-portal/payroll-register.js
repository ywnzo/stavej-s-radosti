'use strict';

const payrollStates = ['Schváleno', 'Ke schválení', 'K doplnění', 'Čeká na synchronizaci'];
const payrollPageSizes = ['5', '10', '15', '25'];
const payrollSelection = new Set();
const payrollFilters = { query: '', project: '', state: '' };
let payrollRange;
let payrollPageIndex = 0;
let payrollPageSize = 15;
let payrollSort = { key: 'date', direction: 'descending' };
const calendarMonthFormat = new Intl.DateTimeFormat('cs-CZ', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const payrollDateFormat = new Intl.DateTimeFormat('cs-CZ', { dateStyle: 'medium', timeZone: 'UTC' });
const calendarFullDate = new Intl.DateTimeFormat('cs-CZ', { dateStyle: 'full', timeZone: 'UTC' });
const payrollHoursFormat = new Intl.NumberFormat('cs-CZ', { maximumFractionDigits: 2 });
const payrollState = item => item.online ? item.state : 'Čeká na synchronizaci';
const payrollEligible = item => item.online && item.state === 'Schváleno';
const payrollHours = items => payrollHoursFormat.format(items.reduce((total, item) => total + item.hours, 0)) + ' h';
const payrollStatus = item => item.online ? badge(item.state) : status(payrollStates[3], 'amber');

const payrollColumns = [
  { key: 'name', label: 'Výkaz', compare: (a, b) => leadCollator.compare(a.name, b.name) },
  { key: 'project', label: 'Zakázka a činnost', compare: (a, b) => leadCollator.compare(project(a.p).name, project(b.p).name) },
  { key: 'date', label: 'Datum', compare: (a, b) => a.date.localeCompare(b.date) },
  { key: 'hours', label: 'Hodiny celkem', compare: (a, b) => a.hours - b.hours },
  { key: 'state', label: 'Stav', compare: (a, b) => leadCollator.compare(payrollState(a), payrollState(b)) },
];

function calendarMonthShift(day, months) {
  const month = new Date(calendarDay(day));
  month.setUTCDate(1);
  month.setUTCMonth(month.getUTCMonth() + months);
  return month.toISOString().slice(0, 10);
}

const calendarWeekdays = [['Po', 'Pondělí'], ['Út', 'Úterý'], ['St', 'Středa'], ['Čt', 'Čtvrtek'], ['Pá', 'Pátek'], ['So', 'Sobota'], ['Ne', 'Neděle']];
const calendarWeekday = day => (new Date(calendarDay(day)).getUTCDay() + 6) % 7;
const calendarWeekdayHead = () => calendarWeekdays.map(([short, full]) =>
  '<th scope="col" abbr="' + full + '">' + short + '</th>').join('');

function calendarMonthRows(month, cell) {
  const weekStart = shiftPlanDate(month, -calendarWeekday(month));
  return Array.from({ length: 6 }, (_, week) => '<tr>' +
    Array.from({ length: 7 }, (_, index) => cell(shiftPlanDate(weekStart, week * 7 + index))).join('') +
    '</tr>').join('');
}

function calendarKeyTarget(day, event) {
  if (!day || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const weekday = calendarWeekday(day);
  const offset = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7, Home: -weekday, End: 6 - weekday }[event.key];
  if (offset !== undefined) return shiftPlanDate(day, offset);
}

function payrollRangeLabel(range) {
  if (!range.from) return 'Všechna období';
  const from = new Date(calendarDay(range.from));
  return range.to ? payrollDateFormat.formatRange(from, new Date(calendarDay(range.to))) : payrollDateFormat.format(from);
}

function payrollRecords() {
  return scoped(hours).filter(item => item.state !== 'Na stavbě' &&
    (!payrollRange.from || item.date >= payrollRange.from) && (!payrollRange.to || item.date <= payrollRange.to));
}

function payrollResults() {
  const { query, project: projectFilter, state } = payrollFilters;
  const phrase = normalizeSearch(query.trim());
  const column = payrollColumns.find(item => item.key === payrollSort.key);
  return payrollRecords().filter(item =>
    (!state || payrollState(item) === state) && (!projectFilter || item.p === projectFilter) &&
    normalizeSearch([item.id, item.name, project(item.p).name, item.task].join(' ')).includes(phrase)
  ).sort((a, b) => column.compare(a, b) * (payrollSort.direction === 'ascending' ? 1 : -1) || leadCollator.compare(b.id, a.id));
}

function payrollMetrics() {
  const items = payrollRecords();
  return dashboardMetrics([
    ['Schválené hodiny', payrollHours(items.filter(payrollEligible))],
    ['Ke schválení', items.filter(item => payrollState(item) === 'Ke schválení').length],
    ['K doplnění', items.filter(item => payrollState(item) === 'K doplnění').length],
    ['Čeká na synchronizaci', items.filter(item => !item.online).length],
  ]);
}

function payrollTable(items) {
  const pageCount = Math.ceil(items.length / payrollPageSize);
  payrollPageIndex = Math.min(payrollPageIndex, Math.max(0, pageCount - 1));
  const start = payrollPageIndex * payrollPageSize;
  const eligible = items.filter(payrollEligible);
  const selected = eligible.filter(item => payrollSelection.has(item.id));
  const columns = ['Výběr', ...payrollColumns.map(column => ({ ...column, action: 'payroll-sort',
    direction: column.key === payrollSort.key ? payrollSort.direction : '' }))];
  const rows = items.slice(start, start + payrollPageSize).map(item => {
    const checkbox = payrollEligible(item) ? '<input type="checkbox" data-payroll-select="' + item.id + '" aria-label="Zahrnout výkaz ' +
      esc(item.id + ' · ' + item.name) + '" ' + (payrollSelection.has(item.id) ? 'checked' : '') + '>' : '';
    return { key: item.id, cells: [
      checkbox, link(item.name, url('mzdy', item.id), 'payroll-record') + '<br>' + meta(item.id),
      pLink(item.p) + '<br>' + meta(item.task), esc(date(item.date)), '<strong>' + payrollHours([item]) + '</strong>', payrollStatus(item),
    ] };
  });
  const pager = '<div class="project-registry-footer payroll-page-footer"><span>' + dashboardPageRange(payrollPageIndex, payrollPageSize, items.length) +
    '</span><div><label>Na stránku<select id="payroll-page-size">' + options(payrollPageSizes, String(payrollPageSize)) + '</select></label>' +
    listPager(payrollPageIndex, pageCount, 'payroll-page', 'Stránky výkazů') + '</div></div>';
  const batch = '<div class="payroll-selection"><label><input type="checkbox" id="payroll-select-all"' + (!eligible.length ? ' disabled' : '') +
    (eligible.length && selected.length === eligible.length ? ' checked' : '') + '> Všechny schválené ve výběru</label>' +
    '<span id="payroll-selection-status" role="status">' + payrollSelectionLabel(selected) + '</span></div>';
  return panel('Výkazy práce', batch + table(columns, rows, 'Žádný výkaz neodpovídá filtrům.', [4]) + pager,
    '<span class="muted">' + items.length + ' výkazů</span>');
}

const payrollSelectionLabel = selected => 'Vybráno ' + selected.length + ' · ' + payrollHours(selected);

function payrollPage() {
  if (!payrollRange) payrollRange = { from: today.slice(0, 7) + '-01', to: shiftPlanDate(calendarMonthShift(today, 1), -1) };
  const filterFields = field('query', 'Hledat výkazy', { type: 'search', value: payrollFilters.query, required: false, placeholder: 'Parta, zakázka nebo činnost' }) +
    field('project', 'Projekt', { value: payrollFilters.project, required: false, values: [['', 'Všechny projekty'], ...ownedProjects().map(p => [p.id, p.name])] }) +
    field('state', 'Stav', { value: payrollFilters.state, required: false, values: [['', 'Všechny stavy'], ...payrollStates] });
  return page('Mzdové podklady', 'Evidence docházky a výkazů práce napříč zakázkami.',
    '<div id="payroll-register" class="payroll-register"><form class="panel filter-bar payroll-filters" role="search" aria-label="Filtry výkazů" data-form="payroll-filter">' +
    filterFields + '<div class="field payroll-period"><label for="payroll-period">Výplatní období</label>' +
    '<button type="button" class="catalog-picker-trigger" id="payroll-period" data-action="payroll-range" aria-haspopup="dialog">' +
    '<span>' + esc(payrollRangeLabel(payrollRange)) + '</span></button></div></form>' +
    '<div id="payroll-metrics">' + payrollMetrics() + '</div><div id="payroll-results">' + payrollTable(payrollResults()) + '</div></div>',
    button('Export vybraných výkazů', 'payroll-export', '', 'primary'));
}

function refreshPayrollResults() {
  const results = main.querySelector('#payroll-results');
  if (!results) return;
  const left = results.querySelector('.table-scroll')?.scrollLeft ?? 0;
  results.innerHTML = payrollTable(payrollResults());
  results.querySelector('.table-scroll')?.scrollTo(left, 0);
  main.querySelector('#payroll-metrics').innerHTML = payrollMetrics();
  main.querySelector('#payroll-period span').textContent = payrollRangeLabel(payrollRange);
  updatePayrollSelection();
}

function updatePayrollSelection() {
  const results = main.querySelector('#payroll-results');
  if (!results) return;
  const eligible = payrollResults().filter(payrollEligible);
  const selected = eligible.filter(item => payrollSelection.has(item.id));
  const all = results.querySelector('#payroll-select-all');
  all.checked = eligible.length > 0 && selected.length === eligible.length;
  all.indeterminate = selected.length > 0 && selected.length < eligible.length;
  for (const checkbox of results.querySelectorAll('[data-payroll-select]')) checkbox.checked = payrollSelection.has(checkbox.dataset.payrollSelect);
  results.querySelector('#payroll-selection-status').textContent = payrollSelectionLabel(selected);
  main.querySelector('[data-action="payroll-export"]').disabled = !selected.length;
}

function showPayrollDetail(id) {
  const item = byId(scoped(hours), id);
  if (!item || !allowed('mzdy') || main.querySelector('#payroll-detail-dialog')) return;
  const p = project(item.p);
  main.insertAdjacentHTML('beforeend', '<dialog class="plan-dialog payroll-detail-dialog" id="payroll-detail-dialog" aria-labelledby="payroll-detail-title">' +
    '<header class="invoice-dialog-head"><div><h2 id="payroll-detail-title" tabindex="-1" autofocus>' + esc(item.name) +
    '</h2><p class="muted">' + esc(item.id + ' · ' + p.name + ' · ' + date(item.date)) + '</p></div>' +
    '<form method="dialog"><button class="button">Zavřít</button></form></header>' + hoursFacts(item) +
    '<div class="actions invoice-work">' + link('Docházka projektu', projectUrl(item.p, 'dochazka', item.id)) + '</div></dialog>');
  const dialog = main.querySelector('#payroll-detail-dialog');
  dialog.addEventListener('close', () => dialog.remove(), { once: true });
  dialog.showModal();
}

function openPayrollRange() {
  if (!allowed('mzdy') || main.querySelector('#payroll-range-dialog')) return;
  let draft = { ...payrollRange };
  let first = '';
  let focusedDay = draft.from || today;
  let month = calendarMonthShift(focusedDay, 0);
  main.insertAdjacentHTML('beforeend', '<dialog class="plan-dialog payroll-range-dialog" id="payroll-range-dialog" aria-labelledby="payroll-range-title">' +
    '<h2 id="payroll-range-title">Výplatní období</h2><p id="payroll-range-summary" role="status"></p>' +
    '<div class="payroll-calendar-heading"><button class="button payroll-month-arrow" type="button" data-month="-1" aria-label="Předchozí měsíc"></button>' +
    '<strong id="payroll-calendar-month" aria-live="polite"></strong><button class="button payroll-month-arrow" type="button" data-month="1" aria-label="Další měsíc"></button></div>' +
    '<table class="payroll-calendar" role="grid" aria-labelledby="payroll-calendar-month" aria-multiselectable="true"><thead><tr>' +
    calendarWeekdayHead() + '</tr></thead><tbody></tbody></table>' +
    '<div class="actions payroll-range-actions"><button type="button" class="button" data-clear-range>Všechna období</button>' +
    '<form method="dialog"><button class="button">Zrušit</button></form><button type="button" class="button primary" data-apply-range>Použít období</button></div></dialog>');
  const dialog = main.querySelector('#payroll-range-dialog');
  const grid = dialog.querySelector('.payroll-calendar');

  function drawCalendar() {
    const monthStart = new Date(calendarDay(month));
    const title = calendarMonthFormat.format(monthStart);
    const heading = dialog.querySelector('#payroll-calendar-month');
    if (heading.textContent !== title) heading.textContent = title;
    dialog.querySelector('#payroll-range-summary').textContent = first ?
      'Začátek ' + payrollRangeLabel(draft) + '. Vyberte konec období.' :
      draft.from ? payrollRangeLabel(draft) : 'Vyberte začátek a konec období.';
    dialog.querySelector('[data-apply-range]').disabled = !draft.to;
    grid.tBodies[0].innerHTML = calendarMonthRows(month, day => {
      const edge = day === draft.from || day === draft.to;
      const within = edge || Boolean(draft.from && draft.to && day > draft.from && day < draft.to);
      return '<td aria-selected="' + within + '"><button type="button" data-payroll-day="' + day + '"' +
        (edge ? ' data-range-edge' : '') + (day.slice(0, 7) !== month.slice(0, 7) ? ' data-other-month' : '') +
        (day === today ? ' aria-current="date"' : '') + ' tabindex="' + (day === focusedDay ? '0' : '-1') +
        '" aria-label="' + esc(calendarFullDate.format(new Date(calendarDay(day)))) + '">' + Number(day.slice(-2)) + '</button></td>';
    });
  }

  function focusDate(day) {
    focusedDay = day;
    month = calendarMonthShift(day, 0);
    drawCalendar();
    grid.querySelector('[tabindex="0"]').focus();
  }

  function apply(range) {
    payrollRange = range;
    payrollPageIndex = 0;
    dialog.close();
    refreshPayrollResults();
  }

  dialog.addEventListener('click', event => {
    const control = event.target.closest('button');
    if (!control) return;
    if (control.hasAttribute('data-clear-range')) return apply({ from: '', to: '' });
    if (control.hasAttribute('data-apply-range') && draft.to) return apply(draft);
    if (control.dataset.month) {
      month = calendarMonthShift(month, Number(control.dataset.month));
      focusedDay = month;
      drawCalendar();
      return;
    }
    const day = control.dataset.payrollDay;
    if (!day) return;
    if (first) {
      const [from, to] = [first, day].sort();
      draft = { from, to };
      first = '';
    } else {
      first = day;
      draft = { from: day, to: '' };
    }
    focusDate(day);
  });
  grid.addEventListener('keydown', event => {
    const day = calendarKeyTarget(event.target.dataset.payrollDay, event);
    if (!day) return;
    event.preventDefault();
    focusDate(day);
  });
  dialog.addEventListener('close', () => dialog.remove(), { once: true });
  drawCalendar();
  dialog.showModal();
  grid.querySelector('[tabindex="0"]').focus();
}

function mountPayrollRegister(root) {
  if (!root) return;
  updatePayrollSelection();
  root.addEventListener('input', event => {
    if (event.isComposing || event.target.form?.dataset.form !== 'payroll-filter') return;
    payrollFilters[event.target.name] = event.target.value;
    payrollPageIndex = 0;
    refreshPayrollResults();
  });
  root.addEventListener('submit', event => {
    if (event.target.dataset.form === 'payroll-filter') event.preventDefault();
  });
  root.addEventListener('change', event => {
    const target = event.target;
    if (target.id === 'payroll-page-size' && payrollPageSizes.includes(target.value)) {
      payrollPageSize = Number(target.value);
      payrollPageIndex = 0;
      refreshPayrollResults();
      root.querySelector('#payroll-page-size').focus({ preventScroll: true });
      return;
    }
    const id = target.dataset.payrollSelect;
    if (target.id !== 'payroll-select-all' && !id) return;
    const allowedItems = payrollResults().filter(item => payrollEligible(item) && (!id || item.id === id));
    for (const item of allowedItems) {
      if (target.checked) payrollSelection.add(item.id);
      else payrollSelection.delete(item.id);
    }
    updatePayrollSelection();
  });
}
