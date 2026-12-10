'use strict';

const projectRegisterViews = new Map();

function projectRegisterMarkup() {
  return '<div class="project-register" id="project-register">' +
    '<form class="panel filter-bar project-filter-panel" data-project-filters role="search" aria-label="Hledání a filtrování projektů">' +
    '<label class="filter-field"><span>Hledat projekty</span><input name="query" type="search" placeholder="Název, číslo, klient, místo…"></label>' +
    '<button type="reset" class="project-reset">Vymazat filtry</button>' +
    '<details data-project-advanced><summary class="filter-label">Pokročilé filtry <span data-project-filter-count hidden></span></summary>' +
    '<div class="project-filter-fields" data-project-filter-fields></div></details></form>' +
    '<section class="panel project-selection" aria-label="Souhrn vybraných projektů"></section>' +
    '<section class="panel project-registry" aria-labelledby="registry-title">' +
    '<div class="project-registry-head"><div><h2 id="registry-title">Seznam projektů</h2><p data-project-count role="status"></p></div>' +
    '<div class="project-registry-actions"><label>Řazení<select data-project-sort-select></select></label>' +
    '<details data-project-columns><summary>Sloupce</summary><div class="project-column-menu"></div></details></div></div>' +
    '<div class="table-scroll project-registry-scroll" tabindex="0" role="region" aria-label="Tabulka projektů">' +
    '<table class="data-table" aria-label="Zakázky" role="table"><thead role="rowgroup"></thead><tbody role="rowgroup"></tbody></table></div>' +
    '<div class="project-register-empty" data-project-empty hidden><strong></strong><button type="button" class="button" data-project-reset>Vymazat filtry</button></div>' +
    '<div class="project-registry-footer"><span data-project-range></span><div>' +
    '<label>Na stránku<select data-project-size><option>5</option><option>10</option><option>15</option><option>25</option></select></label>' +
    '<nav aria-label="Stránky projektů" data-project-pagination></nav></div></div></section></div>';
}

