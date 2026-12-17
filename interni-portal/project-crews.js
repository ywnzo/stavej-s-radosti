'use strict';

const projectCrews = [
  { id: 'PT-001', name: 'Fasádníci', trade: 'Fasády a zateplení', lead: 'stavba', size: 6 },
  { id: 'PT-002', name: 'Lešenáři', trade: 'Montáž lešení', lead: 'mistr', size: 4 },
  { id: 'PT-003', name: 'Zedníci', trade: 'Zednické práce', lead: 'stavba', size: 5 },
  { id: 'PT-004', name: 'Elektromontéři', trade: 'Elektroinstalace', lead: 'mistr', size: 3 },
  { id: 'PT-005', name: 'Instalatéři', trade: 'Voda a topení', lead: 'stavba', size: 3 },
  { id: 'PT-006', name: 'Dlaždiči', trade: 'Obklady a dlažby', lead: 'mistr', size: 4 },
];
const crewSeedAssignments = { 'Z-042': 'PT-003', 'Z-040': 'PT-004' };
const canViewCrews = () => ['vedeni', 'priprava', 'stavba', 'mistr'].includes(role);
const canManageCrews = () => ['vedeni', 'priprava'].includes(role);
const crewById = id => byId(projectCrews, id);
const crewStageName = stage => crewById(stage.crewId)?.name || stage.resource;
const crewLeadName = crew => accessAccounts[crew.lead]?.[0] ?? '';
let crewWeekOffset = 0;
let lastCrewMove;
let activeCrewId = 'PT-001';
const crewViewFilters = { query: '', trade: '' };

function crewBookings(list) {
  return list.flatMap(p => projectPlan(p).stages.filter(stage => stage.crewId && stage.status !== 'Hotovo')
    .map(stage => ({ p, stage })));
}

function crewConflict(crewId, start, end, except) {
  if (!crewId) return '';
  const conflict = crewBookings(projects).find(({ stage }) =>
    stage !== except && stage.crewId === crewId && stage.start <= end && stage.end >= start);
  if (!conflict) return '';
  const { p, stage } = conflict;
  return 'Parta už je naplánovaná ' + (accessible(p.id) && allowedProjectSection('harmonogram', p.id) ?
    'na zakázce ' + p.name + ' · ' + stage.name + ' · ' + date(stage.start) + ' – ' + date(stage.end) : 'na jiné zakázce v tomto termínu') + '.';
}

function crewRegister() {
  if (!canViewCrews()) return denied();
  const trades = [...new Set(projectCrews.map(crew => crew.trade))].sort(leadCollator.compare);
  const fields = field('query', 'Hledat party', {
    type: 'search', placeholder: 'Název, specializace nebo vedoucí', value: crewViewFilters.query, required: false,
  }) + field('trade', 'Specializace', { values: [['', 'Všechny specializace'], ...trades], value: crewViewFilters.trade, required: false });
  return page('Party', 'Týdenní přehled zakázek a volných termínů po partách.',
    '<div class="crew-register"><form class="panel filter-bar crew-register-filter" data-form="crew-filter" role="search" aria-label="Hledání part">' +
    fields + '<output id="crew-result-count">' + filteredProjectCrews().length + ' z ' + projectCrews.length + ' part</output></form><div id="crew-register-results">' + crewRegisterResults() +
    '</div></div>', canManageCrews() ? button('Nová parta', 'crew-create', '', 'primary') : '');
}

function filteredProjectCrews() {
  return projectCrews.filter(crew => (!crewViewFilters.trade || crew.trade === crewViewFilters.trade) &&
    normalizeSearch([crew.name, crew.trade, crewLeadName(crew)].join(' ')).includes(normalizeSearch(crewViewFilters.query.trim())));
}

