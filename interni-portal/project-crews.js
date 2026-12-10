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
  const days = Array.from({ length: 7 }, (_, index) => shiftPlanDate(today, crewWeekOffset + index - 1));
  const headings = days.map((day, i) => '<th scope="col"' + (day === today ? ' aria-current="date"' : '') + '>' +
    ['Po', 'Út', 'St', 'Čt', 'Pá', 'So', 'Ne'][i] + '<br>' + date(day) + '</th>').join('');
  const rows = crews.map(crew => {
    const slots = [];
    for (let index = 0; index < days.length;) {
      const current = bookings.filter(({ stage }) =>
        stage.crewId === crew.id && stage.start <= days[index] && stage.end >= days[index]);
      if (!current.length) {
        slots.push('<td class="crew-open-slot" aria-label="Bez nasazení"></td>');
        index++;
        continue;
      }
      const { p, stage } = current[0];
      let span = 1;
      if (current.length === 1) {
        while (days[index + span] && stage.end >= days[index + span] && !bookings.some(({ stage: other }) =>
          other !== stage && other.crewId === crew.id && other.start <= days[index + span] && other.end >= days[index + span])) span++;
      }
      const label = current.length > 1 ? 'Překryv ' + current.length + ' etap' : p.place;
      const title = current.length > 1 ? current.map(({ p, stage }) => p.name + ' · ' + stage.name).join(' / ') : p.name + ' · ' + stage.name;
      slots.push('<td class="crew-booking" colspan="' + span + '"><button type="button" class="crew-booking-link" data-action="crew-select" data-id="' + crew.id +
        '" title="' + esc(title) + '" aria-label="' + esc(crew.name + ' · ' + title) + '"' +
        (current.length > 1 ? ' data-overlap' : '') + '><strong>' + esc(label) + '</strong>' +
        (span > 1 ? '<br>' + esc(stage.name) : '') + '</button></td>');
      index += span;
    }
    const selected = crew.id === activeCrewId;
    return '<tr' + (selected ? ' data-selected' : '') + '><th scope="row"><button type="button" class="crew-name-button" data-action="crew-select" data-id="' +
      crew.id + '" aria-pressed="' + selected + '">' + esc(crew.name) + '</button>' + meta(crew.trade) + '</th>' + slots.join('') + '</tr>';
  }).join('');
  const pager = '<div class="actions">' + button('Předchozí', 'crew-week', '-7') + button('Další', 'crew-week', '7') + '</div>';
  const grid = '<div class="table-scroll crew-week-scroll" tabindex="0" role="region" aria-label="Týdenní nasazení part">' +
    '<table class="data-table crew-week-table"><thead><tr><th scope="col">Parta</th>' + headings + '</tr></thead><tbody>' + rows +
    '</tbody></table></div><p class="crew-week-legend muted">Prázdné pole označuje den bez plánovaného nasazení.</p>';
  const crew = crewById(activeCrewId);
  const assignments = bookings.filter(({ stage }) => stage.crewId === crew.id).sort((a, b) => a.stage.start.localeCompare(b.stage.start));
  const detail = assignments.length ? queue(assignments.map(({ p, stage }) => [
    link(p.name, projectUrl(p.id, 'harmonogram')), stage.name + ' · ' + date(stage.start) + ' – ' + date(stage.end), '',
  ])) : '<p class="empty">Parta zatím nemá naplánovanou zakázku.</p>';
  return '<div class="crew-register-layout">' + panel('Nasazení · ' + date(days[0]) + ' – ' + date(days.at(-1)), grid, pager) +
    panel(crew.name, body('<p class="muted">' + esc(crew.trade) + '</p>' + summary([['Vedoucí', crewLeadName(crew)], ['Obvykle lidí', crew.size]])) + detail) + '</div>';
}

function refreshCrewRegister() {
  const target = main.querySelector('#crew-register-results');
  if (!target) return;
  const scroll = target.querySelector('.table-scroll')?.scrollLeft ?? 0;
  target.innerHTML = crewRegisterResults();
  main.querySelector('#crew-result-count').value = filteredProjectCrews().length + ' z ' + projectCrews.length + ' part';
  target.querySelector('.table-scroll')?.scrollTo(scroll, 0);
}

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
