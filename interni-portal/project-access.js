'use strict';

const accessAccounts = {
  vedeni: ['Anna Veselá', 'Vedení'], obchod: ['Petra Krátká', 'Obchod / rozpočet'],
  priprava: ['Josef Hájek', 'Projektová příprava'], stavba: ['Martin Vacek', 'Stavbyvedoucí'],
  mistr: ['Petr Havel', 'Mistr'], ucetni: ['Klára Konečná', 'Účetní'], dozor: ['Ivo Kříž', 'Externí dozor'],
};
const accessActions = [['read', 'Zobrazit'], ['write', 'Upravit'], ['approve', 'Schválit']];
const accessAreas = [
  { id: 'diary', name: 'Stavební deník', sections: ['denik', 'stavba'], roles: { stavba: ['read', 'write'], mistr: ['read', 'write'], dozor: ['read', 'write'] }, shared: true },
  { id: 'docs', name: 'Dokumenty a fotky', sections: ['dokumenty', 'fotky'], roles: { stavba: ['read', 'write'], mistr: ['read', 'write'], dozor: ['read'] }, shared: true },
  { id: 'plan', name: 'Harmonogram a úkoly', sections: ['harmonogram'], roles: { stavba: ['read', 'write'], mistr: ['read'] } },
  { id: 'checks', name: 'Vady a kontroly', sections: ['kontrola'], roles: { stavba: ['read', 'write'], mistr: ['read'], dozor: ['read', 'write'] } },
  { id: 'hours', name: 'Docházka', sections: ['dochazka'], roles: { stavba: ['read', 'write', 'approve'], mistr: ['read', 'write'] } },
  { id: 'finance', name: 'Finance a rozpočet', sections: ['finance'], roles: {} },
];
const editableAccessRoles = Object.keys(accessAccounts).filter(person => person !== 'vedeni');
const roleAccessOverrides = new Map();
const accessOverrides = new Map();
const assignmentKey = (person, id) => person + ':' + id;
const readAccess = ['read'];
const editAccess = ['read', 'write'];
const approveAccess = ['read', 'write', 'approve'];
const roleAccessAreas = [
  ...accessAreas.map(area => ({
    ...area,
    roles: {
      ...area.roles,
      obchod: area.id === 'hours' ? [] : readAccess,
      priprava: area.id === 'finance' ? readAccess : editAccess,
      ucetni: readAccess,
    },
  })),
  { id: 'changes', name: 'Vícepráce', sections: ['zmeny'], roles: {
    obchod: approveAccess, priprava: approveAccess, stavba: editAccess, mistr: readAccess, ucetni: readAccess,
  } },
  { id: 'handover', name: 'Přejímky a předání', sections: ['predani'], roles: {
    obchod: readAccess, priprava: editAccess, stavba: editAccess, mistr: readAccess, ucetni: readAccess,
  } },
];
const roleAreaBySection = new Map(roleAccessAreas.flatMap(area => area.sections.map(section => [section, area])));
const grantsFor = (areas, person) => areas.flatMap(area => (area.roles[person] ?? []).map(action => area.id + ':' + action));
const roleAccessDefaults = person => grantsFor(roleAccessAreas, person);
const assignmentCeiling = person => grantsFor(accessAreas, person);
const assignmentDefaults = person => assignmentCeiling(person).filter(value => roleAccessAllows(person, ...value.split(':')));

function roleAccessAllows(person, area, action = 'read') {
  const grants = roleAccessOverrides.get(person);
  if (!grants || !area) return true;
  const configurable = roleAccessAreas.find(item => item.id === area)?.roles[person] ?? [];
  return grants.includes(area + ':read') && (!configurable.includes(action) || grants.includes(area + ':' + action));
}

function projectAccessAllows(id, section, action = 'read') {
  if (!accessible(id)) return false;
  const roleArea = roleAreaBySection.get(section);
  if (roleArea && !roleAccessAllows(role, roleArea.id, action)) return false;
  const grants = accessOverrides.get(assignmentKey(role, id));
  const area = accessAreas.find(item => item.sections.includes(section));
  return !grants || !area || (grants.includes(area.id + ':read') && grants.includes(area.id + ':' + action));
}