function crewRegisterResults() {
  const crews = filteredProjectCrews();
  if (!crews.length) return '<div class="panel"><p class="empty">Žádná parta neodpovídá filtrům.</p></div>';
  if (!byId(crews, activeCrewId)) activeCrewId = crews[0].id;
  const bookings = crewBookings(ownedProjects().filter(p => allowedProjectSection('harmonogram', p.id)));
  const editable = editableCrewProjects().length > 0;
  const days = Array.from({ length: 7 }, (_, index) => shiftPlanDate(today, crewWeekOffset + index - 1));
  const headings = days.map((day, i) => '<th scope="col"' + (day === today ? ' aria-current="date"' : '') + '>' +
    ['Po', 'Út', 'St', 'Čt', 'Pá', 'So', 'Ne'][i] + '<br>' + date(day) + '</th>').join('');
  const rows = crews.map(crew => {
    const slots = [];
    for (let index = 0; index < days.length;) {
      const current = bookings.filter(({ stage }) =>
        stage.crewId === crew.id && stage.start <= days[index] && stage.end >= days[index]);
      if (!current.length) {
        const label = 'Naplánovat nasazení · ' + crew.name + ' · ' + planDateLabel(days[index]);
        slots.push(editable ? '<td class="crew-open-slot"><button type="button" data-action="crew-booking" data-id="' +
          crew.id + ':' + days[index] + '" aria-label="' + esc(label) + '" title="' + esc(label) + '">+</button></td>' :
          '<td class="crew-open-slot" aria-label="Bez nasazení"></td>');
        index++;
        continue;
      }
      const { stage } = current[0];
      let span = 1;
      if (current.length === 1) {
        while (days[index + span] && stage.end >= days[index + span] && !bookings.some(({ stage: other }) =>
          other !== stage && other.crewId === crew.id && other.start <= days[index + span] && other.end >= days[index + span])) span++;
      }
      const buttons = current.map(({ p, stage }) => {
        const title = p.name + ' · ' + stage.name + ' · ' + planDateLabel(stage.start) + ' – ' + planDateLabel(stage.end);
        const action = canEditPlan(p) ? 'crew-booking' : 'crew-select';
        const id = action === 'crew-booking' ? p.id + ':stages:' + stage.id : crew.id;
        const grip = edge => action === 'crew-booking' ? '<span class="crew-' + edge + '" data-edge="' + edge + '"></span>' : '';
        return '<button type="button" class="crew-booking-link" data-action="' + action + '" data-id="' + esc(id) +
          '" title="' + esc(title) + '" aria-label="' + esc(crew.name + ' · ' + title) + '"' +
          (current.length > 1 ? ' data-overlap' : '') + '><strong>' + esc(p.place) + '</strong>' +
          (span > 1 ? '<br>' + esc(stage.name) : '') +
          (stage.start === days[index] ? grip('start') : '') +
          (stage.end === days[index + span - 1] ? grip('end') : '') + '</button>';
      });
      slots.push('<td class="crew-booking" colspan="' + span + '">' + buttons.join('') + '</td>');
      index += span;
    }
    const selected = crew.id === activeCrewId;
    return '<tr data-crew="' + crew.id + '"' + (selected ? ' data-selected' : '') + '><th scope="row"><button type="button" class="crew-name-button" data-action="crew-select" data-id="' +
      crew.id + '" aria-pressed="' + selected + '">' + esc(crew.name) + '</button>' + meta(crew.trade) + '</th>' + slots.join('') + '</tr>';
  }).join('');
  const undo = editable && lastCrewMove && crewBookingSource(lastCrewMove.key) ?
    button('Vrátit posun', 'crew-undo') : '';
  const pager = '<div class="actions">' + undo + button('Předchozí', 'crew-week', '-7') +
    button('Dnes', 'crew-week', '0') + button('Další', 'crew-week', '7') + '</div>';
  const grid = '<div class="table-scroll crew-week-scroll" tabindex="0" role="region" aria-label="Týdenní nasazení part">' +
    '<table class="data-table crew-week-table"><thead><tr><th scope="col">Parta</th>' + headings + '</tr></thead><tbody>' + rows +
    '</tbody></table></div><p class="crew-week-legend muted" role="status">' + (editable ?
      'Přes + naplánujete práci. Kliknutím nasazení upravíte, přetažením přesunete. Tažením za okraj změníte délku.' :
      'Prázdné pole označuje den bez plánovaného nasazení.') + '</p>';
  const crew = crewById(activeCrewId);
  const assignments = bookings.filter(({ stage }) => stage.crewId === crew.id).sort((a, b) => a.stage.start.localeCompare(b.stage.start));
  const detail = assignments.length ? queue(assignments.map(({ p, stage }) => [
    link(p.name, projectUrl(p.id, 'harmonogram')), stage.name + ' · ' + date(stage.start) + ' – ' + date(stage.end),
    canEditPlan(p) ? button('Upravit', 'crew-booking', p.id + ':stages:' + stage.id, 'link-button') : '',
  ])) : '<p class="empty">Parta zatím nemá naplánovanou zakázku.</p>';
  return '<div class="crew-register-layout">' + panel('Nasazení · ' + date(days[0]) + ' – ' + date(days.at(-1)), grid, pager) +
    panel(crew.name, body('<p class="muted">' + esc(crew.trade) + '</p>' + summary([['Vedoucí', crewLeadName(crew)], ['Obvykle lidí', crew.size]])) + detail,
      editable ? button('Přidat nasazení', 'crew-booking', activeCrewId + ':' + (crewWeekOffset ? days[0] : today)) : '') + '</div>';
}