function mountProjectRegister(root) {
  const has = permissions();
  const canTimeline = allowedProjectSection('harmonogram');
  const canDiary = allowedProjectSection('denik');
  const canDefects = allowedProjectSection('kontrola');
  const canChanges = allowedProjectSection('zmeny');
  const canHandover = allowedProjectSection('predani');
  const read = selector => root.querySelector(selector);
  const fields = read('[data-project-filters]');
  const exportFiltered = main.querySelector('[data-export-filtered-projects]');
  const list = ownedProjects();
  const collator = new Intl.Collator('cs-CZ', { numeric: true, sensitivity: 'base' });
  const calendar = new Intl.DateTimeFormat('cs-CZ', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC' });
  const fullDate = value => value ? calendar.format(new Date(value + 'T12:00:00Z')) : '—';
  const dateLink = (value, href, allowed = true) => value && allowed ? link(fullDate(value), href) : esc(fullDate(value));
  const destination = (name, p, section, permitted) => name ? (permitted ? link(name, projectUrl(p.id, section)) : esc(name)) : '—';
  const finance = (amount, p) => amount ? link(money(amount), projectUrl(p.id, 'finance')) : esc(money(0));
  const countLink = (count, p, section) => count ? link(count, projectUrl(p.id, section)) : '0';
  const normalize = value => String(value ?? '').normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
  const sumAmount = records => records.reduce((sum, item) => sum + item.amount, 0);
  const sourceInvoices = has.billing ? scoped(invoices) : [];
  const sourceEntries = canDiary ? scoped(entries).filter(item => item.online) : [];
  const sourceDefects = canDefects ? scoped(defects) : [];
  const sourceChanges = canChanges ? scoped(changes) : [];
  const data = list.map(p => {
    const bills = sourceInvoices.filter(row => row.p === p.id);
    const pending = bills.filter(invoicePending);
    const diary = sourceEntries.filter(row => row.p === p.id).sort((a, b) => b.date.localeCompare(a.date))[0];
    const handover = canHandover ? handovers.find(row => row.p === p.id) : null;
    const showDeadline = projectAccessAllows(p.id, 'harmonogram');
    const planned = canTimeline && showDeadline ? nextPlanMilestone(p) : null;
    const due = !showDeadline || p.state === 'Předáno' ? '' : planned?.due ?? p.due ?? '';
    return {
      id: p.id, name: p.name, state: p.state, client: p.client, address: p.address, place: p.place, owner: p.owner, phase: p.phase,
      milestone: due ? planned?.name ?? p.next : '', due, diary: diary?.date ?? '', diaryId: diary?.id ?? '', handed: handover?.date ?? '',
      defects: sourceDefects.filter(row => row.p === p.id && !row.done).length,
      changes: sourceChanges.filter(row => row.p === p.id && ['Návrh', 'Čeká na klienta'].includes(row.state)).length,
      price: has.price ? dashboardContract(p) : 0, cost: has.price ? p.cost : 0,
      pending: sumAmount(pending), overdue: sumAmount(pending.filter(invoiceOverdue)),
      received: sumAmount(bills.filter(row => row.state === 'Uhrazeno')),
      offer: has.office ? p.offer ?? '' : '', lead: has.office ? p.lead ?? '' : '',
    };
  });

  const columns = [
    { key: 'name', label: 'Zakázka', render: p => pLink(p.id) + meta(p.id + ' · ' + p.place) },
    { key: 'id', label: 'Číslo', render: p => link(p.id, projectUrl(p.id)) },
    { key: 'state', label: 'Stav', render: p => badge(p.state) },
    { key: 'phase', label: 'Etapa' }, { key: 'owner', label: 'Odpovídá' }, { key: 'client', label: 'Klient' },
    { key: 'place', label: 'Místo' }, { key: 'address', label: 'Adresa' },
    { key: 'milestone', label: 'Další milník', render: p => destination(p.milestone, p, 'harmonogram', canTimeline) },
    { key: 'due', label: 'Termín milníku', render: p => dateLink(p.due, projectUrl(p.id, 'harmonogram'), canTimeline) },
    ...(canDiary ? [{ key: 'diary', label: 'Poslední zápis', render: p => dateLink(p.diary, projectUrl(p.id, 'denik', p.diaryId)) }] : []),
    ...(canDefects ? [{ key: 'defects', label: 'Otevřené vady', number: true, render: p => countLink(p.defects, p, 'kontrola') }] : []),
    ...(canChanges ? [{ key: 'changes', label: 'Vícepráce k řešení', number: true, render: p => countLink(p.changes, p, 'zmeny') }] : []),
    ...(has.price ? [
      { key: 'price', label: 'Smluvní cena', number: true, render: p => finance(p.price, p) },
      { key: 'cost', label: 'Evidované náklady', number: true, render: p => finance(p.cost, p) },
    ] : []),
    ...(has.billing ? [
      { key: 'pending', label: 'Čeká na úhradu', number: true, render: p => finance(p.pending, p) },
      { key: 'overdue', label: 'Po splatnosti', number: true, render: p => finance(p.overdue, p) },
      { key: 'received', label: 'Uhrazeno', number: true, render: p => finance(p.received, p) },
    ] : []),
    ...(canHandover ? [{ key: 'handed', label: 'Datum předání', render: p => dateLink(p.handed, projectUrl(p.id, 'predani')) }] : []),
    ...(has.office ? [
      { key: 'offer', label: 'Přijatá nabídka', render: p => p.offer ? link(p.offer, url('nabidky', p.offer)) : '—' },
      { key: 'lead', label: 'Zdrojová poptávka', render: p => p.lead ? link(p.lead, url('poptavky', p.lead)) : '—' },
    ] : []),
  ];
  const defaults = ['name', 'state', 'owner', 'due', 'defects', 'changes', 'pending'].filter(key => columns.some(column => column.key === key));
  const view = projectRegisterViews.get(role) || {
    visible: new Set(defaults), sort: 'due', order: 'asc', page: 1, size: 15, filters: [],
  };
  projectRegisterViews.set(role, view);
  const rows = new Map();
  const states = [...new Set(list.map(p => p.state))];
  const choices = key => [...new Set(data.map(row => row[key]).filter(Boolean))].sort(collator.compare);
  const selectField = (name, label, all, values) => '<label class="filter-field"><span>' + esc(label) + '</span><select name="' + name + '">' +
    options([['', all], ...values], '') + '</select></label>';
  const inputField = (name, label, type) => '<label class="filter-field"><span>' + esc(label) + '</span><input name="' + name + '" type="' + type + '"' +
    (type === 'number' ? ' min="0" step="1" inputmode="numeric"' : '') + '></label>';

  read('[data-project-filter-fields]').innerHTML =
    '<fieldset><legend class="filter-label">Stav zakázky</legend>' + states.map(state => '<label><input type="checkbox" name="state" value="' +
      esc(state) + '"> ' + esc(state) + '</label>').join('') + '</fieldset>' +
    field('owner', 'Odpovídá', { person: true, required: false, values: [['', 'Všichni'], ...choices('owner')] }) +
    selectField('place', 'Místo', 'Všechna místa', choices('place')) +
    selectField('phase', 'Etapa', 'Všechny etapy', choices('phase')) +
    selectField('deadline', 'Milník', 'Všechny termíny', [['next', 'Do 7 dnů'], ['late', 'Po termínu'], ['none', 'Bez otevřeného milníku']]) +
    inputField('from', 'Termín od', 'date') + inputField('through', 'Termín do', 'date') +
    (canDefects ? selectField('defects', 'Otevřené vady', 'Nezáleží', [['yes', 'S otevřenými vadami'], ['no', 'Bez otevřených vad']]) : '') +
    (has.billing ? selectField('payment', 'Úhrady', 'Všechny stavy', [['pending', 'Čeká na úhradu'], ['late', 'Po splatnosti'], ['none', 'Bez čekajících úhrad']]) : '') +
    (has.price ? inputField('min', 'Smluvní cena od (Kč)', 'number') + inputField('max', 'Smluvní cena do (Kč)', 'number') : '');
  read('[data-project-advanced]').open = matchMedia('(min-width: 46.01rem)').matches;
  for (const input of fields.elements) {
    if (!input.name) continue;
    const values = view.filters.filter(([name]) => name === input.name).map(([, value]) => value);
    if (input.type === 'checkbox') input.checked = values.includes(input.value);
    else if (values.length && (input.tagName !== 'SELECT' || [...input.options].some(option => option.value === values[0]))) input.value = values[0];
  }

  const sortSelect = read('[data-project-sort-select]');
  sortSelect.innerHTML = options(columns.flatMap(column => [
    [column.key + ':asc', column.label + ' · vzestupně'],
    [column.key + ':desc', column.label + ' · sestupně'],
  ]), view.sort + ':' + view.order);
  read('[data-project-size]').value = view.size;
  const table = read('table');
  const tbody = table.tBodies[0];
  const head = table.tHead;
  const columnControl = read('[data-project-columns]');
  const nextWeek = shiftPlanDate(today, 6);

  function results(filters, states) {
    const query = normalize(filters.query).trim();
    return data.filter(p =>
      (!query || normalize([p.name, p.id, p.place, p.address, p.client, p.owner].join(' ')).includes(query)) &&
      (!states.length || states.includes(p.state)) &&
      (!filters.owner || p.owner === filters.owner) && (!filters.phase || p.phase === filters.phase) &&
      (!filters.place || p.place === filters.place) &&
      (!filters.from || (p.due && p.due >= filters.from)) && (!filters.through || (p.due && p.due <= filters.through)) &&
      (!filters.min || p.price >= Number(filters.min)) && (!filters.max || p.price <= Number(filters.max)) &&
      (!filters.defects || (filters.defects === 'yes' ? p.defects > 0 : p.defects === 0)) &&
      (!filters.payment || (filters.payment === 'pending' ? p.pending > 0 : filters.payment === 'late' ? p.overdue > 0 : p.pending === 0)) &&
      (!filters.deadline || (filters.deadline === 'next' ? p.due >= today && p.due <= nextWeek :
        filters.deadline === 'late' ? p.due && p.due < today : !p.due))
    ).sort((a,b) => {
      const first = a[view.sort];
      const second = b[view.sort];
      if (first === '' || second === '') return Number(first === '') - Number(second === '');
      const difference = typeof first === 'number' ? first - second : collator.compare(first, second);
      return difference * (view.order === 'asc' ? 1 : -1);
    });
  }

  function buildColumns() {
    const selected = columns.filter(column => view.visible.has(column.key));
    head.innerHTML = '<tr role="row">' + selected.map(column =>
      '<th scope="col" role="columnheader">' + tableSortButton(column.label, 'data-project-sort="' + column.key + '"') + '</th>').join('') + '</tr>';
    read('.project-column-menu').innerHTML = '<div><strong>Viditelné sloupce</strong><button type="button" class="project-reset" data-project-defaults>Výchozí</button></div>' +
      '<div class="project-column-options">' + columns.map(column => '<label><input type="checkbox" data-project-column="' + column.key + '"' +
        (view.visible.has(column.key) ? ' checked' : '') + (column.key === 'name' ? ' disabled' : '') + '> ' + esc(column.label) + '</label>').join('') + '</div>';
    tbody.replaceChildren();
    rows.clear();
    for (const p of data) {
      const row = document.createElement('tr');
      row.dataset.project = p.id;
      row.setAttribute('role', 'row');
      row.innerHTML = selected.map(column => {
        const value = column.render ? column.render(p) : esc(p[column.key] || '—');
        return column.key === 'name' ? '<th scope="row" role="rowheader">' + value + '</th>' :
          '<td role="cell"' + (column.number ? ' class="number"' : '') + '><span class="project-cell-label">' +
          esc(column.label) + '</span><span class="project-cell-value">' + value + '</span></td>';
      }).join('');
      rows.set(p.id, row);
    }
    table.style.setProperty('--project-table-width', (14 + (selected.length - 1) * 5.5) + 'rem');
  }

  function renderSelection(matches) {
    const summary = read('.project-selection');
    const items = [
      ...(has.price ? [
        ['Smluvní ceny', money(matches.reduce((sum, p) => sum + p.price, 0))],
        ['Evidované náklady', money(matches.reduce((sum, p) => sum + p.cost, 0))],
      ] : []),
      ...(has.billing ? [['Čeká na úhradu', money(matches.reduce((sum, p) => sum + p.pending, 0))]] : []),
      ...(canDefects ? [['Otevřené vady', matches.reduce((sum, p) => sum + p.defects, 0)]] : []),
    ];
    summary.hidden = !items.length;
    summary.innerHTML = items.length ? '<dl>' + items.map(([label, amount]) =>
      '<div><dt>' + esc(label) + '</dt><dd>' + esc(amount) + '</dd></div>').join('') + '</dl>' : '';
  }

  function renderResults() {
    const values = new FormData(fields);
    view.filters = [...values];
    const filters = Object.fromEntries(values);
    const states = values.getAll('state');
    const matches = results(filters, states);
    if (exportFiltered) exportFiltered.disabled = !matches.length;
    const pages = Math.max(1, Math.ceil(matches.length / view.size));
    view.page = Math.min(view.page, pages);
    const start = (view.page - 1) * view.size;
    const shown = matches.slice(start, start + view.size);
    for (const row of Array.from(tbody.children)) if (!shown.some(p => p.id === row.dataset.project)) row.remove();
    for (const p of shown) tbody.append(rows.get(p.id));
    read('.project-registry-scroll').hidden = !matches.length;
    const empty = read('[data-project-empty]');
    empty.hidden = Boolean(matches.length);
    empty.querySelector('strong').textContent =
      (filters.from && filters.through && filters.from > filters.through) || (filters.min && filters.max && Number(filters.min) > Number(filters.max)) ?
        'Počáteční hodnota rozsahu musí být menší nebo stejná jako koncová.' : 'Žádný projekt neodpovídá filtrům.';
    read('[data-project-count]').textContent = 'Nalezeno ' + matches.length + ' z ' + data.length + ' projektů';
    read('[data-project-range]').textContent = matches.length ? (start + 1) + '–' + (start + shown.length) + ' z ' + matches.length : '0 projektů';
    const activeFilters = view.filters.filter(([key, value]) => key !== 'query' && value).length;
    const filterCount = read('[data-project-filter-count]');
    filterCount.hidden = !activeFilters;
    filterCount.textContent = activeFilters;
    for (const control of head.querySelectorAll('[data-project-sort]')) {
      if (control.dataset.projectSort === view.sort) control.parentElement.setAttribute('aria-sort', view.order === 'asc' ? 'ascending' : 'descending');
      else control.parentElement.removeAttribute('aria-sort');
    }
    sortSelect.value = view.sort + ':' + view.order;
    const pagination = read('[data-project-pagination]');
    pagination.hidden = pages <= 1;
    pagination.innerHTML = pages > 1 ?
      '<button class="button" type="button" data-project-page="' + (view.page - 1) + '"' + (view.page === 1 ? ' disabled' : '') + '>Předchozí</button>' +
      '<span aria-current="page">' + view.page + ' / ' + pages + '</span>' +
      '<button class="button" type="button" data-project-page="' + (view.page + 1) + '"' + (view.page === pages ? ' disabled' : '') + '>Další</button>' : '';
    renderSelection(matches);
  }

  fields.addEventListener('input', () => { view.page = 1; renderResults(); });
  exportFiltered?.addEventListener('click', () => {
    const values = new FormData(fields);
    const projectsToExport = results(Object.fromEntries(values), values.getAll('state'))
      .map(item => project(item.id));
    exportProjectReport(projectsToExport, 'prehled-filtrovanych-zakazek.csv');
  });
  fields.addEventListener('submit', event => event.preventDefault());
  fields.addEventListener('reset', () => {
    view.page = 1;
    // The browser restores the form values after dispatching the reset event.
    setTimeout(() => { if (root.isConnected) renderResults(); }, 0);
  });
  sortSelect.addEventListener('change', () => {
    [view.sort, view.order] = sortSelect.value.split(':');
    view.page = 1;
    renderResults();
  });
  read('[data-project-size]').addEventListener('change', event => { view.size = Number(event.target.value); view.page = 1; renderResults(); });
  columnControl.addEventListener('change', event => {
    const key = event.target.dataset.projectColumn;
    if (!key || key === 'name') return;
    if (event.target.checked) view.visible.add(key);
    else view.visible.delete(key);
    buildColumns();
    renderResults();
    columnControl.querySelector('[data-project-column="' + key + '"]')?.focus();
  });
  columnControl.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !columnControl.open) return;
    columnControl.open = false;
    columnControl.querySelector('summary').focus();
  });
  root.addEventListener('click', event => {
    if (columnControl.open && !columnControl.contains(event.target)) columnControl.open = false;
    const control = event.target.closest('button');
    if (!control) return;
    if (control.dataset.projectSort) {
      const key = control.dataset.projectSort;
      view.order = view.sort === key && view.order === 'asc' ? 'desc' : 'asc';
      view.sort = key;
      view.page = 1;
      renderResults();
    }
    if (control.dataset.projectPage) {
      view.page = Number(control.dataset.projectPage);
      const label = control.textContent;
      renderResults();
      const available = [...read('[data-project-pagination]').querySelectorAll('button:not(:disabled)')];
      (available.find(button => button.textContent === label) || available[0])?.focus();
    }
    if (Object.hasOwn(control.dataset, 'projectReset')) {
      fields.reset();
      fields.elements.query.focus();
    }
    if (Object.hasOwn(control.dataset, 'projectDefaults')) {
      view.visible = new Set(defaults);
      buildColumns();
      renderResults();
      columnControl.querySelector('[data-project-defaults]').focus();
    }
  });

  buildColumns();
  renderResults();
}