const projectMutationRights = {
  'journal-new': ['denik', 'write'],
  'doc-new': ['dokumenty', 'write'],
  'doc-version': ['dokumenty', 'write'],
  'photos-new': ['fotky', 'write'],
  'plan-save': ['harmonogram', 'write'],
  'task-save': ['harmonogram', 'write'],
  'gantt-undo': ['harmonogram', 'write'],
  'plan-remove-review': ['harmonogram', 'write'],
  'plan-remove': ['harmonogram', 'write'],
  'plan-toggle': ['harmonogram', 'write'],
  task: ['harmonogram', 'write'],
  defect: ['kontrola', 'write'],
  control: ['kontrola', 'write'],
  'defect-close': ['kontrola', 'write'],
  'attendance-start': ['dochazka', 'write'],
  'attendance-finish': ['dochazka', 'write'],
  'hours-new': ['dochazka', 'write'],
  'hours-return': ['dochazka', 'approve'],
  'hours-approve': ['dochazka', 'approve'],
  'change-new': ['zmeny', 'write'],
  'change-quote': ['zmeny', 'write'],
  'change-approve': ['zmeny', 'approve'],
  handover: ['predani', 'write'],
};

function projectMutationAllowed(action, id) {
  const right = projectMutationRights[action];
  return !right || !id || projectAccessAllows(id, ...right);
}

function projectLinkAllowed(href) {
  const [, id, section, record, source] = href.split('/');
  const write = record === 'novy' || record === 'nova' || source === 'upravit';
  if (section === 'souhrn' && record === 'harmonogram') {
    return allowedProjectSection('souhrn', id) && allowedProjectSection('harmonogram', id);
  }
  return projectAccessAllows(id, section, write ? 'write' : 'read');
}

function restrictProjectControls(id) {
  if (!roleAccessOverrides.has(role) && !accessOverrides.has(assignmentKey(role, id))) return;
  for (const control of main.querySelectorAll('button[data-action], form[data-form]')) {
    if (!projectMutationAllowed(control.dataset.action || control.dataset.form, id)) control.hidden = true;
  }
  for (const anchor of main.querySelectorAll('a[href^="#projekty/"]')) {
    if (!projectLinkAllowed(anchor.getAttribute('href'))) anchor.hidden = true;
  }
}

const accessFilters = { query: '', state: '', owner: '', sort: 'newest' };
const accessSortOptions = [
  ['newest', 'Od nejnovějších'], ['oldest', 'Od nejstarších'], ['name', 'Název A–Z'],
  ['members-desc', 'Nejvíc přiřazených osob'], ['members-asc', 'Nejméně přiřazených osob'], ['status', 'Podle stavu'],
];
const projectAccessMembers = id => Object.keys(assigned).filter(slot => assigned[slot].includes(id));

function filteredAccessProjects() {
  const { query, state, owner, sort } = accessFilters;
  const search = normalizeSearch(query.trim());
  const newestFirst = (a, b) => leadCollator.compare(b.id, a.id);
  const compare = {
    oldest: (a, b) => newestFirst(b, a),
    name: (a, b) => leadCollator.compare(a.name, b.name),
    'members-desc': (a, b) => projectAccessMembers(b.id).length - projectAccessMembers(a.id).length,
    'members-asc': (a, b) => projectAccessMembers(a.id).length - projectAccessMembers(b.id).length,
    status: (a, b) => leadCollator.compare(a.state, b.state),
  }[sort] ?? newestFirst;
  return ownedProjects().filter(p => (!state || p.state === state) && (!owner || p.owner === owner) &&
    normalizeSearch([p.id, p.name, p.place, p.client].join(' ')).includes(search))
    .sort((a, b) => compare(a, b) || newestFirst(a, b));
}

const accessCount = (items, all = ownedProjects()) => items.length + ' z ' + all.length + ' zakázek';
const accessPageIndex = items => Math.floor(Math.max(0, items.findIndex(p => p.id === location.hash.split('/')[1])) / offerPageSize);