function refreshCrewRegister() {
  const target = main.querySelector('#crew-register-results');
  if (!target) return;
  const scroll = target.querySelector('.table-scroll')?.scrollLeft ?? 0;
  target.innerHTML = crewRegisterResults();
  main.querySelector('#crew-result-count').value = filteredProjectCrews().length + ' z ' + projectCrews.length + ' part';
  target.querySelector('.table-scroll')?.scrollTo(scroll, 0);
}

function editableCrewProjects() {
  return ownedProjects().filter(p => allowedProjectSection('harmonogram', p.id) && canEditPlan(p));
}

function crewBookingSource(key) {
  const selected = planSelection(key);
  if (!selected || selected.kind !== 'stages' || !selected.item?.crewId || selected.item.status === 'Hotovo' ||
    !allowedProjectSection('harmonogram', selected.p.id)) return;
  return selected;
}

function openCrewBooking(key) {
  if (!canViewCrews()) return;
  const projects = editableCrewProjects();
  const editing = key.includes(':stages:');
  const source = editing ? crewBookingSource(key) : null;
  if (!projects.length || (editing && !source)) return;
  const [crewId, day] = key.split(':');
  const start = source?.item.start || day;
  const fields = field('p', 'Zakázka', { wide: true, value: source?.p.id,
    values: [['', 'Vyberte zakázku'], ...projects.map(p => [p.id, p.name + ' · ' + p.place + ' · ' + p.id])] }) +
    field('stage', 'Etapa', { wide: true, values: [] }) +
    field('name', 'Název etapy') + field('status', 'Stav etapy', { values: ['Plánováno', 'Probíhá', 'Hotovo'] }) +
    field('crewId', 'Parta', { values: projectCrews.map(c => [c.id, c.name]), value: source?.item.crewId || crewId }) +
    field('owner', 'Odpovídá', { required: false, values: [] }) +
    field('start', 'Začátek', { type: 'date', value: start }) +
    field('end', 'Konec', { type: 'date', value: source?.item.end || start }) +
    '<p class="muted crew-stage-note"></p>' +
    '<label class="crew-replace" hidden><input type="checkbox" name="confirmStage"> Potvrzuji změnu vybrané etapy v harmonogramu.</label>';
  const content = form('crew-booking-save', fields, 'Uložit nasazení', editing ? key : '', { dialog: true });
  const removal = editing ? '<div class="section">' + button('Odebrat nasazení', 'crew-remove-review') +
    '<div hidden data-crew-removal><p>Etapa zůstane v harmonogramu bez přiřazené party.</p><div class="actions">' +
    button('Potvrdit odebrání', 'crew-remove', key) + button('Zpět k úpravě', 'crew-remove-cancel') + '</div></div></div>' : '';
  const dialog = showAccessDialog(editing ? 'Upravit nasazení' : 'Nové nasazení',
    source ? source.p.name + ' · ' + source.item.name : crewById(crewId).name + ' · ' + planDateLabel(day), content + removal, true);
  if (!dialog) return;
  const editor = dialog.querySelector('[data-form="crew-booking-save"]');
  const controls = editor.elements;
  const note = editor.querySelector('.crew-stage-note');
  function selectStage() {
    const p = byId(projects, controls.p.value);
    const stage = p && byId(p.plan.stages, controls.stage.value);
    controls.namedItem('name').value = stage?.name || '';
    controls.status.value = stage?.status || 'Plánováno';
    controls.confirmStage.checked = false;
    const owners = [...new Set([stage?.owner, ...projects.map(item => item.owner)].filter(Boolean))];
    controls.owner.innerHTML = options([['', 'Bez odpovědné osoby'], ...owners], stage?.owner ?? p?.owner);
    if (!editing && stage) controls.end.value = shiftPlanDate(controls.start.value || start,
      (calendarDay(stage.end) - calendarDay(stage.start)) / oneDay);
    note.textContent = !p ? '' : (editing && stage !== source.item ? 'Původní etapa zůstane bez party. ' : '') +
      (stage ? 'Původní termín etapy: ' + ganttDatesLabel(stage) + '.' +
        (stage.resource ? ' Parta nahradí subdodavatele: ' + stage.resource + '.' : '') :
        'V harmonogramu zakázky vznikne nová etapa.');
    const replace = Boolean(stage && stage !== source?.item);
    controls.confirmStage.closest('label').hidden = !replace;
    controls.confirmStage.required = replace;
  }
  function selectProject() {
    const p = byId(projects, controls.p.value);
    const stages = p ? projectPlan(p).stages.filter(s => s.status !== 'Hotovo' && (!s.crewId || s === source?.item)) : [];
    controls.stage.disabled = !p;
    controls.stage.innerHTML = options(p ? [['new', 'Nová etapa'], ...stages.map(s => [s.id, s.name + ' · ' + date(s.start) + ' – ' + date(s.end)])] :
      [['', 'Nejdřív vyberte zakázku']], p && p === source?.p ? source.item.id : 'new');
    selectStage();
  }
  selectProject();
  function validate() {
    const data = Object.fromEntries(new FormData(editor));
    editor.querySelector('.form-error').textContent = crewBookingError(data, source);
  }
  editor.addEventListener('change', event => {
    if (event.target === controls.p) selectProject();
    if (event.target === controls.stage) selectStage();
    validate();
  });
  (editing ? controls.crewId : controls.p).focus();
}

function crewBookingError(data, source) {
  if (!crewById(data.crewId)) return 'Vyberte partu z registru.';
  if (!data.start || !data.end) return 'Vyplňte začátek i konec nasazení.';
  if (data.end < data.start) return 'Konec nasazení nesmí být před začátkem.';
  if (!['Plánováno', 'Probíhá', 'Hotovo'].includes(data.status)) return 'Vyberte stav etapy.';
  return crewConflict(data.crewId, data.start, data.end, source?.item);
}

function saveCrewBooking(key, data) {
  if (!canViewCrews()) return;
  const source = key && crewBookingSource(key);
  const p = byId(editableCrewProjects(), data.p);
  if (!p || (key && !source)) return 'Toto nasazení nemůžete upravit.';
  const plan = projectPlan(p);
  const target = byId(plan.stages, data.stage);
  if (data.stage !== 'new' && (!target || target.status === 'Hotovo' || (target.crewId && target !== source?.item)))
    return 'Vyberte nedokončenou etapu bez přiřazené party.';
  const error = crewBookingError(data, source);
  if (error) return error;
  if (target && target !== source?.item && !data.confirmStage) return 'Potvrďte změnu vybrané etapy.';
  const stage = target || { id: 'E' + ++plan.sequence };
  if (!target) plan.stages.push(stage);
  if (source && stage !== source.item) {
    source.item.crewId = '';
    clearCrewStageUndo(source.p, source.item);
  }
  Object.assign(stage, { crewId: data.crewId, name: data.name, status: data.status, owner: data.owner,
    start: data.start, end: data.end, resource: '' });
  updatePlanSummary(p, stage.status === 'Probíhá' ? stage.id : '');
  finishCrewBooking(p, stage, stage.status === 'Hotovo' ? 'Etapa dokončena' : 'Nasazení uloženo', stage.crewId);
}