function accessPage(id) {
  const all = ownedProjects();
  if (id && !byId(all, id)) return notFound('pristupy');
  const items = filteredAccessProjects();
  const options = key => [...new Set(all.map(p => p[key]).filter(Boolean))].sort(leadCollator.compare);
  const filters = field('query', 'Hledat zakázky', {
    type: 'search', value: accessFilters.query, placeholder: 'Číslo, název, klient nebo místo', required: false
  }) +
    field('state', 'Stav', { values: [['', 'Všechny stavy'], ...options('state')], value: accessFilters.state, required: false }) +
    field('owner', 'Odpovídá', { person: true, values: [['', 'Všichni'], ...options('owner')], value: accessFilters.owner, required: false }) +
    field('sort', 'Řazení', { values: accessSortOptions, value: accessFilters.sort, required: false });
  return page('Lidé a přístupy', 'Projektový tým, externí dozor a rozsah sdílení na jednotlivých zakázkách.',
    '<div class="offer-workspace">' + offerFilterBar('access-filter', 'Hledání a filtrování zakázek', filters, accessCount(items, all)) +
    '<span id="access-sort-status" class="visually-hidden" role="status"></span>' +
    '<div id="access-results" class="offer-workbench">' + accessResults(items) + '</div></div>',
    button('Oprávnění rolí', 'access-roles') + button('Přidat přístup', 'access-add', '', 'primary'));
}

function accessResults(items) {
  const index = accessPageIndex(items);
  const start = index * offerPageSize;
  const visible = items.slice(start, start + offerPageSize);
  const active = byId(visible, location.hash.split('/')[1]) ?? visible[0];
  const choices = visible.map(p => {
    const members = projectAccessMembers(p.id).length;
    return '<li data-project="' + esc(p.id) + '"><a href="' + url('pristupy', p.id) + '"' +
      (active === p ? ' aria-current="true"' : '') + '><strong>' + esc(p.name) + '</strong>' + meta(p.id + ' · ' + p.place) +
      '<span class="offer-record-summary">' + badge(p.state) + '<strong class="number">' + members +
      (members === 1 ? ' osoba' : members > 1 && members < 5 ? ' osoby' : ' osob') + '</strong></span></a></li>';
  }).join('');
  const list = choices ? '<ul class="offer-records">' + choices + '</ul>' : '<p class="empty">Žádná zakázka neodpovídá filtrům.</p>';
  return panel('Zakázky', list + listPager(index, Math.ceil(items.length / offerPageSize), 'access-page', 'Stránky zakázek')) +
    (active ? accessProject(active) : '');
}

function accessIcon(person, p, action, icon, label, custom = false) {
  return '<button type="button" class="button access-icon' + (custom ? ' has-custom-access' : '') + '" data-action="' + action +
    '" data-id="' + assignmentKey(person, p) + '" title="' + esc(label) + '" aria-label="' + esc(label + ' · ' + accessAccounts[person][0]) +
    '" aria-haspopup="dialog">' + navigationIcon(icon) + '</button>';
}

function accessProject(p) {
  const matches = projectAccessMembers(p.id);
  const section = (title, items) => '<section class="access-members"><h3>' + title + ' ' + meta(items.length) + '</h3>' +
    (items.length ? '<ul>' + items.map(person => {
      const [name, label] = accessAccounts[person];
      return '<li><div class="access-person"><span class="access-initials" aria-hidden="true">' +
        esc(name.split(' ').map(part => part[0]).join('')) + '</span><div><strong>' + esc(name) + '</strong>' + meta(label) + '</div></div>' +
        (person === 'dozor' ? status('Sdílený obsah') : '') + '<div class="access-row-actions">' +
        accessIcon(person, p.id, 'access-permissions', 'accessSettings', 'Oprávnění', accessOverrides.has(assignmentKey(person, p.id))) +
        accessIcon(person, p.id, 'access-revoke', 'trash', 'Odebrat přístup') + '</div></li>';
    }).join('') + '</ul>' : '<p class="muted">Žádné přiřazení.</p>') + '</section>';
  return '<section class="offer-inspector" data-access-project="' + p.id + '" aria-labelledby="access-project-title">' +
    '<header class="offer-record-head"><div><h2 id="access-project-title" tabindex="-1">' + esc(p.name) +
    '</h2><p>' + esc(p.id + ' · ' + p.client + ' · ' + p.place) + '</p></div>' + badge(p.state) +
    '<div class="actions offer-record-actions">' + button('Přidat osobu', 'access-add', p.id) + '</div></header>' +
    '<div class="panel"><div class="panel-head"><h2>Přístupy k zakázce</h2></div>' +
    section('Přiřazený tým', matches.filter(person => person !== 'dozor')) +
    section('Externí přístupy', matches.filter(person => person === 'dozor')) + '</div></section>';
}