function reviewCrewRemoval(open) {
  const dialog = main.querySelector('#project-access-dialog');
  dialog.querySelector('[data-form="crew-booking-save"]').hidden = open;
  dialog.querySelector('[data-action="crew-remove-review"]').hidden = open;
  dialog.querySelector('[data-crew-removal]').hidden = !open;
  dialog.querySelector(open ? '[data-action="crew-remove-cancel"]' : '[data-action="crew-remove-review"]').focus();
}

function removeCrewBooking(key) {
  const source = crewBookingSource(key);
  if (!canViewCrews() || !source || !main.querySelector('[data-crew-removal]:not([hidden])')) return;
  const crewId = source.item.crewId;
  source.item.crewId = '';
  finishCrewBooking(source.p, source.item, 'Nasazení odebráno', crewId);
}

function clearCrewStageUndo(p, stage) {
  if (lastGanttMove?.project === p.id && lastGanttMove.kind === 'stages' && lastGanttMove.id === stage.id)
    lastGanttMove = undefined;
}

function finishCrewBooking(p, stage, message, crewId) {
  clearCrewStageUndo(p, stage);
  const dialog = main.querySelector('#project-access-dialog[open]');
  if (dialog) {
    dialog.close();
    lastCrewMove = undefined;
  }
  activeCrewId = crewId;
  if (!byId(filteredProjectCrews(), crewId)) {
    Object.assign(crewViewFilters, { query: '', trade: '' });
    for (const input of main.querySelectorAll('.crew-register-filter :is(input, select)')) input.value = '';
  }
  const offset = (calendarDay(stage.start) - calendarDay(today)) / oneDay + 1;
  if (stage.crewId && (offset >= crewWeekOffset + 7 || stage.end < shiftPlanDate(today, crewWeekOffset - 1)))
    crewWeekOffset = Math.floor(offset / 7) * 7;
  refreshCrewRegister();
  const record = message + ': ' + crewById(crewId).name + ' · ' + p.name + ' · ' + stage.name;
  addAudit(record);
  notify(record);
  const key = CSS.escape(p.id + ':stages:' + stage.id);
  (main.querySelector('.crew-booking-link[data-id="' + key + '"]') ||
    main.querySelector('.crew-name-button[data-id="' + CSS.escape(crewId) + '"]'))?.focus();
}

function moveCrewBooking(key, values, undo = false) {
  const source = crewBookingSource(key);
  if (!canViewCrews() || !source || !canEditPlan(source.p)) return;
  const { p, item } = source;
  const conflict = crewConflict(values.crewId, values.start, values.end, item);
  if (conflict) return notify(conflict);
  const { start, end, crewId } = item;
  lastCrewMove = undo ? undefined : { key, before: { start, end, crewId }, after: values };
  Object.assign(item, values);
  updatePlanSummary(p);
  finishCrewBooking(p, item, undo ? 'Posun vrácen' : 'Nasazení přesunuto', item.crewId);
}