function refreshAccessResults(items = filteredAccessProjects(), updateMembers = false) {
  const results = main.querySelector('#access-results');
  if (!results) return;
  const next = document.createElement('template');
  next.innerHTML = accessResults(items);
  const list = results.querySelector('.offer-records');
  const nextList = next.content.querySelector('.offer-records');
  if (list && nextList && !updateMembers) {
    const rows = new Map(Array.from(list.children, row => [row.dataset.project, row]));
    const order = Array.from(nextList.children, row => {
      const current = rows.get(row.dataset.project) ?? row;
      const link = current.firstElementChild;
      if (row.firstElementChild.hasAttribute('aria-current')) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
      return current;
    });
    for (const row of order) {
      if (row.parentElement === list && list.moveBefore) list.moveBefore(row, null);
      else list.append(row);
    }
    for (const row of rows.values()) if (!order.includes(row)) row.remove();
    const pager = results.querySelector('.offer-pager');
    const nextPager = next.content.querySelector('.offer-pager');
    if (pager && nextPager) pager.replaceWith(nextPager);
    else if (nextPager) list.after(nextPager);
    else pager?.remove();
  } else results.firstElementChild.replaceWith(next.content.firstElementChild);
  const inspector = results.querySelector('[data-access-project]');
  const nextInspector = next.content.querySelector('[data-access-project]');
  if (nextInspector) {
    if (!inspector) results.append(nextInspector);
    else if (updateMembers || inspector.dataset.accessProject !== nextInspector.dataset.accessProject) {
      inspector.replaceWith(nextInspector);
    }
  } else inspector?.remove();
  main.querySelector('[data-form="access-filter"] output').value = accessCount(items);
}

function changeAccessPage(direction) {
  const items = filteredAccessProjects();
  const target = items[(accessPageIndex(items) + Number(direction)) * offerPageSize];
  if (!target) return;
  history.replaceState(null, '', url('pristupy', target.id));
  refreshAccessResults(items);
  const pager = main.querySelector('#access-results .offer-pager');
  (pager.querySelector('[data-id="' + direction + '"]:enabled') ?? pager.querySelector('button:enabled'))?.focus();
}

function applyAccessFilter(input) {
  accessFilters[input.name] = input.value;
  const items = filteredAccessProjects();
  const id = location.hash.split('/')[1];
  if (id && !byId(items.slice(0, offerPageSize), id)) history.replaceState(null, '', '#pristupy');
  refreshAccessResults(items);
  if (input.name === 'sort') {
    main.querySelector('#access-sort-status').textContent = 'Řazení zakázek · ' + input.selectedOptions[0].textContent;
  }
}

function showAccessDialog(title, subtitle, content, authorized = permissions().manage) {
  if (!authorized || main.querySelector('#project-access-dialog')) return;
  main.insertAdjacentHTML('beforeend', '<dialog class="plan-dialog project-access-dialog" id="project-access-dialog" aria-labelledby="access-dialog-title">' +
    '<header class="invoice-dialog-head"><div><h2 tabindex="-1" id="access-dialog-title" autofocus>' + esc(title) + '</h2>' +
    (subtitle ? '<p class="muted">' + esc(subtitle) + '</p>' : '') + '</div><form method="dialog"><button class="button">Zavřít</button></form></header>' +
    content + '</dialog>');
  const dialog = main.querySelector('#project-access-dialog');
  dialog.addEventListener('close', () => dialog.remove(), { once: true });
  dialog.showModal();
  return dialog;
}

function addProjectAccess(id) {
  const selectedProject = project(id)?.id ?? main.querySelector('[data-access-project]')?.dataset.accessProject;
  const people = Object.keys(assigned).map(person => ({
    value: person, title: accessAccounts[person][0], detail: accessAccounts[person][1],
  }));
  const jobs = ownedProjects().map(p => ({ value: p.id, title: p.name, detail: p.id + ' · ' + p.place }));
  const searchable = 'showPopover' in HTMLElement.prototype;
  const choices = [
    { name: 'role', label: 'Uživatel', placeholder: 'Vyberte uživatele', search: 'Hledat uživatele', results: 'Uživatelé',
      empty: 'Žádný uživatel nenalezen.', items: people },
    { name: 'p', label: 'Zakázka', placeholder: 'Vyberte zakázku', search: 'Hledat zakázku', results: 'Zakázky',
      empty: 'Žádná zakázka nenalezena.', items: jobs, initial: jobs.find(item => item.value === selectedProject) },
  ];
  const fields = choices.map(({ name, label, placeholder, search, results, items, initial }) => searchable ?
    searchablePicker(name, label, placeholder, search, results, { initial, autofocus: false, required: true }) :
    field(name, label, { values: [['', placeholder], ...items.map(item => [item.value, pickerChoiceLabel(item)])], value: initial?.value })
  ).join('');
  const dialog = showAccessDialog('Přidat přístup', '', form('assignment', fields, 'Přidat přístup', '', { dialog: true }));
  if (!dialog || !searchable) return;
  for (const { name, items, empty } of choices) {
    mountSearchablePicker(dialog, name, query =>
      items.filter(item => normalizeSearch(pickerChoiceLabel(item)).includes(normalizeSearch(query.trim()))), empty);
  }
}

function accessPermissionTable(person, grants, areas = accessAreas, available = assignmentDefaults(person)) {
  return '<div class="table-scroll access-permission-scroll" role="region" aria-label="Oprávnění po částech zakázky" tabindex="0">' +
    '<table class="data-table access-permission-table"><thead><tr><th scope="col">Část zakázky</th>' +
    accessActions.map(([, label]) => '<th scope="col">' + label + '</th>').join('') + '</tr></thead><tbody>' + areas.map(area => {
      return '<tr><th scope="row">' + esc(area.name) + (area.shared && person === 'dozor' ? '<small>Pouze sdílený obsah</small>' : '') +
        '</th>' + accessActions.map(([action, label]) => {
          const value = area.id + ':' + action;
          if (!available.includes(value)) return '<td>—</td>';
          return '<td><label class="access-permission-control"><input type="checkbox" name="permission" value="' + value + '" data-right="' + action +
            '" aria-label="' + esc(area.name + ' · ' + label) + '"' + (grants.includes(value) ? ' checked' : '') +
            (action !== 'read' && !grants.includes(area.id + ':read') ? ' disabled' : '') + '></label></td>';
        }).join('') + '</tr>';
    }).join('') + '</tbody></table></div>';
}

function selectedAccessGrants(raw, ceiling) {
  const requested = new Set(raw.getAll('permission'));
  return ceiling.filter(value => requested.has(value) && requested.has(value.split(':')[0] + ':read'));
}

function openRoleAccess() {
  if (!permissions().manage || main.querySelector('#project-access-dialog')) return;
  const first = editableAccessRoles[0];
  showAccessDialog('Oprávnění rolí', '',
    '<form class="forms" data-form="access-role-save">' +
    field('access-role', 'Role', { values: editableAccessRoles.map(person => [person, accessAccounts[person][1]]), value: first, required: false }) +
    '<p class="access-permission-context" data-role-access-scope></p><div data-access-role-fields></div>' +
    '<div class="actions access-permission-actions"><button type="button" class="button" data-role-access-reset>Výchozí oprávnění</button>' +
    '<button type="submit" class="button primary">Uložit oprávnění rolí</button></div><p role="alert" class="form-error"></p></form>');
  const form = main.querySelector('[data-form="access-role-save"]');
  const picker = form.elements.namedItem('access-role');
  const matrix = form.querySelector('[data-access-role-fields]');
  const scope = form.querySelector('[data-role-access-scope]');
  const drafts = new Map();
  let current = first;
  const capture = () => drafts.set(current, selectedAccessGrants(new FormData(form), roleAccessDefaults(current)));
  const display = () => {
    const defaults = roleAccessDefaults(current);
    const grants = drafts.get(current) ?? roleAccessOverrides.get(current) ?? defaults;
    matrix.innerHTML = accessPermissionTable(current, grants, roleAccessAreas, defaults);
    scope.textContent = Object.hasOwn(assigned, current) ?
      'Platí na všech zakázkách přiřazených této roli. Oprávnění jednotlivce mohou přístup dál zúžit.' :
      'Platí pro tuto roli na všech zakázkách.';
  };
  display();
  picker.focus();
  picker.addEventListener('change', () => {
    capture();
    current = picker.value;
    display();
  });
  form.querySelector('[data-role-access-reset]').addEventListener('click', () => {
    drafts.set(current, roleAccessDefaults(current));
    display();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!permissions().manage) return;
    capture();
    for (const [person, grants] of drafts) {
      const defaults = roleAccessDefaults(person);
      const previous = roleAccessOverrides.get(person) ?? defaults;
      if (grants.length === defaults.length) roleAccessOverrides.delete(person);
      else roleAccessOverrides.set(person, grants);
      if (grants.length !== previous.length || previous.some(value => !grants.includes(value))) {
        addAudit('Oprávnění role upravena · ' + accessAccounts[person][1]);
      }
    }
    form.closest('dialog').close();
    notify('Oprávnění rolí uložena.');
  });
}