function undoCrewMove() {
  if (!lastCrewMove) return;
  const { key, before, after } = lastCrewMove;
  const item = crewBookingSource(key)?.item;
  if (!item || Object.keys(after).some(field => item[field] !== after[field]))
    return notify('Nasazení se mezitím změnilo.');
  moveCrewBooking(key, before, true);
}

// Zachováme den, za který uživatel pruh uchopil, i když etapa začala v minulém týdnu.
function crewGridPoint(table, x, y) {
  const cell = document.elementFromPoint(x, y)?.closest('tbody td');
  if (!cell || cell.closest('table') !== table) return;
  const column = [...table.tHead.rows[0].cells].findIndex(header => {
    const rect = header.getBoundingClientRect();
    return x >= rect.left && x < rect.right;
  });
  if (column > 0) return { cell, column, header: table.tHead.rows[0].cells[column], crewId: cell.parentElement.dataset.crew };
}

document.addEventListener('pointerdown', event => {
  const handle = event.target.closest('.crew-booking-link[data-action="crew-booking"]');
  if (!handle || !event.isPrimary || event.button !== 0) return;
  const table = handle.closest('table');
  const from = crewGridPoint(table, event.clientX, event.clientY);
  const source = crewBookingSource(handle.dataset.id);
  if (!from || !source || !canEditPlan(source.p)) return;
  const edge = event.target.dataset.edge;
  const hint = main.querySelector('.crew-week-legend');
  const help = hint.textContent;
  function proposal(to) {
    if (!to || (edge && to.crewId !== from.crewId)) return;
    const delta = to.column - from.column;
    const start = shiftPlanDate(source.item.start, edge === 'end' ? 0 : delta);
    const end = shiftPlanDate(source.item.end, edge === 'start' ? 0 : delta);
    if (start <= end) return { crewId: to.crewId, start, end };
  }
  const controller = new AbortController();
  const options = { signal: controller.signal };
  let target;
  let dragging = false;
  const scroll = table.closest('.crew-week-scroll');
  const preview = document.createElement('span');
  preview.className = 'crew-preview';
  preview.setAttribute('aria-hidden', 'true');
  const place = document.createElement('strong');
  place.textContent = source.p.place;
  const stage = document.createElement('span');
  stage.textContent = source.item.name;
  preview.append(place, stage);
  function clearTarget() {
    preview.remove();
    handle.classList.remove('crew-dragging');
    target?.header.classList.remove('crew-drop-day');
  }
  function clear() {
    controller.abort();
    hint.textContent = help;
    clearTarget();
  }
  handle.addEventListener('pointermove', e => {
    if (e.pointerId !== event.pointerId) return;
    if (!dragging && Math.hypot(e.clientX - event.clientX, e.clientY - event.clientY) < 6) return;
    dragging = true;
    clearTarget();
    target = crewGridPoint(table, e.clientX, e.clientY);
    const next = proposal(target);
    hint.textContent = next ? crewById(next.crewId).name + ' · ' + planDateLabel(next.start) + ' – ' + planDateLabel(next.end) : help;
    if (!next) return;
    const headers = table.tHead.rows[0].cells;
    const week = shiftPlanDate(today, crewWeekOffset - 1);
    const column = day => Math.max(1, Math.min(7, 1 + (calendarDay(day) - calendarDay(week)) / oneDay));
    const first = headers[column(next.start)].getBoundingClientRect();
    const last = headers[column(next.end)].getBoundingClientRect();
    const row = target.cell.getBoundingClientRect();
    const bounds = scroll.getBoundingClientRect();
    preview.style.left = first.left - bounds.left + scroll.scrollLeft + 'px';
    preview.style.width = last.right - first.left + 'px';
    preview.style.top = row.top - bounds.top + scroll.scrollTop + 'px';
    preview.style.height = row.height + 'px';
    stage.hidden = column(next.start) === column(next.end);
    scroll.append(preview);
    handle.classList.add('crew-dragging');
    target.header.classList.add('crew-drop-day');
  }, options);
  handle.addEventListener('pointerup', e => {
    if (e.pointerId !== event.pointerId) return;
    clear();
    if (!dragging) return;
    // Zachycení ukazatele může po puštění vyvolat i běžné kliknutí.
    const preventClick = click => {
      if (click.detail && (!click.pointerId || click.pointerId === event.pointerId)) click.stopPropagation();
    };
    handle.addEventListener('click', preventClick, { once: true });
    handle.addEventListener('pointerdown', () => handle.removeEventListener('click', preventClick), { once: true });
    const to = crewGridPoint(table, e.clientX, e.clientY);
    if (!to || (from.column === to.column && from.crewId === to.crewId)) return;
    const next = proposal(to);
    if (next) moveCrewBooking(handle.dataset.id, next);
  }, options);
  handle.addEventListener('lostpointercapture', clear, options);
  handle.addEventListener('pointercancel', clear, options);
  handle.setPointerCapture(event.pointerId);
});