function editProjectAccess(key) {
  const [person, id] = key.split(':');
  if (!Object.hasOwn(assigned, person) || !assigned[person].includes(id)) return;
  const [name, label] = accessAccounts[person];
  showAccessDialog('Oprávnění k zakázce', name + ' · ' + project(id).name,
    '<p class="access-permission-context">Role <strong>' + esc(label) + '</strong> určuje dostupné akce. Rozsah můžeš zúžit pro tuto zakázku.</p>' +
    '<form class="forms" data-form="access-permission-save" data-id="' + key + '"><div data-access-permission-fields>' +
    accessPermissionTable(person, accessOverrides.get(key) ?? assignmentDefaults(person)) + '</div><div class="actions access-permission-actions">' +
    '<button type="button" class="button" data-action="access-defaults" data-id="' + key + '">Podle role</button>' +
    '<button class="button primary">Uložit oprávnění</button></div><p role="alert" class="form-error"></p></form>');
}

function confirmProjectAccessRevoke(key) {
  const [person, id] = key.split(':');
  if (!Object.hasOwn(assigned, person) || !assigned[person].includes(id)) return;
  showAccessDialog('Odebrat přístup', accessAccounts[person][0] + ' · ' + project(id).name,
    '<p>Uživateli se odebere přiřazení k této zakázce.</p>' + form('access-revoke-save', '', 'Odebrat přístup', key, { dialog: true }));
}

function saveProjectAccess(key, data, revoke = false) {
  const [person, id] = key.split(':');
  if (!permissions().manage || !Object.hasOwn(assigned, person) || !assigned[person].includes(id)) return;
  const ceiling = assignmentCeiling(person);
  const previous = accessOverrides.get(key) ?? ceiling;
  if (revoke) {
    assigned[person] = assigned[person].filter(value => value !== id);
    accessOverrides.delete(key);
    accessChanged(id, 'Přístup odebrán · ' + accessAccounts[person][0], 'access-revoke', key);
    return;
  }
  const defaults = assignmentDefaults(person);
  const useRoleDefaults = main.querySelector('[data-form="access-permission-save"]')?.hasAttribute('data-use-role-defaults');
  const grants = useRoleDefaults ? ceiling : [...previous.filter(value => !defaults.includes(value)), ...selectedAccessGrants(data, defaults)];
  if (grants.length === ceiling.length) accessOverrides.delete(key);
  else accessOverrides.set(key, grants);
  const changed = grants.length !== previous.length || previous.some(value => !grants.includes(value));
  accessChanged(id, changed ? 'Oprávnění upravena · ' + accessAccounts[person][0] : '', 'access-permissions', key);
}

function accessChanged(id, text, action = 'access-add', key = id) {
  if (text) {
    addAudit('Anna Veselá · ' + text + ' · ' + id);
    notify(text);
  }
  main.querySelector('#project-access-dialog')?.close();
  history.replaceState(null, '', url('pristupy', id));
  const items = filteredAccessProjects();
  if (byId(items, id)) refreshAccessResults(items, true);
  else {
    Object.assign(accessFilters, { query: '', state: '', owner: '' });
    render();
  }
  (main.querySelector('[data-action="' + action + '"][data-id="' + CSS.escape(key) + '"]') ??
    main.querySelector('#access-project-title'))?.focus({ preventScroll: true });
}