function showCrewCreate() {
  if (!canManageCrews()) return;
  const leaders = Object.entries(accessAccounts).filter(([id]) => id !== 'dozor')
    .map(([id, [name, title]]) => [id, name + ' · ' + title]).sort((a, b) => leadCollator.compare(a[1], b[1]));
  const dialog = showAccessDialog('Nová parta', '', form('crew-create-save',
    field('name', 'Název party') + field('trade', 'Specializace') +
    field('lead', 'Vedoucí party', { person: true, values: [['', 'Vyberte vedoucího'], ...leaders] }) +
    field('size', 'Obvyklý počet lidí', { type: 'number', min: 1, step: 1 }), 'Přidat partu', '', { dialog: true }), canManageCrews());
  if (dialog) mountPersonPickers(dialog);
}

function saveCrew(data) {
  if (!canManageCrews()) return;
  const size = Number(data.size);
  if (!Object.hasOwn(accessAccounts, data.lead) || data.lead === 'dozor') return 'Vyberte vedoucího z evidence lidí.';
  if (!data.name || !data.trade || !Number.isInteger(size) || size < 1) return 'Vyplňte název, specializaci a obvyklý počet lidí.';
  if (projectCrews.some(crew => normalizeSearch(crew.name) === normalizeSearch(data.name))) return 'Parta s tímto názvem už existuje.';
  const crew = { ...data, id: getNext(projectCrews, 'PT'), size };
  projectCrews.push(crew);
  activeCrewId = crew.id;
  Object.assign(crewViewFilters, { query: '', trade: '' });
  main.querySelector('#project-access-dialog')?.close();
  changed('Parta ' + crew.name + ' byla přidána.');
  main.querySelector('[data-action="crew-create"]')?.focus();
}

function plannedCrewsFor(p) {
  return projectPlan(p).stages.filter(stage => stage.crewId && stage.status !== 'Hotovo' && stage.start <= today && stage.end >= today);
}

function crewsAvailableForAttendance(p) {
  const logged = new Set(hours.filter(item => item.p === p.id && item.date === today).map(item => item.crewId));
  return projectCrews.filter(crew => !logged.has(crew.id));
}

function attendanceCrewOptions(p) {
  const planned = new Set(plannedCrewsFor(p).map(stage => stage.crewId));
  return crewsAvailableForAttendance(p).toSorted((a, b) => Number(planned.has(b.id)) - Number(planned.has(a.id)) || leadCollator.compare(a.name, b.name))
    .map(crew => [crew.id, crew.name + (planned.has(crew.id) ? ' · Podle harmonogramu' : '')]);
}
