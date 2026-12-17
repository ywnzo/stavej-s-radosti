'use strict';

const today = '2026-12-08';
const stages = ['Nová', 'Kontaktováno', 'Schůzka', 'Zaměření', 'Rozpočet', 'Nabídka', 'Vyjednávání', 'Vyhráno', 'Prohráno'];
const projects = [
  { id: 'Z-026', name: 'Rekonstrukce koupelny', place: 'Říčany', client: 'Eva Novotná', address: 'Lipová 18, Říčany', owner: 'Martin Vacek', phase: 'Bourání', next: 'Pokládka dlažby', due: '2026-12-11', value: 245000, cost: 96800, state: 'V realizaci', tasks: [{ name: 'Převzít staveniště', done: true }, { name: 'Potvrdit skladbu podlahy', done: false }, { name: 'Předat revize a předávací protokol', done: false }] },
  { id: 'Z-031', name: 'Rodinný dům pod lesem', place: 'Jevany', client: 'Tomáš Černý', address: 'Lesní 24, Jevany', owner: 'Lenka Müllerová', phase: 'Hrubá stavba', next: 'Kontrola věnce', due: '2026-12-14', value: 4860000, cost: 1785000, state: 'V realizaci', tasks: [{ name: 'Kontrola výztuže', done: false }] },
  { id: 'Z-034', name: 'Přístavba rodinného domu', place: 'Strančice', client: 'Karolína Jelínková', address: 'Na Výsluní 7, Strančice', owner: 'Martin Vacek', phase: 'Příprava', next: 'Předání staveniště', due: '2026-12-18', value: 960000, cost: 12000, state: 'Příprava', tasks: [{ name: 'Rozeslat harmonogram', done: false }] },
];
const leads = [
  { id: 'P-048', name: 'Rekonstrukce přízemí', client: 'Jana Králová', place: 'Úvaly', contact: 'jana.kralova@example.com', source: 'Web', status: 'Nová', owner: 'Petra Krátká', due: today, next: 'Zavolat a domluvit zaměření', note: 'Změna dispozice přízemí a výměna podlah. Klientka má půdorys a fotografie stávajícího stavu.', attachment: 'Půdorys přízemí', history: ['8. 12. · Poptávka přijatá z webu.'] },
  { id: 'P-047', name: 'Hrubá stavba rodinného domu', client: 'Daniel Šimek', place: 'Mnichovice', contact: 'daniel.simek@example.com', source: 'E-mail', status: 'Zaměření', owner: 'Petra Krátká', due: '2026-12-10', next: 'Potvrdit termín prohlídky', note: 'Podklady pro zaměření předané e-mailem.', history: ['7. 12. · Domluva zaměření.'] },
  { id: 'P-046', name: 'Rekonstrukce střechy', client: 'Pavel Dvořák', place: 'Jílové u Prahy', contact: 'pavel.dvorak@example.com', source: 'Telefon', status: 'Nabídka', owner: 'Petra Krátká', due: '2026-12-11', next: 'Ověřit přijetí nabídky', note: 'Výměna krytiny, klempířské prvky a oprava krovu.', history: ['4. 12. · Nabídka připravena.'] },
];
const offers = [{ id: 'N-019', lead: 'P-046', lines: [{ name: 'Pokrývačské a klempířské práce', qty: 1, unit: 185000 }, { name: 'Krytina a spojovací materiál', qty: 1, unit: 102000 }], versions: [], status: 'Odesláno' }];
const entries = [
  { id: 'D-081', p: 'Z-026', date: '2026-12-07', phase: 'Příprava', weather: 'Zataženo, 4 °C', people: '3 osoby', equipment: 'Odsávání prachu', text: 'Převzetí staveniště, zakrytí průchodů a kontrola stávajících rozvodů.', photos: [], online: true, author: 'Martin Vacek', shared: true },
  { id: 'D-080', p: 'Z-031', date: '2026-12-07', phase: 'Hrubá stavba', weather: 'Oblačno, 3 °C', people: '5 osob', equipment: 'Míchačka', text: 'Dokončeno bednění věnce, připravena kontrola výztuže.', photos: [], online: true, author: 'Lenka Müllerová' },
];
const hours = [
  { id: 'H-101', p: 'Z-026', date: '2026-12-07', name: 'Parta Martin · 3 osoby', task: 'Příprava', start: '07:00', end: '15:30', hours: 24, state: 'Ke schválení', online: true },
  { id: 'H-100', p: 'Z-031', date: '2026-12-07', name: 'Parta Lenka · 5 osob', task: 'Bednění', start: '07:00', end: '15:30', hours: 40, state: 'Schváleno', online: true },
];
const changes = [{ id: 'V-014', p: 'Z-026', name: 'Přemístění přívodu vody', text: 'Posun přívodu o 40 cm kvůli novému umístění umyvadla.', price: 5200, days: 0, state: 'Čeká na klienta', evidence: '', entry: '' }];
const invoices = [{ id: 'F-067', p: 'Z-026', title: 'Záloha při zahájení', amount: 73500, type: 'Zálohová', due: '2026-12-09', state: 'Uhrazeno', change: '' }];
const documents = [
  { id: 'DOC-01', p: 'Z-026', name: 'Smlouva o dílo', type: 'Smlouva', version: 2, date: '2026-12-01', share: 'Interní', versions: [{ version: 1, date: '2026-11-25', share: 'Interní' }] },
  { id: 'DOC-02', p: 'Z-026', name: 'Výkres koupelny', type: 'Projekt', version: 3, date: '2026-12-04', share: 'Sdíleno s dozorem', versions: [{ version: 2, date: '2026-11-28', share: 'Interní' }] },
  { id: 'DOC-03', p: 'Z-031', name: 'Statický posudek', type: 'Projekt', version: 1, date: '2026-12-02', share: 'Interní', versions: [] },
];
const defects = [{ id: 'VD-03', p: 'Z-026', name: 'Poškozený práh u vstupu', owner: 'Martin Vacek', due: '2026-12-10', done: false }];
const handovers = [];
const sitePhotos = [];
const controls = [{ id: 'KD-01', p: 'Z-026', date: '2026-12-09', name: 'Kontrola skladby podlahy', text: 'Stavbyvedoucí, projektant a technický dozor.' }];
const audit = [{ date: '8. 12.', text: 'Poptávka P-048 přijata z veřejného webu.' }, { date: '7. 12.', text: 'Martin Vacek uložil zápis D-081.' }];
const cennik = [{ name: 'Bourání příček a obkladů', unit: 'm²', cost: 310, price: 480 }, { name: 'Příprava podkladu', unit: 'm²', cost: 235, price: 385 }, { name: 'Pokládka dlažby', unit: 'm²', cost: 420, price: 680 }, { name: 'Instalatérské práce', unit: 'hod.', cost: 510, price: 790 }];
const assigned = {
  stavba: ['Z-026', 'Z-034', 'Z-035', 'Z-036', 'Z-037', 'Z-039', 'Z-041'],
  mistr: ['Z-026', 'Z-035', 'Z-037', 'Z-046'],
  dozor: ['Z-026', 'Z-035', 'Z-037'],
};
for (const [name, records] of Object.entries({
  projects, leads, offers, entries, hours, changes, invoices, documents, defects,
  handovers, sitePhotos, controls, audit, cennik,
})) {
  records.push(...portalDemo[name]);
}
for (const item of offers) {
  item.version = { number: item.versions.length + 1 };
  item.versions = item.versions.map((lines, index) => ({ number: index + 1, lines }));
}
const roles = {
  vedeni: { office: true, price: true, billing: true, sales: true, manage: true, site: true },
  obchod: { office: true, price: true, billing: true, sales: true },
  priprava: { office: true, price: true, site: true },
  stavba: { site: true },
  mistr: { site: true },
  ucetni: { office: true, price: true, billing: true },
  dozor: { site: true },
};
const navigationItems = [
  ['prehled', 'Dashboard'], ['projekty', 'Projekty'], ['party', 'Party', '#projekty/party'],
  ['poptavky', 'Poptávky'], ['nabidky', 'Rozpočty a nabídky'],
  ['fakturace', 'Fakturační podklady'], ['mzdy', 'Mzdové podklady'],
  ['pristupy', 'Lidé a přístupy'], ['rozsireni', 'Rozšíření'],
];
const projectNavigationItems = [
  ['souhrn', 'Přehled projektu'], ['denik', 'Stavební deník'],
  ['fotky', 'Fotky'], ['kontrola', 'Vady a kontroly'], ['dochazka', 'Docházka'], ['zmeny', 'Vícepráce'],
  ['dokumenty', 'Dokumenty'], ['predani', 'Přejímky a předání'], ['finance', 'Finance'],
];
const projectSections = { ...Object.fromEntries(projectNavigationItems), stavba: 'Dnes na stavbě' };
const journalSections = ['fotky', 'kontrola'];
const projectRecords = { denik: entries, dochazka: hours, zmeny: changes, dokumenty: documents, fakturace: invoices };
const later = [
  ['M8', 'Nákup a sklad', 'Požadavek ze stavby → schválení → objednávka → příjem → výdej na zakázku', 'Přípravář, skladník', 'Požadavek na dlažbu · Říčany'],
  ['M9', 'Technika a vozový park', 'Rezervace → předání → vrácení → revize a náklady', 'Správce techniky', 'Míchačka · rezervace pro Jevany'],
  ['M10', 'Subdodavatelé', 'Výběr profese → přidělení práce → sdílení podkladů → přejímka a hodnocení', 'Projektový manažer', 'Instalatérské práce · Říčany'],
  ['M11', 'Klientský portál', 'Sdílený stav stavby → dokumenty, zprávy a faktury → digitální pas domu', 'Klient, stavbyvedoucí', 'Sdílení harmonogramu a fotek'],
  ['M12', 'Reklamace a servis', 'Nahlášení vady → ověření záruky → řešitel → odstranění a protokol', 'Servis, klient', 'Záruční oprava spáry'],
  ['M13', 'Pokročilý reporting', 'Výběr období → porovnání zakázek → export a pravidelný souhrn', 'Vedení, účetní', 'Vývoj ziskovosti po zakázkách'],
  ['M14', 'Personalistika', 'Zaměstnanec → školení a prohlídky → hlídání platnosti', 'Administrativa', 'Školení BOZP · přehled termínů'],
];

const main = document.querySelector('#workspace');
const roleSelect = document.querySelector('#role');
const toast = document.querySelector('#notification');
let role = 'vedeni';
let offline = false;
let projectId = 'Z-026';
let noticeTimer;
const emptyLeadFilters = { query: '', owner: '', source: '', due: '' };
let leadFilters = emptyLeadFilters;
let leadSort = { key: '', direction: 'ascending' };
let lastBoardMove;
let boardDrag;
let boardStageStart = 0;
const leadBoardOrders = new Map();
const boardResizeObserver = new ResizeObserver(([entry]) => updateBoardWindow(entry.target));
let journalArchives;
let journalArchiveRequest;
let journalArchiveFailed = false;
let savingJournalArchive = false;
let offerLineEdit;
const catalogDrafts = new Map();
let catalogEditing;
let catalogPageIndex = 0;
let catalogPageSize = 8;
let offerCatalogReturn = '#nabidky';
const offerFilters = { query: '', state: '', owner: '' };
let offerSort = 'newest';
const catalogFilters = { query: '', unit: '' };
const archivePhotoUrls = [];
const byId = (list, id) => list.find(item => item.id === id);
const permissions = () => roleAccessAllows(role, 'finance') ? roles[role] : { ...roles[role], price: false, billing: false };
const accessible = id => !assigned[role] || assigned[role].includes(id);
const ownedProjects = () => projects.filter(p => accessible(p.id));
const project = id => byId(projects, id);
const esc = value => String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
const money = value => new Intl.NumberFormat('cs-CZ', { style: 'currency', currency: 'CZK', maximumFractionDigits: 0 }).format(value);
const date = value => value ? new Intl.DateTimeFormat('cs-CZ', { day: 'numeric', month: 'numeric' }).format(new Date(value + 'T12:00:00')) : '—';
const sum = list => list.reduce((total, item) => total + item.qty * item.unit, 0);
const projectUrl = (id, section, ...rest) => {
  const destination = section === 'harmonogram' ? ['souhrn', 'harmonogram'] :
    [['rozpocet', 'fakturace'].includes(section) ? 'finance' : section];
  return '#' + ['projekty', id, ...destination, ...rest].filter(Boolean).join('/');
};
function url(route, id, section, record, source) {
  if (route === 'projekty' || route === 'zakazky') return projectUrl(id, section, record, source);
  if (route === 'stavba') return projectUrl(id || projectId, 'stavba');
  if (route === 'fakturace' && ['nova', 'podklad'].includes(id)) return '#' + [route, id, section].filter(Boolean).join('/');
  if (Object.hasOwn(projectRecords, route) && (id || route !== 'fakturace')) {
    if (['novy', 'nova', 'tisk'].includes(id)) return projectUrl(section || projectId, route, id, record);
    const item = byId(projectRecords[route], id);
    return projectUrl(item?.p || projectId, route, id, section);
  }
  return '#' + [route, id, section, record, source].filter(Boolean).join('/');
}
const jump = (...parts) => { const destination = url(...parts); if (location.hash === destination) render(); else location.hash = destination; };
const link = (label, href, css = '') => '<a href="' + href + '" class="' + css + '">' + esc(label) + '</a>';
const button = (label, action, id = '', css = '') => '<button type="button" class="button ' + css + '" data-action="' + action + '" data-id="' + id + '">' + esc(label) + '</button>';
const primary = (label, href) => link(label, href, 'button primary');
const status = (label, tone = '') => '<span class="status ' + tone + '">' + esc(label) + '</span>';
const tone = label => ['Schváleno', 'Uhrazeno', 'Synchronizováno', 'Přijato klientem', 'Přijato', 'Vyhráno', 'Předáno', 'Uzavřeno'].includes(label) ? 'green' : ['Prohráno', 'Vráceno'].includes(label) ? 'red' : ['Nová', 'Ke schválení', 'Čeká na klienta', 'Čeká na synchronizaci', 'K doplnění'].includes(label) ? 'amber' : '';
const badge = label => status(label, tone(label));
const labelByRoute = { ...Object.fromEntries(navigationItems), reporty: 'Firemní přehledy' };
const counts = items => items.length ? items.length : '0';
const meta = value => '<small>' + esc(value) + '</small>';
const panel = (title, body, extra = '') => '<section class="panel"><div class="panel-head"><h2>' + esc(title) + '</h2>' + extra + '</div>' + body + '</section>';
const body = html => '<div class="panel-body">' + html + '</div>';
const page = (title, sub, content, action = '', back = '') => (back ? link(back[0], back[1], 'back') : '') + '<div class="page-head"><div><h1 tabindex="-1">' + esc(title) + '</h1>' + (sub ? '<p>' + esc(sub) + '</p>' : '') + '</div>' + (action ? '<div class="actions">' + action + '</div>' : '') + '</div>' + content;
const summary = pairs => '<dl class="summary">' + pairs.map(([key, value]) => '<div><dt>' + esc(key) + '</dt><dd>' + esc(value) + '</dd></div>').join('') + '</dl>';
const tableSortButton = (label, attributes, description = 'Řadit podle sloupce') =>
  '<button class="table-sort-button" type="button" ' + attributes + ' aria-description="' + esc(description) + '">' +
  esc(label) + '<span aria-hidden="true"></span></button>';
function table(heads, rows, empty = 'Zatím tu nejsou žádné záznamy.', numeric = []) {
  if (!rows.length) return '<p class="empty">' + esc(empty) + '</p>';
  const alignment = index => numeric.includes(index) ? ' class="number"' : '';
  return '<div class="table-scroll" tabindex="0" role="region" aria-label="Tabulka s údaji"><table class="data-table"><thead><tr>' +
    heads.map((heading, index) => {
      const attributes = '<th scope="col"' + alignment(index);
      if (typeof heading === 'string') return attributes + '>' + esc(heading) + '</th>';
      const sort = heading.direction ? ' aria-sort="' + esc(heading.direction) + '"' : '';
      return attributes + sort + '>' + tableSortButton(heading.label,
        'data-action="' + esc(heading.action) + '" data-id="' + esc(heading.key) + '"', heading.description) + '</th>';
    }).join('') +
    '</tr></thead><tbody>' + rows.map(row => {
      const key = Array.isArray(row) ? '' : ' data-row="' + esc(row.key) + '"';
      const cells = Array.isArray(row) ? row : row.cells;
      return '<tr' + key + '>' + cells.map((value, index) => '<td' + alignment(index) + '>' + value + '</td>').join('') + '</tr>';
    }).join('') + '</tbody></table></div>';
}
const queue = rows => rows.length ? '<ul class="queue">' + rows.map(([title, detail, tail]) => '<li><div>' + title + '<br>' + meta(detail) + '</div><div>' + tail + '</div></li>').join('') + '</ul>' : '<p class="empty">Pro tento pohled je vše vyřízeno.</p>';
const tabs = (links, current, label = 'Sekce záznamu') => '<nav class="tabs" aria-label="' + label + '">' + links.map(([id, name, href]) => '<a href="' + href + '"' + (current === id ? ' aria-current="page"' : '') + '>' + esc(name) + '</a>').join('') + '</nav>';
const options = (values, selected) => values.map(value => { const [key, name] = Array.isArray(value) ? value : [value, value]; return '<option value="' + esc(key) + '"' + (key === selected ? ' selected' : '') + '>' + esc(name) + '</option>'; }).join('');
const field = (name, title, opts = {}) => {
  const { type = 'text', value = '', required = true, wide = false, values, min, max, step, accept, multiple, placeholder, person } = opts;
  const attrs = ' id="field-' + name + '" name="' + name + '"' + (required ? ' required' : '') +
    (placeholder ? ' placeholder="' + esc(placeholder) + '"' : '');
  const control = values ? '<select' + attrs + (person ? ' data-person-picker' : '') + '>' + options(values, value) + '</select>' : type === 'textarea' ? '<textarea' + attrs + ' maxlength="3000">' + esc(value) + '</textarea>' : '<input' + attrs + ' type="' + type + '"' + (type === 'file' ? '' : ' value="' + esc(value) + '"') + (min !== undefined ? ' min="' + min + '"' : '') + (max !== undefined ? ' max="' + max + '"' : '') + (step ? ' step="' + step + '"' : '') + (accept ? ' accept="' + accept + '"' : '') + (multiple ? ' multiple' : '') + '>';
  return '<div class="field' + (wide ? ' wide' : '') + '"><label for="field-' + name + '">' + esc(title) + (required ? ' *' : '') + '</label>' + control + '</div>';
};
const ownerField = (name, label, value, people, required = true) => field(name, label, {
  person: true, required, value, values: [['', 'Vyberte osobu'], ...[...new Set([...people, value].filter(Boolean))].sort(leadCollator.compare)],
});
const form = (action, fields, label, id = '', cancel = '') => {
  const cancelButton = cancel?.dialog ? '<button type="submit" class="button" formmethod="dialog" formnovalidate>Zrušit</button>' :
    cancel ? link('Zpět', cancel, 'button') : '';
  return '<form method="post" class="forms" data-form="' + action + '" data-id="' + id + '"><div class="form-grid">' +
    fields.replace(/\b(id|for)="field-/g, '$1="field-' + action + '-') + '</div><div class="actions"><button type="submit" class="button primary">' +
    esc(label) + '</button>' + cancelButton + '</div><p role="alert" class="form-error"></p></form>';
};
const projectField = (id = projectId) => field('p', 'Zakázka', { values: ownedProjects().map(p => [p.id, p.name + ' · ' + p.place]), value: id });
const fixedProject = p => '<input type="hidden" name="p" value="' + p.id + '">';
const pLink = id => link(project(id)?.name || id, url('zakazky', id));
const fileNames = files => files.map(file => file.name).join(', ');
const stored = entry => entry.online ? badge('Synchronizováno') : '<span class="status amber" data-pending-sync>Čeká na synchronizaci</span>';
const addAudit = text => audit.unshift({ date: date(today), text });
function notify(message) {
  clearTimeout(noticeTimer);
  toast.textContent = message;
  noticeTimer = setTimeout(() => { toast.textContent = ''; }, 4500);
}
function getNext(list, prefix) {
  return prefix + '-' + String(Math.max(0, ...list.map(item => Number(item.id.split('-').at(-1)) || 0)) + 1).padStart(3, '0');
}
function allowed(routeName) {
  if (routeName === 'party') return canViewCrews();
  if (['poptavky', 'nabidky'].includes(routeName)) return permissions().office;
  if (routeName === 'fakturace') return permissions().billing;
  if (routeName === 'mzdy') return ['vedeni', 'ucetni'].includes(role);
  if (routeName === 'finance') return permissions().price || permissions().billing;
  if (routeName === 'pristupy' || routeName === 'rozsireni') return permissions().manage;
  if (routeName === 'zmeny' || routeName === 'dochazka') return role !== 'dozor' && (routeName !== 'dochazka' || role !== 'obchod');
  if (routeName === 'stavba') return permissions().site;
  return true;
}
function denied() {
  return page('Tato část je pro jinou roli', 'Změňte roli v horní liště nebo přejděte na přehled.', '', primary('Na přehled', '#prehled'));
}
function notFound(label) {
  return page('Záznam nebyl nalezen', 'Záznam může být mimo aktuální pohled.', '', primary('Zpět do seznamu', url(label)));
}
function scoped(list, id) {
  const section = list === entries ? 'denik' : list === documents || list === sitePhotos ? 'dokumenty' :
    list === hours ? 'dochazka' : list === defects || list === controls ? 'kontrola' :
    list === invoices ? 'finance' : list === changes ? 'zmeny' : '';
  return list.filter(item => projectAccessAllows(item.p, section) && (!id || id === item.p) && (item.online !== false || item.localRole === role) &&
    (list !== entries || role !== 'dozor' || item.shared || item.localRole === role));
}
const dashboardCellText = value => '<span class="dashboard-cell-text" title="' + esc(value) + '">' + esc(value) + '</span>';
function projectsTable(list = ownedProjects(), showFinances = false) {
  const columns = ['Zakázka', 'Etapa', 'Další milník', 'Odpovídá', 'Stav'];
  if (showFinances) columns.push('Smluvní cena', 'Evidované náklady');
  const cell = showFinances ? dashboardCellText : esc;
  const milestone = p => p.due && allowedProjectSection('harmonogram') ?
    link(milestoneLabel(p), projectUrl(p.id, 'harmonogram'), showFinances ? 'dashboard-cell-text' : '') :
    cell(milestoneLabel(p));
  const rows = list.map(p => [
    link(p.name, url('zakazky', p.id)) + '<br>' + meta(p.id + ' · ' + p.place), cell(p.phase), milestone(p), cell(p.owner), badge(p.state),
    ...(showFinances ? [link(money(dashboardContract(p)), projectUrl(p.id, 'finance')), link(money(p.cost), projectUrl(p.id, 'finance'))] : []),
  ]);
  return table(columns, rows, undefined, showFinances ? [5, 6] : []);
}
function dashboard() {
  const active = ownedProjects().filter(p => p.state !== 'Předáno');
  const openDefects = scoped(defects).filter(item => !item.done).sort((a, b) => a.due.localeCompare(b.due));
  const defectRows = openDefects.map(item => [
    link(item.name, projectUrl(item.p, 'kontrola')), project(item.p).name + ' · ' + item.owner, status('Do ' + date(item.due), 'amber'),
  ]);
  let content;
  let action = primary('Otevřít projekty', '#projekty');
  switch (role) {
    case 'vedeni':
      content = managementDashboard(active);
      break;
    case 'obchod':
      content = salesDashboard();
      action = primary('Nová poptávka', '#poptavky/nova');
      break;
    case 'ucetni':
      content = accountingDashboard();
      if (allowed('fakturace')) action = primary('Fakturační podklady', '#fakturace');
      break;
    case 'dozor':
      content = inspectionDashboard(active, defectRows);
      break;
    default:
      content = deliveryDashboard(active, defectRows);
      if (['stavba', 'mistr'].includes(role)) action = '';
  }
  const dateLine = new Intl.DateTimeFormat('cs-CZ', { dateStyle: 'full', timeZone: 'UTC' }).format(new Date(today));
  return page('Dashboard', roleSelect.selectedOptions[0].textContent + ' · ' + dateLine,
    '<div class="dashboard stack' + (role === 'vedeni' ? '' : ' role-dashboard') + '">' + content + '</div>', action);
}
function dashboardMetrics(items) {
  return '<dl class="dashboard-metrics">' + items.map(([name, value, href, detail]) => '<div><dt>' + esc(name) +
    '</dt><dd>' + (href ? link(value, href) : esc(value)) + (detail ? '<small>' + esc(detail) + '</small>' : '') + '</dd></div>').join('') + '</dl>';
}
const dashboardColumns = (mainPanel, sidePanel) => '<div class="dashboard-columns">' + mainPanel + sidePanel + '</div>';
const dashboardColumn = (...panels) => '<div class="stack">' + panels.join('') + '</div>';
const dashboardStatus = (title, message, action = '') => '<section class="dashboard-status"><div><h2>' + esc(title) +
  '</h2><p>' + esc(message) + '</p></div>' + action + '</section>';
const dashboardPageRange = (index, size, total) => total ?
  (index * size + 1) + '–' + Math.min((index + 1) * size, total) + ' z ' + total : '0 položek';
function dashboardPreview(list, renderPage, pageSize = 5, frame = (content, pager) => content + pager, showRange = false) {
  const firstRange = showRange ? dashboardPageRange(0, pageSize, list.length) : '';
  if (list.length <= pageSize) return frame(renderPage(list), showRange ? '<div class="dashboard-pager"><span>' + firstRange + '</span></div>' : '');
  const pages = Array.from({ length: Math.ceil(list.length / pageSize) }, (_, index) =>
    '<div data-dashboard-page' + (index ? ' inert' : '') + '>' + renderPage(list.slice(index * pageSize, (index + 1) * pageSize)) + '</div>');
  const content = '<div class="dashboard-viewports">' + pages.join('') + '</div>';
  const previous = '<button type="button" class="button" data-action="dashboard-page" data-id="-1" disabled>Předchozí</button>';
  const next = button('Další', 'dashboard-page', '1');
  const label = '<span data-dashboard-page-label aria-live="polite">' + (showRange ? firstRange : 'Strana 1 z ' + pages.length) + '</span>';
  const pager = '<div class="dashboard-pager">' + (showRange ?
    label + '<div class="dashboard-pager-controls">' + previous + next + '</div>' : previous + label + next) + '</div>';
  return '<div class="dashboard-preview"' + (showRange ? ' data-page-size="' + pageSize + '" data-total="' + list.length + '"' : '') +
    '>' + frame(content, pager) + '</div>';
}
const dashboardQueue = (title, rows, empty, action = '') => rows.length ? panel(title, dashboardPreview(rows, queue), action) :
  dashboardStatus(title, empty, action);
function dashboardWorkPanel(title, groups) {
  const typed = groups.map(([type, rows]) => rows.map(row => [...row, type]));
  const longestGroup = Math.max(...typed.map(rows => rows.length));
  const all = Array.from({ length: longestGroup }, (_, index) => typed.map(rows => rows[index]).filter(Boolean)).flat();
  const choices = [['all', 'Vše (' + all.length + ')'], ...groups.map(([label, rows], index) => [String(index), label + ' (' + rows.length + ')'])];
  const filter = '<label class="dashboard-filter"><span>Typ položky</span><select data-role-work-filter>' + options(choices, 'all') + '</select></label>';
  const views = [all, ...typed].map((rows, index) => {
    const body = rows.length ? dashboardPreview(rows, items => '<ul class="role-work-list">' + items.map(([name, context, state, type]) =>
      '<li><div class="role-work-name">' + name + meta(context) + '</div><span class="role-work-type">' + esc(type) +
      '</span><div class="role-work-state">' + state + '</div></li>').join('') + '</ul>', 5, undefined, true) :
      '<p class="empty">Pro tento pohled je vše vyřízeno.</p>';
    return '<div data-role-work-view="' + (index ? index - 1 : 'all') + '"' + (index ? ' hidden' : '') + '>' + body + '</div>';
  }).join('');
  return panel(title, views, filter);
}
const dashboardOpenMilestones = projects => projects.filter(p => projectAccessAllows(p.id, 'harmonogram')).flatMap(p =>
  projectPlan(p).milestones.filter(item => !item.done).map(item => ({ ...item, project: p })));
function dashboardMilestoneRows(projects) {
  return dashboardOpenMilestones(projects).sort((a, b) => a.due.localeCompare(b.due)).slice(0, 5).map(item => [
    link(item.name, projectUrl(item.project.id, 'harmonogram')),
    item.project.name,
    '<time class="dashboard-milestone-date" datetime="' + esc(item.due) + '">' + date(item.due) + '</time>',
  ]);
}
const dashboardContract = p => p.value + scoped(changes, p.id)
  .filter(item => item.state === 'Schváleno').reduce((total, item) => total + item.price, 0);
function dashboardValues(items, variant = '') {
  return '<dl class="panel-body dashboard-values ' + variant + '">' + items.map(([label, amount]) =>
    '<div><dt>' + esc(label) + '</dt><dd>' + esc(amount) + '</dd></div>').join('') + '</dl>';
}
function dashboardLeadStages() {
  const groups = [
    ['Příjem a kontakt', ['Nová', 'Kontaktováno']],
    ['Schůzka až rozpočet', ['Schůzka', 'Zaměření', 'Rozpočet']],
    ['Nabídka a jednání', ['Nabídka', 'Vyjednávání']],
    ['Vyhráno', ['Vyhráno']],
    ['Prohráno', ['Prohráno']],
  ];
  return panel('Poptávky podle fáze', dashboardValues(groups.map(([label, states]) =>
    [label, leads.filter(item => states.includes(item.status)).length]), 'dashboard-lead-values'), link('Nástěnka', '#poptavky/nastenka'));
}
function managementPaymentChart(pending, dates) {
  const values = dates.map(day => {
    const items = pending.filter(item => item.payDue === day);
    return { day, items, amount: items.reduce((total, item) => total + item.amount, 0) };
  });
  const peak = values.reduce((largest, item) => item.amount > largest.amount ? item : largest);
  const step = peak.amount < 3000 ? 1000 : 10 ** Math.floor(Math.log10(peak.amount));
  const limit = 3 * step * Math.max(1, Math.ceil(peak.amount / (3 * step)));
  const compact = new Intl.NumberFormat('cs-CZ', { maximumFractionDigits: 1 });
  const x = index => (index + .5) * 100 / values.length;
  const y = item => (1 - item.amount / limit) * 100;
  const points = values.map((item, index) => x(index) + '% ' + y(item) + '%');
  const area = [x(0) + '% 100%', ...points, x(values.length - 1) + '% 100%'];
  const line = [...points, ...values.map((item, index) => x(index) + '% ' + Math.min(101, y(item) + 1.15) + '%').reverse()];
  const ticks = Array.from({ length: 4 }, (_, index) =>
    '<span>' + compact.format(limit * (3 - index) / 3000) + '</span>').join('');
  const columns = values.map(item => '<button type="button" class="management-chart-day" data-action="payment-day" data-id="' + item.day +
    '" aria-pressed="' + (item === peak) + '" aria-label="' + esc(date(item.day) + ', splatné ' + money(item.amount)) +
    '" style="--position:' + y(item) / 100 + '"><span class="management-chart-marker" aria-hidden="true"></span>' +
    '<span class="management-chart-date" aria-hidden="true">' + Number(item.day.slice(-2)) +
    '.<span class="management-chart-month"> ' + Number(item.day.slice(5, 7)) + '.</span></span></button>').join('');
  const details = values.map(item => '<div class="management-payment-detail" data-payment-detail="' + item.day + '"' +
    (item === peak ? '' : ' hidden') + '><div class="management-selected-day"><time datetime="' + item.day + '">' + date(item.day) +
    '</time><strong>' + money(item.amount) + '</strong></div>' +
    (item.items.length ? '<ul class="management-payment-links">' + item.items.map(invoice =>
      '<li>' + link(invoice.title, url('fakturace', 'podklad', invoice.id)) + '<span>' + money(invoice.amount) + '</span></li>').join('') +
      '</ul>' : '<p class="muted">Pro tento den nejsou evidované splatné podklady.</p>') + '</div>').join('');
  const period = date(dates[0]) + ' – ' + date(dates.at(-1));
  const total = money(values.reduce((sum, item) => sum + item.amount, 0));
  return panel('Očekávané úhrady od zákazníků', '<div class="panel-body management-payment-chart">' +
    '<p class="management-chart-context muted">Podle splatnosti · vystavené doklady</p>' +
    '<div class="management-chart-summary"><div>' + meta('Celkem v období') +
    '<strong class="management-period-total">' + total + '</strong></div>' + meta(period) + '</div>' +
    '<div class="management-chart"><div class="management-chart-axis" aria-hidden="true"><span class="management-chart-unit">tis. Kč</span>' +
    ticks + '</div><div class="management-chart-scale">' +
    '<div class="management-chart-lines" aria-hidden="true"><span></span><span></span><span></span><span></span></div>' +
    '<div class="management-chart-area" style="clip-path:polygon(' + area.join(',') + ')" aria-hidden="true"></div>' +
    '<div class="management-chart-line" style="clip-path:polygon(' + line.join(',') + ')" aria-hidden="true"></div>' +
    '<div class="management-chart-days" role="group" aria-label="Úhrady podle dne">' + columns + '</div></div></div>' +
    '<div aria-live="polite">' + details + '</div></div>',
    link('Fakturační podklady', '#fakturace'));
}

function managementAgenda(active, crews, dates) {
  const from = dates[0];
  const through = dates.at(-1);
  const rows = dashboardOpenMilestones(active).filter(item => item.due >= from && item.due <= through)
    .sort((a, b) => a.due.localeCompare(b.due)).slice(0, 5);
  const milestones = '<ol class="management-timeline">' + (rows.length ? rows.map(item =>
    '<li data-management-milestone><time datetime="' + esc(item.due) + '">' + date(item.due) + '</time><div>' +
    link(item.name, projectUrl(item.project.id, 'harmonogram')) + meta(item.project.name) + '</div></li>').join('') :
    '<li class="muted">V příštích sedmi dnech nejsou žádné otevřené milníky.</li>') + '</ol>';
  const crewsSummary = '<div class="management-crew-note"><strong>Party na stavbě dnes</strong>' +
    (crews.length ? '<ul aria-label="Přítomné party"' + (crews.length > 1 ? ' tabindex="0"' : '') + '>' + crews.map(crew =>
      '<li>' + link(crew.name, projectUrl(crew.p, 'dochazka', crew.id)) + '</li>').join('') + '</ul>' :
    '<p class="muted">Žádný zaznamenaný příchod.</p>') + '</div>';
  return '<div class="management-agenda">' + panel('Nejbližší milníky',
    '<p class="management-agenda-period muted">' + date(from) + ' – ' + date(through) + '</p>' + milestones + crewsSummary,
    link('Projekty', '#projekty')) + '</div>';
}

function managementTodo(billing) {
  const dueLeads = leads.filter(item => item.status === 'Nová' && item.due <= today).map(item =>
    ['Poptávky', item.due, link(item.next, url('poptavky', item.id)), badge('Nová'), item.name]);
  const openDefects = scoped(defects).filter(item => !item.done).map(item =>
    ['Vady', item.due, link(item.name, projectUrl(item.p, 'kontrola')), status('Vada', 'amber'), project(item.p).name]);
  const pendingChanges = scoped(changes).filter(item => ['Návrh', 'Čeká na klienta'].includes(item.state)).map(item =>
    ['Vícepráce', '', link(item.name, projectUrl(item.p, 'zmeny', item.id)), badge(item.state), project(item.p).name]);
  const drafts = billing.filter(item => item.state === 'Rozpracováno').map(item =>
    ['Fakturace', item.due, link(item.title, url('fakturace', 'podklad', item.id)), status('K předání', 'amber'), project(item.p).name]);
  return dueLeads.concat(openDefects, pendingChanges, drafts)
    .sort((a, b) => (a[1] || '9999').localeCompare(b[1] || '9999'));
}

function managementWorkResults(items, renderPage) {
  return dashboardPreview(items, renderPage, 5, (content, pager) =>
    '<div class="management-work-rows">' + content + '</div>' + pager, true);
}

function managementTaskResults(items, type = '') {
  return managementWorkResults(items.filter(item => !type || item[0] === type), rows =>
    table(['Položka', 'Stav', 'Zakázka nebo poptávka', 'Termín'], rows.map(([, due, name, state, context]) =>
      [name, state, dashboardCellText(context), due === today ? 'Dnes' : due ? date(due) : 'Bez termínu']), 'Tomuto filtru neodpovídají žádné položky.', [3]));
}

function managementDashboard(active) {
  const dates = Array.from({ length: 7 }, (_, index) => shiftPlanDate(today, index));
  const billing = scoped(invoices);
  const pending = billing.filter(invoicePending);
  const crews = scoped(hours).filter(item => item.date === today && item.state === 'Na stavbě' && item.online);
  const todo = managementTodo(billing);
  const overdue = invoiceSum(pending.filter(invoiceOverdue));
  const taskFilter = '<label class="dashboard-filter"><span>Typ úkolu</span><select id="management-task-filter">' +
    options([['', 'Vše'], ...new Set(todo.map(item => item[0]))], '') + '</select></label>';
  const projectPanel = panel('Aktivní projekty', managementWorkResults(active, rows => projectsTable(rows, true)), link('Všechny projekty', '#projekty'));
  const taskPanel = panel('K vyřízení', '<div id="management-task-results">' + managementTaskResults(todo) + '</div>', taskFilter);
  return '<div class="management-dashboard">' + dashboardMetrics([
    ['Aktivní zakázky', active.length, '#projekty'],
    ['Otevřené poptávky', leads.filter(item => !['Vyhráno', 'Prohráno'].includes(item.status)).length, '#poptavky'],
    ['Doklady po splatnosti', money(overdue), '#fakturace'],
    ['Party na stavbě dnes', crews.length],
  ]) + '<div class="management-layout">' + managementPaymentChart(pending, dates) + managementAgenda(active, crews, dates) +
    '<div class="management-work-panel management-projects">' + projectPanel + '</div>' +
    '<div class="management-work-panel management-tasks">' + taskPanel + '</div></div></div>';
}
function salesDashboard() {
  const open = leads.filter(item => !['Vyhráno', 'Prohráno'].includes(item.status)).sort((a, b) => a.due.localeCompare(b.due));
  const proposals = offers.filter(item => !projects.some(p => p.offer === item.id));
  const won = leads.filter(item => item.status === 'Vyhráno').length;
  const closed = won + leads.filter(item => item.status === 'Prohráno').length;
  const sources = [...new Set(leads.map(item => item.source))].map(source =>
    [source, leads.filter(item => item.source === source).length]).sort((a, b) => b[1] - a[1]);
  const steps = dashboardQueue('Další kroky u poptávek', open.map(item =>
    [link(item.next, url('poptavky', item.id)), item.name + ' · ' + item.client, status('Do ' + date(item.due), item.due <= today ? 'amber' : '')]),
  'Žádné otevřené poptávky.', link('Poptávky', '#poptavky'));
  const drafts = dashboardQueue('Rozpracované nabídky', proposals.map(item =>
    [link(byId(leads, item.lead)?.name || item.id, url('nabidky', item.id)), item.id + ' · v' + item.version.number, badge(item.status)]),
  'Žádné rozpracované nabídky.');
  return dashboardMetrics([
    ['Otevřené poptávky', open.length, '#poptavky'],
    ['Kontakty na dnešek a po termínu', open.filter(item => item.due && item.due <= today).length],
    ['Hodnota rozpracovaných nabídek', money(proposals.reduce((total, item) => total + sum(item.lines), 0)), '#nabidky'],
    ['Úspěšnost uzavřených poptávek', closed ? Math.round(100 * won / closed) + ' %' : '—'],
  ]) + dashboardColumns(
    dashboardColumn(dashboardLeadStages(), steps),
    dashboardColumn(panel('Zdroje poptávek', dashboardValues(sources, 'dashboard-value-rows')), drafts)
  );
}
function accountingDashboard() {
  const canBill = allowed('fakturace');
  const billing = canBill ? scoped(invoices) : [];
  const payroll = scoped(hours).filter(item => item.online && item.state === 'Schváleno');
  const billed = ['Rozpracováno', 'Předáno účetní', 'Uhrazeno'].map(state =>
    [state, billing.filter(item => item.state === state).reduce((total, item) => total + item.amount, 0)]);
  const outstanding = billing.filter(item => item.state !== 'Uhrazeno').sort((a, b) => a.due.localeCompare(b.due));
  return dashboardMetrics([
    ...(canBill ? [
      ['Rozpracované podklady', money(billed[0][1]), '#fakturace'],
      ['Předáno účetní', money(billed[1][1]), '#fakturace'],
      ['Uhrazené podklady', money(billed[2][1]), '#fakturace'],
    ] : []),
    ['Schválené výkazy', payroll.length, '#mzdy'],
  ]) + dashboardColumns(canBill ? dashboardQueue('Podklady k vyřízení', outstanding.map(item => [
      link(item.title, url('fakturace', 'podklad', item.id)), project(item.p).name + ' · ' + date(item.due), badge(item.state),
    ]), 'Žádné neuhrazené ani rozpracované podklady.') : '',
    dashboardQueue('Schválené výkazy k exportu', payroll.map(item => [
      link(item.name, projectUrl(item.p, 'dochazka', item.id)), project(item.p).name + ' · ' + date(item.date), esc(item.hours + ' hod.'),
    ]), 'Zatím žádné schválené výkazy.', link('Mzdové podklady', '#mzdy')));
}
function inspectionDashboard(active, defectRows) {
  const inspections = scoped(controls).filter(item => item.date >= today).sort((a, b) => a.date.localeCompare(b.date));
  const checks = inspections.map(item => [link(item.name, projectUrl(item.p, 'kontrola')), project(item.p).name, esc(date(item.date))]);
  return dashboardMetrics([['Přidělené projekty', active.length, '#projekty'], ['Otevřené vady', defectRows.length],
    ['Nadcházející kontroly', inspections.length]]) +
    dashboardWorkPanel('Kontroly a vady', [['Kontroly', checks], ['Vady', defectRows]]) +
    panel('Přidělené projekty', dashboardPreview(active, projectsTable), link('Všechny projekty', '#projekty'));
}
function deliveryDashboard(active, defectRows) {
  const field = ['stavba', 'mistr'].includes(role);
  const foreman = role === 'mistr';
  const working = active.filter(p => p.state === 'V realizaci');
  const tasks = active.filter(p => projectAccessAllows(p.id, 'harmonogram')).flatMap(p => p.tasks.filter(task => !task.done).map(task => [
    link(task.name, projectUrl(p.id, 'harmonogram')), p.name, status('Otevřeno'),
  ]));
  const waitingState = foreman ? 'K doplnění' : 'Ke schválení';
  const waiting = scoped(hours).filter(item => item.online && item.state === waitingState);
  if (!field) {
    const states = [...new Set(active.map(p => p.state))].map(state => state + ' ' + active.filter(p => p.state === state).length).join(' · ');
    return dashboardMetrics([['Aktivní projekty', active.length, '#projekty', states], ['Otevřené úkoly', tasks.length],
      ['Otevřené vady', defectRows.length]]) +
      dashboardWorkPanel('K vyřízení', [['Úkoly', tasks], ['Milníky', dashboardMilestoneRows(active)], ['Vady', defectRows]]) +
      panel('Aktivní projekty', dashboardPreview(active, projectsTable), link('Všechny projekty', '#projekty'));
  }
  const coverage = working.filter(p => scoped(foreman ? hours : entries, p.id).some(item => item.date === today)).length;
  const coverageLabel = foreman ? 'Stavby s dnešní docházkou' : 'Stavby s dnešním zápisem';
  const waitingLabel = foreman ? 'Výkazy k doplnění' : 'Výkazy ke schválení';
  const actions = dashboardPreview(active, rows => fieldProjects(rows, foreman), 3, undefined, true);
  const timesheets = waiting.map(item => [
    link(item.name, projectUrl(item.p, 'dochazka', item.id)), project(item.p).name + ' · ' + date(item.date), badge(item.state),
  ]);
  return dashboardMetrics([
    ['Aktivní projekty', active.length, '#projekty'], [coverageLabel, coverage + ' / ' + working.length],
    ['Otevřené vady', defectRows.length], [waitingLabel, waiting.length],
  ]) + panel('Dnes na stavbách', actions) +
    dashboardWorkPanel('K vyřízení', [['Úkoly', tasks], ['Výkazy', timesheets], ['Vady', defectRows]]);
}
function fieldProjects(list, foreman) {
  if (!list.length) return '<p class="empty">Nemáte žádný aktivní přidělený projekt.</p>';
  const rows = list.map(p => {
    const preparing = p.state === 'Příprava';
    const latest = scoped(entries, p.id).find(item => item.date === today);
    const attendance = scoped(hours, p.id).filter(item => item.date === today);
    const active = attendance.some(item => item.state === 'Na stavbě');
    const state = preparing ? badge(p.state) : foreman ? status(active ? 'Parta je na stavbě' : attendance.length ? 'Docházka evidována' : 'Příchod zatím chybí', attendance.length ? 'green' : 'amber') : latest ? stored(latest) : status('Dnešní zápis chybí', 'amber');
    const write = preparing ? projectUrl(p.id, 'harmonogram') : foreman ? projectUrl(p.id, 'dochazka') : latest ? projectUrl(p.id, 'denik', latest.id) : projectUrl(p.id, 'denik', 'novy');
    const action = preparing ? 'Otevřít plán' : foreman ?
      (!projectAccessAllows(p.id, 'dochazka', 'write') || attendance.length && !active ? 'Otevřít docházku' :
        active ? 'Zapsat odchod' : 'Zapsat příchod') : latest ? 'Otevřít dnešní zápis' : 'Nový zápis';
    const addPhoto = projectUrl(p.id, 'fotky');
    return '<li class="field-project-row"><div class="role-work-name">' + link(p.name, projectUrl(p.id)) +
      meta(p.place + ' · ' + (preparing ? milestoneLabel(p) : p.phase)) + '</div><div class="field-project-state">' + state +
      '</div><div class="actions">' + (projectLinkAllowed(write) ? '<a class="button primary" href="' + write +
        '" aria-label="' + esc(action + ' · ' + p.name) + '">' + action + '</a>' : '') +
      (!preparing && projectAccessAllows(p.id, 'fotky', 'write') ? link('Přidat fotku', addPhoto, 'button') : '') +
      (!preparing && !foreman && projectAccessAllows(p.id, 'stavba') ? link('Dnes na stavbě', projectUrl(p.id, 'stavba'), 'button') : '') + '</div></li>';
  });
  return '<ul aria-label="Moje stavby" class="field-project-rows">' + rows.join('') + '</ul>';
}
const normalizeSearch = value => String(value).normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
function filteredLeads() {
  const { query, owner, source, due } = leadFilters;
  const search = normalizeSearch(query);
  return leads.filter(item => {
    if ((owner && item.owner !== owner) || (source && item.source !== source)) return false;
    if (due) {
      if (!item.due || ['Vyhráno', 'Prohráno'].includes(item.status)) return false;
      const period = item.due < today ? 'overdue' : item.due === today ? 'today' : 'upcoming';
      if (due !== period) return false;
    }
    return !search || normalizeSearch([item.name, item.client, item.place, item.status, item.owner, item.source].join(' ')).includes(search);
  });
}
const leadResultCount = found => found.length + ' z ' + leads.length + ' poptávek';
const leadColumns = [
  { key: 'name', label: 'Poptávka' },
  { key: 'source', label: 'Zdroj' },
  { key: 'due', label: 'Další krok', description: 'Řadit podle termínu dalšího kroku' },
  { key: 'owner', label: 'Odpovídá' },
  { key: 'status', label: 'Fáze', description: 'Řadit podle pořadí fází' },
];
const leadCollator = new Intl.Collator('cs', { numeric: true, sensitivity: 'base' });
function sortedLeadList(found) {
  const { key, direction } = leadSort;
  if (!key) return found;
  const multiplier = direction === 'ascending' ? 1 : -1;
  return found.slice().sort((a, b) => {
    if (key === 'status') return (stages.indexOf(a.status) - stages.indexOf(b.status)) * multiplier;
    const first = a[key] || '';
    const second = b[key] || '';
    if (!first || !second) return Number(!first) - Number(!second);
    return leadCollator.compare(first, second) * multiplier;
  });
}
function leadResults(found, mode) {
  if (mode !== 'seznam') return leadBoard(found);
  const headings = leadColumns.map(column => ({
    ...column, action: 'sort-leads', direction: leadSort.key === column.key ? leadSort.direction : ''
  }));
  const rows = sortedLeadList(found).map(item => ({ key: item.id, cells: [
    link(item.name, url('poptavky', item.id, 'seznam')) + '<br>' + meta(item.client + ' · ' + item.place),
    esc(item.source), esc(item.next) + '<br>' + meta(date(item.due)), esc(item.owner), badge(item.status)
  ] }));
  return panel('Evidence poptávek', table(headings, rows, 'Žádná poptávka neodpovídá filtrům.'));
}
function sortLeadList(key) {
  const column = leadColumns.find(item => item.key === key);
  const table = main.querySelector('#lead-results[data-view="seznam"] table');
  if (!column || !table) return;
  const direction = leadSort.key === key && leadSort.direction === 'ascending' ? 'descending' : 'ascending';
  leadSort = { key, direction };
  for (const button of table.tHead.querySelectorAll('[data-action="sort-leads"]')) {
    if (button.dataset.id === key) button.parentElement.setAttribute('aria-sort', direction);
    else button.parentElement.removeAttribute('aria-sort');
  }
  const body = table.tBodies[0];
  const rows = new Map(Array.from(body.rows, row => [row.dataset.row, row]));
  body.append(...sortedLeadList(filteredLeads()).map(item => rows.get(item.id)));
  main.querySelector('#lead-result-count').textContent = 'Seřazeno ' + (direction === 'ascending' ? 'vzestupně' : 'sestupně') +
    ' podle sloupce ' + column.label + '.';
}
function leadList(mode) {
  const found = filteredLeads();
  const view = mode === 'seznam' ? 'seznam' : 'nastenka';
  const search = '<label class="filter-field lead-search"><span>Hledat poptávky</span>' +
    '<input id="lead-query" type="search" name="query" value="' + esc(leadFilters.query) + '" placeholder="Název, klient nebo zdroj"></label>';
  const viewLink = (name, label, href, icon) => '<a href="' + href + '" aria-label="' + label + '" title="' + label + '"' +
    (view === name ? ' aria-current="page"' : '') + '>' + navigationIcon(icon) + '</a>';
  const views = '<div class="filter-field lead-view-control"><span aria-hidden="true">Zobrazení</span><nav class="lead-view-toggle" aria-label="Zobrazení poptávek">' +
    viewLink('nastenka', 'Nástěnka', '#poptavky', 'leadBoard') + viewLink('seznam', 'Seznam', '#poptavky/seznam', 'leadList') + '</nav></div>';
  const values = key => [...new Set(leads.map(item => item[key]).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'cs'));
  const filters = '<div class="lead-filter-fields">' +
    field('owner', 'Odpovídá', { person: true, values: [['', 'Všichni'], ...values('owner')], value: leadFilters.owner, required: false }) +
    field('source', 'Zdroj', { values: [['', 'Všechny'], ...values('source')], value: leadFilters.source, required: false }) +
    field('due', 'Termín dalšího kroku', {
      values: [['', 'Všechny'], ['overdue', 'Po termínu'], ['today', 'Dnes'], ['upcoming', 'Nadcházející']],
      value: leadFilters.due, required: false
    }) + '</div>';
  const reset = '<button type="button" class="button lead-filter-reset" data-action="clear-filter" aria-label="Zrušit filtry" title="Zrušit filtry"' +
    (Object.values(leadFilters).some(Boolean) ? '' : ' disabled') + '>' + navigationIcon('close') + '</button>';
  return page('Poptávky', 'Nová zadání z webu, e-mailu a telefonu.', '<div class="lead-workspace">' +
    '<form class="panel filter-bar lead-filters" data-form="filter" role="search" aria-label="Hledání a filtrování poptávek">' + search + filters + reset + views + '</form>' +
    '<span id="lead-result-count" class="visually-hidden" role="status">' + leadResultCount(found) + '</span>' +
    '<div id="lead-results" class="lead-results" data-view="' + view + '">' + leadResults(found, view) + '</div></div>',
    permissions().sales ? primary('Nová poptávka', '#poptavky/nova') : '');
}
function applyLeadFilters(data) {
  const results = main.querySelector('#lead-results');
  if (!results) return;
  leadFilters = { ...data, query: data.query.trim() };
  const found = filteredLeads();
  boardStageStart = Math.max(0, stages.findIndex(stage => found.some(item => item.status === stage)));
  main.querySelector('.lead-filter-reset').disabled = !Object.values(leadFilters).some(Boolean);
  main.querySelector('#lead-result-count').textContent = leadResultCount(found);
  clearBoardDrag();
  results.innerHTML = leadResults(found, results.dataset.view);
  mountLeadBoard();
}
function orderedBoardLeads(stage) {
  const order = leadBoardOrders.get(stage) || [];
  const positions = new Map(order.map((id, index) => [id, index]));
  return leads.filter(item => item.status === stage).sort((a, b) =>
    (positions.get(a.id) ?? order.length) - (positions.get(b.id) ?? order.length) ||
    a.due.localeCompare(b.due) || a.name.localeCompare(b.name, 'cs'));
}
function leadBoard(found) {
  const editable = permissions().sales;
  const undoLead = lastBoardMove && byId(leads, lastBoardMove.id);
  const canUndo = editable && undoLead && undoLead.status === lastBoardMove.to && undoLead.history[0] === lastBoardMove.entry;
  const visible = new Set(found);
  const grouped = stages.map(stage => [stage, orderedBoardLeads(stage).filter(item => visible.has(item))]);
  const phaseOptions = grouped.map(([stage, items]) => [stage, stage + ' (' + items.length + ')']);
  const toolbar = '<div class="board-toolbar"><label>Přejít na fázi <select id="board-phase">' + options([['', 'Vyberte fázi'], ...phaseOptions], '') + '</select></label>' +
    '<span data-board-range role="status"></span>' +
    (editable ? '<p class="muted board-hint"><span class="board-pointer-hint">Tažením změníte pořadí i fázi. Na bočním okraji se nástěnka posune.</span><span class="board-touch-hint">Fázi i pořadí změníte tlačítkem Přesunout.</span></p>' : '') +
    (canUndo ? button('Vrátit poslední přesun', 'undo-lead-move') : '') + '</div>';
  const phaseButton = (step, label) => '<button type="button" class="button board-phase-arrow" data-action="board-phase-step" data-id="' + step +
    '" aria-label="' + label + '" aria-controls="lead-board"><span aria-hidden="true"></span></button>';
  const columns = grouped.map(([stage, items]) => {
    return '<section class="board-col" role="region" aria-label="Fáze ' + stage + '" data-stage="' + stage + '" hidden><header class="board-col-heading"><h2>' + stage + '</h2><span aria-label="Počet poptávek">' + items.length + '</span></header>' +
      (items.length ? items.map(item => leadCard(item, editable)).join('') : '<p class="board-empty">Žádné poptávky</p>') + '</section>';
  });
  return toolbar + '<div class="board-frame">' + phaseButton(-1, 'Předchozí fáze') + phaseButton(1, 'Další fáze') +
    '<div class="board-drag-edge" data-board-edge="-1" aria-hidden="true"></div><div class="board-drag-edge" data-board-edge="1" aria-hidden="true"></div>' +
    '<div class="board" id="lead-board" tabindex="-1" role="region" aria-label="Obchodní nástěnka">' + columns.join('') + '</div></div>';
}
function updateBoardWindow(board, start = boardStageStart) {
  if (!board?.isConnected) return;
  const visible = Number(getComputedStyle(board).getPropertyValue('--board-visible-columns')) || 1;
  const lastStart = stages.length - visible;
  boardStageStart = Math.max(0, Math.min(start, lastStart));
  const end = boardStageStart + visible;
  const focused = document.activeElement;
  for (const [index, column] of Array.from(board.children).entries()) column.hidden = index < boardStageStart || index >= end;
  const [previous, next] = board.parentElement.querySelectorAll('[data-action="board-phase-step"]');
  previous.disabled = boardStageStart === 0;
  previous.hidden = previous.disabled;
  next.disabled = boardStageStart === lastStart;
  if (focused === previous && previous.disabled) next.focus({ preventScroll: true });
  if (focused === next && next.disabled) previous.focus({ preventScroll: true });
  if (board.contains(focused) && focused.closest('[hidden]')) board.focus({ preventScroll: true });
  const range = visible === 1 ? String(end) : (boardStageStart + 1) + '–' + end;
  const status = board.closest('.lead-workspace').querySelector('[data-board-range]');
  const label = 'Fáze ' + range + ' z ' + stages.length;
  if (status.textContent !== label) status.textContent = label;
}
function mountLeadBoard() {
  boardResizeObserver.disconnect();
  const board = main.querySelector('#lead-board');
  if (!board) return;
  updateBoardWindow(board);
  boardResizeObserver.observe(board);
}
function leadCard(item, editable) {
  const open = !['Vyhráno', 'Prohráno'].includes(item.status);
  const detail = open ? '<div class="lead-next"><span class="muted">Další krok</span><strong>' + esc(item.next) + '</strong></div>' :
    item.lossReason ? '<div class="lead-next"><span class="muted">Důvod prohry</span><strong>' + esc(item.lossReason) + '</strong></div>' : '';
  const contact = open ? status('Do ' + date(item.due), item.due <= today ? 'amber' : '') : '';
  const controls = editable ? '<div class="lead-card-actions"><button type="button" class="button lead-move-button" data-action="move-lead" data-id="' +
    item.id + '" aria-haspopup="dialog" title="Přesunout" aria-label="Přesunout poptávku ' + esc(item.name) + '">' + navigationIcon('leadMove') +
    '</button><span class="lead-grip" draggable="true" aria-hidden="true"></span></div>' : '';
  return '<article class="lead-card" data-lead="' + item.id + '" aria-label="' + esc(item.name) + '"><div class="lead-card-head"><div><h3>' + link(item.name, url('poptavky', item.id, 'nastenka')) + '</h3><p class="muted">' + esc(item.client + ' · ' + item.place) + '</p></div>' +
    controls + '</div>' + detail + '<div>' + meta(item.owner + ' · ' + item.source) + '</div>' +
    '<div class="lead-card-footer">' + contact + badge(item.status) + '</div></article>';
}
function leadBrief(item) {
  const note = item.note?.trim();
  const showNote = note && note.replace(/\.$/, '') !== item.next?.trim().replace(/\.$/, '');
  const brief = (showNote ? '<div><dt>Zadání</dt><dd>' + esc(note) + '</dd></div>' : '') +
    (item.attachment ? '<div><dt>Podklad</dt><dd>' + esc(item.attachment) + '</dd></div>' : '');
  return summary([['Kontakt', item.contact || '—'], ['Zdroj', item.source || '—']]) +
    (brief ? '<dl class="lead-contact-brief">' + brief + '</dl>' : '');
}
const leadHistoryRows = item => item.history.length ?
  '<ol class="lead-history-list">' + item.history.map(entry => {
    const [day, ...text] = entry.split(' · ');
    return text.length ? '<li><span>' + esc(day) + '</span><p>' + esc(text.join(' · ')) + '</p></li>' :
      '<li><p>' + esc(entry) + '</p></li>';
  }).join('') + '</ol>' : '<p class="muted">Zatím bez záznamů.</p>';
function leadWorkflow(item) {
  const lostNote = '<div data-lead-loss class="wide"' + (item.status === 'Prohráno' ? '' : ' hidden') + '>' +
    field('lossReason', 'Důvod prohry', { value: item.lossReason || '', required: false }) + '</div>';
  return permissions().sales ?
    form('lead-update', field('status', 'Fáze', { values: stages, value: item.status }) +
      ownerField('owner', 'Odpovídá', item.owner, leads.map(lead => lead.owner)) +
      field('next', 'Další krok', { value: item.next, wide: true }) +
      field('due', 'Termín', { type: 'date', value: item.due }) + lostNote, 'Uložit změny', item.id) :
    summary([['Fáze', item.status], ['Odpovídá', item.owner], ['Další krok', item.next], ['Termín', date(item.due)],
      ...(item.lossReason ? [['Důvod prohry', item.lossReason]] : [])]);
}
function leadOfferLinks(linkedOffers, activeOffer) {
  if (!linkedOffers.length) return '';
  return '<section class="lead-detail-offers" aria-labelledby="lead-offers-title"><h2 id="lead-offers-title">Rozpočty a nabídky</h2>' +
    '<ul class="lead-offer-list">' + linkedOffers.map(offer => {
      const current = currentOfferVersion(offer);
      const open = activeOffer === offer.id ?
        '<form method="dialog"><button class="link-button" aria-label="Zpět k nabídce ' + esc(offer.id) + '">' + esc(offer.id) + '</button></form>' :
        link(offer.id, url('nabidky', offer.id));
      return '<li><div class="lead-offer-label">' + open + meta(offerVersionLabel(current)) + '</div>' +
        badge(offer.status) + '<strong class="number">' + offerMoney(sum(offer.lines)) + '</strong></li>';
    }).join('') + '</ul></section>';
}
function leadDialogContent(item, forOffer = false) {
  let action = '';
  let content = '';
  if (item) {
    const linkedOffers = offers.filter(value => value.lead === item.id);
    const related = projects.find(value => value.lead === item.id);
    const activeOffer = main.querySelector('[data-active-offer]')?.dataset.activeOffer;
    action = related ? primary('Otevřít zakázku', url('zakazky', related.id)) :
      !linkedOffers.length && permissions().sales ? button('Založit rozpočet', 'create-offer', item.id, 'primary') : '';
    content = '<div class="lead-detail-layout"><section class="lead-detail-contact" aria-labelledby="lead-brief-title">' +
      '<h2 id="lead-brief-title">Kontakt a zadání</h2><div data-lead-brief>' + leadBrief(item) + '</div></section>' +
      leadOfferLinks(linkedOffers, activeOffer) +
      '<section class="lead-detail-workflow" aria-labelledby="lead-workflow-title"><h2 id="lead-workflow-title">Zpracování poptávky</h2>' +
      leadWorkflow(item) + '</section><section class="lead-detail-history" aria-labelledby="lead-history-title">' +
      '<h2 id="lead-history-title">Komunikace</h2><div data-lead-history>' + leadHistoryRows(item) + '</div>' +
      (permissions().sales ? '<details class="lead-note"><summary>Přidat poznámku</summary>' +
        form('contact-note', field('text', 'Poznámka k hovoru nebo e-mailu', { wide: true, type: 'textarea' }), 'Uložit poznámku', item.id) +
        '</details>' : '') + '</section></div>';
  } else {
    content = '<div class="lead-create-content">' + form('lead-new',
      field('name', 'Název poptávky', { wide: true }) + field('client', 'Jméno klienta') +
      field('contact', 'Telefon nebo e-mail') + field('place', 'Místo stavby') +
      field('source', 'Zdroj', { values: ['Telefon', 'E-mail', 'Web', 'Osobně'], value: 'Telefon' }) +
      field('due', 'Příští kontakt', { type: 'date', value: today }) + field('attachment', 'Podklad', { type: 'file', required: false }) +
      field('note', 'Popis zadání', { type: 'textarea', wide: true }), forOffer ? 'Založit poptávku a nabídku' : 'Založit poptávku') + '</div>';
  }
  return '<header class="lead-dialog-header"><div><h1 id="lead-preview-title" tabindex="-1" autofocus>' +
    esc(item?.name || 'Nová poptávka') + '</h1>' +
    (item ? '<p class="lead-dialog-meta">' + esc(item.id + ' · ' + item.client + ' · ' + item.place) + '</p>' : '') +
    '<p class="lead-dialog-feedback" role="status"></p></div>' + (action ? '<div class="lead-dialog-action">' + action + '</div>' : '') +
    '<form method="dialog" class="lead-dialog-close"><button type="submit" class="button offer-line-icon" title="Zavřít" aria-label="Zavřít">' +
    navigationIcon('close') + '</button></form></header>' + content;
}
function showLeadDetail(id, opener = document.activeElement, forOffer = false) {
  const item = byId(leads, id);
  const creating = id === 'nova' && permissions().sales;
  if ((!item && !creating) || !allowed('poptavky') || main.querySelector('#lead-preview-dialog')) return;
  const openerSelector = opener?.matches('a[href]') ? 'a[href="' + CSS.escape(opener.getAttribute('href')) + '"]' :
    opener?.matches('[data-action="offer-lead-preview"]') ? '[data-action="offer-lead-preview"][data-id="' + CSS.escape(id) + '"]' : '';
  main.insertAdjacentHTML('beforeend', '<dialog class="plan-dialog lead-detail-dialog" id="lead-preview-dialog" aria-labelledby="lead-preview-title">' +
    leadDialogContent(item, forOffer) + '</dialog>');
  const dialog = main.querySelector('#lead-preview-dialog');
  if (forOffer) dialog.dataset.createOffer = '';
  dialog.addEventListener('close', () => {
    dialog.remove();
    if (!dialog.dataset.refresh) return;
    render();
    const restored = openerSelector ? main.querySelector(openerSelector) : null;
    (restored?.getClientRects().length ? restored : main.querySelector('#lead-board, h1:not([id])'))?.focus({ preventScroll: true });
  }, { once: true });
  mountPersonPickers(dialog);
  dialog.showModal();
}
function leadDetailChanged(item, message, action) {
  const dialog = main.querySelector('#lead-preview-dialog');
  if (!dialog) return changed(message, action === 'lead-new' ? ['poptavky', item.id] : []);
  addAudit(message);
  dialog.dataset.refresh = 'true';
  if (action === 'lead-new') {
    dialog.innerHTML = leadDialogContent(item);
    mountPersonPickers(dialog);
    dialog.querySelector('h1').focus();
  } else {
    dialog.querySelector('[data-lead-history]').innerHTML = leadHistoryRows(item);
    const updatedForm = dialog.querySelector('[data-form="' + action + '"]');
    updatedForm.removeAttribute('data-dirty');
    updatedForm.querySelector('.form-error').textContent = '';
    if (action === 'contact-note') updatedForm.reset();
    else dialog.querySelector('[data-lead-brief]').innerHTML = leadBrief(item);
  }
  dialog.querySelector('.lead-dialog-feedback').textContent = message;
}
const offerStatuses = ['Rozpracováno', 'Schváleno', 'Odesláno', 'Přijato klientem'];
const offerSortOptions = [
  ['newest', 'Od nejnovějších'],
  ['oldest', 'Od nejstarších'],
  ['name', 'Název A–Z'],
  ['price-desc', 'Cena od nejvyšší'],
  ['price-asc', 'Cena od nejnižší'],
  ['status', 'Podle stavu'],
];
const offerPageSize = 8;
const offerMoneyFormatter = new Intl.NumberFormat('cs-CZ', { style: 'currency', currency: 'CZK', minimumFractionDigits: 0, maximumFractionDigits: 2 });
const offerMoney = value => offerMoneyFormatter.format(value);
function filteredOffers() {
  const { query, state, owner } = offerFilters;
  const search = normalizeSearch(query);
  const newestFirst = (a, b) => leadCollator.compare(b.id, a.id);
  const compare = {
    oldest: (a, b) => newestFirst(b, a),
    name: (a, b) => leadCollator.compare(byId(leads, a.lead)?.name ?? a.id, byId(leads, b.lead)?.name ?? b.id),
    'price-desc': (a, b) => sum(b.lines) - sum(a.lines),
    'price-asc': (a, b) => sum(a.lines) - sum(b.lines),
    status: (a, b) => offerStatuses.indexOf(a.status) - offerStatuses.indexOf(b.status),
  }[offerSort] || newestFirst;
  return offers.filter(item => {
    const lead = byId(leads, item.lead);
    const group = projects.some(p => p.offer === item.id) ? 'project' : item.status;
    return (!state || group === state) && (!owner || lead?.owner === owner) &&
      normalizeSearch([item.id, lead?.name, lead?.client, lead?.place].join(' ')).includes(search);
  }).sort((a, b) => compare(a, b) || newestFirst(a, b));
}
function offerPageIndex(items) {
  const activeId = location.hash.split('/')[1];
  return Math.floor(Math.max(0, items.findIndex(item => item.id === activeId)) / offerPageSize);
}
function listPager(pageIndex, pageCount, action, label) {
  if (pageCount <= 1) return '';
  return '<nav class="dashboard-pager offer-pager" aria-label="' + esc(label) + '">' +
    '<button type="button" class="button" data-action="' + action + '" data-id="-1"' + (pageIndex === 0 ? ' disabled' : '') + '>Předchozí</button>' +
    '<span aria-current="page" aria-label="Strana ' + (pageIndex + 1) + ' z ' + pageCount + '">' + (pageIndex + 1) + ' / ' + pageCount + '</span>' +
    '<button type="button" class="button" data-action="' + action + '" data-id="1"' + (pageIndex + 1 === pageCount ? ' disabled' : '') + '>Další</button></nav>';
}
function offerWorkspaceContent(items) {
  const pageIndex = offerPageIndex(items);
  const pageCount = Math.ceil(items.length / offerPageSize);
  const start = pageIndex * offerPageSize;
  const visible = items.slice(start, start + offerPageSize);
  const active = byId(visible, location.hash.split('/')[1]) || visible[0];
  const list = visible.length ? '<ul class="offer-records">' + visible.map(item => {
    const lead = byId(leads, item.lead);
    return '<li><a href="' + url('nabidky', item.id) + '"' + (active === item ? ' aria-current="true"' : '') + '><strong>' +
      esc(lead?.name || item.id) + '</strong>' + meta(item.id + ' · ' + (lead?.client || '')) +
      '<span class="offer-record-summary">' + badge(item.status) + '<strong class="number">' + offerMoney(sum(item.lines)) +
      '</strong></span></a></li>';
  }).join('') + '</ul>' : '<p class="empty">Žádná nabídka neodpovídá filtrům.</p>';
  const pager = listPager(pageIndex, pageCount, 'offer-page', 'Stránky nabídek');
  return '<div class="offer-workbench">' + panel('Nabídky', list + pager) +
    (active ? offerDetail(active.id) : '') + '</div>';
}
function offerList(id) {
  if (id && !byId(offers, id)) return notFound('nabidky');
  const items = filteredOffers();
  const owners = [...new Set(leads.filter(lead => offers.some(item => item.lead === lead.id)).map(lead => lead.owner).filter(Boolean))].sort(leadCollator.compare);
  const filters = field('query', 'Hledat nabídky', {
    type: 'search', value: offerFilters.query, required: false, placeholder: 'Číslo nabídky, název nebo klient'
  }) +
    field('state', 'Stav', { values: [['', 'Všechny stavy'], ...offerStatuses, ['project', 'Převedeno na zakázku']], value: offerFilters.state, required: false }) +
    field('owner', 'Odpovídá', { person: true, values: [['', 'Všichni'], ...owners], value: offerFilters.owner, required: false }) +
    field('sort', 'Řazení', { values: offerSortOptions, value: offerSort, required: false });
  return page('Rozpočty a nabídky', 'Připravujte rozpočty, spravujte verze a sledujte stav nabídek.', '<div class="offer-workspace">' +
    offerFilterBar('offer-filter', 'Hledání a filtrování nabídek', filters, offerCount(items)) +
    '<span id="offer-sort-status" class="visually-hidden" role="status"></span>' +
    '<div id="offer-results">' + offerWorkspaceContent(items) + '</div></div>', button('Ceník', 'open-catalog') +
    (permissions().sales ? button('Nová nabídka', 'open-offer-create', '', 'primary') : ''));
}
function showOfferCreate() {
  if (!permissions().sales || main.querySelector('#offer-create-dialog')) return;
  const linkedLeads = new Set([...offers, ...projects].map(item => item.lead));
  const eligibleLeads = leads.filter(item => !linkedLeads.has(item.id));
  const choices = eligibleLeads.map(item => ({ value: item.id, title: item.name, detail: item.client + ' · ' + item.id }));
  const searchable = choices.length > 8 && 'showPopover' in HTMLElement.prototype;
  const picker = searchable ? searchablePicker('lead', 'Poptávka', 'Vyberte poptávku', 'Hledat poptávku', 'Poptávky') :
    field('lead', 'Poptávka', { wide: true, values: [['', 'Vyberte poptávku'], ...choices.map(choice => [choice.value, pickerChoiceLabel(choice)])] });
  const chooser = eligibleLeads.length ?
    form('offer-create', picker, 'Vytvořit nabídku', '', { dialog: true }) :
    '<p class="muted">Všechny evidované poptávky už mají nabídku nebo zakázku.</p>';
  main.insertAdjacentHTML('beforeend', '<dialog class="plan-dialog offer-create-dialog" id="offer-create-dialog" aria-labelledby="offer-create-title">' +
    '<h2 id="offer-create-title">Nová nabídka</h2>' + chooser + '<div class="actions offer-create-new-lead">' +
    button('Založit novou poptávku', 'offer-create-lead') +
    (eligibleLeads.length ? '' : '<form method="dialog"><button class="button">Zrušit</button></form>') + '</div></dialog>');
  const dialog = main.querySelector('#offer-create-dialog');
  if (searchable) {
    mountSearchablePicker(dialog, 'lead', query => choices.filter(choice =>
      normalizeSearch(pickerChoiceLabel(choice)).includes(normalizeSearch(query.trim()))), 'Žádná poptávka nenalezena');
  } else dialog.querySelector('select, button').autofocus = true;
  dialog.addEventListener('close', () => dialog.remove(), { once: true });
  dialog.showModal();
}
const offerCount = items => items.length + ' z ' + offers.length + ' nabídek';
const catalogCount = items => items.length + ' z ' + cennik.length + ' položek';
function offerFilterBar(action, label, fields, count) {
  return '<form class="panel filter-bar offer-toolbar" role="search" aria-label="' + label + '" data-form="' + action + '">' +
    fields.replace(/\b(id|for)="field-/g, '$1="field-' + action + '-') + '<output>' + esc(count) + '</output></form>';
}
function catalogItems(query, unit = '') {
  const search = normalizeSearch(query.trim());
  return cennik.map((item, index) => ({ item, index }))
    .filter(({ item }) => (!unit || item.unit === unit) && normalizeSearch(item.name).includes(search))
    .sort((a, b) => leadCollator.compare(a.item.name, b.item.name));
}
const catalogUnitOptions = () => [['', 'Všechny jednotky'], ...[...new Set(cennik.map(item => item.unit))].sort(leadCollator.compare)];
function catalogResults(items) {
  const pageCount = Math.ceil(items.length / catalogPageSize);
  catalogPageIndex = Math.max(0, Math.min(catalogPageIndex, pageCount - 1));
  const start = catalogPageIndex * catalogPageSize;
  return catalogTable(items.slice(start, start + catalogPageSize)) +
    listPager(catalogPageIndex, pageCount, 'catalog-page', 'Stránky ceníku');
}
function showCatalog() {
  if (!allowed('nabidky') || main.querySelector('#catalog-dialog')) return;
  const firstItem = catalogPageIndex * catalogPageSize;
  catalogPageSize = matchMedia('(max-width: 42rem), (max-height: 46rem)').matches ? 5 : 8;
  catalogPageIndex = Math.floor(firstItem / catalogPageSize);
  const items = catalogItems(catalogFilters.query, catalogFilters.unit);
  const filters = field('query', 'Hledat položky', { type: 'search', value: catalogFilters.query, required: false, placeholder: 'Název položky' }) +
    field('unit', 'Jednotka', { values: catalogUnitOptions(), value: catalogFilters.unit, required: false });
  main.insertAdjacentHTML('beforeend', '<dialog class="plan-dialog catalog-dialog" id="catalog-dialog" aria-labelledby="catalog-dialog-title" data-page-size="' + catalogPageSize + '">' +
    '<header class="offer-preview-header"><div><h1 id="catalog-dialog-title">Ceník</h1><p>Nákupní a prodejní ceny bez DPH.</p>' +
    '<p class="catalog-feedback" role="status"></p></div>' +
    '<form method="dialog"><button class="button">Zavřít</button></form></header><div class="offer-workspace">' +
    offerFilterBar('catalog-filter', 'Hledání v ceníku', filters, catalogCount(items)) +
    '<section class="panel" id="catalog-results" aria-label="Položky ceníku">' +
    catalogResults(items) + '</section></div></dialog>');
  const dialog = main.querySelector('#catalog-dialog');
  dialog.querySelector('[name="query"]').autofocus = true;
  dialog.addEventListener('close', () => dialog.remove(), { once: true });
  dialog.showModal();
}
function refreshCatalog(message = '') {
  const dialog = main.querySelector('#catalog-dialog');
  if (!dialog) return;
  const items = catalogItems(catalogFilters.query, catalogFilters.unit);
  const results = dialog.querySelector('#catalog-results');
  const left = results.querySelector('.table-scroll')?.scrollLeft || 0;
  results.innerHTML = catalogResults(items);
  const nextScroll = results.querySelector('.table-scroll');
  if (nextScroll) nextScroll.scrollLeft = left;
  dialog.querySelector('output').value = catalogCount(items);
  dialog.querySelector('.catalog-feedback').textContent = message;
}
const inlineLineInput = (formId, values, name, label, attrs = '') => '<input form="' + formId + '" class="offer-line-input" name="' +
  name + '" aria-label="' + esc(label) + '" value="' + esc(values[name]) + '" required' + attrs + '>';
function lineIconButton(icon, label, { action, key, accessibleLabel = label } = {}) {
  const attributes = action ? 'type="button" class="button offer-line-icon" data-action="' + action + '" data-id="' + esc(key) + '"' :
    'type="submit" class="button primary offer-line-icon"';
  return '<button ' + attributes + ' title="' + esc(label) + '" aria-label="' + esc(accessibleLabel) + '">' + navigationIcon(icon) + '</button>';
}
function inlineLineForm(formId, key, cancelAction, action = formId) {
  return '<form id="' + formId + '" method="post" data-form="' + action + '" data-id="' + esc(key) +
    '"><div class="offer-line-actions">' + lineIconButton('check', 'Uložit') +
    lineIconButton('close', 'Zrušit', { action: cancelAction, key }) + '</div><p role="alert" class="form-error"></p></form>';
}
function catalogTable(items) {
  const editable = permissions().sales;
  const rows = items.map(({ item, index }) => {
    const columns = ['<strong>' + esc(item.name) + '</strong>', esc(item.unit), offerMoney(item.cost), offerMoney(item.price)];
    if (!editable) return columns;
    if (catalogEditing !== index) {
      return [...columns, '<div class="offer-line-actions">' + lineIconButton('pencil', 'Upravit', {
        action: 'edit-catalog-line', key: index, accessibleLabel: 'Upravit položku ' + item.name
      }) + '</div>'];
    }
    const formId = 'catalog-update-' + index;
    const values = catalogDrafts.get(index) || item;
    const input = (name, label, attrs) => inlineLineInput(formId, values, name, label, attrs);
    const price = ' type="number" min="0" step="0.01"';
    return [input('name', 'Název položky'), input('unit', 'Jednotka položky'), input('cost', 'Nákupní cena', price),
      input('price', 'Prodejní cena', price), inlineLineForm(formId, String(index), 'cancel-catalog-line', 'catalog-update')];
  });
  return '<div class="offer-catalog-table">' + table(['Položka', 'Jednotka', 'Nákupní cena', 'Prodejní cena', ...(editable ? ['Úprava'] : [])],
    rows, 'Žádná položka neodpovídá filtrům.', [2, 3]) + '</div>';
}
const offerQuantity = line => esc(line.qty) + (line.measure ? ' ' + esc(line.measure) : '');
function editableBudgetRow(offer, line, index) {
  const key = offer.id + ':' + index;
  const total = offerMoney(line.qty * line.unit);
  if (offerLineEdit?.line !== line) {
    return [esc(line.name), offerQuantity(line), offerMoney(line.unit), total, '<div class="offer-line-actions">' +
      lineIconButton('pencil', 'Upravit', { action: 'edit-offer-line', key, accessibleLabel: 'Upravit položku ' + line.name }) +
      lineIconButton('trash', 'Odebrat', { action: 'remove-line', key, accessibleLabel: 'Odebrat položku ' + line.name }) + '</div>'];
  }
  const values = offerLineEdit.values || line;
  const input = (name, label, attrs) => inlineLineInput('offer-line-update', values, name, label, attrs);
  const draftTotal = values.qty !== '' && values.unit !== '' ? offerMoney(Number(values.qty) * Number(values.unit)) : '—';
  return [
    input('name', 'Název položky'), input('qty', 'Množství', ' type="number" min="0.01" step="0.01"') +
      (line.measure ? meta(line.measure) : ''),
    input('unit', 'Jednotková cena bez DPH', ' type="number" min="0" step="0.01"'),
    '<output id="offer-line-total">' + draftTotal + '</output>',
    inlineLineForm('offer-line-update', key, 'cancel-offer-line'),
  ];
}
function offerBudgetPanel(item, editable) {
  const rows = item.lines.map((line, index) => editable ? editableBudgetRow(item, line, index) :
    [esc(line.name), offerQuantity(line), offerMoney(line.unit), offerMoney(line.qty * line.unit)]);
  const lineTable = table(['Položka', 'Množství', 'Jednotková cena', 'Celkem', ...(editable ? ['Úprava'] : [])], rows, undefined, [1, 2, 3]);
  const budgetActions = editable ? '<div class="actions">' + button('Přidat z ceníku', 'pick-catalog-line', item.id) +
    button('Přidat vlastní položku', 'add-manual-offer-line', item.id) + '</div>' : '';
  return panel('Položky rozpočtu', '<div class="offer-budget">' + lineTable + '</div>' +
    '<div class="offer-total"><span>Celkem bez DPH</span><strong class="number">' + offerMoney(sum(item.lines)) + '</strong></div>', budgetActions);
}
function offerDetail(id) {
  const item = byId(offers, id);
  if (!item) return notFound('nabidky');
  const lead = byId(leads, item.lead);
  const p = projects.find(value => value.offer === id);
  const editable = permissions().sales && item.status === 'Rozpracováno';
  let action = '';
  if (permissions().sales) {
    if (p) action = primary('Otevřít zakázku', url('zakazky', p.id));
    else if (item.status === 'Přijato klientem') action = button('Založit zakázku', 'convert', id, 'primary');
    else if (item.status === 'Odesláno') action = button('Zaznamenat přijetí klientem', 'accept-offer', id, 'primary');
    else if (item.status === 'Schváleno') action = button('Označit jako odeslané', 'send-offer', id, 'primary');
    else action = button('Interně schválit', 'approve-offer', id, 'primary');
  }
  const relations = '<section class="panel offer-relations" aria-label="Vazby"><h2>Vazby</h2>' +
    '<div class="offer-source"><button type="button" class="link-button" aria-haspopup="dialog" data-action="offer-lead-preview" data-id="' +
    esc(lead.id) + '">Poptávka ' + esc(lead.id) + '</button>' +
    (p ? link('Zakázka ' + p.id, url('projekty', p.id)) : '') + '</div>' +
    '<dl><dt>Odpovídá</dt><dd>' + esc(lead.owner || '—') + '</dd></dl></section>';
  return '<section class="offer-inspector" aria-label="Detail nabídky" data-active-offer="' + esc(id) + '"><header class="offer-record-head"><div>' +
    '<h2 tabindex="-1">' + esc(lead.name) + '</h2><p>' + esc(id + ' · ' + lead.client + ' · ' + lead.place) +
    '</p></div>' + badge(item.status) + '<div class="actions offer-record-actions">' + button('Náhled nabídky', 'offer-preview', id) +
    action + '</div></header>' + offerBudgetPanel(item, editable) + offerVersionsPanel(item) + relations + '</section>';
}
const canManageOfferVersions = item => permissions().sales && !projects.some(p => p.offer === item.id);
const currentOfferVersion = item => ({ ...item.version, status: item.status, lines: item.lines, current: true });
const offerVersionLabel = version => 'v' + version.number + (version.name ? ' · ' + version.name : '');
function findOfferVersion(key) {
  const [id, number] = key.split(':');
  const item = byId(offers, id);
  if (!item) return {};
  const version = item.version.number === Number(number) ? currentOfferVersion(item) :
    item.versions.find(record => record.number === Number(number));
  return { item, version };
}
function offerVersionsPanel(item) {
  const editable = canManageOfferVersions(item);
  const currentTotal = sum(item.lines);
  const rows = [currentOfferVersion(item), ...item.versions.slice().reverse()].map(version => {
    const key = item.id + ':' + version.number;
    const total = sum(version.lines);
    const difference = total - currentTotal;
    const amount = !version.current && difference ? '<small>' + (difference > 0 ? '+' : '−') +
      offerMoney(Math.abs(difference)) + ' vůči aktuální</small>' : '';
    const versionIcon = (icon, label, action, accessibleLabel) =>
      lineIconButton(icon, label, { action, key, accessibleLabel });
    const code = 'v' + version.number;
    const actions = versionIcon('eye', 'Náhled', 'offer-version-preview', 'Náhled verze ' + code) +
      (editable ? versionIcon('pencil', 'Upravit údaje', 'offer-version-edit', 'Upravit údaje verze ' + code) : '') +
      (editable && !version.current ?
        versionIcon('copy', 'Použít jako základ', 'offer-version-new', 'Použít verzi ' + code + ' jako základ') +
        versionIcon('trash', 'Odstranit', 'offer-version-remove', 'Odstranit verzi ' + code) : '');
    return '<li class="offer-version-row" data-version-number="' + version.number + '" tabindex="-1"><div class="offer-version-copy">' +
      '<div class="offer-version-label"><strong>' + esc(offerVersionLabel(version)) + '</strong>' +
      (version.current ? status('Aktuální') : '') + (version.status ? badge(version.status) : '') + '</div>' +
      (version.note ? '<p>' + esc(version.note) + '</p>' : '') + '</div>' +
      '<div class="offer-version-amount number"><strong>' + offerMoney(total) + '</strong>' + amount + '</div>' +
      '<div class="actions offer-version-actions">' + actions + '</div></li>';
  }).join('');
  const create = editable ? button('Nová verze', 'offer-version-new', item.id + ':' + item.version.number, 'primary') : '';
  return '<section class="panel offer-versions" aria-label="Verze nabídky"><div class="panel-head"><h2>Verze nabídky</h2>' +
    create + '</div><ul class="offer-version-list">' + rows + '</ul></section>';
}
function showOfferPreview(id, archivedVersion) {
  const item = byId(offers, id);
  if (!item || !allowed('nabidky') || main.querySelector('#offer-preview-dialog')) return;
  const lead = byId(leads, item.lead);
  const version = archivedVersion || currentOfferVersion(item);
  main.insertAdjacentHTML('beforeend', '<dialog class="plan-dialog offer-preview-dialog" id="offer-preview-dialog" aria-labelledby="offer-preview-title">' +
    '<header class="offer-preview-header"><div><h1 id="offer-preview-title">Nabídka ' + esc(id) + '</h1><p>' +
    esc(lead.client + ' · ' + lead.place + ' · ' + offerVersionLabel(version)) + '</p></div>' +
    '<div class="actions">' + button('Tisk / uložit jako PDF', 'print', '', 'primary') +
    '<form method="dialog"><button class="button" autofocus>Zavřít</button></form></div></header>' +
    '<div class="stack">' + panel('Zadání', body('<p>' + esc(lead.note) + '</p>')) + offerBudgetPanel(version, false) + '</div></dialog>');
  const dialog = main.querySelector('#offer-preview-dialog');
  dialog.addEventListener('close', () => {
    dialog.remove();
    if (location.hash === url('nabidky', id, 'tisk')) {
      history.replaceState(null, '', url('nabidky', id));
      main.querySelector('[data-action="offer-preview"]')?.focus({ preventScroll: true });
    }
  }, { once: true });
  dialog.showModal();
}
function showOfferVersionEditor(key, action) {
  const { item, version } = findOfferVersion(key);
  if (!version || !canManageOfferVersions(item) || main.querySelector('#offer-version-dialog')) return;
  const creating = action === 'offer-version-create';
  const removing = action === 'offer-version-delete';
  if (removing && version.current) return;
  if (creating && !version.lines.length) return notify('Nejdřív přidejte položku rozpočtu.');
  const title = creating ? 'Nová verze' : removing ? 'Odstranit verzi' : 'Upravit údaje verze';
  const message = creating ? 'Základ nové verze: ' + offerVersionLabel(version) + '.' :
    removing ? 'Verze ' + offerVersionLabel(version) + ' bude odstraněna z historie nabídky.' : offerVersionLabel(version);
  const fields = removing ? '' :
    field('name', 'Název verze', { value: creating ? '' : version.name, required: false, wide: true }) +
    field('note', 'Interní poznámka', { type: 'textarea', value: creating ? '' : version.note, required: false, wide: true });
  const submitLabel = creating ? 'Vytvořit verzi' : removing ? 'Odstranit verzi' : 'Uložit';
  main.insertAdjacentHTML('beforeend', '<dialog class="plan-dialog offer-version-dialog" id="offer-version-dialog" aria-labelledby="offer-version-title">' +
    '<h2 id="offer-version-title">' + title + '</h2><p>' + esc(message) + '</p>' +
    form(action, fields, submitLabel, key, { dialog: true }) + '</dialog>');
  const dialog = main.querySelector('#offer-version-dialog');
  dialog.querySelector(removing ? '[formmethod="dialog"]' : 'input').autofocus = true;
  dialog.addEventListener('close', () => dialog.remove(), { once: true });
  dialog.showModal();
}
function openOfferLineDialog(id, fromCatalog) {
  const item = byId(offers, id);
  if (!item || !permissions().sales || item.status !== 'Rozpracováno' || main.querySelector('#offer-line-dialog')) return;
  const title = fromCatalog ? 'Přidat z ceníku' : 'Přidat vlastní položku';
  const searchCatalog = fromCatalog && cennik.length > 8 && 'showPopover' in HTMLElement.prototype;
  const fields = fromCatalog ? catalogPicker(searchCatalog) :
    field('name', 'Položka', { wide: true }) + field('unit', 'Jednotková cena bez DPH', { type: 'number', min: 0, step: 0.01 });
  main.insertAdjacentHTML('beforeend', '<dialog class="plan-dialog offer-line-dialog" id="offer-line-dialog" aria-labelledby="offer-line-dialog-title">' +
    '<h2 id="offer-line-dialog-title">' + title + '</h2>' + form(fromCatalog ? 'offer-catalog' : 'offer-line',
      fields + field('qty', 'Množství', { type: 'number', value: 1, min: 0.01, step: 0.01 }), 'Přidat do rozpočtu', id, { dialog: true }) +
    '</dialog>');
  const dialog = main.querySelector('#offer-line-dialog');
  if (searchCatalog) mountSearchablePicker(dialog, 'catalog', query => catalogItems(query).map(({ item, index }) =>
    ({ value: String(index), title: item.name, detail: offerMoney(item.price) + ' / ' + item.unit })), 'Žádná položka nenalezena');
  else dialog.querySelector('select, input').autofocus = true;
  dialog.addEventListener('close', () => dialog.remove(), { once: true });
  dialog.showModal();
}
const catalogChoiceLabel = item => item.name + ' · ' + offerMoney(item.price) + ' / ' + item.unit;
function catalogPicker(searchable) {
  if (!searchable) {
    const values = [['', 'Vyberte položku'], ...catalogItems('').map(({ item, index }) => [String(index), catalogChoiceLabel(item)])];
    return field('catalog', 'Ceníková položka', { values });
  }
  return searchablePicker('catalog', 'Ceníková položka', 'Vyberte položku', 'Hledat položku', 'Položky ceníku');
}
function projectList() {
  const actions = (canViewCrews() ? link('Party', '#projekty/party', 'button') : '') + (permissions().sales ? link('Přijaté nabídky', '#nabidky', 'button') : '') +
    button('Export přehledu do CSV', 'report-export') +
    '<button type="button" class="button" data-export-filtered-projects>Export filtrovaných do CSV</button>';
  return page('Projekty', 'Příprava, realizace i předané stavby.', projectRegisterMarkup(), actions);
}
const allowedProjectSection = (key, id) => allowed(key) &&
  (id ? projectAccessAllows(id, key) : roleAccessAllows(role, roleAreaBySection.get(key)?.id)) &&
  (role !== 'dozor' || ['souhrn', 'denik', 'kontrola', 'dokumenty'].includes(key));
function navigationIcon(key) {
  return navigationIcons[key] ? '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + navigationIcons[key] + '</svg>' : '';
}
function navigationLink(key, label, href, current = '') {
  return '<li><a class="nav-link" href="' + href + '"' + (current ? ' aria-current="' + current + '"' : '') + '>' +
    navigationIcon(key) + '<span>' + esc(label) + '</span></a></li>';
}
const firstProjectSection = p => allowedProjectSection('denik', p.id) ? 'denik' : 'souhrn';
function projectNavigation(p, section = firstProjectSection(p), record) {
  const active = section === 'stavba' ? 'denik' : section;
  const inJournal = allowedProjectSection('denik', p.id);
  return link('Zpět', '#projekty', 'company-back') + '<p class="project-nav-name" id="project-nav-name">' + esc(p.name) +
    '</p><ul aria-labelledby="project-nav-name">' + projectNavigationItems
    .filter(([key]) => allowedProjectSection(key, p.id) && (!inJournal || !journalSections.includes(key)))
    .map(([key, label]) => navigationLink(key, label, projectUrl(p.id, key),
      active === key && allowedProjectSection(section, p.id) ? (section === key && (!record || section === 'souhrn') ? 'page' : 'location') : '')).join('') + '</ul>';
}
function projectRecordView(p, section, record, source) {
  if (section === 'finance' && !allowed('fakturace')) return denied();
  if (section === 'denik' && record === 'archiv') return journalArchive(p, source);
  if (section === 'denik' && record === 'tisk') return journalPrint(p, source);
  const list = section === 'finance' ? invoices : projectRecords[section];
  if (!list) return notFound('projekty');
  const create = record === (['denik', 'dokumenty'].includes(section) ? 'novy' : 'nova');
  if ((create || source === 'upravit') && !projectAccessAllows(p.id, section, 'write')) return denied();
  const item = !create && byId(list, record);
  if (!create && item?.p !== p.id) return notFound('projekty');
  switch (section) {
    case 'denik': return journalDetail(record);
    case 'dochazka': return create ? hoursForm(p.id) : hoursDetail(record, source === 'upravit');
    case 'zmeny': return create ? changeForm(p.id, source) : changeDetail(record);
    case 'dokumenty': return create ? docForm(p.id) : docDetail(record);
    case 'finance': return create ? invoiceForm(p.id, source) : invoiceDetail(record);
  }
}
function projectDetail(id, section, record, source) {
  const p = project(id);
  if (!p) return notFound('projekty');
  if (!accessible(id)) return denied();
  section ??= firstProjectSection(p);
  if (!Object.hasOwn(projectSections, section) || !allowedProjectSection(section, id)) return denied();
  const overviewTimeline = section === 'souhrn' && record === 'harmonogram';
  if (overviewTimeline && !allowedProjectSection('harmonogram', id)) return denied();
  projectId = id;
  const isRecord = record && !overviewTimeline;
  const projectName = isRecord ? link(p.name, projectUrl(id), 'project-name') :
    '<h1 class="project-name" tabindex="-1">' + esc(p.name) + '</h1>';
  const header = '<header class="project-masthead"><div><div class="project-path">' + link('Zpět', '#projekty', 'mobile-project-back') +
    '<span>' + esc(p.id) + '</span></div>' + projectName +
    '<div class="project-masthead-meta"><span>' + esc(p.place) + '</span><span>' + esc(p.phase) + '</span></div></div>' + badge(p.state) + '</header>';
  const frame = content => '<div class="project-frame" data-project-id="' + esc(p.id) + '"' +
    (section === 'denik' ? ' data-journal' : section === 'souhrn' ? ' data-project-overview' : '') + '>' +
    header + '<div class="project-content">' + content + '</div></div>';
  if (isRecord) return frame(projectRecordView(p, section, record, source));
  const views = {
    denik: () => journalList(p), stavba: () => site(p), fotky: () => projectPhotos(p), kontrola: () => quality(p),
    dochazka: () => hoursList(id), zmeny: () => changeList(id), dokumenty: () => docList(id),
    finance: () => '<div class="stack">' + (permissions().price ? projectBudget(p) : '') +
      (permissions().billing ? invoiceList(id) : '') + '</div>',
    predani: () => handoverPanel(p), souhrn: () => projectOverview(p),
  };
  let actions = '';
  if (section === 'denik') {
    actions = link('Archiv deníku', projectUrl(id, 'denik', 'archiv'), 'button') +
      (permissions().site && role !== 'dozor' ? link('Dnes na stavbě', projectUrl(id, 'stavba'), 'button') : '') +
      (permissions().site && projectAccessAllows(id, 'denik', 'write') ? journalDialogLink('Nový denní zápis', id, 'novy', undefined, 'button primary') : '');
  } else if (section === 'stavba') {
    actions = link('Zpět na deník', projectUrl(id, 'denik'), 'button');
  }
  return frame('<div class="project-section-heading"><h2 tabindex="-1">' + esc(projectSections[section]) + '</h2>' +
    (actions ? '<div class="actions">' + actions + '</div>' : '') + '</div>' + views[section]());
}
const boardPages = new Map();
const boardSelectedSizes = new Map();
const boardPageSizes = { plan: 6, tasks: 2, defects: 2, controls: 2 };
const boardNames = { plan: 'harmonogramu', tasks: 'úkolů', defects: 'vad', controls: 'kontrol' };
function boardTemplate(markup) {
  const template = document.createElement('template');
  template.innerHTML = markup;
  return template.content;
}

function boardPagerButton(key, direction) {
  const previous = direction < 0;
  const label = (previous ? 'Předchozí strana ' : 'Další strana ') + boardNames[key];
  return '<button type="button" class="button" data-board-step="' + direction + '" aria-label="' + label + '" title="' + label + '">' +
    '<span aria-hidden="true">' + (previous ? '‹' : '›') + '</span></button>';
}

function boardPage(card, requested) {
  const key = card.dataset.boardPanel;
  const rows = [...card.querySelectorAll('[data-board-row]')];
  const size = boardPageSize(key);
  const page = Math.max(0, Math.min(requested, Math.ceil(rows.length / size) - 1));
  const start = page * size;
  rows.forEach((row, index) => { row.hidden = index < start || index >= start + size; });
  boardPages.set(card.dataset.boardProject + ':' + key, page);
  card.dataset.boardPage = page;
  card.dataset.boardSize = size;
  const pager = card.querySelector('.board-pager');
  if (pager) {
    pager.querySelector('select').value = String(size);
    pager.querySelector('[data-board-range]').textContent = (start + 1) + '–' + Math.min(start + size, rows.length) + ' z ' + rows.length;
    const previous = pager.querySelector('[data-board-step="-1"]');
    const next = pager.querySelector('[data-board-step="1"]');
    previous.disabled = page === 0;
    next.disabled = start + size >= rows.length;
    pager.querySelector('[data-board-navigation]').hidden = rows.length <= size;
  }
}

function boardPageSize(key) {
  return boardSelectedSizes.get(key) ??
    (key === 'plan' && matchMedia('(max-width: 46rem)').matches ? 3 : boardPageSizes[key]);
}

function boardSizeChoices(key) {
  return key === 'plan' ? [3, 6, 10, 15] : [2, 3, 5, 10, 15];
}

function paginateBoard(card, list, key, p) {
  card.dataset.boardPanel = key;
  card.dataset.boardProject = p.id;
  const rows = list ? [...list.children] : [];
  rows.forEach(row => row.setAttribute('data-board-row', ''));
  if (rows.length) {
    const pager = '<nav class="board-pager" aria-label="Stránky ' + boardNames[key] + '">' +
      '<span data-board-range role="status"></span>' +
      '<div class="board-pager-controls"><label>Na stránku<span class="visually-hidden"> (' + boardNames[key] +
      ')</span><select data-board-page-size>' + options(boardSizeChoices(key).map(String), String(boardPageSize(key))) + '</select></label>' +
      '<div data-board-navigation>' + boardPagerButton(key, -1) + boardPagerButton(key, 1) + '</div></div></nav>';
    card.insertAdjacentHTML('beforeend', pager);
  }
  boardPage(card, boardPages.get(p.id + ':' + key) ?? 0);
}

function pagedOverviewTasks(markup, p) {
  const view = boardTemplate(markup);
  const root = view.firstElementChild;
  const panel = root.querySelector('.panel');
  const list = panel.querySelector('.project-task-list');
  for (const row of list?.children ?? []) {
    const name = row.querySelector('[data-project-task] + span');
    name.title = name.textContent;
    const description = row.querySelector('.project-task-description');
    if (description) description.title = description.textContent;
    const subtasks = row.querySelector('.project-subtask-list');
    if (!subtasks) continue;
    const boxes = [...subtasks.querySelectorAll('input[type="checkbox"]')];
    const names = boxes.map(box => box.nextElementSibling.textContent).join(', ');
    const count = '<span class="board-subtask-count" title="' + esc(names) + '">Podúkoly ' +
      boxes.filter(box => box.checked).length + '/' + boxes.length + '</span>';
    subtasks.insertAdjacentHTML('beforebegin', count);
  }
  paginateBoard(panel, list, 'tasks', p);
  return root.outerHTML;
}

function pagedOverviewEvidence(markup, p) {
  const view = boardTemplate(markup);
  const keys = ['defects', 'controls'];
  return [...view.children].map((panel, index) => {
    const list = panel.querySelector('.journal-evidence-rows');
    for (const row of list?.children ?? []) {
      const description = row.querySelector('p');
      if (description) description.title = description.textContent;
      const name = row.querySelector('.journal-evidence-row-head strong');
      name.title = name.textContent;
    }
    paginateBoard(panel, list, keys[index], p);
    return panel.outerHTML;
  }).join('');
}

function pagedOverviewTimeline(markup, p) {
  const view = boardTemplate(markup);
  const panel = view.firstElementChild;
  const list = panel.querySelector('tbody');
  if (list) {
    const rows = [...list.children];
    for (const { index } of boardPlanOrder(p)) list.append(rows[index]);
  }
  paginateBoard(panel, list, 'plan', p);
  return panel.outerHTML;
}

function boardPlanOrder(p) {
  const { stages, milestones } = projectPlan(p);
  const initial = [
    ...stages.slice().sort((a, b) => a.start.localeCompare(b.start)).map(item => ({ item, day: item.start, kind: 'stages' })),
    ...milestones.slice().sort((a, b) => a.due.localeCompare(b.due)).map(item => ({ item, day: item.due, kind: 'milestones' })),
  ];
  return initial.map((record, index) => ({ ...record, index })).sort((a, b) => a.day.localeCompare(b.day));
}

function showBoardRecord(p, key, index) {
  if (index >= 0) boardPages.set(p.id + ':' + key, Math.floor(index / boardPageSize(key)));
}

function showBoardPlanRecord(p, kind, id) {
  if (!main.querySelector('[data-board-panel="plan"]')) return;
  showBoardRecord(p, 'plan', boardPlanOrder(p).findIndex(record => record.kind === kind && record.item.id === id));
}

function projectOverview(p, paged = true) {
  const open = scoped(defects, p.id).filter(item => !item.done);
  const c = scoped(changes, p.id);
  const price = p.value + c.filter(item => item.state === 'Schváleno').reduce((total, item) => total + item.price, 0);
  const showTimeline = allowedProjectSection('harmonogram', p.id);
  const milestone = showTimeline ? nextPlanMilestone(p) : null;
  const pending = scoped(invoices, p.id).filter(item => item.state === 'Rozpracováno');
  const checks = [
    ...(showTimeline ? [['Další milník', milestone ? milestone.name + ' · ' + date(milestone.due) : 'Bez otevřeného milníku',
      projectUrl(p.id, 'harmonogram'), milestone?.due < today]] : []),
    ...(allowedProjectSection('kontrola', p.id) ? [['Otevřené vady', open.length, '', open.length > 0, ' data-project-open-defects']] : []),
    ...(permissions().price ? [['Náklady / smluvní cena', money(p.cost) + ' / ' + money(price), projectUrl(p.id, 'finance'), p.cost > price]] : []),
    ...(permissions().billing ? [['Rozpracované podklady', pending.length, projectUrl(p.id, 'finance'), pending.length > 0]] : []),
  ];
  const health = checks.length ? '<dl class="project-health">' + checks.map(([label, value, href, attention, marker = '']) => '<div><dt>' + esc(label) +
    '</dt><dd' + (attention ? ' class="needs-attention"' : '') + marker + '>' + (href ? link(value, href) : esc(value)) + '</dd></div>').join('') + '</dl>' : '';
  const mapLabel = 'Otevřít adresu v mapě';
  const map = '<a class="project-map-link" href="https://www.google.com/maps/search/?api=1&amp;query=' + encodeURIComponent(p.address) +
    '" target="_blank" rel="noopener noreferrer" aria-label="' + mapLabel + '" title="' + mapLabel + '">' + navigationIcon('mapPin') + '</a>';
  const teamDetails = '<dl class="summary' + (paged ? ' project-overview-team' : '') + '"><div><dt>Klient</dt><dd class="project-client-name"><span>' + esc(p.client) + '</span>' + map +
    '</dd></div><div><dt>Adresa stavby</dt><dd>' + esc(p.address) + '</dd></div><div><dt>Stavbyvedoucí</dt><dd>' + esc(p.owner) + '</dd></div></dl>';
  const plan = showTimeline ? timeline(p, paged) : '';
  const followUp = (showTimeline ? projectTasksPanel(p, paged) : '') +
    (allowedProjectSection('kontrola', p.id) ? '<div class="project-evidence stack">' + journalEvidence(p, true, paged) + '</div>' : '');
  const followUpMarkup = followUp ? '<div class="project-follow-up">' + followUp + '</div>' : '';
  if (!paged) return '<div class="stack">' + health + panel('Zakázka a tým', body(teamDetails)) + plan + followUpMarkup + '</div>';
  return '<div class="board-overview">' + teamDetails + health + '<div class="board-body">' + plan + followUpMarkup + '</div></div>';
}

let projectTaskSequence = 0;
const projectTaskId = item => (item.id ??= ++projectTaskSequence);
const projectTaskById = (p, id) => p?.tasks.find(item => String(projectTaskId(item)) === id);

function taskIconButton(label, action, icon) {
  return '<button type="button" class="button offer-line-icon" data-task-command="' + action + '" title="' + esc(label) +
    '" aria-label="' + esc(label) + '">' + navigationIcon(icon) + '</button>';
}

function projectTaskActions(item, index, count) {
  const id = 'task-actions-' + projectTaskId(item);
  const label = 'Akce úkolu: ' + item.name;
  const action = (name, value, icon, disabled = false) => '<button type="button" data-task-command="' + value + '"' +
    (disabled ? ' disabled' : '') + (value === 'edit' || value === 'remove' ? ' aria-haspopup="dialog"' : '') +
    '>' + navigationIcon(icon) + '<span>' + name + '</span></button>';
  const grip = count > 1 ?
    '<span class="project-task-grip" title="Přetažením změnit pořadí" aria-hidden="true">' + navigationIcon('taskGrip') + '</span>' : '';
  const triggerAttrs = ' class="button offer-line-icon" data-task-actions title="Akce úkolu" aria-label="' + esc(label) + '">';
  const actions =
    action('Posunout nahoru', 'up', 'taskUp', index === 0) +
    action('Posunout dolů', 'down', 'taskDown', index === count - 1) +
    action('Upravit úkol', 'edit', 'pencil') + action('Odstranit úkol', 'remove', 'trash');
  const menu = '<div class="project-task-menu" role="group" aria-label="' + esc(label) + '"';
  const icon = navigationIcon('taskMore');
  const disclosure = 'showPopover' in HTMLElement.prototype ?
    '<button type="button" popovertarget="' + id + '"' + triggerAttrs + icon + '</button>' +
    menu + ' id="' + id + '" popover="auto">' + actions + '</div>' :
    '<details class="project-task-disclosure"><summary' + triggerAttrs + icon + '</summary>' + menu + '>' + actions + '</div></details>';
  return '<div class="project-task-actions">' + grip + disclosure + '</div>';
}

function projectTasksPanel(p, paged = false) {
  const editable = canEditPlan(p);
  const items = p.tasks.map((item, index) => {
    const id = projectTaskId(item);
    const checkbox = (part, attrs) => '<label><input type="checkbox" ' + attrs +
      (part.done ? ' checked' : '') + (editable ? '' : ' disabled') + '><span>' + esc(part.name) + '</span></label>';
    const actions = editable ? projectTaskActions(item, index, p.tasks.length) : '';
    const due = item.due ? '<time class="project-task-due' + (!item.done && item.due < today ? ' is-overdue' : '') +
      '" datetime="' + esc(item.due) + '">Termín ' + esc(planDateLabel(item.due)) + '</time>' : '';
    const subtasks = (item.subtasks ?? []).map((part, subIndex) =>
      '<li>' + checkbox(part, 'data-project-subtask="' + subIndex + '"') + '</li>').join('');
    return '<li data-project-task-id="' + id + '"><div class="project-task-row">' +
      checkbox(item, 'data-project-task') + actions + '</div>' +
      (due ? '<div class="project-task-meta">' + due + '</div>' : '') +
      (item.description ? '<p class="project-task-description muted">' + esc(item.description) + '</p>' : '') +
      (subtasks ? '<ul class="project-subtask-list" aria-label="Podúkoly">' + subtasks + '</ul>' : '') + '</li>';
  }).join('');
  const add = editable ? '<button type="button" class="button" data-task-command="new" aria-haspopup="dialog">Přidat úkol</button>' : '';
  const markup = '<div class="project-tasks">' + panel('Úkoly projektu',
    items ? '<ul class="project-task-list">' + items + '</ul>' : '<p class="empty">V projektu zatím nejsou žádné úkoly.</p>', add) + '</div>';
  return paged ? pagedOverviewTasks(markup, p) : markup;
}

function refreshProjectTasks(p, taskId) {
  const overview = main.querySelector('[data-project-overview]');
  if (overview?.dataset.projectId !== p.id) return;
  const panel = overview.querySelector('.project-tasks');
  if (!panel) return;
  const paged = Boolean(panel.querySelector('[data-board-panel="tasks"]'));
  if (paged && taskId) showBoardRecord(p, 'tasks', p.tasks.indexOf(projectTaskById(p, String(taskId))));
  panel.outerHTML = projectTasksPanel(p, paged);
  const focus = taskId ? overview.querySelector('[data-project-task-id="' + taskId + '"] [data-task-actions]') : null;
  (focus || overview.querySelector('[data-task-command="new"]'))?.focus({ preventScroll: true });
}

function moveProjectTask(p, item, row, position) {
  const index = p.tasks.indexOf(item);
  if (position === index || position < 0 || position >= p.tasks.length) return;
  const list = row.parentElement;
  const before = list.children[position + Number(position > index)] ?? null;
  p.tasks.splice(index, 1);
  p.tasks.splice(position, 0, item);
  if (list.moveBefore) list.moveBefore(row, before);
  else list.insertBefore(row, before);
  Array.from(list.children).forEach((entry, order) => {
    entry.querySelector('[data-task-command="up"]').disabled = order === 0;
    entry.querySelector('[data-task-command="down"]').disabled = order === p.tasks.length - 1;
  });
  const pagePanel = row.closest('[data-board-panel="tasks"]');
  if (pagePanel) boardPage(pagePanel, Math.floor(position / boardPageSize('tasks')));
  row.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  row.querySelector('[data-task-actions]')?.focus({ preventScroll: true });
  const message = 'Úkol „' + item.name + '“ přesunut na pozici ' + (position + 1) + ' z ' + p.tasks.length + '.';
  addAudit(message);
  notify(message);
}

let taskDrag;

function updateTaskDrop() {
  const drag = taskDrag;
  const { row, list, x, y } = drag;
  const pagerButton = document.elementFromPoint(x, y)?.closest('[data-board-step]:enabled');
  const pageButton = pagerButton && drag.panel?.contains(pagerButton) ? pagerButton : null;
  if (drag.pageButton !== pageButton) {
    clearTimeout(drag.pageTimer);
    drag.pageButton = pageButton;
    if (pageButton) drag.pageTimer = setTimeout(() => {
      boardPage(drag.panel, Number(drag.panel.dataset.boardPage) + Number(pageButton.dataset.boardStep));
      updateTaskDrop();
    }, 500);
  }
  drag.marker?.removeAttribute('data-task-drop');
  drag.marker = null;
  drag.position = null;
  const bounds = list.getBoundingClientRect();
  if (x < bounds.left || x > bounds.right || y < bounds.top || y > bounds.bottom) return;
  const visible = [...list.children].filter(entry => entry !== row && !entry.hidden);
  const next = visible.find(entry => {
    const rect = entry.getBoundingClientRect();
    return y < rect.top + rect.height / 2;
  });
  const marker = next ?? visible.at(-1);
  if (!marker) return;
  const siblings = [...list.children].filter(entry => entry !== row);
  const position = siblings.indexOf(marker) + Number(!next);
  if (position === drag.p.tasks.indexOf(drag.item)) return;
  drag.position = position;
  drag.marker = marker;
  marker.dataset.taskDrop = next ? 'before' : 'after';
}

function finishTaskDrag(commit = false) {
  const drag = taskDrag;
  if (!drag) return;
  taskDrag = null;
  clearTimeout(drag.pageTimer);
  cancelAnimationFrame(drag.frame);
  drag.marker?.removeAttribute('data-task-drop');
  delete drag.row.dataset.taskDragging;
  if (drag.list.hasPointerCapture(drag.pointer)) drag.list.releasePointerCapture(drag.pointer);
  if (commit && drag.position !== null && drag.row.isConnected) moveProjectTask(drag.p, drag.item, drag.row, drag.position);
  else if (drag.panel?.isConnected && Number(drag.panel.dataset.boardPage) !== drag.startPage) boardPage(drag.panel, drag.startPage);
}

function trackTaskDrag() {
  const drag = taskDrag;
  if (!drag?.row.isConnected) return finishTaskDrag();
  const edge = 56;
  const distance = drag.y < edge ? drag.y - edge : Math.max(0, drag.y - (window.innerHeight - edge));
  if (distance) {
    window.scrollBy(0, Math.sign(distance) * Math.min(12, Math.abs(distance) / 4));
    updateTaskDrop();
  }
  drag.frame = requestAnimationFrame(trackTaskDrag);
}

function projectSubtaskFields(index, item = {}) {
  const label = 'Podúkol ' + (index + 1);
  return '<div class="task-editor-subtask" data-subtask-row="' + index + '"><input type="checkbox" name="done-' + index +
    '" aria-label="' + label + ' je hotový"' + (item.done ? ' checked' : '') + '><input type="text" name="subtask-' + index +
    '" maxlength="200" required aria-label="' + label + '" placeholder="Název podúkolu" value="' + esc(item.name || '') + '">' +
    taskIconButton('Odstranit podúkol', 'remove-subtask', 'trash') + '</div>';
}

function openProjectTaskDialog(p, item, opener, removing = false) {
  if (main.querySelector('#project-task-dialog')) return;
  const title = removing ? 'Odstranit úkol?' : item ? 'Upravit úkol' : 'Přidat úkol';
  const rows = item?.subtasks ?? [];
  const editor = () => {
    const fields = fixedProject(p) + field('name', 'Název úkolu', { value: item?.name, wide: true }) +
      field('due', 'Termín', { type: 'date', value: item?.due, required: false }) +
      field('description', 'Popis', { type: 'textarea', value: item?.description, wide: true, required: false }) +
      '<fieldset class="task-editor-subtasks field wide"><legend>Podúkoly</legend><div data-task-subtasks>' +
      rows.map((row, index) => projectSubtaskFields(index, row)).join('') +
      '</div><button type="button" class="button" data-task-command="add-subtask">Přidat podúkol</button></fieldset>';
    return form('task-save', fields, item ? 'Uložit změny' : 'Přidat úkol', item ? projectTaskId(item) : '', { dialog: true });
  };
  const confirmation = () => '<p>' + esc(item.name) + '</p><div class="actions section">' +
    '<form method="dialog"><button class="button" autofocus>Zrušit</button></form>' +
    '<button type="button" class="button primary" data-task-command="confirm-remove">Odstranit úkol</button></div>';
  main.insertAdjacentHTML('beforeend', '<dialog class="plan-dialog plan-editor-dialog task-editor-dialog" id="project-task-dialog" aria-labelledby="project-task-dialog-title">' +
    '<header class="invoice-dialog-head"><h2 id="project-task-dialog-title" tabindex="-1">' + title +
    '</h2><form method="dialog"><button class="button offer-line-icon" title="Zavřít" aria-label="Zavřít">' +
    navigationIcon('close') + '</button></form></header>' + (removing ? confirmation() : editor()) + '</dialog>');
  const dialog = main.querySelector('#project-task-dialog');
  let nextSubtask = rows.length;
  dialog.addEventListener('close', () => {
    dialog.remove();
    if (opener?.isConnected) opener.focus({ preventScroll: true });
  }, { once: true });
  dialog.addEventListener('click', event => {
    const action = event.target.closest('button[data-task-command]');
    if (!action || !canEditPlan(p)) return;
    if (action.dataset.taskCommand === 'confirm-remove') {
      const index = p.tasks.indexOf(item);
      if (index < 0) return;
      p.tasks.splice(index, 1);
      addAudit('Úkol odstraněn.');
      dialog.close();
      refreshProjectTasks(p, p.tasks[index]?.id ?? p.tasks[index - 1]?.id);
      notify('Úkol odstraněn.');
    } else if (action.dataset.taskCommand === 'add-subtask') {
      const list = dialog.querySelector('[data-task-subtasks]');
      list.insertAdjacentHTML('beforeend', projectSubtaskFields(nextSubtask++));
      list.lastElementChild.querySelector('input[type="text"]').focus();
    } else if (action.dataset.taskCommand === 'remove-subtask') {
      const row = action.closest('[data-subtask-row]');
      const next = row.nextElementSibling || row.previousElementSibling;
      row.remove();
      (next?.querySelector('input[type="text"]') ?? dialog.querySelector('[data-task-command="add-subtask"]')).focus();
    }
  });
  dialog.showModal();
  if (!removing) dialog.querySelector('input[name="name"]').focus();
}
function projectBudget(p) {
  const approved = scoped(changes, p.id).filter(item => item.state === 'Schváleno');
  const adjustment = approved.reduce((total, item) => total + item.price, 0);
  const accepted = p.offer ? byId(offers, p.offer) : null;
  const rows = accepted ? accepted.lines.map(line => [esc(line.name), money(line.qty * line.unit)]) : [['Původní smluvní rozpočet', money(p.value)]];
  for (const change of approved) rows.push([link(change.name, projectUrl(p.id, 'zmeny', change.id)), money(change.price)]);
  return panel('Rozpočet projektu bez DPH', body(summary([['Původní smluvní cena', money(p.value)], ['Schválené změny', money(adjustment)], ['Cena se změnami', money(p.value + adjustment)], ['Skutečné náklady', money(p.cost)]])) + table(['Položka nebo schválená změna', 'Částka bez DPH'], rows, undefined, [1]));
}
const planDates = new Intl.DateTimeFormat('cs-CZ', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC' });
const oneDay = 86400000;
function calendarDay(value) {
  const [year, month, day] = value.split('-').map(Number);
  const moment = new Date(0);
  moment.setUTCFullYear(year, month - 1, day);
  return moment.getTime();
}
function shiftPlanDate(value, days) {
  return globalThis.Temporal?.PlainDate ? Temporal.PlainDate.from(value).add({ days }).toString() :
    new Date(calendarDay(value) + days * oneDay).toISOString().slice(0, 10);
}
const planDateLabel = value => planDates.format(new Date(calendarDay(value)));
const canEditPlan = p => projectAccessAllows(p.id, 'harmonogram', 'write') && ['vedeni', 'priprava', 'stavba'].includes(role);
const nextPlanMilestone = p => projectAccessAllows(p.id, 'harmonogram') ?
  projectPlan(p).milestones.filter(item => !item.done).sort((a, b) => a.due.localeCompare(b.due))[0] : undefined;
const milestoneLabel = p => projectAccessAllows(p.id, 'harmonogram') ? (p.due ? p.next + ' · ' + date(p.due) : p.next) : '—';

function projectPlan(p) {
  if (p.plan) {
    for (const stage of p.plan.stages) {
      if (Object.hasOwn(stage, 'crewId')) continue;
      const crew = projectCrews.find(item => item.name === stage.resource);
      stage.crewId = crew?.id ?? '';
      if (crew) stage.resource = '';
    }
    return p.plan;
  }
  const seed = p.id === 'Z-026' ? [
    ['Příprava', '2026-12-07', '2026-12-07', 'Hotovo'],
    ['Bourání', '2026-12-08', '2026-12-09', 'Probíhá'],
    ['Příprava podkladu', '2026-12-10', '2026-12-10', 'Plánováno'],
    ['Pokládka', '2026-12-11', '2026-12-14', 'Plánováno'],
  ] : [[p.phase, today < p.due ? today : p.due, p.due, p.state === 'Předáno' ? 'Hotovo' : p.state === 'V realizaci' ? 'Probíhá' : 'Plánováno', crewSeedAssignments[p.id]]];
  const stages = seed.map(([name, start, end, status, crewId], index) => ({
    id: 'E' + (index + 1), name, start, end, status, owner: p.owner, crewId: crewId ?? '', resource: p.id === 'Z-026' ? 'Parta Martin' : '',
  }));
  const linked = p.id === 'Z-026' ? stages.at(-1) : stages[0];
  const milestones = [{ id: 'M1', name: p.next, due: p.due, stage: linked.id, owner: p.owner, done: false }];
  if (p.id === 'Z-026') milestones.push({ id: 'M2', name: 'Přejímka koupelny', due: '2026-12-18', stage: '', owner: p.owner, done: false });
  p.plan = { stages, milestones, sequence: Math.max(stages.length, milestones.length) };
  return p.plan;
}
function updatePlanSummary(p, selectedPhase = '') {
  const next = nextPlanMilestone(p);
  p.next = next?.name || 'Všechny milníky hotové';
  p.due = next?.due || '';
  const running = p.plan.stages.filter(item => item.status === 'Probíhá');
  const current = running.find(item => item.id === selectedPhase) || running.find(item => item.name === p.phase);
  const upcoming = p.plan.stages.filter(item => item.status === 'Plánováno').sort((a, b) => a.start.localeCompare(b.start));
  p.phase = current?.name || running[0]?.name || upcoming[0]?.name || 'Etapy dokončeny';
}
function planEditorMarkup({ p, kind, id, item }) {
  const milestone = kind === 'milestones';
  const type = milestone ? 'milník' : 'etapu';
  const key = [p.id, kind, id].filter(Boolean).join(':');
  const stageStart = item?.start || today;
  const stageEnd = item?.end || (p.due > stageStart ? p.due : stageStart);
  const dates = milestone ? field('due', 'Termín', { type: 'date', value: item?.due || p.due || today }) +
    field('stage', 'Vazba na etapu', { values: [['', 'Bez vazby'], ...p.plan.stages.map(stage => [stage.id, stage.name])], value: item?.stage || '', required: false }) :
    field('start', 'Začátek', { type: 'date', value: stageStart }) + field('end', 'Konec', { type: 'date', value: stageEnd });
  const assignment = milestone ? '' :
    field('crewId', 'Parta', { values: [['', 'Bez přiřazené party'], ...projectCrews.map(crew => [crew.id, crew.name])],
      value: item?.crewId || '', required: false }) +
    field('resource', 'Subdodavatel', { value: item?.resource, required: false });
  const fields = fixedProject(p) + field('name', milestone ? 'Název milníku' : 'Název etapy', { value: item?.name, wide: true }) +
    dates + assignment + ownerField('owner', 'Odpovídá', item?.owner ?? p.owner, ownedProjects().map(project => project.owner), false);
  const stateAction = item && (milestone ? (item.done ? 'Znovu otevřít' : 'Splnit milník') : item.status === 'Plánováno' ?
    'Zahájit etapu' : item.status === 'Probíhá' ? 'Dokončit etapu' : 'Znovu otevřít');
  const recordActions = item ? '<div class="actions plan-editor-record-actions">' +
    button(stateAction, 'plan-toggle', key) + button('Odebrat z plánu', 'plan-remove-review', key) + '</div>' : '';
  const review = item ? '<div data-plan-review hidden><p>' + esc(item.name) +
    (milestone ? '' : '. Navázané milníky zůstanou v plánu se stejnými termíny.') + '</p><div class="actions section">' +
    button('Potvrdit odebrání', 'plan-remove', key, 'primary') + button('Zpět k úpravě', 'plan-remove-cancel') + '</div></div>' : '';
  return '<header class="invoice-dialog-head"><div><h2 id="plan-dialog-title">' + (item ? 'Upravit ' : 'Přidat ') + type +
    '</h2><p class="muted">' + esc(p.name) + '</p></div><form method="dialog"><button class="button offer-line-icon" title="Zavřít" aria-label="Zavřít">' +
    navigationIcon('close') + '</button></form></header><div data-plan-editor>' + form('plan-save', fields, 'Uložit ' + type,
      [kind, id].filter(Boolean).join(':'), { dialog: true }) + recordActions + '</div>' + review;
}
function overlappingResources(p, stage) {
  const name = crewStageName(stage)?.trim().toLocaleLowerCase('cs');
  if (!name || stage.status === 'Hotovo') return [];
  return ownedProjects().flatMap(other => projectPlan(other).stages.filter(item =>
    item !== stage && item.status !== 'Hotovo' && crewStageName(item)?.trim().toLocaleLowerCase('cs') === name &&
    item.start <= stage.end && item.end >= stage.start
  ).map(item => (other.id === p.id ? '' : other.name + ' · ') + item.name));
}

let ganttZoom = '';
let ganttScrollLeft = 0;
const ganttResizeObserver = new ResizeObserver(entries => updateGanttNavigation(entries[0].target));
let ganttDrag;
let ganttSuppressClick;
let lastGanttMove;

function ganttHandle(key, mode, label, details = '') {
  return '<button type="button" class="gantt-handle gantt-handle-' + mode + '" data-gantt-drag="' + mode +
    '" data-gantt-key="' + key + '" aria-label="' + esc(label) + '"' +
    (mode === 'move' ? ' aria-keyshortcuts="ArrowLeft ArrowRight"' : ' tabindex="-1"') +
    (details ? ' title="' + esc(details) + '"' : '') + '></button>';
}

function updateGanttNavigation(chart) {
  const nav = chart.closest('.gantt-workspace').querySelector('.gantt-navigation');
  const [previous, next] = nav.querySelectorAll('button');
  const end = chart.scrollWidth - chart.clientWidth;
  const hadFocus = nav.contains(document.activeElement);
  nav.hidden = end <= 1;
  if (nav.hidden && hadFocus) chart.focus({ preventScroll: true });
  previous.setAttribute('aria-disabled', String(chart.scrollLeft <= 1));
  next.setAttribute('aria-disabled', String(chart.scrollLeft >= end - 1));
}

function ganttDiagram(p, stages, milestones, editable) {
  const dates = [...stages.flatMap(item => [item.start, item.end]), ...milestones.map(item => item.due)].sort();
  const navButton = (direction, label, icon) => '<button type="button" class="button" data-gantt-pan="' + direction +
    '" aria-label="' + label + '" aria-controls="gantt-chart" title="' + label + '"><span aria-hidden="true">' + icon + '</span></button>';
  const navigation = dates.length ? '<div class="gantt-navigation" role="group" aria-label="Posun časové osy" hidden>' +
    navButton(-1, 'Dřívější termíny', '‹') + navButton(1, 'Pozdější termíny', '›') + '</div>' : '';
  const toolbar = '<div class="gantt-toolbar"><h3 id="project-timeline-heading" tabindex="-1">Harmonogram</h3><div class="actions">' +
    (editable ? button('Přidat etapu', 'plan-edit', p.id + ':stages', 'primary') + button('Přidat milník', 'plan-edit', p.id + ':milestones') : '') +
    (editable && lastGanttMove?.project === p.id ? button('Vrátit posun', 'gantt-undo', p.id) : '') +
    '<label class="gantt-zoom">Měřítko<select id="gantt-zoom">' + options([['', 'Automatické'], ['day', 'Dny'], ['week', 'Týdny']], ganttZoom) + '</select></label>' +
    navigation + '</div></div>';
  const hints = editable ? '<div class="gantt-drag-status"><span id="gantt-drag-preview" hidden></span></div>' :
    '<div class="gantt-hints"><p>Pruhy zobrazují etapy, kosočtverce milníky.</p></div>';
  if (!dates.length) return '<section class="panel gantt-workspace">' + toolbar + '<p class="empty">Plán zatím nemá žádné etapy ani milníky.</p></section>';
  const first = dates[0];
  const last = dates.at(-1);
  const days = (calendarDay(last) - calendarDay(first)) / oneDay + 1;
  const step = (ganttZoom === 'day' && days <= 120) || (!ganttZoom && days <= 21) ? 1 : 7 * Math.ceil(days / (7 * 52));
  const weekday = new Date(calendarDay(first)).getUTCDay();
  const axisStart = step === 1 ? first : shiftPlanDate(first, -((weekday + 6) % 7));
  const origin = calendarDay(axisStart);
  const count = Math.ceil(((calendarDay(last) - origin) / oneDay + 1) / step);
  const span = count * step * oneDay;
  const ticks = Array.from({ length: count }, (_, index) => shiftPlanDate(axisStart, index * step));
  const position = value => (calendarDay(value) - origin) / span * 100;
  const headers = ticks.map(tick => '<th scope="col"' + (tick === today ? ' class="gantt-today"' : '') + '><time datetime="' + tick + '">' + date(tick) + '</time></th>').join('');
  const gridLines = ticks.map(tick => '<span class="gantt-gridline' + (tick === today ? ' gantt-today' : '') + '" aria-hidden="true"></span>').join('');
  const axisCell = content => '<td class="gantt-axis-cell" colspan="' + count + '"><div class="gantt-row-axis" data-gantt-days="' + count * step + '">' + gridLines + content + '</div></td>';
  function chartRowLabel(item, kind, label, info, state, conflicts = [], records = '') {
    const key = [p.id, kind, item.id].join(':');
    const control = editable ? '<button type="button" class="link-button" data-action="plan-edit" data-id="' + key +
      '" aria-label="Upravit ' + label + ' ' + esc(item.name) + '">' + esc(item.name) + '</button>' : '<strong>' + esc(item.name) + '</strong>';
    const warning = conflicts.length ? '<small class="plan-conflict" title="' + esc(conflicts.join(', ')) + '">Kolize kapacity<span class="visually-hidden">: ' + esc(conflicts.join(', ')) + '</span></small>' : '';
    return '<th scope="row" class="gantt-name">' + control + '<small>' + esc(info) + '</small><small class="gantt-state">' + esc(state) + '</small>' + warning +
      (records ? '<div class="gantt-records" role="group" aria-label="Fakturační podklady">' + records + '</div>' : '') + '</th>';
  }
  const stageRows = stages.map(item => {
    const key = [p.id, 'stages', item.id].join(':');
    const start = position(item.start);
    const width = (calendarDay(item.end) - calendarDay(item.start) + oneDay) / span * 100;
    const style = item.status === 'Hotovo' ? 'done' : item.status === 'Probíhá' ? 'running' : '';
    const info = [date(item.start) + (item.start !== item.end ? ' – ' + date(item.end) : ''), crewStageName(item) || item.owner].filter(Boolean).join(' · ');
    const handles = editable ? ganttHandle(key, 'start', 'Změnit začátek etapy ' + item.name) + ganttHandle(key, 'move', 'Termín etapy ' + item.name, info) +
      ganttHandle(key, 'end', 'Změnit konec etapy ' + item.name) : '';
    return '<tr>' + chartRowLabel(item, 'stages', 'etapu', info, item.status, overlappingResources(p, item)) +
      axisCell('<div class="gantt-mark gantt-bar ' + style + '" data-gantt-stage="' + item.id + '" style="--gantt-offset:' + start + '%;--gantt-duration:' + width + '%">' + handles + '</div>') + '</tr>';
  });
  const milestoneRows = milestones.map(item => {
    const key = [p.id, 'milestones', item.id].join(':');
    const info = 'Milník · ' + date(item.due);
    const handles = editable ? ganttHandle(key, 'move', 'Termín milníku ' + item.name, info) : '';
    const associated = permissions().billing ? scoped(invoices, p.id).filter(invoice => invoice.milestone === item.id) : [];
    const billingLinks = associated.map(invoice => link(invoice.id, projectUrl(p.id, 'finance', invoice.id), 'gantt-invoice')).join('');
    return '<tr>' + chartRowLabel(item, 'milestones', 'milník', info, item.done ? 'Hotovo' : 'Naplánováno', [], billingLinks) +
      axisCell('<div class="gantt-mark gantt-diamond' + (item.done ? ' done' : '') + '" data-gantt-milestone="' + item.id + '" style="--gantt-offset:' +
        (position(item.due) + oneDay / span * 50) + '%">' + handles + '</div>') + '</tr>';
  });
  return '<section class="panel gantt-workspace">' + toolbar + hints +
    '<div id="gantt-chart" class="gantt-scroll" role="region" aria-label="Ganttův diagram" tabindex="0"><table class="gantt-table" style="--gantt-columns:' + count + '">' +
    '<colgroup><col class="gantt-name-col"><col span="' + count + '"></colgroup><thead><tr><th scope="col" class="gantt-name">Etapa nebo milník</th>' +
    headers + '</tr></thead><tbody>' + stageRows.join('') + milestoneRows.join('') + '</tbody></table></div></section>';
}
function timeline(p, paged = false) {
  const { stages, milestones } = projectPlan(p);
  const markup = ganttDiagram(p, stages.slice().sort((a, b) => a.start.localeCompare(b.start)),
    milestones.slice().sort((a, b) => a.due.localeCompare(b.due)), canEditPlan(p));
  return paged ? pagedOverviewTimeline(markup, p) : markup;
}

function planSelection(key) {
  const [projectId, kind, id] = key.split(':');
  const p = project(projectId);
  if (!p || !canEditPlan(p) || !['stages', 'milestones'].includes(kind)) return null;
  const list = projectPlan(p)[kind];
  const item = id ? byId(list, id) : undefined;
  return id && !item ? null : { p, kind, id, list, item };
}
function openPlanEditor(key) {
  const selected = planSelection(key);
  if (!selected || main.querySelector('#plan-dialog')) return;
  main.insertAdjacentHTML('beforeend', '<dialog class="plan-dialog plan-editor-dialog" id="plan-dialog" aria-labelledby="plan-dialog-title">' +
    planEditorMarkup(selected) + '</dialog>');
  const dialog = main.querySelector('#plan-dialog');
  dialog.addEventListener('close', () => dialog.remove(), { once: true });
  mountPersonPickers(dialog);
  dialog.showModal();
  dialog.querySelector('[data-form="plan-save"] input[name="name"]').focus();
}

function setPlanRemovalReview(open) {
  const dialog = main.querySelector('#plan-dialog');
  const review = dialog?.querySelector('[data-plan-review]');
  if (!review) return;
  const title = dialog.querySelector('#plan-dialog-title');
  if (open) dialog.dataset.editorTitle = title.textContent;
  title.textContent = open ? 'Odebrat z harmonogramu?' : dialog.dataset.editorTitle;
  dialog.querySelector('[data-plan-editor]').hidden = open;
  review.hidden = !open;
  dialog.querySelector(open ? '[data-action="plan-remove-cancel"]' : '[data-action="plan-remove-review"]').focus();
}

function closePlanEditor(message, p, kind, id) {
  main.querySelector('#plan-dialog')?.close();
  showBoardPlanRecord(p, kind, id);
  changed(message);
  const key = [p.id, kind, id].filter(Boolean).join(':');
  const selector = value => '[data-action="plan-edit"][data-id="' + CSS.escape(value) + '"]';
  (main.querySelector(selector(key)) || main.querySelector(selector(p.id + ':' + kind)))?.focus({ preventScroll: true });
}
function datesAfterGanttMove(selected, mode, delta) {
  const { item, kind } = selected;
  if (kind === 'milestones') return { due: shiftPlanDate(item.due, delta) };
  const start = mode === 'end' ? item.start : shiftPlanDate(item.start, delta);
  const end = mode === 'start' ? item.end : shiftPlanDate(item.end, delta);
  if (start > end) return mode === 'start' ? { start: end, end } : { start, end: start };
  return { start, end };
}
function ganttDatesLabel(values) {
  return values.due ? planDateLabel(values.due) : planDateLabel(values.start) + ' – ' + planDateLabel(values.end);
}
function commitGanttMove(key, values, mode) {
  const selected = planSelection(key);
  if (!selected?.item) return;
  const { p, kind, id, item } = selected;
  const before = Object.fromEntries(Object.keys(values).map(field => [field, item[field]]));
  if (Object.keys(values).every(field => before[field] === values[field])) return;
  const conflict = kind === 'stages' && item.status !== 'Hotovo' && crewConflict(item.crewId, values.start, values.end, item);
  if (conflict) {
    render();
    notify(conflict);
    main.querySelector('[data-gantt-key="' + key + '"][data-gantt-drag="' + mode + '"]')?.focus({ preventScroll: true });
    return;
  }
  Object.assign(item, values);
  lastGanttMove = { project: p.id, kind, id, before, after: values };
  updatePlanSummary(p);
  showBoardPlanRecord(p, kind, id);
  changed(item.name + ' · ' + ganttDatesLabel(values) + '.');
  main.querySelector('[data-gantt-key="' + key + '"][data-gantt-drag="' + mode + '"]')?.focus({ preventScroll: true });
}
function undoGanttMove(id) {
  if (lastGanttMove?.project !== id) return;
  const { kind, id: record, before, after } = lastGanttMove;
  const selected = planSelection([id, kind, record].join(':'));
  if (!selected?.item || Object.keys(after).some(field => selected.item[field] !== after[field])) return;
  const conflict = kind === 'stages' && selected.item.status !== 'Hotovo' &&
    crewConflict(selected.item.crewId, before.start, before.end, selected.item);
  if (conflict) return notify(conflict);
  Object.assign(selected.item, before);
  lastGanttMove = undefined;
  updatePlanSummary(selected.p);
  showBoardPlanRecord(selected.p, kind, record);
  changed('Posun položky ' + selected.item.name + ' byl vrácen.');
}
function previewGanttDrag() {
  if (!ganttDrag) return;
  const state = ganttDrag;
  const delta = Math.round((state.x - state.initialX + state.scroll.scrollLeft - state.initialScroll) / state.dayWidth);
  if (delta === state.delta && state.values) return;
  state.delta = delta;
  state.values = datesAfterGanttMove(state.selected, state.mode, delta);
  const { item } = state.selected;
  const originalStart = item.due || item.start;
  const targetStart = state.values.due || state.values.start;
  const offset = (calendarDay(targetStart) - calendarDay(originalStart)) / oneDay / state.dayCount * 100;
  state.mark.style.setProperty('--gantt-offset', state.offset + offset + '%');
  if (state.values.end) state.mark.style.setProperty('--gantt-duration', ((calendarDay(state.values.end) - calendarDay(state.values.start)) / oneDay + 1) / state.dayCount * 100 + '%');
  state.mark.classList.add('is-moving');
  const feedback = main.querySelector('#gantt-drag-preview');
  if (feedback) {
    feedback.hidden = false;
    feedback.textContent = item.name + ' · ' + ganttDatesLabel(state.values);
  }
}
function scrollDuringGanttDrag() {
  const state = ganttDrag;
  if (!state?.active) return;
  const area = state.scroll.getBoundingClientRect();
  const left = area.left + state.labelWidth;
  const edge = Math.min(42, (area.right - left) / 3);
  const amount = state.x < left + edge ? -Math.min(11, (left + edge - state.x) / 4) :
    state.x > area.right - edge ? Math.min(11, (state.x - area.right + edge) / 4) : 0;
  if (amount) {
    state.scroll.scrollLeft += amount;
    previewGanttDrag();
  }
  state.frame = requestAnimationFrame(scrollDuringGanttDrag);
}
function finishGanttDrag(commit) {
  const state = ganttDrag;
  if (!state) return;
  ganttDrag = undefined;
  cancelAnimationFrame(state.frame);
  if (state.target.hasPointerCapture(state.id)) state.target.releasePointerCapture(state.id);
  state.mark.classList.remove('is-moving');
  if (state.active) ganttSuppressClick = { key: state.key, until: performance.now() + 300 };
  if (commit && state.active && state.delta !== 0) {
    commitGanttMove(state.key, state.values, state.mode);
  }
  if (state.mark.isConnected) {
    state.mark.style.setProperty('--gantt-offset', state.offset + '%');
    if (state.duration) state.mark.style.setProperty('--gantt-duration', state.duration);
    const feedback = main.querySelector('#gantt-drag-preview');
    if (feedback) feedback.hidden = true;
  }
}
function journalAttendance(p, day = today) {
  return allowedProjectSection('dochazka', p.id) ? scoped(hours, p.id).filter(item => item.date === day) : [];
}

function site(p) {
  const journal = scoped(entries, p.id).filter(item => item.date === today);
  const h = journalAttendance(p);
  const first = journal[0];
  const canClock = ['vedeni', 'stavba', 'mistr'].includes(role) && p.state === 'V realizaci';
  const attending = h.some(item => item.state === 'Na stavbě');
  const crewAction = canClock && crewsAvailableForAttendance(p).length ? 'Zapsat příchod party' :
    canClock && attending ? 'Zapsat odchod party' : 'Otevřít docházku';
  const controls = '<div class="site-today-tools"><time datetime="' + today + '">' + esc(planDateLabel(today)) + '</time><div class="actions">' +
    primary(first ? 'Otevřít dnešní zápis' : 'Nový denní zápis', projectUrl(p.id, 'denik', first?.id || 'novy')) +
    (allowedProjectSection('fotky', p.id) ? link('Přidat fotku', projectUrl(p.id, 'fotky'), 'button') : '') +
    (allowedProjectSection('dochazka', p.id) ? link(crewAction, projectUrl(p.id, 'dochazka'), 'button') : '') + '</div></div>';
  const logs = panel('Denní zápisy', journal.length ? queue(journal.map(item => [
    link('Denní zápis ' + item.id, projectUrl(p.id, 'denik', item.id)), item.text, stored(item),
  ])) : '<p class="empty">Dnešní zápis zatím chybí.</p>', first ? link('Přidat další zápis', projectUrl(p.id, 'denik', 'novy')) : '');
  const attendance = panel('Docházka party', h.length ? queue(h.map(item => [
    link(item.name, projectUrl(p.id, 'dochazka', item.id)), item.end ? item.start + '–' + item.end : 'Od ' + item.start,
    badge(item.online ? item.state : 'Čeká na synchronizaci'),
  ])) : '<p class="empty">Zatím bez dnešní docházky.</p>');
  return '<div class="stack"><p class="notice" data-offline-note' + (offline ? '' : ' hidden') + '>Bez signálu. Zápisy, fotky a docházka čekají na synchronizaci.</p>' +
    controls + (allowedProjectSection('dochazka', p.id) ? '<div class="project-pair">' + logs + attendance + '</div>' : logs) + '</div>';
}

function journalPresence(p, day) {
  if (!allowedProjectSection('dochazka', p.id)) return '';
  const people = journalAttendance(p, day);
  const items = people.map(item => {
    const time = item.end ? item.start + '–' + item.end : 'Příchod v ' + item.start;
    const state = !item.online ? 'Čeká na synchronizaci' : item.end ? 'Odchod zapsán' : 'Na stavbě';
    return '<li>' + link(item.name, projectUrl(p.id, 'dochazka', item.id)) +
      meta(time + ' · ' + state) + '</li>';
  }).join('');
  return panel(day === today ? 'Dnešní přítomní' : 'Přítomní podle docházky', items ? '<ul class="journal-presence">' + items + '</ul>' :
    '<p class="empty">Pro tento den není evidovaná docházka.</p>',
    link('Otevřít docházku', projectUrl(p.id, 'dochazka'), 'link-button journal-attendance-link'));
}

const journalDays = new Map();
const canAddJournalPhoto = p => permissions().site && role !== 'dozor' && projectAccessAllows(p.id, 'fotky', 'write');
const validJournalDate = day => /^\d{4}-\d{2}-\d{2}$/.test(day) &&
  new Date(calendarDay(day)).toISOString().slice(0, 10) === day;
const journalDialogLink = (label, id, mode, day, css = 'link-button') =>
  '<a href="' + projectUrl(id, 'denik', mode, day) + '" class="' + css + '" aria-haspopup="dialog">' + esc(label) + '</a>';

function journalCalendar(focused, selected, entryDays) {
  const month = calendarMonthShift(focused, 0);
  const arrow = (offset, label) => '<button type="button" class="button payroll-month-arrow" data-month="' +
    offset + '" data-journal-month="' + offset + '" aria-label="' + label + '"></button>';
  const rows = calendarMonthRows(month, day => {
    const hasEntry = entryDays.has(day);
    return '<td aria-selected="' + (day === selected) + '"><button type="button" data-journal-day="' + day +
      '" tabindex="' + (day === focused ? '0' : '-1') + '" aria-label="' +
      esc(calendarFullDate.format(new Date(calendarDay(day))) + (hasEntry ? ' · Denní zápis' : '')) + '"' +
      (day === today ? ' aria-current="date"' : '') + (day.slice(0, 7) !== month.slice(0, 7) ? ' data-other-month' : '') +
      (hasEntry ? ' data-has-entry' : '') + '>' + Number(day.slice(-2)) + '</button></td>';
  });
  return '<section class="panel journal-calendar"><div class="panel-head"><h3>Kalendář deníku</h3></div>' +
    body('<div class="payroll-calendar-heading">' + arrow(-1, 'Předchozí měsíc') +
      '<strong id="journal-active-month">' + esc(calendarMonthFormat.format(new Date(calendarDay(month)))) + '</strong>' +
      arrow(1, 'Další měsíc') + '</div><table class="payroll-calendar" role="grid" aria-labelledby="journal-active-month"><thead><tr>' +
      calendarWeekdayHead() + '</tr></thead><tbody>' + rows + '</tbody></table>' +
      '<p class="journal-calendar-legend muted">Den se zápisem</p>') + '</section>';
}

function journalDayRecords(p, day, records) {
  const canWrite = permissions().site && projectAccessAllows(p.id, 'denik', 'write');
  const action = canWrite ? journalDialogLink('Přidat zápis', p.id, 'novy', day) : '';
  const contents = records.map(item => '<article class="journal-entry"><div class="journal-entry-title"><h4>' +
    link('Denní zápis ' + item.id, projectUrl(p.id, 'denik', item.id)) + '</h4>' + stored(item) + '</div>' +
    '<p class="journal-entry-copy">' + esc(item.text) + '</p><p class="muted journal-byline">' +
    esc([item.author, item.phase].filter(Boolean).join(' · ')) + '</p></article>').join('');
  return panel('Denní zápis', contents ? body(contents) : '<p class="empty">K tomuto dni zatím není zápis.</p>', action);
}

function journalDayWorkspace(p) {
  const { selected, focused } = journalDays.get(p.id) ?? { selected: today, focused: today };
  const entriesForProject = scoped(entries, p.id);
  const records = entriesForProject.filter(item => item.date === selected);
  const sections = journalSections.filter(key => allowedProjectSection(key, p.id));
  const dayPhotos = sections.includes('fotky') ? projectPhotoBatches(p).filter(item => item.date === selected) : [];
  const photos = sections.includes('fotky') ? panel('Fotky z tohoto dne',
    body(renderProjectPhotoBatches(dayPhotos) || '<p class="muted">K tomuto dni zatím nejsou přidané fotky.</p>') +
    '<footer class="journal-panel-footer">' + journalDialogLink('Všechny fotky', p.id, 'fotky') + '</footer>',
    canAddJournalPhoto(p) ? journalDialogLink('Přidat fotku', p.id, 'pridat-fotku', selected, 'button journal-photo-add') : '') : '';
  const nextCheck = sections.includes('kontrola') ? scoped(controls, p.id).filter(item => item.date >= selected)
    .sort((a, b) => a.date.localeCompare(b.date))[0] : undefined;
  const checks = sections.includes('kontrola') ? panel('Vady a kontroly', body('<dl class="journal-evidence-summary">' +
    '<div><dt>Otevřené vady</dt><dd>' + scoped(defects, p.id).filter(item => !item.done).length + '</dd></div>' +
    '<div><dt>Nejbližší kontrola</dt><dd>' +
    (nextCheck ? esc(nextCheck.name) + '<small>' + esc(date(nextCheck.date)) + '</small>' : 'Bez naplánované kontroly') +
    '</dd></div></dl>'), journalDialogLink('Otevřít evidenci', p.id, 'kontrola')) : '';
  const shortcut = (key, label, detail = '') => '<a class="journal-day-link" href="' + projectUrl(p.id, key) + '">' +
    navigationIcon(key) + '<span>' + esc(label) +
    (detail ? '<small>' + esc(detail) + '</small>' : '') + '</span></a>';
  const support = ['dokumenty', 'predani'].filter(key => allowedProjectSection(key, p.id))
    .map(key => shortcut(key, projectSections[key]));
  const milestone = allowedProjectSection('harmonogram', p.id) ? shortcut(
    'harmonogram', p.next || 'Harmonogram', p.next ? 'Další milník' + (p.due ? ' · ' + date(p.due) : '') : '') : '';
  const detailTitle = calendarFullDate.format(new Date(calendarDay(selected)));
  const context = (records[0]?.phase || p.phase) + (records[0]?.weather ? ' · ' + records[0].weather : '');
  const todayButton = selected !== today || focused.slice(0, 7) !== today.slice(0, 7) ?
    '<button type="button" class="button" data-journal-day="' + today + '">Přejít na dnešek</button>' : '';
  const dayActions = support.join('') + todayButton + milestone;
  return journalCalendar(focused, selected, new Set(entriesForProject.map(item => item.date))) +
    '<div class="stack"><section class="panel journal-day-detail"><div class="journal-day-context">' +
    '<h3><time datetime="' + selected + '">' + esc(detailTitle.charAt(0).toUpperCase() + detailTitle.slice(1)) + '</time></h3>' +
    '<p class="muted">' + esc(context) + '</p></div>' +
    (dayActions ? '<div class="actions journal-day-actions">' + dayActions + '</div>' : '') + '</section>' +
    '<div class="journal-day-panels' + (photos || checks ? '' : ' journal-day-panels-single') + '">' +
    '<div class="stack">' + journalDayRecords(p, selected, records) + journalPresence(p, selected) + '</div>' +
    (photos || checks ? '<div class="stack">' + photos + checks + '</div>' : '') + '</div></div>';
}

function journalList(p) {
  return '<div class="journal-workspace" data-journal-project="' + esc(p.id) + '">' + journalDayWorkspace(p) + '</div>';
}

function journalDialogRoute(path) {
  const [route, id, section, record, source] = path;
  const mode = section === 'denik' ? record : path.length === 3 && section;
  if (route !== 'projekty' || !project(id) || !allowedProjectSection('denik', id)) return null;
  if (mode === 'novy' && section === 'denik' && permissions().site && projectAccessAllows(id, 'denik', 'write')) {
    return { id, mode, source };
  }
  if (mode === 'pridat-fotku' && section === 'denik' && allowedProjectSection('fotky', id) && canAddJournalPhoto(project(id))) {
    return { id, mode, source };
  }
  if (journalSections.includes(mode) && allowedProjectSection(mode, id)) return { id, mode };
  return null;
}

function openJournalDialog({ id, mode, source, recordId }, opener) {
  if (main.querySelector('#journal-dialog')) return;
  const p = project(id);
  const title = mode === 'novy' ? (source === 'foto' ? 'Fotka a zápis ze stavby' : 'Nový denní zápis') :
    mode === 'pridat-fotku' ? 'Přidat fotku' : mode === 'fotky' ? 'Fotky ze stavby' : 'Vady a kontroly';
  const photoDay = mode === 'pridat-fotku' ? (validJournalDate(source) ? source : today) : '';
  const context = p.name + (photoDay ? ' · ' + planDateLabel(photoDay) : '');
  const singleEditor = mode === 'kontrola' && (source === 'defect' || source === 'control');
  if (singleEditor && !canEditQuality(p)) return;
  const item = recordId && evidenceRecord(p, source, recordId);
  if (recordId && !item) return;
  const content = mode === 'novy' ? journalForm(p, source) : mode === 'pridat-fotku' ? journalPhotoForm(p, photoDay) :
    mode === 'fotky' ? journalGallery(p) : singleEditor ? evidenceForm(p, source, item, { dialog: true }) : journalEvidence(p);
  const dialogTitle = singleEditor ? evidenceEditorTitle(source, item) : title;
  main.insertAdjacentHTML('beforeend', '<dialog class="plan-dialog journal-dialog" id="journal-dialog" data-mode="' +
    mode + '" data-project-id="' + esc(p.id) + '"' + (singleEditor ? ' data-single-editor' : '') + ' aria-labelledby="journal-dialog-title"><header class="invoice-dialog-head"><div>' +
    '<h2 id="journal-dialog-title" tabindex="-1" autofocus>' + esc(dialogTitle) + '</h2><p class="muted">' +
    esc(context) + '</p><p class="journal-dialog-feedback" role="status"></p></div>' +
    '<form method="dialog"><button class="button offer-line-icon" aria-label="Zavřít" title="Zavřít">' + navigationIcon('close') +
    '</button></form></header><div class="journal-dialog-content">' + content + '</div></dialog>');
  const dialog = main.querySelector('#journal-dialog');
  const openerHref = opener?.getAttribute('href');
  dialog.addEventListener('close', () => {
    dialog.remove();
    if (dialog.hasAttribute('data-refresh-day')) {
      if (main.querySelector('[data-journal-project]')) refreshJournalDay(p);
      else refreshProjectEvidence(p);
    }
    if (!opener?.isConnected) {
      const replacement = item ? main.querySelector(evidenceEditSelector(source, item.id)) :
        singleEditor ? main.querySelector('[data-project-evidence-add="' + source + '"]') :
          openerHref ? main.querySelector('a[href="' + CSS.escape(openerHref) + '"]') : null;
      (replacement ?? main.querySelector('.journal-calendar [tabindex="0"]'))?.focus({ preventScroll: true });
    }
  }, { once: true });
  if (singleEditor) mountPersonPickers(dialog);
  if (mode === 'kontrola' && !singleEditor) {
    dialog.addEventListener('click', event => {
      const control = event.target.closest('button[data-journal-evidence-view]');
      if (control) showJournalEvidenceView(p, dialog, control.dataset.journalEvidenceView);
    });
  }
  dialog.showModal();
}

function refreshProjectEvidence(p) {
  const overview = main.querySelector('.project-frame');
  const evidence = overview?.querySelector('.project-evidence');
  if (overview?.dataset.projectId !== p.id || !evidence) return null;
  const paged = Boolean(evidence.querySelector('[data-board-panel]'));
  evidence.innerHTML = journalEvidence(p, true, paged);
  const count = scoped(defects, p.id).filter(item => !item.done).length;
  const metric = overview.querySelector('[data-project-open-defects]');
  if (metric) {
    metric.textContent = count;
    metric.classList.toggle('needs-attention', count > 0);
  }
  return evidence;
}

function refreshJournalDay(p) {
  const workspace = main.querySelector('[data-journal-project]');
  if (workspace?.dataset.journalProject !== p.id) return;
  workspace.innerHTML = journalDayWorkspace(p);
}

function journalDialogChanged(id, mode, message, audit = true) {
  const dialog = main.querySelector('#journal-dialog[open][data-mode="' + mode + '"]');
  if (!dialog) return false;
  if (audit) addAudit(message);
  dialog.setAttribute('data-refresh-day', '');
  if (mode === 'kontrola' && !dialog.hasAttribute('data-single-editor')) {
    const form = dialog.querySelector('form[data-form]');
    const edited = form?.dataset.id && evidenceEditSelector(form.dataset.form, form.dataset.id);
    showJournalEvidenceView(project(id), dialog, '');
    if (edited) dialog.querySelector(edited)?.focus();
    dialog.querySelector('.journal-dialog-feedback').textContent = message;
  } else {
    dialog.close();
    notify(message);
  }
  renderConnection();
  return true;
}

function updateJournalDay(event) {
  const target = event.target.closest('button[data-journal-day], button[data-journal-month]');
  const workspace = target?.closest('[data-journal-project]');
  if (!workspace) return;
  const p = project(workspace.dataset.journalProject);
  const previous = journalDays.get(p.id) ?? { selected: today, focused: today };
  const monthOffset = target.dataset.journalMonth;
  let next;
  if (event.type === 'keydown') {
    if (!target.closest('[role="grid"]')) return;
    const day = calendarKeyTarget(target.dataset.journalDay, event);
    if (!day) return;
    event.preventDefault();
    next = { ...previous, focused: day };
  } else if (monthOffset) {
    const month = calendarMonthShift(previous.focused, Number(monthOffset));
    next = { ...previous, focused: previous.selected.slice(0, 7) === month.slice(0, 7) ? previous.selected : month };
  } else {
    next = { selected: target.dataset.journalDay, focused: target.dataset.journalDay };
  }
  journalDays.set(p.id, next);
  workspace.innerHTML = journalDayWorkspace(p);
  workspace.querySelector(monthOffset === undefined ? '.journal-calendar [tabindex="0"]' :
    '[data-journal-month="' + monthOffset + '"]').focus({ preventScroll: true });
}

main.addEventListener('click', updateJournalDay);
main.addEventListener('keydown', updateJournalDay);

function projectPhotoBatches(p) {
  return [...scoped(sitePhotos, p.id), ...scoped(entries, p.id).filter(item => item.photos.length)]
    .sort((a, b) => b.date.localeCompare(a.date));
}

function renderProjectPhotoBatches(batches) {
  return batches.map(item => '<article class="activity"><div class="inline"><strong>' + esc(date(item.date) + ' · ' + item.phase) + '</strong>' + stored(item) + '</div>' +
    '<div class="photo-list">' + item.photos.map(photo => '<a href="' + photo.url + '" target="_blank" rel="noopener"><img src="' + photo.url + '" alt="' + esc(photo.name) + '"></a>').join('') + '</div>' +
    (item.photoNote ? '<p>' + esc(item.photoNote) + '</p>' : '') + (item.id ? link('Denní zápis ' + item.id, projectUrl(item.p, 'denik', item.id)) : '') + '</article>').join('');
}

function journalGallery(p) {
  return renderProjectPhotoBatches(projectPhotoBatches(p)) ||
    '<p class="empty">V projektu zatím nejsou žádné fotky.</p>';
}

function journalPhotoForm(p, day = '') {
  return '<p class="notice" data-offline-note' + (offline ? '' : ' hidden') + '>Bez signálu. Fotky počkají ve frontě této ukázky.</p>' +
    form('photos-new', fixedProject(p) + (day ? '<input type="hidden" name="date" value="' + day + '">' : '') +
      field('photos', 'Fotografie ze stavby', { type: 'file', accept: 'image/*', multiple: true, wide: true }) +
      field('stage', 'Etapa', { value: p.phase }) + field('photoNote', 'Poznámka', { required: false }), 'Uložit fotky', '', day ? { dialog: true } : '');
}

function projectPhotos(p) {
  const upload = canAddJournalPhoto(p) ? panel('Přidat fotky ze stavby', body(journalPhotoForm(p))) : '';
  return '<div class="stack">' + upload + panel('Fotodokumentace', body(journalGallery(p))) + '</div>';
}

function journalForm(p, requestedDay) {
  const photoFirst = requestedDay === 'foto';
  const day = validJournalDate(requestedDay) ? requestedDay : today;
  const team = journalAttendance(p, day).map(item => item.name).join(', ');
  const text = field('text', 'Provedené práce a zjištění', { type: 'textarea', wide: true });
  const photoAccess = projectAccessAllows(p.id, 'fotky', 'write');
  const photos = photoAccess ? field('photos', 'Fotografie ze stavby', { type: 'file', accept: 'image/*', multiple: true, required: false, wide: true }) : '';
  const details = '<details class="journal-details field wide"><summary>Počasí, přítomní a další údaje</summary><div class="form-grid">' +
    field('weather', 'Počasí', { value: 'Zataženo, 5 °C', required: false }) + field('people', 'Přítomní podle docházky', { value: team, required: false }) +
    field('equipment', 'Použitá technika', { required: false }) + (photoAccess ? field('photoNote', 'Poznámka k fotografiím', { required: false }) : '') +
    (['vedeni', 'priprava', 'stavba'].includes(role) ? field('share', 'Přístup k zápisu', { values: ['Interní', 'Sdíleno s dozorem'], required: false }) : '') + '</div></details>';
  const inputs = fixedProject(p) + field('date', 'Datum', { type: 'date', value: day }) +
    field('phase', 'Etapa', { value: p.phase, required: false }) + (photoFirst ? photos + text : text + photos) + details;
  return '<p class="notice" data-offline-note' + (offline ? '' : ' hidden') +
    '>Bez signálu. Zápis a fotky počkají ve frontě této ukázky.</p>' +
    form('journal-new', inputs, 'Uložit zápis', '', { dialog: true });
}
function journalDetail(id) {
  const item = byId(entries, id);
  if (!item) return notFound('denik');
  if (!scoped(entries, item.p).includes(item)) return denied();
  const images = item.photos.map(photo => '<a href="' + photo.url + '" target="_blank" rel="noopener"><img src="' + photo.url + '" alt="' + esc(photo.name) + '"></a>').join('');
  const photos = item.photos.length ? '<div class="photo-list">' + images + '</div><p>' + esc(item.photoNote || fileNames(item.photos)) + '</p><small>Datum zápisu ' + date(item.date) + ' · GPS v ukázce nezaznamenána</small>' : '<p class="muted">K zápisu nejsou přiložené fotografie.</p>';
  const action = item.online && allowed('zmeny') && permissions().site && role !== 'mistr' ? primary('Založit vícepráci ze zápisu', url('zmeny', 'nova', item.p, item.id)) : '';
  return page('Denní zápis ' + item.id, project(item.p).name + ' · ' + date(item.date), '<div class="split">' + panel('Práce a zjištění', body('<p>' +
    esc(item.text) + '</p>' + (projectAccessAllows(item.p, 'fotky') ? '<div class="section"><h3>Fotodokumentace</h3>' + photos + '</div>' : ''))) +
    panel('Údaje zápisu', body(summary([['Etapa', item.phase], ['Počasí', item.weather || '—'], ['Přítomní', item.people || '—'], ['Technika', item.equipment || '—'], ['Zapsal', item.author]]) + '<div class="section">' + stored(item) + '</div><div class="actions section">' + link('Přehled projektu', projectUrl(item.p, 'souhrn'), 'button') + '</div>')) + '</div>', action, ['Zpět na deník projektu', projectUrl(item.p, 'denik')]);
}
const archiveRoute = (p, key) => projectUrl(p, 'denik', 'archiv', key);
const canSaveJournalArchive = () => ['vedeni', 'stavba'].includes(role);
const printJournalRecords = (id, from = '', through = '9999-12-31') => scoped(entries, id)
  .filter(item => item.online && item.date >= from && item.date <= through)
  .sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id, 'cs', { numeric: true }));
const unprintedJournalCount = (id, from, through) => scoped(entries, id)
  .filter(item => !item.online && item.date >= from && item.date <= through).length;
const validArchiveDate = value => /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(calendarDay(value)) &&
  new Date(calendarDay(value)).toISOString().slice(0, 10) === value;
const archivePeriodLabel = (from, through) => from === through ? planDateLabel(from) : planDateLabel(from) + ' až ' + planDateLabel(through);
const archiveTimeLabel = value => new Intl.DateTimeFormat('cs-CZ', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value));

async function archiveStorage(mode, operation) {
  const db = await new Promise((resolve, reject) => {
    const request = indexedDB.open('stavej-journal-archive', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('reports', { keyPath: 'id', autoIncrement: true });
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction('reports', mode);
      const request = operation(tx.objectStore('reports'));
      tx.oncomplete = () => resolve(request.result);
      tx.onabort = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}
function loadJournalArchives() {
  if (journalArchiveRequest) return journalArchiveRequest;
  journalArchiveFailed = false;
  journalArchiveRequest = archiveStorage('readonly', store => store.getAll()).then(records => {
    journalArchives = records;
  }).catch(() => {
    journalArchiveFailed = true;
  }).finally(() => {
    journalArchiveRequest = undefined;
    if (location.hash.split('/').slice(2, 4).join('/') === 'denik/archiv') {
      const restoreFocus = document.activeElement?.matches('.project-content h1, [data-action="journal-archive-retry"]');
      render();
      if (restoreFocus) main.querySelector('.project-content h1')?.focus({ preventScroll: true });
    }
  });
  return journalArchiveRequest;
}
function journalArchive(p, key) {
  const back = ['Zpět na deník projektu', projectUrl(p.id, 'denik')];
  const loadError = '<p class="notice">Uložené výpisy se v tomto prohlížeči nepodařilo načíst.</p>';
  const retry = button('Zkusit znovu', 'journal-archive-retry');
  if (journalArchiveFailed && key) return page('Archiv stavebního deníku', '', loadError,
    retry, ['Zpět do archivu', archiveRoute(p.id)]);
  if (!journalArchives && !journalArchiveFailed) {
    loadJournalArchives();
    return page('Archiv stavebního deníku', '', '<p role="status">Načítám uložené výpisy…</p>', '', back);
  }
  const visible = (journalArchives || []).filter(item => item.project.id === p.id &&
    (role !== 'dozor' || item.entries.every(entry => entry.shared)));
  if (key) {
    const saved = byId(visible, Number(key));
    if (!saved) return page('Záznam nebyl nalezen', '', '', '', ['Zpět do archivu', archiveRoute(p.id)]);
    return journalReport(saved.project, saved.from, saved.through, saved.entries, saved);
  }
  const eligible = printJournalRecords(p.id);
  const range = form('journal-print-range', field('from', 'Od', { type: 'date', value: eligible[0]?.date || today }) +
    field('through', 'Do', { type: 'date', value: eligible.at(-1)?.date || today }), 'Zobrazit náhled', p.id);
  const rows = visible.slice().sort((a, b) => b.id - a.id).map(item => [
    link('Otevřít výpis ' + archivePeriodLabel(item.from, item.through), archiveRoute(p.id, item.id)),
    item.entries.length + ' záp. · ' + archiveTimeLabel(item.savedAt) + ' · ' + item.savedBy,
    status('Uloženo'),
  ]);
  const saved = panel('Uložené výpisy', journalArchiveFailed ? body(loadError + retry) :
    rows.length ? queue(rows) : '<p class="empty">V archivu zatím nejsou žádné výpisy.</p>');
  return page('Archiv stavebního deníku', 'Připravte výpis za období nebo otevřete uloženou kopii.', '<div class="stack journal-archive">' +
    panel('Výpis za období', body('<p class="muted archive-help">Do výpisu se zahrnou synchronizované zápisy a jejich fotografie.</p>' + range)) +
    saved + '<p class="muted">V prototypu se uložené výpisy uchovávají v tomto prohlížeči.</p></div>', '', back);
}
function journalPrint(p, period) {
  const all = printJournalRecords(p.id);
  const [from, through] = period ? period.split('~') : [all[0]?.date || today, all.at(-1)?.date || today];
  if (!validArchiveDate(from) || !validArchiveDate(through) || from > through) {
    return page('Výpis stavebního deníku', '', '<p class="notice">Zvolte platné období výpisu.</p>', '', ['Zpět do archivu', archiveRoute(p.id)]);
  }
  const records = printJournalRecords(p.id, from, through);
  return journalReport(p, from, through, records);
}
function journalReport(p, from, through, records, saved) {
  const content = records.map(item => {
    const facts = summary([['Etapa', item.phase], ['Zapsal', item.author], ['Přítomní', item.people || '—'],
      ['Počasí', item.weather || '—'], ['Technika', item.equipment || '—']]);
    const showPhotos = projectAccessAllows(p.id, 'fotky');
    const images = (showPhotos ? item.photos : []).map(photo => {
      const source = saved ? URL.createObjectURL(photo.blob) : photo.url;
      if (saved) archivePhotoUrls.push(source);
      return '<figure><img src="' + esc(source) + '" alt="' + esc(photo.name) + '"><figcaption>' + esc(photo.name) + '</figcaption></figure>';
    }).join('');
    return panel(planDateLabel(item.date) + ' · ' + item.id, body(facts + '<p class="journal-export-text">' + esc(item.text) + '</p>' +
      (images ? '<div class="journal-export-photos">' + images + '</div>' : '') + (showPhotos && item.photoNote ? '<p class="journal-export-text">' + esc(item.photoNote) + '</p>' : '')));
  });
  const pending = saved ? saved.pending : unprintedJournalCount(p.id, from, through);
  const info = '<div class="summary-strip">' + summary([['Zakázka', p.id + ' · ' + p.name], ['Adresa stavby', p.address],
    ['Období výpisu', archivePeriodLabel(from, through)], ['Počet zápisů', records.length],
    ...(pending ? [['Nezahrnuté zápisy ve frontě', pending]] : []),
    ...(saved ? [['Uložil/a', saved.savedBy], ['Uloženo', archiveTimeLabel(saved.savedAt)]] : [])]) + '</div>';
  const actions = records.length ? button('Tisk / uložit jako PDF', 'print', '', saved || !canSaveJournalArchive() ? 'primary' : '') +
    (!saved && canSaveJournalArchive() ? button('Uložit do archivu', 'journal-archive-save', p.id + ':' + from + '~' + through, 'primary') : '') : '';
  return page(saved ? 'Archivovaný výpis deníku' : 'Výpis stavebního deníku', '', '<div class="stack journal-print">' + info +
    (content.join('') || '<p class="empty">V tomto období nejsou žádné synchronizované zápisy.</p>') + '</div>',
    actions, ['Zpět do archivu', archiveRoute(p.id)]);
}
async function saveJournalArchive(key) {
  const [id, period] = key.split(':');
  const [from, through] = period.split('~');
  const p = project(id);
  if (savingJournalArchive || !p || !accessible(id) || !canSaveJournalArchive() || !validArchiveDate(from) || !validArchiveDate(through)) return;
  const records = printJournalRecords(id, from, through);
  if (!records.length) return;
  const start = location.hash;
  const entries = records.map(({ photos, ...item }) => ({
    ...item, photos: photos.map(({ name, blob }) => ({ name, blob })),
  }));
  const report = { project: { id, name: p.name, address: p.address }, from, through, entries, pending: unprintedJournalCount(id, from, through),
    savedAt: new Date().toISOString(), savedBy: role === 'vedeni' ? 'Anna Veselá' : 'Martin Vacek' };
  savingJournalArchive = true;
  const control = main.querySelector('[data-action="journal-archive-save"]');
  if (control) control.disabled = true;
  try {
    const archiveId = await archiveStorage('readwrite', store => store.add(report));
    if (journalArchiveRequest) await journalArchiveRequest;
    if (journalArchives && !byId(journalArchives, archiveId)) journalArchives.push({ ...report, id: archiveId });
    if (location.hash === start) jump('projekty', id, 'denik', 'archiv', String(archiveId));
    notify('Výpis byl uložen do archivu.');
  } catch {
    notify('Výpis se nepodařilo uložit. Zkontrolujte úložiště prohlížeče a zkuste to znovu.');
  } finally {
    savingJournalArchive = false;
    if (control) control.disabled = false;
  }
}
const canEditQuality = p => ['vedeni', 'priprava', 'stavba', 'dozor'].includes(role) &&
  projectAccessAllows(p.id, 'kontrola', 'write');

function journalDefectForm(p, cancel, item) {
  return form('defect', fixedProject(p) + field('name', 'Popis vady', { wide: true, value: item?.name }) +
    ownerField('owner', 'Odpovídá', item?.owner ?? p.owner, ownedProjects().map(project => project.owner)) +
    field('due', 'Termín odstranění', { type: 'date', value: item?.due ?? (p.due || today) }),
    item ? 'Uložit změny' : 'Přidat vadu', item?.id || '', cancel);
}

function journalControlForm(p, cancel = '', item) {
  return form('control', fixedProject(p) + field('name', 'Název', { value: item?.name }) +
    field('date', 'Datum kontroly', { type: 'date', value: item?.date || today }) +
    field('text', 'Zápis z kontroly', { wide: true, type: 'textarea', value: item?.text }),
    'Uložit kontrolní den', item?.id || '', cancel);
}

const projectDefectsInOrder = p => scoped(defects, p.id).sort((a, b) => Number(a.done) - Number(b.done) || a.due.localeCompare(b.due));
const projectControlsInOrder = p => scoped(controls, p.id).sort((a, b) => a.date.localeCompare(b.date));
const evidenceRecord = (p, type, id) => byId(scoped(type === 'defect' ? defects : controls, p.id), id);
const evidenceEditSelector = (type, id) => '[data-project-evidence-edit="' + CSS.escape(type) + '"][data-id="' + CSS.escape(id) + '"]';
const evidenceEditorTitle = (type, item) => type === 'defect' ?
  (item ? 'Upravit vadu' : 'Přidat vadu') : (item ? 'Upravit kontrolní den' : 'Přidat kontrolní den');
const evidenceForm = (p, type, item, cancel) => type === 'defect' ? journalDefectForm(p, cancel, item) : journalControlForm(p, cancel, item);

function evidenceActions(type, item, inOverview) {
  const iconButton = (label, icon, attributes) => '<button type="button" class="button offer-line-icon" title="' + label +
    '" aria-label="' + label + '" data-id="' + esc(item.id) + '" ' + attributes + '>' + navigationIcon(icon) + '</button>';
  const edit = iconButton(evidenceEditorTitle(type, item), 'pencil', 'data-project-evidence-edit="' + type + '"' +
    (inOverview ? ' aria-haspopup="dialog"' : ''));
  const close = type === 'defect' && !item.done ? iconButton('Uzavřít vadu', 'check', 'data-action="defect-close"') : '';
  return '<div class="journal-evidence-actions">' + edit + close + '</div>';
}

function journalEvidence(p, inOverview = false, paged = false) {
  const edit = canEditQuality(p);
  const records = projectDefectsInOrder(p);
  const inspections = projectControlsInOrder(p);
  const list = records.map(item => '<li data-defect-row="' + esc(item.id) + '" tabindex="-1"><div class="journal-evidence-row-head"><strong>' + esc(item.name) + '</strong>' +
    (edit ? evidenceActions('defect', item, inOverview) : '') + '</div>' +
    '<div class="journal-defect-footer"><p class="muted">' + esc(item.owner + ' · Termín ' + date(item.due)) + '</p>' +
    status(item.done ? 'Uzavřeno' : 'Otevřeno', item.done ? 'green' : 'amber') + '</div></li>').join('');
  const checks = inspections.map(item => '<li><div class="journal-evidence-row-head"><strong>' + esc(item.name) + '</strong>' +
    '<time datetime="' + esc(item.date) + '">' + esc(date(item.date)) + '</time></div>' +
    '<p class="muted">' + esc(item.text) + '</p>' +
    (edit ? evidenceActions('control', item, inOverview) : '') + '</li>').join('');
  const add = (mode, label) => edit ? '<button type="button" class="button" ' +
    (inOverview ? 'aria-haspopup="dialog" data-project-evidence-add' : 'data-journal-evidence-view') + '="' + mode + '">' + label + '</button>' : '';
  const section = (key, title, action, items, empty) => {
    const content = items ? '<ul class="journal-evidence-rows">' + items + '</ul>' : '<p class="empty">' + empty + '</p>';
    if (inOverview) return panel(title, body(content), action);
    const headingId = 'journal-evidence-' + key;
    return '<section aria-labelledby="' + headingId + '"><header class="journal-evidence-head"><h3 id="' + headingId + '">' +
      title + '</h3>' + action + '</header>' + content + '</section>';
  };
  const sections = section('defects', 'Vady a nedodělky', add('defect', 'Přidat vadu'), list, 'V projektu zatím nejsou evidované vady.') +
    section('controls', 'Kontrolní dny', add('control', 'Přidat kontrolu'), checks, 'V projektu zatím nejsou evidované kontroly.');
  if (paged) return pagedOverviewEvidence(sections, p);
  return inOverview ? sections : '<div class="journal-evidence">' + sections + '</div>';
}

function showJournalEvidenceView(p, dialog, view, recordId) {
  if (view && !canEditQuality(p)) return;
  const title = dialog.querySelector('#journal-dialog-title');
  const content = dialog.querySelector('.journal-dialog-content');
  if (view === 'defect' || view === 'control') {
    const item = recordId && evidenceRecord(p, view, recordId);
    if (recordId && !item) return;
    title.textContent = evidenceEditorTitle(view, item);
    content.innerHTML = evidenceForm(p, view, item);
    content.querySelector('.actions').insertAdjacentHTML('beforeend',
      '<button type="button" class="button" data-journal-evidence-view="">Zpět do evidence</button>');
    mountPersonPickers(content);
  } else {
    title.textContent = 'Vady a kontroly';
    content.innerHTML = journalEvidence(p);
  }
  dialog.querySelector('.journal-dialog-feedback').textContent = '';
  dialog.scrollTop = 0;
  title.focus({ preventScroll: true });
}

function quality(p) {
  return '<div class="project-evidence split">' + journalEvidence(p, true) + '</div>';
}
function handoverPanel(p) {
  const record = handovers.find(item => item.p === p.id);
  const pending = scoped(defects, p.id).filter(item => !item.done);
  const canEdit = ['vedeni', 'priprava', 'stavba'].includes(role);
  const checks = '<div class="checklist field wide"><label><input name="documents" type="checkbox" required> Předána dokumentace a revize</label><label><input name="site" type="checkbox" required> Provedena přejímka na místě</label>' + (pending.length ? '<label><input name="defectsIncluded" type="checkbox" required> Otevřené vady jsou popsané v protokolu</label>' : '') + '</div>';
  const action = !record && canEdit ? form('handover', field('person', 'Přebírající osoba', { value: p.client }) + field('date', 'Datum předání', { value: today, type: 'date' }) + checks + field('proof', 'Označení podepsaného protokolu', { wide: true }), 'Zaznamenat předání', p.id) : '';
  const warning = pending.length ? '<p class="notice">Otevřené vady: ' + pending.length + '. ' + link('Zobrazit seznam', url('zakazky', p.id, 'kontrola')) + '</p>' : '';
  const content = record ? summary([['Přebírá', record.person], ['Datum', date(record.date)], ['Protokol', record.proof], ['Vady při předání', record.pending || 'Žádné']]) : action || '<p>Předání čeká na záznam oprávněnou osobou.</p>';
  return panel('Předání a přejímka', body(warning + content));
}
function hoursList(id) {
  const list = scoped(hours, id);
  const rows = table(['Výkaz', 'Od–do', 'Hodiny', 'Stav'], list.map(item => [
    link(item.name, url('dochazka', item.id)) + '<br>' + meta(date(item.date) + ' · ' + item.task), esc(item.end ? item.start + '–' + item.end : 'Od ' + item.start), esc(item.hours ?? '—'), badge(item.online ? item.state : 'Čeká na synchronizaci'),
  ]), undefined, [2]);
  const actions = (permissions().site && role !== 'dozor' ? link('Zadat výkaz ručně', url('dochazka', 'nova', id), 'button') : '') +
    (['vedeni', 'ucetni'].includes(role) && list.some(item => item.state === 'Schváleno') ? button('Export schválených výkazů', 'hours-export', id) : '');
  const content = panel('Výkazy práce', rows, actions ? '<div class="actions">' + actions + '</div>' : '');
  const p = project(id);
  const canRecord = ['vedeni', 'stavba', 'mistr'].includes(role) && p.state === 'V realizaci';
  return '<div class="stack">' + (canRecord ? attendanceToday(p, list) : '') + content + '</div>';
}
function attendanceToday(p, list, focused) {
  const time = new Intl.DateTimeFormat('cs-CZ', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date());
  const queued = '<p class="notice" data-offline-note' + (offline ? '' : ' hidden') + '>Bez signálu. Docházka se uloží do fronty této ukázky.</p>';
  if (focused) {
    return panel('Parta je na stavbě', body(queued + '<p class="journal-defaults">' + esc(focused.name + ' · příchod v ' + focused.start) + '</p>' + form('attendance-finish',
      field('end', 'Čas odchodu', { type: 'time', value: time }) + field('breakMinutes', 'Přestávka v minutách', { type: 'number', min: 0, max: 720, value: 30 }), 'Uložit odchod a výkaz', focused.id)));
  }
  const active = list.filter(item => item.date === today && item.state === 'Na stavbě');
  const log = panel('Party na stavbě dnes', table(['Parta', 'Příchod', 'Přítomní'], active.map(item => [
    link(item.name, projectUrl(p.id, 'dochazka', item.id)) + '<br>' + meta(item.task), esc(item.start), esc(item.peopleCount),
  ]), 'Žádná parta zatím nemá otevřený příchod.', [2]));
  const choices = attendanceCrewOptions(p);
  const arrival = choices.length ? form('attendance-start', fixedProject(p) +
    field('crewId', 'Parta', { values: [['', 'Vyberte partu'], ...choices], wide: true }) +
    field('peopleCount', 'Skutečný počet lidí', { type: 'number', min: 1, step: 1 }) +
    field('start', 'Čas příchodu', { type: 'time', value: time }) +
    field('task', 'Činnost', { value: p.phase, wide: true }), 'Uložit příchod') : '<p>Dnešní příchod už mají zaznamenaný všechny party z registru.</p>';
  return '<div class="crew-attendance-layout">' + log + panel('Zapsat příchod party', body(queued + arrival)) + '</div>';
}
function hoursForm(id, item) {
  const p = project(item?.p || id || projectId);
  if (!p || !accessible(p.id) || !permissions().site || role === 'dozor') return denied();
  return page(item ? 'Doplnit výkaz' : 'Nový výkaz', p.name + ' · ' + p.place, '<p class="notice" data-offline-note' + (offline ? '' : ' hidden') + '>Bez signálu. Uložený výkaz bude čekat na synchronizaci.</p>' + panel('Příchod, odchod a odpracovaný čas', body(form('hours-new',
    fixedProject(p) + field('date', 'Datum', { type: 'date', value: item?.date || today }) +
    ownerField('name', 'Pracovník nebo parta', item?.name || '', [...Object.values(accessAccounts).map(([name]) => name), ...projectCrews.map(crew => crew.name)]) + field('task', 'Činnost', { value: item?.task || p.phase }) +
    field('start', 'Příchod', { type: 'time', value: item?.start || '07:00' }) + field('end', 'Odchod', { type: 'time', value: item?.end || '15:30' }) +
    field('hours', 'Hodiny celkem za partu', { type: 'number', min: 0.01, step: 0.01, value: item?.hours || '' }),
  'Uložit výkaz', item?.id, projectUrl(p.id, 'dochazka')))), '', ['Zpět na docházku projektu', projectUrl(p.id, 'dochazka')]);
}
function hoursDetail(id, edit) {
  const item = byId(hours, id);
  if (!item) return notFound('dochazka');
  if (!scoped(hours, item.p).includes(item)) return denied();
  if (item.state === 'Na stavbě') {
    const bodyContent = ['vedeni', 'stavba', 'mistr'].includes(role) ? attendanceToday(project(item.p), [item], item) :
      panel('Parta je na stavbě', body(summary([['Parta', item.name], ['Příchod', item.start]])));
    return page('Příchod party', project(item.p).name, bodyContent, '', ['Zpět na docházku projektu', projectUrl(item.p, 'dochazka')]);
  }
  if (edit && item.state === 'K doplnění') return hoursForm(item.p, item);
  const control = ['vedeni', 'stavba'].includes(role) && item.state === 'Ke schválení' && item.online;
  const diary = scoped(entries, item.p).find(entry => entry.date === item.date);
  const diaryLink = ['stavba', 'mistr'].includes(role) && item.date === today ? link(diary ? 'Otevřít dnešní zápis' : 'Zapsat průběh dne', projectUrl(item.p, 'denik', diary?.id || 'novy'), 'button') : '';
  return page('Výkaz ' + id, project(item.p).name + ' · ' + date(item.date), '<div class="split">' + panel('Odpracovaný čas', body(hoursFacts(item))) +
    (control ? panel('Kontrola výkazu', body(form('hours-return', field('reason', 'Důvod vrácení', { wide: true, type: 'textarea' }), 'Vrátit k doplnění', id))) : '') + '</div>',
  (control ? button('Schválit výkaz', 'hours-approve', id, 'primary') : item.state === 'K doplnění' && permissions().site ? primary('Doplnit výkaz', url('dochazka', id, 'upravit')) : '') + diaryLink, ['Zpět na docházku projektu', projectUrl(item.p, 'dochazka')]);
}
function hoursFacts(item) {
  const breakData = item.breakMinutes === undefined ? [] : [['Přestávka', item.breakMinutes + ' min']];
  return summary([['Pracovník nebo parta', item.name], ['Činnost', item.task], ['Příchod', item.start], ['Odchod', item.end], ...breakData,
    ['Hodiny celkem', item.hours], ['Stav', item.online ? item.state : 'Čeká na synchronizaci']]) +
    (item.reason ? '<p class="notice section">Důvod vrácení: ' + esc(item.reason) + '</p>' : '');
}
function changeList(id) {
  const list = scoped(changes, id);
  const price = permissions().price;
  const actions = permissions().site && role !== 'mistr' ? primary('Nová vícepráce', url('zmeny', 'nova', id || projectId)) : '';
  return panel('Změnové listy', table(['Změna', ...(price ? ['Dopad na cenu'] : []), 'Posun termínu', 'Stav'], list.map(item => [
    link(item.name, url('zmeny', item.id)) + '<br>' + meta(item.id), ...(price ? [money(item.price)] : []), esc(item.days + ' dní'), badge(item.state),
  ]), 'Zatím tu nejsou žádné vícepráce.', price ? [1, 2] : [1]), actions);
}
function changeForm(id, entryId) {
  const p = project(id) || project(projectId);
  if (!permissions().site || role === 'mistr' || !accessible(p.id)) return denied();
  const entry = byId(entries, entryId);
  if (entry && (entry.p !== p.id || !entry.online)) return denied();
  const fields = fixedProject(p) + field('name', 'Název změny', { wide: true }) + field('text', 'Důvod a rozsah změny', { wide: true, type: 'textarea', value: entry?.text || '' });
  return page('Nová vícepráce', p.name + ' · ' + p.place, panel('Změnový list', body((entry ? '<p class="section">Přebírá se popis a fotografie ze zápisu ' + link(entry.id, url('denik', entry.id)) + '.</p>' : '') + form('change-new', fields + (permissions().price ? field('price', 'Změna ceny bez DPH', { type: 'number', step: 1, value: 0 }) + field('days', 'Dopad na termín ve dnech', { type: 'number', step: 1, value: 0 }) : ''), 'Uložit návrh', entry?.id, projectUrl(p.id, 'zmeny')))), '', ['Zpět na vícepráce projektu', projectUrl(p.id, 'zmeny')]);
}
function changeDetail(id) {
  const item = byId(changes, id);
  if (!item) return notFound('zmeny');
  if (!accessible(item.p)) return denied();
  const approver = ['vedeni', 'obchod', 'priprava'].includes(role);
  const inv = invoices.find(record => record.change === id);
  const changeProof = item.state === 'Schváleno' ? summary([['Způsob schválení', item.method], ['Potvrzení', item.evidence], ['Datum', date(item.signed)]]) : '';
  const approval = approver && item.state === 'Čeká na klienta' ? form('change-approve', field('method', 'Způsob potvrzení', { values: ['Podpis na místě', 'Elektronické potvrzení'] }) + field('date', 'Datum potvrzení', { type: 'date', value: today }) + field('evidence', 'Číslo nebo odkaz na potvrzení', { wide: true }), 'Zaznamenat schválení', id) : '';
  const quote = approver && permissions().price && item.state === 'Návrh' ? form('change-quote', field('price', 'Změna ceny bez DPH', { type: 'number', step: 1, value: item.price }) + field('days', 'Dopad na termín ve dnech', { type: 'number', step: 1, value: item.days }), 'Připravit ke schválení klientem', id) : '';
  const proof = panel('Schválení změny', body(changeProof || quote || approval || '<p>' + (item.state === 'Návrh' ? 'Návrh čeká na ocenění a předání klientovi.' : 'Čeká na doložení potvrzení klienta.') + '</p>'));
  const details = panel('Rozsah a dopad', body('<p>' + esc(item.text) + '</p><div class="section">' + summary([['Stav', item.state], ...(permissions().price ? [['Dopad na cenu bez DPH', money(item.price)]] : []), ['Dopad na termín', (item.days > 0 ? '+' : '') + item.days + ' dní']]) + '</div>' + (item.entry ? '<p class="section">Podklady: ' + link('Zápis ' + item.entry, url('denik', item.entry)) + '</p>' : '')));
  return page(item.name, item.id + ' · ' + project(item.p).name, '<div class="split">' + details + proof + '</div>',
    allowed('fakturace') && item.state === 'Schváleno' ? inv ? primary('Otevřít fakturační podklad', projectUrl(item.p, 'finance', inv.id)) : role !== 'obchod' ? primary('Připravit fakturační podklad', projectUrl(item.p, 'finance', 'nova', id)) : '' : '', ['Zpět na vícepráce projektu', projectUrl(item.p, 'zmeny')]);
}
const invoiceStates = ['Rozpracováno', 'Předáno účetní', 'Vystaveno', 'Uhrazeno'];
const invoicePending = item => item.state === 'Vystaveno';
const invoiceOverdue = item => invoicePending(item) && Boolean(item.payDue && item.payDue < today);
const invoiceSum = rows => rows.reduce((total, item) => total + item.amount, 0);
const invoiceStateBadge = item => invoiceOverdue(item) ? status(item.state, 'red') :
  item.state === 'Rozpracováno' ? status(item.state, 'amber') : badge(item.state);
const invoiceFilters = { query: '', project: '', state: '' };
const invoicePageSizes = ['5', '10', '15', '25'];
let invoicePageSize = 15;
let invoicePage = 0;
let invoiceSort = { key: 'due', direction: 'descending' };
const invoiceColumns = [
  { key: 'title', label: 'Podklad', compare: (a, b) => leadCollator.compare(a.title, b.title) },
  { key: 'project', label: 'Projekt', compare: (a, b) => leadCollator.compare(project(a.p).name, project(b.p).name) },
  { key: 'due', label: 'Plánovaný termín', compare: (a, b) => a.due.localeCompare(b.due) },
  { key: 'payDue', label: 'Splatnost', compare: (a, b) => (a.payDue || '').localeCompare(b.payDue || '') },
  { key: 'state', label: 'Stav', compare: (a, b) => invoiceStates.indexOf(a.state) - invoiceStates.indexOf(b.state) },
  { key: 'amount', label: 'Částka bez DPH', compare: (a, b) => a.amount - b.amount },
];
function invoiceList(id) {
  const list = scoped(invoices, id).sort((a, b) => a.due.localeCompare(b.due));
  return panel('Platební kalendář a fakturační podklady', table(['Podklad', 'Typ', 'Částka bez DPH', 'Plánovaný termín', 'Splatnost', 'Stav'], list.map(item => [
    link(item.title, projectUrl(id, 'finance', item.id)) + '<br>' +
      meta([item.id, byId(projectPlan(project(id)).milestones, item.milestone)?.name].filter(Boolean).join(' · ')),
    esc(item.type), offerMoney(item.amount), date(item.due), date(item.payDue), invoiceStateBadge(item),
  ]), 'Zatím tu nejsou žádné fakturační podklady.', [2]), role !== 'obchod' ? primary('Nový fakturační podklad', projectUrl(id, 'finance', 'nova')) : '');
}
function invoiceEvidenceResults(list) {
  const { query, project: projectFilter, state } = invoiceFilters;
  const search = normalizeSearch(query.trim());
  const sorting = invoiceColumns.find(column => column.key === invoiceSort.key);
  const matchesState = item => state === 'overdue' ? invoiceOverdue(item) : !state || item.state === state;
  const items = list.filter(item => (!projectFilter || item.p === projectFilter) && matchesState(item) &&
    normalizeSearch([item.title, item.id, item.document, project(item.p).name, project(item.p).client].join(' ')).includes(search));
  items.sort((a, b) => {
    if (invoiceSort.key === 'payDue' && Boolean(a.payDue) !== Boolean(b.payDue)) return a.payDue ? -1 : 1;
    return sorting.compare(a, b) * (invoiceSort.direction === 'ascending' ? 1 : -1) || leadCollator.compare(b.id, a.id);
  });
  const pageCount = Math.ceil(items.length / invoicePageSize);
  invoicePage = Math.min(invoicePage, Math.max(0, pageCount - 1));
  const rows = items.slice(invoicePage * invoicePageSize, (invoicePage + 1) * invoicePageSize).map(item => ({ key: item.id, cells: [
    link(item.title, url('fakturace', 'podklad', item.id), 'invoice-record-link') + '<br>' + meta([item.id, item.type, item.document].filter(Boolean).join(' · ')),
    link(project(item.p).name, projectUrl(item.p, 'finance')), date(item.due),
    invoiceOverdue(item) ? '<strong class="invoice-overdue">' + date(item.payDue) + '</strong>' : date(item.payDue),
    invoiceStateBadge(item), '<strong>' + offerMoney(item.amount) + '</strong>',
  ] }));
  const headings = invoiceColumns.map(column => ({ ...column, action: 'sort-invoices', direction: invoiceSort.key === column.key ? invoiceSort.direction : '' }));
  const footer = '<div class="project-registry-footer invoice-page-footer"><span>' + dashboardPageRange(invoicePage, invoicePageSize, items.length) +
    '</span><div><label>Na stránku<select id="invoice-page-size">' + options(invoicePageSizes, String(invoicePageSize)) + '</select></label>' +
    listPager(invoicePage, pageCount, 'invoice-page', 'Stránky fakturačních podkladů') + '</div></div>';
  return panel('Podklady a doklady', table(headings, rows, 'Žádný podklad neodpovídá filtrům.', [5]) +
    footer, '<span class="muted">' + items.length + ' z ' + list.length + '</span>');
}
function invoiceEvidenceMetrics(list) {
  const metrics = [
    ['K předání', list.filter(item => item.state === 'Rozpracováno').length],
    ['Čeká na vystavení', list.filter(item => item.state === 'Předáno účetní').length],
    ['Čeká na úhradu', offerMoney(invoiceSum(list.filter(invoicePending)))],
  ];
  return '<dl class="dashboard-metrics">' + metrics.map(([label, value]) => '<div><dt>' + esc(label) + '</dt><dd>' + esc(value) + '</dd></div>').join('') +
    '<div class="invoice-overdue-metric"><dt><button type="button" data-action="invoice-filter-overdue" aria-controls="invoice-results" ' +
    'aria-describedby="invoice-overdue-amount" aria-pressed="' + (invoiceFilters.state === 'overdue') + '">Po splatnosti</button></dt>' +
    '<dd id="invoice-overdue-amount">' + esc(offerMoney(invoiceSum(list.filter(invoiceOverdue)))) + '</dd></div></dl>';
}
function invoiceEvidence() {
  const list = scoped(invoices);
  const filters = field('query', 'Hledat podklady', { type: 'search', value: invoiceFilters.query, required: false, placeholder: 'Název, projekt nebo číslo dokladu' }) +
    field('project', 'Projekt', { value: invoiceFilters.project, required: false, values: [['', 'Všechny projekty'], ...ownedProjects().map(p => [p.id, p.name])] }) +
    field('state', 'Stav', { value: invoiceFilters.state, required: false, values: [['', 'Všechny stavy'], ...invoiceStates, ['overdue', 'Po splatnosti']] });
  return page('Fakturační podklady', 'Celofiremní evidence podkladů, dokladů a jejich úhrady.',
    '<div id="invoice-evidence" class="invoice-evidence"><form class="panel filter-bar invoice-filters" role="search" aria-label="Hledání a filtrování podkladů" data-form="invoice-filter">' +
    filters + '</form><div id="invoice-metrics">' + invoiceEvidenceMetrics(list) + '</div>' +
    '<p class="visually-hidden" id="invoice-results-status" role="status"></p><div id="invoice-results">' + invoiceEvidenceResults(list) + '</div></div>',
    role !== 'obchod' ? primary('Nový fakturační podklad', url('fakturace', 'nova')) : '');
}
function refreshInvoiceResults() {
  const results = main.querySelector('#invoice-results');
  if (!results) return;
  const current = results.querySelector('.table-scroll');
  const left = current?.scrollLeft ?? 0;
  const list = scoped(invoices);
  results.innerHTML = invoiceEvidenceResults(list);
  results.querySelector('.table-scroll')?.scrollTo(left, 0);
  main.querySelector('#invoice-metrics').innerHTML = invoiceEvidenceMetrics(list);
}
const invoiceMilestones = p => [['', 'Bez vazby'], ...(p ? projectPlan(p).milestones.map(m => [m.id, m.name + ' · ' + date(m.due)]) : [])];
const invoiceChanges = p => [['', 'Bez vazby'], ...changes.filter(item => item.p === p?.id && item.state === 'Schváleno' &&
  !invoices.some(invoice => invoice.change === item.id)).map(item => [item.id, item.name])];
function invoiceFields(p, change, central) {
  const context = central ?
    '<input type="hidden" name="origin" value="fakturace">' + field('p', 'Projekt', { values: [['', 'Vyberte projekt'], ...ownedProjects().map(item => [item.id, item.name])], value: p?.id, wide: true }) :
    fixedProject(p.id);
  return context + field('title', 'Název podkladu', { value: change?.name, wide: true }) +
    field('type', 'Typ podkladu', { values: ['Dílčí', 'Zálohová', 'Konečná'] }) +
    field('due', 'Plánovaný termín', { type: 'date', value: change ? p.due || today : '' }) +
    field('amount', 'Částka bez DPH', { type: 'number', value: change?.price ?? '', min: .01, step: .01 }) +
    field('milestone', 'Platební milník', { values: invoiceMilestones(p), required: false }) +
    (central ? field('change', 'Schválená vícepráce', { values: invoiceChanges(p), required: false }) : '') +
    field('work', 'Soupis provedených prací', { type: 'textarea', value: change?.text, wide: true, required: false });
}
function invoiceForm(id, changeId) {
  const p = project(id);
  if (!p) return notFound('fakturace');
  if (role === 'obchod' || !accessible(id)) return denied();
  const change = changeId && byId(changes, changeId);
  if (changeId && (!change || change.p !== id || change.state !== 'Schváleno')) return denied();
  const reference = change ? '<p class="notice">Schválená vícepráce: ' + link(change.name, projectUrl(id, 'zmeny', change.id)) + '</p>' : '';
  return page('Nový fakturační podklad', p.name, '<div class="invoice-entry">' + panel('Údaje pro účetnictví', body(reference +
    form('invoice-new', invoiceFields(p, change, false), 'Uložit podklad', change?.id))) + '</div>', '', ['Zpět na finance projektu', projectUrl(id, 'finance')]);
}
function invoiceDetailContent(item, central = false) {
  const p = project(item.p);
  const milestone = byId(projectPlan(p).milestones, item.milestone);
  const references = (central ? link('Finance projektu', projectUrl(p.id, 'finance')) : '') +
    (milestone ? link('Milník: ' + milestone.name, projectUrl(p.id, 'harmonogram')) : '') +
    (item.change ? link('Schválená vícepráce ' + item.change, projectUrl(p.id, 'zmeny', item.change)) : '');
  const work = item.work || byId(changes, item.change)?.text;
  return summary([
    ['Typ', item.type], ['Částka bez DPH', offerMoney(item.amount)], ['Plánovaný termín', date(item.due)],
    ['Stav', item.state], ['Číslo dokladu', item.document || '—'], ['Splatnost dokladu', date(item.payDue)],
  ]) + (invoiceOverdue(item) ? '<p class="invoice-overdue invoice-work">Doklad je po splatnosti.</p>' : '') +
    (work ? '<div class="invoice-work"><h3>Soupis provedených prací</h3><p>' + esc(work) + '</p></div>' : '') +
    (references ? '<div class="actions invoice-work">' + references + '</div>' : '');
}
function invoiceAction(item) {
  const label = {
    'Rozpracováno': 'Předat účetní', 'Předáno účetní': 'Doplnit vystavený doklad', 'Vystaveno': 'Zaznamenat úhradu',
  }[item.state];
  return role !== 'obchod' && label ? button(label, 'invoice-step', item.id, 'primary') : '';
}
function invoiceDetail(id) {
  const item = byId(invoices, id);
  if (!item) return notFound('fakturace');
  if (!accessible(item.p)) return denied();
  return page(item.title, item.id, panel('Fakturační podklad', body(invoiceDetailContent(item))),
    invoiceAction(item), ['Zpět na finance projektu', projectUrl(item.p, 'finance')]);
}
function showInvoiceDialog(item, mode = 'detail', opener = document.activeElement, selectedProject) {
  if (!allowed('fakturace') || (item && !scoped(invoices).includes(item)) || (mode !== 'detail' && role === 'obchod')) return;
  const title = mode === 'new' ? 'Nový fakturační podklad' : mode === 'issue' ? 'Vystavený doklad' : item.title;
  const subtitle = item ? '<p class="muted">' + esc(item.id + ' · ' + (mode === 'issue' ? item.title : project(item.p).name)) + '</p>' : '';
  const content = mode === 'new' ? form('invoice-new', invoiceFields(selectedProject, null, true), 'Uložit podklad', '', { dialog: true }) :
    mode === 'issue' ? form('invoice-issue', field('document', 'Číslo dokladu') + field('payDue', 'Splatnost dokladu', { type: 'date' }),
      'Uložit údaje', item.id) :
    invoiceDetailContent(item, Boolean(main.querySelector('#invoice-evidence'))) + '<div class="actions invoice-dialog-actions">' + invoiceAction(item) + '</div>';
  const markup = '<header class="invoice-dialog-head"><div><h2 id="invoice-dialog-title" tabindex="-1" autofocus>' + esc(title) + '</h2>' + subtitle +
    '</div><form method="dialog"><button class="button">Zavřít</button></form></header>' + content;
  const existing = main.querySelector('#invoice-dialog');
  if (existing) {
    existing.innerHTML = markup;
    existing.querySelector('h2').focus();
    return;
  }
  main.insertAdjacentHTML('beforeend', '<dialog class="plan-dialog invoice-dialog" id="invoice-dialog" aria-labelledby="invoice-dialog-title">' + markup + '</dialog>');
  const dialog = main.querySelector('#invoice-dialog');
  const openerHref = opener?.getAttribute('href');
  dialog.addEventListener('close', () => {
    dialog.remove();
    if (!opener?.isConnected && openerHref) {
      (main.querySelector('a[href="' + CSS.escape(openerHref) + '"]') ?? main.querySelector('#invoice-evidence input'))?.focus({ preventScroll: true });
    }
  }, { once: true });
  dialog.showModal();
}
function invoiceChanged(item, message) {
  const dialog = main.querySelector('#invoice-dialog');
  if (dialog && main.querySelector('#invoice-evidence')) {
    addAudit(message);
    refreshInvoiceResults();
    showInvoiceDialog(item);
    notify(message);
  } else {
    dialog?.close();
    changed(message);
  }
}
function docList(id) {
  const list = scoped(documents, id).filter(item => role !== 'dozor' || item.share === 'Sdíleno s dozorem');
  const actions = ['vedeni', 'priprava', 'stavba'].includes(role) ? primary('Přidat dokument', url('dokumenty', 'novy', id || projectId)) : '';
  return panel('Soubory a verze', table(['Dokument', 'Typ', 'Verze', 'Přístup'], list.map(item => [
    link(item.name, url('dokumenty', item.id)), esc(item.type), 'v' + item.version + ' · ' + date(item.date), badge(item.share),
  ]), 'Zatím tu nejsou žádné dostupné dokumenty.'), actions);
}
function docDetail(id) {
  const item = byId(documents, id);
  if (!item) return notFound('dokumenty');
  if (!accessible(item.p) || (role === 'dozor' && item.share !== 'Sdíleno s dozorem')) return denied();
  const upload = ['vedeni', 'priprava', 'stavba'].includes(role) ? panel('Nová verze', body(form('doc-version', field('file', 'Soubor nové verze', { type: 'file', wide: true }) + field('share', 'Přístup k nové verzi', { values: ['Interní', 'Sdíleno s dozorem'], value: item.share }), 'Přidat novou verzi', id))) : '';
  const history = role === 'dozor' ? [] : item.versions;
  const rows = [item, ...history].map(version => ['v' + version.version, date(version.date), esc(version.share), version.file ? '<a href="' + version.file.url + '" download="' + esc(version.file.name) + '">' + esc(version.file.name) + '</a>' : 'Ukázkový soubor']);
  return page(item.name, project(item.p).name + ' · ' + item.type, '<div class="split">' + panel('Dostupné verze', table(['Verze', 'Datum', 'Přístup', 'Soubor'], rows)) + upload + '</div>', '', ['Zpět na dokumenty projektu', projectUrl(item.p, 'dokumenty')]);
}
function docForm(id) {
  const p = project(id) || project(projectId);
  if (!accessible(p.id) || !['vedeni', 'priprava', 'stavba'].includes(role)) return denied();
  return page('Přidat dokument', p.name, panel('Dokument a přístup', body(form('doc-new', fixedProject(p) + field('name', 'Název') + field('type', 'Typ', { values: ['Projekt', 'Smlouva', 'Povolení', 'Revize', 'Atest', 'Protokol'] }) + field('share', 'Přístup', { values: ['Interní', 'Sdíleno s dozorem'] }) + field('file', 'Soubor', { type: 'file', wide: true }), 'Přidat dokument', '', projectUrl(p.id, 'dokumenty')))), '', ['Zpět na dokumenty projektu', projectUrl(p.id, 'dokumenty')]);
}
function reports() {
  const rows = ownedProjects().map(p => {
    const delta = scoped(changes, p.id).filter(item => item.state === 'Schváleno').reduce((total, item) => total + item.price, 0);
    return [pLink(p.id), esc(date(p.due)), esc(counts(scoped(defects, p.id).filter(item => !item.done))), ...(permissions().price ? [money(p.value + delta), money(p.cost)] : [])];
  });
  const sales = permissions().sales ? panel('Obchodní případy', body(summary([['Celkem', leads.length], ['Nové', leads.filter(item => item.status === 'Nová').length], ['Vyhrané', leads.filter(item => item.status === 'Vyhráno').length]]) + '<div class="section">' + link('Otevřít obchodní nástěnku', '#poptavky/nastenka') + '</div>')) : '';
  const billing = permissions().billing ? panel('Fakturační stav', body(summary([['Podklady k předání', invoices.filter(item => item.state === 'Rozpracováno').length], ['Uhrazeno', money(invoices.filter(item => item.state === 'Uhrazeno').reduce((total, item) => total + item.amount, 0))]]) + '<div class="section">' + link('Otevřít fakturaci', '#fakturace') + '</div>')) : '';
  return page('Přehledy', 'Provozní přehled k 8. prosinci 2026.', '<div class="stack">' + panel('Stav zakázek', table(['Zakázka', 'Další milník', 'Otevřené vady', ...(permissions().price ? ['Smluvní cena se změnami', 'Skutečné náklady'] : [])], rows, undefined, [2, 3, 4])) + (sales || billing ? '<div class="split">' + sales + billing + '</div>' : '') + '</div>');
}
function roadmap(id) {
  const item = later.find(row => row[0] === id);
  if (item) return page(item[1], item[0] + ' · pozdější etapa', panel('Připravený pracovní tok', body('<p>' + esc(item[2]) + '</p><div class="section">' + summary([['Role', item[3]], ['Příklad záznamu', item[4]]]) + '</div>')), '', ['Zpět na rozšíření', '#rozsireni']);
  return page('Rozšíření', 'Moduly navazující po první verzi a pilotu.', panel('Plánované oblasti', table(['Modul', 'Pracovní tok', 'Typické role'], later.map(row => [link(row[1], url('rozsireni', row[0])) + '<br>' + meta(row[0]), esc(row[2]), esc(row[3])]))));
}
const routes = {
  projekty: (id, section, record, source) => id === 'party' ? crewRegister() : id ? projectDetail(id, section, record, source) : projectList(),
  prehled: dashboard,
  mzdy: payrollPage,
  poptavky: id => !id || ['nastenka', 'seznam'].includes(id) ? leadList(id) : notFound('poptavky'),
  nabidky: id => offerList(id),
  fakturace: action => action ? notFound('fakturace') : invoiceEvidence(),
  reporty: reports,
  pristupy: accessPage,
  rozsireni: roadmap,
};

function render(focus = false) {
  for (const source of archivePhotoUrls.splice(0)) URL.revokeObjectURL(source);
  clearBoardDrag();
  finishTaskDrag();
  const previousGantt = main.querySelector('.gantt-scroll');
  if (previousGantt) ganttScrollLeft = previousGantt.scrollLeft;
  ganttResizeObserver.disconnect();
  const hash = location.hash || '#prehled';
  const path = hash.slice(1).split('/');
  const catalogPage = hash === '#nabidky/cenik';
  const requestedLead = path[0] === 'poptavky' && (path[1] === 'nova' || byId(leads, path[1])) ? path[1] : '';
  const requestedInvoice = path[0] === 'fakturace' && path[1] === 'podklad' ? byId(scoped(invoices), path[2]) : null;
  const newInvoice = path[0] === 'fakturace' && path[1] === 'nova';
  const requestedPayroll = path[0] === 'mzdy' && allowed('mzdy') ? byId(scoped(hours), path[1]) : null;
  const requestedJournal = journalDialogRoute(path);
  if (requestedJournal?.mode === 'pridat-fotku' && validJournalDate(requestedJournal.source)) {
    journalDays.set(requestedJournal.id, { selected: requestedJournal.source, focused: requestedJournal.source });
  }
  const normalized = requestedJournal ? projectUrl(requestedJournal.id, 'denik') :
    catalogPage ? offerCatalogReturn : (newInvoice || requestedInvoice) && allowed('fakturace') ? '#fakturace' : requestedPayroll ? '#mzdy' : requestedLead ?
    url('poptavky', path[2] === 'seznam' ? 'seznam' : '') : url(...path);
  if (normalized !== hash) history.replaceState(null, '', normalized);
  const [route, ...params] = normalized.slice(1).split('/');
  const activeNavigation = route === 'projekty' && params[0] === 'party' ? 'party' : route;
  const currentProject = route === 'projekty' && accessible(params[0]) ? project(params[0]) : undefined;
  const brandLink = document.querySelector('.sidebar .brand');
  if (currentProject) brandLink.removeAttribute('href');
  else brandLink.setAttribute('href', '#prehled');
  document.querySelector('#navigation').innerHTML = currentProject ? projectNavigation(currentProject, params[1], params[2]) :
    '<ul>' + navigationItems.filter(([key]) => allowed(key)).map(([key, title, href]) =>
      navigationLink(key, title, href ?? url(key), activeNavigation === key ? 'page' : '')
    ).join('') + '</ul>';
  document.querySelector('#breadcrumb').textContent = activeNavigation === 'party' ? 'Projekty / Party' : labelByRoute[route] || 'Pracovní prostor';
  main.innerHTML = Object.hasOwn(routes, route) && allowed(route) ? routes[route](...params) : denied();
  if (currentProject) restrictProjectControls(currentProject.id);
  const register = main.querySelector('#project-register');
  if (register) mountProjectRegister(register);
  mountPersonPickers(main);
  mountPayrollRegister(main.querySelector('#payroll-register'));
  mountLeadBoard();
  const gantt = main.querySelector('.gantt-scroll');
  if (gantt) {
    gantt.scrollLeft = ganttScrollLeft;
    gantt.addEventListener('scroll', () => updateGanttNavigation(gantt), { passive: true });
    updateGanttNavigation(gantt);
    ganttResizeObserver.observe(gantt);
  }
  document.title = (main.querySelector('h1')?.textContent || 'Interní portál') + ' · Stavěj s radostí';
  renderConnection();
  if (focus && !(route === 'projekty' && params[1] === 'souhrn' && params[2] === 'harmonogram' && focusProjectTimeline())) {
    (main.querySelector('.project-content h1, .project-section-heading h2') || main.querySelector('h1'))?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
    if (route === 'nabidky' && params[0] && params[1] !== 'tisk') {
      main.querySelector('.offer-record-head h2')?.focus();
    }
    if (route === 'pristupy' && params[0]) main.querySelector('#access-project-title')?.focus();
  }
  if (route === 'nabidky' && params[1] === 'tisk') showOfferPreview(params[0]);
  if (catalogPage) showCatalog();
  if (requestedLead) showLeadDetail(requestedLead);
  if (newInvoice) showInvoiceDialog(null, 'new', document.activeElement, accessible(path[2]) ? project(path[2]) : undefined);
  if (requestedInvoice) showInvoiceDialog(requestedInvoice);
  if (requestedPayroll) showPayrollDetail(requestedPayroll.id);
  if (requestedJournal) openJournalDialog(requestedJournal);
}
function focusProjectTimeline(focus = true) {
  const heading = main.querySelector('#project-timeline-heading');
  if (!heading) return false;
  heading.scrollIntoView({ block: 'start' });
  if (focus) heading.focus({ preventScroll: true });
  return true;
}
function renderConnection() {
  document.querySelector('#network-toggle').setAttribute('aria-pressed', String(offline));
  const pending = [...scoped(entries), ...scoped(hours), ...scoped(sitePhotos)].filter(item => item.online === false).length;
  document.querySelector('#network-text').textContent = offline ? 'Bez signálu' + (pending ? ' · ' + pending + ' ve frontě' : '') : 'Online';
  const notice = main.querySelector('[data-offline-note]');
  if (notice) notice.hidden = !offline;
}
function fileRecord(file) {
  return file && file.name ? { name: file.name, url: URL.createObjectURL(file) } : null;
}
function csv(filename, rows) {
  const safeCell = value => {
    const text = String(value ?? '');
    const safeText = typeof value === 'string' && /^[=+\-@\t\r]/.test(text) ? "'" + text : text;
    return '"' + safeText.replaceAll('"', '""') + '"';
  };
  const out = rows.map(row => row.map(safeCell).join(';')).join('\r\n');
  const href = URL.createObjectURL(new Blob(['\uFEFF', out], { type: 'text/csv;charset=utf-8' }));
  const download = document.createElement('a');
  download.href = href;
  download.download = filename;
  download.click();
  setTimeout(() => URL.revokeObjectURL(href), 1000);
}
function exportApprovedHours(items) {
  if (!['vedeni', 'ucetni'].includes(role)) return;
  const approved = items.filter(item => accessible(item.p) && payrollEligible(item));
  if (!approved.length) return;
  csv('schvalene-vykazy.csv', [['Zakázka', 'Datum', 'Pracovník nebo parta', 'Činnost', 'Příchod', 'Odchod', 'Hodiny'],
    ...approved.map(item => [item.p, item.date, item.name, item.task, item.start, item.end, item.hours])]);
  notify('Připraven export schválených výkazů.');
}
function exportProjectReport(projectsToExport, filename = 'prehled-zakazek.csv') {
  const rows = projectsToExport.filter(p => accessible(p.id));
  if (!rows.length) return;
  const price = permissions().price;
  csv(filename, [['ID', 'Zakázka', 'Milník', 'Termín', 'Stav', ...(price ? ['Smluvní cena', 'Skutečné náklady'] : [])],
    ...rows.map(p => {
      const timeline = projectAccessAllows(p.id, 'harmonogram') ? [p.next, p.due] : ['', ''];
      return [p.id, p.name, ...timeline, p.state, ...(price ? [dashboardContract(p), p.cost] : [])];
    })]);
  notify('Exportováno zakázek: ' + rows.length + '.');
}
function changed(message, where = []) {
  addAudit(message);
  if (where.length) jump(...where);
  else render();
  notify(message);
}
function setLeadStage(item, to, reason = '') {
  if (!stages.includes(to)) return '';
  const from = item.status;
  item.status = to;
  item.lossReason = to === 'Prohráno' ? reason : '';
  if (from === to) return '';
  const order = leadBoardOrders.get(from);
  if (order) leadBoardOrders.set(from, order.filter(id => id !== item.id));
  const entry = date(today) + ' · Fáze: ' + from + ' → ' + to + '.' + (item.lossReason ? ' Důvod: ' + item.lossReason : '');
  item.history.unshift(entry);
  return entry;
}
function revealBoardLead(id, stage) {
  const board = main.querySelector('#lead-board');
  const index = stages.indexOf(stage);
  const column = board?.children[index];
  if (!column) return;
  if (column.hidden) updateBoardWindow(board, index);
  const card = column.querySelector('[data-lead="' + id + '"]');
  (card || column).scrollIntoView({ block: 'nearest' });
  (card?.querySelector('[data-action="move-lead"]') || board).focus({ preventScroll: true });
}
function moveBoardLead(id, to, reason, before = '') {
  const item = byId(leads, id);
  if (!permissions().sales || !item || !stages.includes(to)) return;
  const from = item.status;
  if (from === to && !before) return;
  const currentOrder = orderedBoardLeads(to).map(lead => lead.id);
  const updatedOrder = currentOrder.filter(leadId => leadId !== id);
  if (before) {
    const index = before === 'end' ? updatedOrder.length : updatedOrder.indexOf(before);
    if (index < 0) return;
    updatedOrder.splice(index, 0, id);
    if (from === to && currentOrder.every((leadId, i) => leadId === updatedOrder[i])) return;
  }
  const orders = new Map([...new Set([from, to])].map(stage => [stage, leadBoardOrders.get(stage)]));
  const previousReason = item.lossReason || '';
  if (from !== to) setLeadStage(item, to, reason);
  if (before) leadBoardOrders.set(to, updatedOrder);
  if (from === to) item.history.unshift(date(today) + ' · Změněno pořadí ve fázi ' + to + '.');
  lastBoardMove = { id, from, to, previousReason, entry: item.history[0], orders };
  changed(from === to ? item.name + ' · nové pořadí ve fázi ' + to + '.' : item.name + ': ' + from + ' → ' + to + '.');
  revealBoardLead(id, to);
}
function undoBoardLead() {
  if (!permissions().sales || !lastBoardMove) return;
  const { id, from, to, previousReason, entry, orders } = lastBoardMove;
  const item = byId(leads, id);
  if (!item || item.status !== to || item.history[0] !== entry) return;
  if (from !== to) setLeadStage(item, from, previousReason);
  else item.history.unshift(date(today) + ' · Vrácena změna pořadí ve fázi ' + from + '.');
  for (const [stage, order] of orders) {
    if (order) leadBoardOrders.set(stage, order);
    else leadBoardOrders.delete(stage);
  }
  lastBoardMove = undefined;
  changed(from === to ? 'Původní pořadí bylo obnoveno.' : 'Přesun byl vrácen. ' + item.name + ' je ve fázi ' + from + '.');
  revealBoardLead(id, from);
}
function boardPositionOptions(item, stage) {
  return [
    ['', stage === item.status ? 'Ponechat pořadí' : 'Výchozí zařazení'],
    ...orderedBoardLeads(stage).filter(other => other !== item).map(other => [other.id, 'Před ' + other.name]),
    ['end', 'Na konec']
  ];
}
function showLeadMove(id, target, before = '') {
  const item = byId(leads, id);
  if (!permissions().sales || !item || main.querySelector('#lead-move-dialog')) return;
  const next = target || item.status;
  const reason = '<div data-lead-loss class="field wide"' + (next === 'Prohráno' ? '' : ' hidden') + '>' +
    field('lossReason', 'Důvod prohry', { value: item.lossReason || '', type: 'textarea', required: false }) + '</div>';
  main.insertAdjacentHTML('beforeend', '<dialog class="lead-move-dialog" id="lead-move-dialog" aria-labelledby="lead-move-title"><h2 id="lead-move-title">Přesunout poptávku</h2><p>' +
    esc(item.name + ' · nyní ' + item.status) + '</p>' + form('kanban-move', field('status', 'Fáze', { values: stages, value: next }) +
      field('boardPosition', 'Pořadí ve sloupci', { values: boardPositionOptions(item, next), value: before, required: false }) +
      reason, 'Potvrdit přesun', id, { dialog: true }) + '</dialog>');
  const dialog = main.querySelector('#lead-move-dialog');
  dialog.addEventListener('close', () => dialog.remove(), { once: true });
  dialog.showModal();
  if (target === 'Prohráno') dialog.querySelector('textarea').focus();
}
function clearBoardDrag() {
  if (!boardDrag) return;
  setBoardDragArrow(null);
  setBoardDropSlot(null);
  boardDrag.card.classList.remove('is-dragging');
  boardDrag = undefined;
}
function boardDropSlot(target, y) {
  const column = target.closest('[data-stage]');
  if (!column || !boardDrag.board.contains(column)) return null;
  const cards = [...column.querySelectorAll('.lead-card')];
  const otherCards = cards.filter(card => card !== boardDrag.card);
  const before = otherCards.find(card => {
    const rect = card.getBoundingClientRect();
    return y < rect.top + rect.height / 2;
  });
  const current = cards.indexOf(boardDrag.card);
  if (current >= 0 && before === cards[current + 1]) return null;
  return {
    column,
    before: before?.dataset.lead || 'end',
    marker: before || otherCards.at(-1),
    side: before ? 'before' : 'after',
  };
}
function setBoardDropSlot(slot) {
  const previous = boardDrag.slot;
  if (previous?.column !== slot?.column) {
    previous?.column.classList.remove('is-drop-target');
    slot?.column.classList.add('is-drop-target');
  }
  if (previous?.marker !== slot?.marker || previous?.side !== slot?.side) {
    previous?.marker?.removeAttribute('data-drop-position');
    slot?.marker?.setAttribute('data-drop-position', slot.side);
  }
  boardDrag.slot = slot;
}
function setBoardDragArrow(arrow) {
  const drag = boardDrag;
  if (drag.arrow === arrow) return;
  clearTimeout(drag.phaseTimer);
  drag.arrow?.classList.remove('is-phase-drag-target');
  drag.arrow = arrow;
  if (!arrow) return;
  arrow.classList.add('is-phase-drag-target');
  const step = Number(arrow.dataset.id);
  const advance = () => {
    if (boardDrag !== drag || drag.arrow !== arrow) return;
    if (!arrow.disabled) updateBoardWindow(drag.board, boardStageStart + step);
    if (arrow.disabled) setBoardDragArrow(null);
    else drag.phaseTimer = setTimeout(advance, 650);
  };
  drag.phaseTimer = setTimeout(advance, 450);
}
function boardDragArrowFor(target, board) {
  const control = target?.closest?.('.board-phase-arrow, [data-board-edge]');
  const frame = board.parentElement;
  if (!control || control.parentElement !== frame) return null;
  const step = control.dataset.boardEdge || control.dataset.id;
  return frame.querySelector('.board-phase-arrow[data-id="' + step + '"]:enabled');
}
function createOffer(id) {
  if (!permissions().sales) return;
  const lead = byId(leads, id);
  const existing = offers.find(item => item.lead === id);
  if (existing) return jump('nabidky', existing.id);
  if (!lead) return;
  const item = { id: getNext(offers, 'N'), lead: id, lines: [], version: { number: 1 }, versions: [], status: 'Rozpracováno' };
  offers.unshift(item);
  setLeadStage(lead, 'Rozpočet');
  lead.history.unshift(date(today) + ' · Založen rozpočet ' + item.id + '.');
  changed('Založen rozpočet ' + item.id + '.', ['nabidky', item.id]);
}
function updateOffer(id, transition) {
  const item = byId(offers, id);
  if (!item || !permissions().sales || projects.some(p => p.offer === id)) return;
  if (offerLineEdit?.offer === item) {
    if (offerLineEdit.values) return notify('Nejdřív uložte nebo zrušte úpravu položky.');
    offerLineEdit = undefined;
  }
  const lead = byId(leads, item.lead);
  const transitions = {
    'approve-offer': ['Rozpracováno', 'Schváleno', 'Rozpočet', 'Nabídka interně schválena.'],
    'send-offer': ['Schváleno', 'Odesláno', 'Nabídka', 'Odeslání zaznamenáno.'],
    'accept-offer': ['Odesláno', 'Přijato klientem', 'Vyhráno', 'Přijetí nabídky zaznamenáno.'],
  };
  const [from, to, phase, message] = transitions[transition];
  if (item.status !== from) return;
  if (!item.lines.length) return notify('Nejdřív přidejte položku rozpočtu.');
  item.status = to;
  setLeadStage(lead, phase);
  lead.history.unshift(date(today) + ' · ' + message);
  changed(message);
}
function convertOffer(id) {
  const item = byId(offers, id);
  if (!item || !permissions().sales || item.status !== 'Přijato klientem') return;
  const existing = projects.find(p => p.offer === id);
  if (existing) return jump('zakazky', existing.id);
  const lead = byId(leads, item.lead);
  const p = {
    id: getNext(projects, 'Z'), name: lead.name, place: lead.place, client: lead.client, address: lead.place,
    owner: 'V přípravě', phase: 'Příprava', next: 'Upřesnit zahájení', due: '2026-12-18', value: sum(item.lines), cost: 0,
    state: 'Příprava', lead: lead.id, offer: id, tasks: [{ name: 'Potvrdit tým a termín zahájení', done: false }],
  };
  projects.unshift(p);
  lead.history.unshift(date(today) + ' · Převedeno na zakázku ' + p.id + '.');
  changed('Zakázka ' + p.id + ' převzala klienta a rozpočet.', ['zakazky', p.id]);
}
function sync() {
  const pending = [...entries, ...hours, ...sitePhotos].filter(item => item.online === false);
  for (const item of pending) item.online = true;
  return pending.length;
}
const command = {
  'journal-archive-save': saveJournalArchive,
  'journal-archive-retry': () => { loadJournalArchives(); render(true); },
  'crew-create': showCrewCreate,
  'crew-booking': openCrewBooking,
  'crew-undo': undoCrewMove,
  'crew-remove-review': () => reviewCrewRemoval(true),
  'crew-remove-cancel': () => reviewCrewRemoval(false),
  'crew-remove': removeCrewBooking,
  'crew-select': id => {
    if (!crewById(id) || !canViewCrews()) return;
    activeCrewId = id;
    refreshCrewRegister();
    main.querySelector('.crew-name-button[data-id="' + CSS.escape(id) + '"]')?.focus({ preventScroll: true });
  },
  'crew-week': direction => {
    crewWeekOffset = direction === '0' ? 0 : crewWeekOffset + Number(direction);
    refreshCrewRegister();
    main.querySelector('[data-action="crew-week"][data-id="' + direction + '"]')?.focus();
  },
  'clear-filter': () => {
    const form = main.querySelector('.lead-filters');
    form.reset();
    for (const name of Object.keys(emptyLeadFilters)) form.elements[name].value = '';
    applyLeadFilters(emptyLeadFilters);
    form.elements.query.focus({ preventScroll: true });
  },
  'sort-leads': sortLeadList,
  'plan-edit': key => openPlanEditor(key),
  'gantt-undo': undoGanttMove,
  'plan-remove-review': () => setPlanRemovalReview(true),
  'plan-remove-cancel': () => setPlanRemovalReview(false),
  'plan-remove': key => {
    const selected = planSelection(key);
    if (!selected?.item || !main.querySelector('#plan-dialog [data-plan-review]:not([hidden])')) return;
    const { p, kind, item, list } = selected;
    list.splice(list.indexOf(item), 1);
    if (lastGanttMove?.project === p.id && lastGanttMove.id === item.id) lastGanttMove = undefined;
    if (kind === 'stages') for (const milestone of p.plan.milestones) if (milestone.stage === item.id) milestone.stage = '';
    updatePlanSummary(p);
    closePlanEditor(item.name + ' odebráno z plánu.', p, kind, item.id);
  },
  'plan-toggle': key => {
    const selected = planSelection(key);
    if (!selected?.item) return;
    const { p, kind, item } = selected;
    if (kind === 'stages' && item.status === 'Hotovo') {
      const conflict = crewConflict(item.crewId, item.start, item.end, item);
      if (conflict) {
        main.querySelector('#plan-dialog .form-error').textContent = conflict;
        return;
      }
    }
    if (kind === 'milestones') item.done = !item.done;
    else item.status = item.status === 'Plánováno' ? 'Probíhá' : item.status === 'Probíhá' ? 'Hotovo' : 'Plánováno';
    updatePlanSummary(p, kind === 'stages' && item.status === 'Probíhá' ? item.id : '');
    closePlanEditor(item.name + ' · ' + (kind === 'milestones' ? (item.done ? 'Hotovo' : 'Znovu otevřeno') : item.status) + '.', p, kind, item.id);
  },
  'move-lead': id => showLeadMove(id),
  'undo-lead-move': undoBoardLead,
  'create-offer': createOffer,
  'open-offer-create': showOfferCreate,
  'offer-create-lead': () => {
    main.querySelector('#offer-create-dialog')?.close();
    showLeadDetail('nova', main.querySelector('[data-action="open-offer-create"]'), true);
  },
  'offer-version-new': key => showOfferVersionEditor(key, 'offer-version-create'),
  'offer-version-edit': key => showOfferVersionEditor(key, 'offer-version-update'),
  'offer-version-remove': key => showOfferVersionEditor(key, 'offer-version-delete'),
  'offer-version-preview': key => {
    const { item, version } = findOfferVersion(key);
    if (version) showOfferPreview(item.id, version);
  },
  'approve-offer': id => updateOffer(id, 'approve-offer'),
  'send-offer': id => updateOffer(id, 'send-offer'),
  'accept-offer': id => updateOffer(id, 'accept-offer'),
  'offer-preview': showOfferPreview,
  'offer-lead-preview': showLeadDetail,
  'offer-page': direction => {
    const items = filteredOffers();
    const target = items[(offerPageIndex(items) + Number(direction)) * offerPageSize];
    if (!target) return;
    offerLineEdit = undefined;
    history.replaceState(null, '', url('nabidky', target.id));
    main.querySelector('#offer-results').innerHTML = offerWorkspaceContent(items);
    const pager = main.querySelector('.offer-pager');
    (pager.querySelector('[data-id="' + direction + '"]:enabled') || pager.querySelector('button:enabled'))?.focus();
  },
  'pick-catalog-line': id => openOfferLineDialog(id, true),
  'open-catalog': showCatalog,
  'catalog-page': direction => {
    catalogPageIndex += Number(direction);
    refreshCatalog();
    const pager = main.querySelector('#catalog-results .offer-pager');
    (pager?.querySelector('[data-id="' + direction + '"]:enabled') || pager?.querySelector('button:enabled'))?.focus();
  },
  'add-manual-offer-line': id => openOfferLineDialog(id, false),
  'edit-catalog-line': key => {
    if (!permissions().sales || !cennik[Number(key)]) return;
    if (catalogDrafts.size) {
      main.querySelector('#catalog-dialog .catalog-feedback').textContent = 'Nejdřív uložte nebo zrušte rozpracovanou úpravu ceníku.';
      return;
    }
    catalogEditing = Number(key);
    refreshCatalog();
    main.querySelector('[form="catalog-update-' + CSS.escape(key) + '"][name="name"]')?.focus();
  },
  'cancel-catalog-line': key => {
    catalogDrafts.delete(Number(key));
    catalogEditing = undefined;
    refreshCatalog();
    main.querySelector('[data-action="edit-catalog-line"][data-id="' + CSS.escape(key) + '"]')?.focus();
  },
  'edit-offer-line': key => {
    const [id, index] = key.split(':');
    const offer = byId(offers, id);
    const line = offer?.lines[index];
    if (!line || !permissions().sales || offer.status !== 'Rozpracováno') return;
    if (offerLineEdit?.values) return notify('Nejdřív uložte nebo zrušte rozpracovanou úpravu položky.');
    offerLineEdit = { offer, line };
    render();
    main.querySelector('[form="offer-line-update"][name="name"]')?.focus();
  },
  'cancel-offer-line': key => {
    offerLineEdit = undefined;
    render();
    main.querySelector('[data-action="edit-offer-line"][data-id="' + CSS.escape(key) + '"]')?.focus();
  },
  'remove-line': (value) => {
    const [id, index] = value.split(':');
    const item = byId(offers, id);
    if (!item || !item.lines[index] || !permissions().sales || item.status !== 'Rozpracováno') return;
    item.lines.splice(Number(index), 1);
    changed('Položka odebrána z rozpočtu.');
  },
  convert: convertOffer,
  print: () => window.print(),
  'defect-close': (id) => {
    const item = byId(defects, id);
    const p = item && project(item.p);
    if (!p || item.done || !canEditQuality(p)) return;
    item.done = true;
    const message = 'Vada ' + id + ' je uzavřená.';
    if (journalDialogChanged(item.p, 'kontrola', message)) return;
    const overview = refreshProjectEvidence(p);
    if (overview) {
      addAudit(message);
      notify(message);
      const row = overview.querySelector('[data-defect-row="' + CSS.escape(id) + '"]');
      const focus = row?.hidden ? overview.querySelector('[data-project-evidence-add="defect"]') : row;
      focus?.focus({ preventScroll: true });
    } else changed(message);
  },
  'hours-approve': (id) => {
    const item = byId(hours, id);
    if (!item || !accessible(item.p) || item.state !== 'Ke schválení' || !item.online || !['vedeni', 'stavba'].includes(role)) return;
    item.state = 'Schváleno';
    changed('Výkaz ' + id + ' byl schválen.');
  },
  'hours-export': id => exportApprovedHours(scoped(hours, id)),
  'payroll-export': () => exportApprovedHours(payrollResults().filter(item => payrollSelection.has(item.id))),
  'payroll-range': openPayrollRange,
  'payroll-sort': key => {
    if (!payrollColumns.some(column => column.key === key)) return;
    const direction = payrollSort.key === key && payrollSort.direction === 'ascending' ? 'descending' : 'ascending';
    payrollSort = { key, direction };
    payrollPageIndex = 0;
    refreshPayrollResults();
    main.querySelector('[data-action="payroll-sort"][data-id="' + key + '"]')?.focus({ preventScroll: true });
  },
  'payroll-page': direction => {
    payrollPageIndex += Number(direction);
    refreshPayrollResults();
    const pager = main.querySelector('#payroll-results nav');
    (pager?.querySelector('[data-id="' + CSS.escape(direction) + '"]:enabled') ?? pager?.querySelector('button:enabled'))?.focus({ preventScroll: true });
  },
  'sort-invoices': key => {
    const column = invoiceColumns.find(item => item.key === key);
    if (!column) return;
    const direction = invoiceSort.key === key && invoiceSort.direction === 'ascending' ? 'descending' : 'ascending';
    invoiceSort = { key, direction };
    invoicePage = 0;
    refreshInvoiceResults();
    main.querySelector('[data-action="sort-invoices"][data-id="' + key + '"]')?.focus({ preventScroll: true });
    main.querySelector('#invoice-results-status').textContent =
      'Seřazeno ' + (direction === 'ascending' ? 'vzestupně' : 'sestupně') + ' podle sloupce ' + column.label + '.';
  },
  'invoice-page': direction => {
    invoicePage += Number(direction);
    refreshInvoiceResults();
    const pager = main.querySelector('#invoice-results nav');
    (pager?.querySelector('[data-id="' + CSS.escape(direction) + '"]:enabled') ?? pager?.querySelector('button:enabled'))?.focus({ preventScroll: true });
  },
  'invoice-filter-overdue': () => {
    const active = invoiceFilters.state !== 'overdue';
    invoiceFilters.state = active ? 'overdue' : '';
    invoicePage = 0;
    main.querySelector('.invoice-filters [name="state"]').value = invoiceFilters.state;
    refreshInvoiceResults();
    main.querySelector('[data-action="invoice-filter-overdue"]').focus({ preventScroll: true });
    main.querySelector('#invoice-results-status').textContent = active ? 'Zobrazeny doklady po splatnosti.' : 'Filtr po splatnosti vypnut.';
  },
  'invoice-step': id => {
    const item = byId(scoped(invoices), id);
    if (!item || !allowed('fakturace') || role === 'obchod' || item.state === 'Uhrazeno') return;
    if (item.state === 'Předáno účetní') return showInvoiceDialog(item, 'issue');
    item.state = invoicePending(item) ? 'Uhrazeno' : 'Předáno účetní';
    invoiceChanged(item, item.state + ' · ' + item.id + '.');
  },
  'report-export': () => exportProjectReport(ownedProjects()),
  'access-add': addProjectAccess,
  'access-roles': openRoleAccess,
  'access-page': changeAccessPage,
  'access-permissions': editProjectAccess,
  'access-revoke': confirmProjectAccessRevoke,
  'access-defaults': key => {
    if (!permissions().manage) return;
    const person = key.split(':')[0];
    const form = main.querySelector('[data-form="access-permission-save"]');
    form.setAttribute('data-use-role-defaults', '');
    form.querySelector('[data-access-permission-fields]').innerHTML = accessPermissionTable(person, assignmentDefaults(person));
  },
};

const forms = {
  'offer-version-create': (key, data) => {
    const { item, version } = findOfferVersion(key);
    if (!version || !canManageOfferVersions(item)) return;
    if (!version.lines.length) return 'Vybraná verze nemá žádné položky rozpočtu.';
    if (data.name.length > 100) return 'Název verze může mít nejvýše 100 znaků.';
    if (offerLineEdit?.offer === item && offerLineEdit.values) return 'Nejdřív uložte nebo zrušte úpravu položky rozpočtu.';
    const lines = version.lines.map(line => ({ ...line }));
    item.versions.push({ ...item.version, status: item.status, lines: item.lines });
    item.version = { number: item.version.number + 1, name: data.name, note: data.note };
    item.lines = lines;
    item.status = 'Rozpracováno';
    const lead = byId(leads, item.lead);
    setLeadStage(lead, 'Rozpočet');
    lead.history.unshift(date(today) + ' · Vytvořena verze v' + item.version.number + ' ze základu v' + version.number + '.');
    offerLineEdit = undefined;
    if (offerFilters.state && offerFilters.state !== item.status) offerFilters.state = '';
    history.replaceState(null, '', url('nabidky', item.id));
    changed('Vytvořena verze v' + item.version.number + '.');
    main.querySelector('[data-version-number="' + item.version.number + '"]')?.focus({ preventScroll: true });
  },
  'offer-version-update': (key, data) => {
    const { item, version } = findOfferVersion(key);
    if (!version || !canManageOfferVersions(item)) return;
    if (data.name.length > 100) return 'Název verze může mít nejvýše 100 znaků.';
    Object.assign(version.current ? item.version : version, { name: data.name, note: data.note });
    changed('Údaje verze v' + version.number + ' uloženy.');
    main.querySelector('[data-action="offer-version-edit"][data-id="' + CSS.escape(key) + '"]')?.focus({ preventScroll: true });
  },
  'offer-version-delete': key => {
    const { item, version } = findOfferVersion(key);
    if (!version || version.current || !canManageOfferVersions(item)) return;
    item.versions.splice(item.versions.indexOf(version), 1);
    changed('Verze v' + version.number + ' odstraněna z nabídky ' + item.id + '.');
    main.querySelector('.offer-versions [data-action="offer-version-new"]')?.focus({ preventScroll: true });
  },
  'journal-print-range': (id, d) => {
    if (!project(id) || !accessible(id)) return;
    if (!validArchiveDate(d.from) || !validArchiveDate(d.through)) return 'Vyplňte platné datum Od a Do.';
    if (d.from > d.through) return 'Datum Od musí být nejpozději v den Do.';
    jump('projekty', id, 'denik', 'tisk', d.from + '~' + d.through);
  },
  filter: (_, d) => applyLeadFilters(d),
  'kanban-move': (id, d) => {
    const item = byId(leads, id);
    if (!item || !permissions().sales || !stages.includes(d.status)) return;
    main.querySelector('#lead-move-dialog')?.close();
    moveBoardLead(id, d.status, d.lossReason, d.boardPosition);
  },
  'lead-new': (_, d) => {
    if (!permissions().sales) return;
    const duplicate = leads.find(item => item.contact.toLowerCase() === d.contact.toLowerCase() && item.name.toLowerCase() === d.name.toLowerCase());
    if (duplicate) return 'Stejná poptávka už existuje jako ' + duplicate.id + '.';
    const item = { ...d, attachment: d.attachment.name, id: getNext(leads, 'P'), status: 'Nová', owner: 'Petra Krátká', next: 'Kontaktovat klienta', history: [date(today) + ' · Ručně založeno.'] };
    leads.unshift(item);
    if (main.querySelector('#lead-preview-dialog[data-create-offer]')) {
      addAudit('Poptávka ' + item.id + ' založena.');
      createOffer(item.id);
      return;
    }
    leadDetailChanged(item, 'Poptávka ' + item.id + ' založena.', 'lead-new');
  },
  'offer-create': (_, d) => {
    if (!permissions().sales) return;
    if (!byId(leads, d.lead)) return 'Vyberte poptávku.';
    if (projects.some(project => project.lead === d.lead) && !offers.some(offer => offer.lead === d.lead)) {
      return 'Z této poptávky už vznikla zakázka.';
    }
    main.querySelector('#offer-create-dialog')?.close();
    createOffer(d.lead);
  },
  'lead-update': (id, d) => {
    const item = byId(leads, id);
    if (!item || !permissions().sales || !stages.includes(d.status)) return;
    const { status, lossReason, ...details } = d;
    const updates = Object.keys(details).some(key => details[key] !== item[key]);
    const newReason = status === 'Prohráno' && (item.lossReason || '') !== lossReason;
    if (updates) item.history.unshift(date(today) + ' · Další krok: ' + details.next + '. Odpovídá: ' + details.owner + '.');
    if (newReason && item.status === status) item.history.unshift(date(today) + ' · Důvod prohry: ' + (lossReason || 'neuveden') + '.');
    setLeadStage(item, status, lossReason);
    Object.assign(item, details);
    leadDetailChanged(item, 'Poptávka ' + id + ' upravena.', 'lead-update');
  },
  'contact-note': (id, d) => {
    const item = byId(leads, id);
    if (!item || !permissions().sales) return;
    item.history.unshift(date(today) + ' · ' + d.text);
    leadDetailChanged(item, 'Poznámka k poptávce uložena.', 'contact-note');
  },
  'offer-line': (id, d) => {
    const item = byId(offers, id);
    if (!item || !permissions().sales || item.status !== 'Rozpracováno') return;
    const qty = Number(d.qty);
    const unit = Number(d.unit);
    if (!d.name || !d.qty || d.unit === '' || !Number.isFinite(qty) || qty < .01 || !Number.isFinite(unit) || unit < 0 ||
      !Number.isFinite(qty * unit)) return 'Vyplňte název, kladné množství a nezápornou jednotkovou cenu.';
    item.lines.push({ name: d.name, qty, unit, ...(d.measure ? { measure: d.measure } : {}) });
    const dialog = main.querySelector('#offer-line-dialog');
    const trigger = d.measure ? 'pick-catalog-line' : 'add-manual-offer-line';
    dialog?.close();
    changed('Položka přidána do rozpočtu.');
    main.querySelector('[data-action="' + trigger + '"]')?.focus({ preventScroll: true });
  },
  'offer-line-update': (key, d) => {
    const [id, index] = key.split(':');
    const offer = byId(offers, id);
    const line = offer?.lines[index];
    if (!line || offerLineEdit?.line !== line || !permissions().sales || offer.status !== 'Rozpracováno') return;
    const qty = Number(d.qty);
    const unit = Number(d.unit);
    if (!d.name || !d.qty || !d.unit || !Number.isFinite(qty) || qty < .01 || !Number.isFinite(unit) || unit < 0 ||
      !Number.isFinite(qty * unit)) return 'Vyplňte název, kladné množství a nezápornou jednotkovou cenu.';
    Object.assign(line, { name: d.name, qty, unit });
    offerLineEdit = undefined;
    changed('Položka rozpočtu byla uložena.');
    main.querySelector('[data-action="edit-offer-line"][data-id="' + CSS.escape(key) + '"]')?.focus();
  },
  'offer-catalog': (id, d) => {
    const row = d.catalog && cennik[d.catalog];
    if (!row) return 'Vyberte položku z ceníku.';
    return forms['offer-line'](id, { name: row.name, measure: row.unit, qty: d.qty, unit: row.price });
  },
  'catalog-update': (key, d) => {
    const index = Number(key);
    if (catalogEditing !== index || !cennik[index] || !permissions().sales) return;
    const cost = Number(d.cost);
    const price = Number(d.price);
    if (!d.name || !d.unit || !d.cost || !d.price || !Number.isFinite(cost) || !Number.isFinite(price) || cost < 0 || price < 0) {
      return 'Vyplňte název, jednotku a nezáporné ceny.';
    }
    Object.assign(cennik[index], { name: d.name, unit: d.unit, cost, price });
    if (!cennik.some(item => item.unit === catalogFilters.unit)) catalogFilters.unit = '';
    catalogDrafts.delete(index);
    catalogEditing = undefined;
    const unitFilter = main.querySelector('#catalog-dialog [data-form="catalog-filter"] [name="unit"]');
    unitFilter.innerHTML = options(catalogUnitOptions(), catalogFilters.unit);
    addAudit('Položka ceníku byla uložena.');
    refreshCatalog('Položka ceníku byla uložena.');
    (main.querySelector('[data-action="edit-catalog-line"][data-id="' + CSS.escape(key) + '"]') ||
      main.querySelector('#catalog-dialog [name="query"]'))?.focus();
  },
  'crew-create-save': (_, data) => saveCrew(data),
  'crew-booking-save': saveCrewBooking,
  'plan-save': (key, d) => {
    const selected = planSelection(d.p + ':' + key);
    if (!selected) return;
    const { p, kind, item, list } = selected;
    if (kind === 'stages' && d.end < d.start) return 'Konec etapy musí být stejný den nebo později než začátek.';
    if (kind === 'milestones' && d.stage && !byId(p.plan.stages, d.stage)) return 'Vyberte etapu z tohoto projektu.';
    if (kind === 'stages' && d.crewId) {
      if (!crewById(d.crewId)) return 'Vyberte partu z registru.';
      const conflict = item?.status !== 'Hotovo' && crewConflict(d.crewId, d.start, d.end, item);
      if (conflict) return conflict;
    }
    const values = { name: d.name, owner: d.owner, ...(kind === 'milestones' ? { due: d.due, stage: d.stage } :
      { start: d.start, end: d.end, crewId: d.crewId, resource: d.crewId ? '' : d.resource }) };
    let id = item?.id;
    if (item) {
      if (lastGanttMove?.project === p.id && lastGanttMove.id === item.id) lastGanttMove = undefined;
      Object.assign(item, values);
    }
    else {
      id = (kind === 'milestones' ? 'M' : 'E') + ++p.plan.sequence;
      list.push({ id, ...values, ...(kind === 'milestones' ? { done: false } : { status: 'Plánováno' }) });
    }
    updatePlanSummary(p, kind === 'stages' && item?.status === 'Probíhá' ? item.id : '');
    closePlanEditor(kind === 'milestones' ? 'Milník uložen.' : 'Etapa uložena.', p, kind, id);
  },
  'task-save': (id, d) => {
    const p = project(d.p);
    const dialog = main.querySelector('#project-task-dialog[open]');
    if (!dialog || !p || !canEditPlan(p)) return;
    const item = id ? projectTaskById(p, id) : { done: false };
    if (!item) return;
    if (d.due && !validJournalDate(d.due)) return 'Vyberte platný termín.';
    const subtasks = Array.from(dialog.querySelectorAll('[data-subtask-row]'), row => {
      const index = row.dataset.subtaskRow;
      return { name: d['subtask-' + index], done: Boolean(d['done-' + index]) };
    });
    Object.assign(item, { name: d.name, due: d.due, description: d.description, subtasks });
    if (!id) p.tasks.push(item);
    const message = id ? 'Změny úkolu uloženy.' : 'Úkol přidán.';
    addAudit(message);
    dialog.close();
    refreshProjectTasks(p, projectTaskId(item));
    notify(message);
  },
  'journal-new': (_, d, raw) => {
    if (!permissions().site || !accessible(d.p) || !project(d.p)) return;
    const item = {
      ...d, date: d.date || today, phase: d.phase || project(d.p).phase, id: getNext(entries, 'D'), online: !offline, localRole: role, shared: d.share === 'Sdíleno s dozorem' || role === 'dozor',
      photos: (projectAccessAllows(d.p, 'fotky', 'write') ? raw.getAll('photos') : [])
        .filter(file => file.name && file.type.startsWith('image/')).map(file => ({ ...fileRecord(file), blob: file })),
      author: ({ vedeni: 'Anna Veselá', stavba: 'Martin Vacek', mistr: 'Petr Havel', priprava: 'Josef Hájek', dozor: 'Ivo Kříž · dozor' })[role],
    };
    entries.unshift(item);
    journalDays.set(item.p, { selected: item.date, focused: item.date });
    const message = offline ? 'Zápis uložen v ukázce. Čeká na synchronizaci.' : 'Zápis ' + item.id + ' je v deníku.';
    if (journalDialogChanged(item.p, 'novy', message, !offline)) return;
    if (offline) { jump('denik', item.id); notify(message); }
    else changed(message, ['denik', item.id]);
  },
  'photos-new': (_, d, raw) => {
    if (!permissions().site || role === 'dozor' || !accessible(d.p) || !project(d.p)) return;
    const files = raw.getAll('photos');
    if (!files.length || files.some(file => !file.name || !file.type.startsWith('image/'))) return 'Vyberte alespoň jednu fotografii a použijte pouze obrázky.';
    sitePhotos.unshift({ p: d.p, date: validJournalDate(d.date) ? d.date : today, phase: d.stage, photoNote: d.photoNote, photos: files.map(fileRecord), online: !offline, localRole: role });
    const message = offline ? 'Fotky čekají na synchronizaci.' : 'Fotky byly uloženy do projektu.';
    if (journalDialogChanged(d.p, 'pridat-fotku', message, !offline)) return;
    if (offline) { render(); notify(message); }
    else changed(message);
  },
  defect: (id, d) => {
    const p = project(d.p);
    if (!p || !canEditQuality(p)) return;
    if (!validJournalDate(d.due)) return 'Vyberte platný termín odstranění.';
    let item = id && evidenceRecord(p, 'defect', id);
    if (id && !item) return;
    const values = { name: d.name, owner: d.owner, due: d.due };
    if (item) Object.assign(item, values);
    else {
      item = { ...values, p: p.id, id: getNext(defects, 'VD'), done: false };
      defects.unshift(item);
    }
    if (main.querySelector('[data-board-panel="defects"]')) showBoardRecord(p, 'defects', projectDefectsInOrder(p).indexOf(item));
    const message = id ? 'Změny vady byly uloženy.' : 'Vada byla přidána k zakázce.';
    if (!journalDialogChanged(p.id, 'kontrola', message)) changed(message);
  },
  control: (id, d) => {
    const p = project(d.p);
    if (!p || !canEditQuality(p)) return;
    if (!validJournalDate(d.date)) return 'Vyberte platné datum kontroly.';
    let item = id && byId(scoped(controls, p.id), id);
    if (id && !item) return;
    const values = { name: d.name, date: d.date, text: d.text };
    if (item) Object.assign(item, values);
    else {
      item = { ...values, p: p.id, id: getNext(controls, 'KD') };
      controls.unshift(item);
    }
    if (main.querySelector('[data-board-panel="controls"]')) showBoardRecord(p, 'controls', projectControlsInOrder(p).indexOf(item));
    const message = 'Kontrolní den uložen.';
    if (!journalDialogChanged(p.id, 'kontrola', message)) changed(message);
  },
  handover: (id, d) => {
    if (!accessible(id) || !['vedeni', 'priprava', 'stavba'].includes(role) || !project(id)) return;
    if (handovers.some(item => item.p === id)) return;
    const pending = defects.filter(item => item.p === id && !item.done);
    if (pending.length && !d.defectsIncluded) return 'Zaznamenejte otevřené vady do protokolu.';
    handovers.push({ ...d, p: id, pending: pending.map(item => item.id).join(', ') });
    project(id).state = 'Předáno';
    changed('Předání zakázky ' + id + ' zaznamenáno.');
  },
  'attendance-start': (_, d) => {
    const p = project(d.p);
    if (!p || p.state !== 'V realizaci' || !accessible(p.id) || !['vedeni', 'stavba', 'mistr'].includes(role)) return;
    const crew = crewById(d.crewId);
    if (!crew) return 'Vyberte partu z registru.';
    if (!byId(crewsAvailableForAttendance(p), crew.id)) return 'Příchod této party už je pro zakázku a den evidovaný.';
    if (hours.some(item => item.crewId === crew.id && item.p !== p.id && item.date === today && item.state === 'Na stavbě')) {
      return 'Tato parta má otevřený příchod na jiné stavbě.';
    }
    const peopleCount = Number(d.peopleCount);
    if (!Number.isInteger(peopleCount) || peopleCount < 1) return 'Zadejte počet lidí jako celé kladné číslo.';
    const peopleLabel = peopleCount === 1 ? '1 osoba' : peopleCount < 5 ? peopleCount + ' osoby' : peopleCount + ' osob';
    const item = { id: getNext(hours, 'H'), p: p.id, date: today, name: crew.name + ' · ' + peopleLabel, crewId: crew.id, peopleCount,
      start: d.start, end: '', hours: null, task: d.task, state: 'Na stavbě', online: !offline, localRole: role };
    hours.unshift(item);
    if (offline) { render(); notify('Příchod je uložený ve frontě ukázky.'); }
    else changed('Příchod party uložen.');
  },
  'attendance-finish': (id, d) => {
    const item = byId(hours, id);
    if (!item || item.state !== 'Na stavbě' || !scoped(hours, item.p).includes(item) || !['vedeni', 'stavba', 'mistr'].includes(role)) return;
    const minutes = value => value.split(':').reduce((sum, component) => sum * 60 + Number(component), 0);
    const pause = Number(d.breakMinutes);
    const worked = minutes(d.end) - minutes(item.start) - pause;
    if (!Number.isInteger(pause) || pause < 0 || !Number.isFinite(worked) || worked <= 0) return 'Odchod musí být po příchodu a přestávka musí být kratší než směna.';
    Object.assign(item, { end: d.end, breakMinutes: pause, hours: Math.round(worked * item.peopleCount / 60 * 100) / 100, state: 'Ke schválení', online: !offline, localRole: role });
    if (offline) { jump('dochazka', id); notify('Odchod a výkaz čekají na synchronizaci.'); }
    else changed('Odchod uložen. Výkaz čeká na schválení.', ['dochazka', id]);
  },
  'hours-new': (id, d) => {
    if (!project(d.p) || !accessible(d.p) || !permissions().site || role === 'dozor') return;
    if (d.end <= d.start) return 'Odchod musí být ve stejný den po příchodu.';
    const item = { ...d, id: id || getNext(hours, 'H'), hours: Number(d.hours), state: 'Ke schválení', online: !offline, localRole: role };
    const previous = byId(hours, id);
    if (previous?.state === 'K doplnění') Object.assign(previous, item, { reason: '' });
    else if (!id) hours.unshift(item);
    else return;
    const message = offline ? 'Výkaz uložen v ukázce. Čeká na synchronizaci.' : 'Výkaz čeká na schválení.';
    if (offline) { jump('dochazka', item.id); notify(message); }
    else changed(message, ['dochazka', item.id]);
  },
  'hours-return': (id, d) => {
    const item = byId(hours, id);
    if (!item || !accessible(item.p) || !item.online || item.state !== 'Ke schválení' || !['vedeni', 'stavba'].includes(role)) return;
    item.reason = d.reason;
    item.state = 'K doplnění';
    changed('Výkaz vrácen k doplnění.');
  },
  'change-new': (id, d) => {
    if (!project(d.p) || !accessible(d.p) || !permissions().site || ['mistr', 'dozor'].includes(role)) return;
    const source = byId(entries, id);
    if (source && (source.p !== d.p || !source.online)) return 'Zdrojový zápis patří jiné zakázce nebo čeká na synchronizaci.';
    const item = { ...d, id: getNext(changes, 'V'), price: Number(d.price || 0), days: Number(d.days || 0), state: 'Návrh', entry: id };
    changes.unshift(item);
    changed('Změnový list ' + item.id + ' založen.', ['zmeny', item.id]);
  },
  'change-quote': (id, d) => {
    const item = byId(changes, id);
    if (!item || !accessible(item.p) || !permissions().price || !['vedeni', 'obchod', 'priprava'].includes(role) || item.state !== 'Návrh') return;
    item.price = Number(d.price);
    item.days = Number(d.days);
    item.state = 'Čeká na klienta';
    changed('Ocenění připraveno k potvrzení klientem.');
  },
  'change-approve': (id, d) => {
    const item = byId(changes, id);
    if (!item || !accessible(item.p) || !['vedeni', 'obchod', 'priprava'].includes(role) || item.state !== 'Čeká na klienta') return;
    Object.assign(item, { method: d.method, evidence: d.evidence, signed: d.date, state: 'Schváleno' });
    if (item.days) {
      const p = project(item.p);
      const milestone = nextPlanMilestone(p);
      if (milestone) {
        milestone.due = shiftPlanDate(milestone.due, item.days);
        updatePlanSummary(p);
      }
    }
    changed('Schválená změna je promítnuta v zakázce.');
  },
  'invoice-new': (id, { origin, change: chosenChange, ...d }) => {
    const p = project(d.p);
    if (!p || !accessible(p.id) || !allowed('fakturace') || role === 'obchod') return;
    const changeId = id || chosenChange || '';
    const change = changeId && byId(changes, changeId);
    if (changeId && (!change || change.state !== 'Schváleno' || change.p !== p.id)) return 'Vyberte schválenou vícepráci tohoto projektu.';
    if (d.milestone && !byId(projectPlan(p).milestones, d.milestone)) return 'Vyberte milník tohoto projektu.';
    const amount = Number(d.amount);
    if (!Number.isFinite(amount) || amount <= 0) return 'Zadejte kladnou částku.';
    const existing = changeId && invoices.find(item => item.change === changeId);
    if (existing) return origin === 'fakturace' ? showInvoiceDialog(existing) : jump('projekty', p.id, 'finance', existing.id);
    const item = { ...d, id: getNext(invoices, 'F'), amount, change: changeId, state: 'Rozpracováno' };
    invoices.unshift(item);
    const message = 'Fakturační podklad ' + item.id + ' uložen.';
    if (origin === 'fakturace') {
      invoicePage = 0;
      invoiceChanged(item, message);
    } else changed(message, ['projekty', p.id, 'finance', item.id]);
  },
  'invoice-issue': (id, d) => {
    const item = byId(scoped(invoices), id);
    if (!item || !allowed('fakturace') || role === 'obchod' || item.state !== 'Předáno účetní') return;
    if (invoices.some(invoice => invoice.document && normalizeSearch(invoice.document) === normalizeSearch(d.document))) return 'Toto číslo dokladu už je evidované.';
    Object.assign(item, { document: d.document, payDue: d.payDue, state: 'Vystaveno' });
    invoiceChanged(item, 'Doklad ' + d.document + ' uložen.');
  },
  'doc-new': (_, d) => {
    if (!project(d.p) || !accessible(d.p) || !['vedeni', 'priprava', 'stavba'].includes(role)) return;
    const item = { ...d, id: getNext(documents, 'DOC'), date: today, version: 1, versions: [], file: fileRecord(d.file) };
    documents.unshift(item);
    changed('Dokument byl přidán.', ['dokumenty', item.id]);
  },
  'doc-version': (id, d) => {
    const item = byId(documents, id);
    if (!item || !accessible(item.p) || !['vedeni', 'priprava', 'stavba'].includes(role)) return;
    item.versions.unshift({ version: item.version, date: item.date, share: item.share, file: item.file });
    Object.assign(item, { version: item.version + 1, date: today, share: d.share, file: fileRecord(d.file) });
    changed('Nová verze dokumentu byla přidána.');
  },
  assignment: (_, d) => {
    if (!permissions().manage || !Object.hasOwn(assigned, d.role) || !project(d.p)) return;
    if (assigned[d.role].includes(d.p)) return 'Tato role už má přístup k vybrané zakázce.';
    assigned[d.role].push(d.p);
    accessChanged(d.p, 'Přístup přidán · ' + accessAccounts[d.role][0], 'access-permissions', assignmentKey(d.role, d.p));
  },
  'access-permission-save': (key, _, raw) => saveProjectAccess(key, raw),
  'access-revoke-save': key => saveProjectAccess(key, null, true),
};
main.addEventListener('click', event => {
  const ganttPan = event.target.closest('button[data-gantt-pan]');
  if (ganttPan) {
    if (ganttPan.getAttribute('aria-disabled') === 'true') return;
    const chart = ganttPan.closest('.gantt-workspace').querySelector('.gantt-scroll');
    const labelWidth = chart.querySelector('thead .gantt-name').getBoundingClientRect().width;
    const tickWidth = chart.querySelector('thead th:nth-child(2)').getBoundingClientRect().width;
    const ticks = Math.max(1, Math.floor((chart.clientWidth - labelWidth) / tickWidth));
    chart.scrollLeft += Number(ganttPan.dataset.ganttPan) * ticks * tickWidth;
    updateGanttNavigation(chart);
    return;
  }
  const pageButton = event.target.closest('button[data-board-step]');
  if (pageButton) {
    const card = pageButton.closest('[data-board-panel]');
    boardPage(card, Number(card.dataset.boardPage) + Number(pageButton.dataset.boardStep));
    if (pageButton.disabled) card.querySelector('button[data-board-step]:enabled')?.focus({ preventScroll: true });
    return;
  }
  const taskAction = event.target.closest('.project-tasks button[data-task-command]');
  if (taskAction) {
    const p = project(taskAction.closest('[data-project-overview]').dataset.projectId);
    if (!p || !canEditPlan(p)) return;
    const row = taskAction.closest('[data-project-task-id]');
    const item = projectTaskById(p, row?.dataset.projectTaskId);
    const action = taskAction.dataset.taskCommand;
    const menu = taskAction.closest('.project-task-menu');
    const opener = row?.querySelector('[data-task-actions]');
    if (menu?.hasAttribute('popover')) menu.hidePopover();
    else menu?.closest('details')?.removeAttribute('open');
    if (action === 'new') openProjectTaskDialog(p, null, taskAction);
    else if (item && (action === 'up' || action === 'down')) moveProjectTask(p, item, row, p.tasks.indexOf(item) + (action === 'up' ? -1 : 1));
    else if (item) openProjectTaskDialog(p, item, opener, action === 'remove');
    return;
  }
  const evidenceAction = event.target.closest('button[data-project-evidence-add], button[data-project-evidence-edit]');
  if (evidenceAction) {
    const p = project(evidenceAction.closest('[data-project-id]')?.dataset.projectId);
    if (p && canEditQuality(p)) {
      const { projectEvidenceAdd, projectEvidenceEdit, id: recordId } = evidenceAction.dataset;
      const source = projectEvidenceEdit || projectEvidenceAdd;
      const dialog = evidenceAction.closest('#journal-dialog');
      if (dialog) showJournalEvidenceView(p, dialog, source, recordId);
      else openJournalDialog({ id: p.id, mode: 'kontrola', source, recordId }, evidenceAction);
    }
    return;
  }
  if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
    const projectLink = event.target.closest('a[href^="#projekty/"]');
    if (projectLink?.hash === location.hash && projectLink.hash.endsWith('/souhrn/harmonogram') && focusProjectTimeline()) {
      event.preventDefault();
      return;
    }
    const journal = projectLink?.hasAttribute('aria-haspopup') &&
      journalDialogRoute(projectLink.hash.slice(1).split('/'));
    if (journal && projectLink.closest('[data-project-id]')?.dataset.projectId === journal.id) {
      event.preventDefault();
      openJournalDialog(journal, projectLink);
      return;
    }
    const payrollLink = event.target.closest('a.payroll-record');
    if (payrollLink) {
      event.preventDefault();
      showPayrollDetail(payrollLink.hash.split('/')[1]);
      return;
    }
    const invoiceLink = main.querySelector('#invoice-evidence') && event.target.closest('a[href^="#fakturace/"]');
    if (invoiceLink) {
      const [, action, id] = invoiceLink.hash.split('/');
      const item = action === 'podklad' ? byId(scoped(invoices), id) : null;
      if (item || action === 'nova') {
        event.preventDefault();
        showInvoiceDialog(item, item ? 'detail' : 'new', invoiceLink);
        return;
      }
    }
    const link = event.target.closest('a[href^="#poptavky/"]');
    const id = link?.hash.split('/')[1];
    if (id && (byId(leads, id) || (id === 'nova' && permissions().sales)) && allowed('poptavky')) {
      event.preventDefault();
      showLeadDetail(id, link);
      return;
    }
  }
  const handle = event.target.closest('[data-gantt-drag]');
  if (handle) {
    const key = handle.dataset.ganttKey;
    if (event.detail && ganttSuppressClick?.key === key && performance.now() < ganttSuppressClick.until) return;
    openPlanEditor(key);
    return;
  }
  const control = event.target.closest('button[data-action]');
  if (control?.dataset.action === 'board-phase-step') {
    updateBoardWindow(main.querySelector('#lead-board'), boardStageStart + Number(control.dataset.id));
    return;
  }
  if (control?.dataset.action === 'payment-day') {
    const chart = control.closest('.management-payment-chart');
    for (const day of chart.querySelectorAll('[data-action="payment-day"]')) day.setAttribute('aria-pressed', String(day === control));
    for (const detail of chart.querySelectorAll('[data-payment-detail]')) detail.hidden = detail.dataset.paymentDetail !== control.dataset.id;
    return;
  }
  if (control?.dataset.action === 'dashboard-page') {
    const preview = control.closest('.dashboard-preview');
    const pages = [...preview.querySelectorAll('[data-dashboard-page]')];
    const current = pages.findIndex(page => !page.inert);
    const next = current + Number(control.dataset.id);
    if (!pages[next]) return;
    pages[current].inert = true;
    pages[next].inert = false;
    const [previousButton, nextButton] = preview.querySelectorAll('.dashboard-pager button');
    previousButton.disabled = next === 0;
    nextButton.disabled = next === pages.length - 1;
    const pageSize = Number(preview.dataset.pageSize);
    const total = Number(preview.dataset.total);
    preview.querySelector('[data-dashboard-page-label]').textContent = pageSize ?
      dashboardPageRange(next, pageSize, total) :
      'Strana ' + (next + 1) + ' z ' + pages.length;
    if (control.disabled) (control === previousButton ? nextButton : previousButton).focus();
    return;
  }
  if (control && Object.hasOwn(command, control.dataset.action)) {
    const [, id] = location.hash.match(/^#projekty\/([^/]+)/) ?? [];
    if (projectMutationAllowed(control.dataset.action, id)) command[control.dataset.action](control.dataset.id);
  }
});
main.addEventListener('change', event => {
  const pageSize = event.target.closest('select[data-board-page-size]');
  if (pageSize) {
    const card = pageSize.closest('[data-board-panel]');
    const key = card.dataset.boardPanel;
    const size = Number(pageSize.value);
    if (!boardSizeChoices(key).includes(size)) return;
    const first = Number(card.dataset.boardPage) * Number(card.dataset.boardSize);
    boardSelectedSizes.set(key, size);
    boardPage(card, Math.floor(first / size));
    return;
  }
  const checkbox = event.target.closest('input[data-project-task], input[data-project-subtask]');
  if (checkbox) {
    const p = project(checkbox.closest('[data-project-overview]').dataset.projectId);
    const row = checkbox.closest('[data-project-task-id]');
    const item = projectTaskById(p, row.dataset.projectTaskId);
    const subtask = checkbox.dataset.projectSubtask;
    const task = subtask === undefined ? item : item?.subtasks?.[Number(subtask)];
    if (task && canEditPlan(p)) {
      task.done = checkbox.checked;
      if (subtask === undefined) row.querySelector('.project-task-due')?.classList.toggle('is-overdue', !task.done && item.due < today);
      const kind = subtask === undefined ? 'Úkol' : 'Podúkol';
      const message = kind + (task.done ? ' označen jako hotový.' : ' znovu otevřen.');
      addAudit(message);
      notify(message);
    }
    return;
  }
  if (event.target.name === 'permission') event.target.form?.removeAttribute('data-use-role-defaults');
  if (event.target.dataset.right === 'read') {
    for (const control of event.target.closest('tr').querySelectorAll('[data-right]:not([data-right="read"])')) {
      control.disabled = !event.target.checked;
      if (control.disabled) control.checked = false;
    }
  }
  if (event.target.id === 'invoice-page-size' && invoicePageSizes.includes(event.target.value)) {
    invoicePageSize = Number(event.target.value);
    invoicePage = 0;
    refreshInvoiceResults();
    main.querySelector('#invoice-page-size')?.focus({ preventScroll: true });
    return;
  }
  const filterForm = event.target.form;
  if (filterForm?.dataset.form === 'filter' && event.target.matches('select')) {
    applyLeadFilters(Object.fromEntries(new FormData(filterForm)));
    return;
  }
  if (event.target.id === 'management-task-filter') {
    main.querySelector('#management-task-results').innerHTML = managementTaskResults(managementTodo(scoped(invoices)), event.target.value);
    return;
  }
  if (event.target.matches('[data-role-work-filter]')) {
    for (const view of event.target.closest('.panel').querySelectorAll('[data-role-work-view]')) {
      view.hidden = view.dataset.roleWorkView !== event.target.value;
    }
    return;
  }
  if (event.target.id === 'gantt-zoom') {
    ganttZoom = event.target.value;
    main.querySelector('.gantt-scroll')?.scrollTo(0, 0);
    render();
    main.querySelector('#gantt-zoom')?.focus({ preventScroll: true });
    return;
  }
  const { form: targetForm, name, value } = event.target;
  if (targetForm?.dataset.form === 'attendance-start' && name === 'crewId') {
    const crew = crewById(value);
    const p = project(targetForm.elements.p.value);
    const stage = plannedCrewsFor(p).find(item => item.crewId === value);
    targetForm.elements.peopleCount.value = crew?.size ?? '';
    targetForm.elements.task.value = stage?.name ?? p.phase;
  }
  if (targetForm?.dataset.form === 'plan-save' && ['crewId', 'start', 'end'].includes(name) && targetForm.elements.crewId) {
    const data = Object.fromEntries(new FormData(targetForm));
    const selected = planSelection(data.p + ':' + targetForm.dataset.id);
    const invalidDates = data.start && data.end && data.end < data.start;
    const conflict = !invalidDates && selected?.item?.status !== 'Hotovo' && data.start && data.end &&
      crewConflict(data.crewId, data.start, data.end, selected?.item);
    const error = targetForm.querySelector('.form-error');
    error.textContent = invalidDates ? 'Konec etapy nesmí být před začátkem.' : conflict || '';
    targetForm.elements.end.setAttribute('aria-invalid', String(Boolean(invalidDates)));
    targetForm.elements.crewId.setAttribute('aria-invalid', String(Boolean(conflict)));
  }
  if (targetForm?.dataset.form === 'invoice-new') {
    const p = project(targetForm.elements.p.value);
    if (name === 'p') {
      targetForm.elements.milestone.innerHTML = options(invoiceMilestones(p), '');
      targetForm.elements.change.innerHTML = options(invoiceChanges(p), '');
    }
    const milestone = p && byId(projectPlan(p).milestones, targetForm.elements.milestone.value);
    const change = byId(changes, targetForm.elements.change?.value);
    const defaults = {
      p: { title: '', due: '', amount: '', work: '' },
      milestone: { title: change?.name || milestone?.name, due: milestone?.due },
      change: { title: change?.name || milestone?.name, amount: change?.price, work: change?.text },
    }[name] || {};
    for (const [fieldName, content] of Object.entries(defaults)) {
      const input = targetForm.elements.namedItem(fieldName);
      if (!input.value || input.value === input.dataset.autofill) {
        input.value = content ?? '';
        input.dataset.autofill = input.value;
      }
    }
  }
  if (event.target.id === 'board-phase') {
    const index = stages.indexOf(event.target.value);
    if (index >= 0) updateBoardWindow(main.querySelector('#lead-board'), index);
    event.target.value = '';
  }
  if (event.target.name === 'status') {
    const form = event.target.form;
    const note = form?.querySelector('[data-lead-loss]');
    if (note) note.hidden = event.target.value !== 'Prohráno';
    const position = form?.elements.boardPosition;
    if (position) {
      const item = byId(leads, form.dataset.id);
      position.innerHTML = options(boardPositionOptions(item, event.target.value), '');
    }
  }
});
main.addEventListener('pointerdown', event => {
  const grip = event.target.closest('.project-task-grip');
  if (!grip || taskDrag || !event.isPrimary || event.button !== 0) return;
  const row = grip.closest('[data-project-task-id]');
  const p = project(row.closest('[data-project-overview]').dataset.projectId);
  const item = projectTaskById(p, row.dataset.projectTaskId);
  if (!item || !canEditPlan(p)) return;
  const list = row.parentElement;
  const panel = list.closest('[data-board-panel="tasks"]');
  taskDrag = {
    p, item, row, list, panel, startPage: Number(panel?.dataset.boardPage),
    pointer: event.pointerId, initialX: event.clientX, initialY: event.clientY,
    position: null, pageButton: null,
  };
  list.setPointerCapture(event.pointerId);
});
document.addEventListener('pointermove', event => {
  const drag = taskDrag;
  if (drag?.pointer !== event.pointerId) return;
  drag.x = event.clientX;
  drag.y = event.clientY;
  if (!drag.active) {
    if (Math.hypot(drag.x - drag.initialX, drag.y - drag.initialY) < 5) return;
    drag.active = true;
    drag.row.dataset.taskDragging = '';
    drag.frame = requestAnimationFrame(trackTaskDrag);
  }
  updateTaskDrop();
});
document.addEventListener('pointerup', event => {
  if (taskDrag?.pointer === event.pointerId) finishTaskDrag(true);
});
document.addEventListener('pointercancel', event => {
  if (taskDrag?.pointer === event.pointerId) finishTaskDrag();
});
main.addEventListener('lostpointercapture', event => {
  if (taskDrag?.pointer === event.pointerId) finishTaskDrag();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && taskDrag) {
    event.preventDefault();
    finishTaskDrag();
  }
});
main.addEventListener('pointerdown', event => {
  const target = event.target.closest('[data-gantt-drag]');
  if (!target || event.button !== 0 || !event.isPrimary || ganttDrag) return;
  const key = target.dataset.ganttKey;
  const selected = planSelection(key);
  if (!selected?.item) return;
  const axis = target.closest('.gantt-row-axis');
  const scroll = target.closest('.gantt-scroll');
  const mark = target.closest('.gantt-mark');
  const dayCount = Number(axis.dataset.ganttDays);
  const dayWidth = axis.getBoundingClientRect().width / dayCount;
  if (!dayWidth || !Number.isFinite(dayWidth)) return;
  ganttDrag = {
    id: event.pointerId, key, selected, target, mark, scroll, dayCount, dayWidth,
    mode: target.dataset.ganttDrag, x: event.clientX, initialX: event.clientX, initialScroll: scroll.scrollLeft,
    offset: parseFloat(mark.style.getPropertyValue('--gantt-offset')), duration: mark.style.getPropertyValue('--gantt-duration'),
    labelWidth: scroll.querySelector('.gantt-name')?.getBoundingClientRect().width || 0,
  };
  target.setPointerCapture(event.pointerId);
});
document.addEventListener('pointermove', event => {
  const state = ganttDrag;
  if (state?.id !== event.pointerId) return;
  state.x = event.clientX;
  if (!state.active && Math.abs(state.x - state.initialX) < 4) return;
  if (!state.active) {
    state.active = true;
    state.frame = requestAnimationFrame(scrollDuringGanttDrag);
  }
  previewGanttDrag();
});
document.addEventListener('pointerup', event => { if (ganttDrag?.id === event.pointerId) finishGanttDrag(true); });
document.addEventListener('pointercancel', event => { if (ganttDrag?.id === event.pointerId) finishGanttDrag(false); });
document.addEventListener('lostpointercapture', event => { if (ganttDrag?.id === event.pointerId) finishGanttDrag(false); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && ganttDrag) { finishGanttDrag(false); return; }
  const handle = event.target.closest('[data-gantt-drag]');
  if (!handle || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  const { ganttKey, ganttDrag: mode } = handle.dataset;
  const selected = planSelection(ganttKey);
  if (!selected?.item) return;
  event.preventDefault();
  const direction = event.key === 'ArrowLeft' ? -1 : 1;
  commitGanttMove(ganttKey, datesAfterGanttMove(selected, mode, direction), mode);
});
main.addEventListener('dragstart', event => {
  const grip = event.target.closest('.lead-grip');
  const card = grip?.closest('[data-lead]');
  if (!card || !permissions().sales || !event.dataTransfer) return;
  const item = byId(leads, card.dataset.lead);
  if (!item) return;
  clearBoardDrag();
  const board = card.closest('.board');
  const bounds = card.getBoundingClientRect();
  event.dataTransfer.setData('text/plain', item.id);
  event.dataTransfer.effectAllowed = 'move';
  event.dataTransfer.setDragImage(card, event.clientX - bounds.left, event.clientY - bounds.top);
  card.classList.add('is-dragging');
  boardDrag = { id: item.id, from: item.status, card, board, arrow: null };
});
document.addEventListener('dragover', event => {
  if (!boardDrag) return;
  const phaseTarget = boardDragArrowFor(event.target, boardDrag.board);
  setBoardDragArrow(phaseTarget);
  const slot = boardDropSlot(event.target, event.clientY);
  setBoardDropSlot(slot);
  event.preventDefault();
  if (event.dataTransfer) event.dataTransfer.dropEffect = slot || phaseTarget ? 'move' : 'none';
});
document.addEventListener('dragleave', event => {
  const arrow = boardDrag?.arrow;
  if (!arrow) return;
  const { board } = boardDrag;
  if (boardDragArrowFor(event.target, board) === arrow && boardDragArrowFor(event.relatedTarget, board) !== arrow) {
    setBoardDragArrow(null);
  }
});
document.addEventListener('drop', event => {
  if (!boardDrag) return;
  event.preventDefault();
  const slot = boardDropSlot(event.target, event.clientY);
  const { id, from } = boardDrag;
  clearBoardDrag();
  if (!slot) return;
  const to = slot.column.dataset.stage;
  if (to === 'Prohráno' && from !== to) showLeadMove(id, to, slot.before);
  else moveBoardLead(id, to, '', slot.before);
});
document.addEventListener('dragend', clearBoardDrag);
main.addEventListener('input', event => {
  const form = event.target.form;
  if (event.isComposing) return;
  if (form?.dataset.form === 'crew-filter') {
    crewViewFilters[event.target.name] = event.target.value;
    refreshCrewRegister();
    return;
  }
  if (form?.dataset.form === 'access-filter') {
    applyAccessFilter(event.target);
    return;
  }
  if (form?.dataset.form === 'invoice-filter') {
    invoiceFilters[event.target.name] = event.target.value;
    invoicePage = 0;
    refreshInvoiceResults();
    return;
  }
  if (form?.dataset.form === 'offer-filter') {
    const sorting = event.target.name === 'sort';
    if (sorting) offerSort = event.target.value;
    else offerFilters[event.target.name] = event.target.value;
    const items = filteredOffers();
    const activeId = location.hash.split('/')[1];
    if (activeId && !byId(items.slice(0, offerPageSize), activeId)) history.replaceState(null, '', '#nabidky');
    form.querySelector('output').value = offerCount(items);
    main.querySelector('#offer-results').innerHTML = offerWorkspaceContent(items);
    if (sorting) main.querySelector('#offer-sort-status').textContent = 'Řazení nabídek: ' + event.target.selectedOptions[0].textContent + '.';
    return;
  }
  if (form?.dataset.form === 'catalog-filter') {
    catalogFilters[event.target.name] = event.target.value;
    catalogPageIndex = 0;
    refreshCatalog();
    return;
  }
  if (form?.dataset.form === 'filter' && event.target.name === 'query' && !event.isComposing) {
    applyLeadFilters(Object.fromEntries(new FormData(form)));
    return;
  }
  if (form?.dataset.form === 'catalog-update') {
    const index = Number(form.dataset.id);
    const item = cennik[index];
    if (!item || !permissions().sales) return;
    const values = Object.fromEntries(new FormData(form));
    const dirty = Object.entries(values).some(([name, value]) => value !== String(item[name]));
    if (dirty) catalogDrafts.set(index, values);
    else catalogDrafts.delete(index);
    form.toggleAttribute('data-dirty', dirty);
    form.querySelector('.form-error').textContent = '';
    return;
  }
  if (form?.dataset.form === 'offer-line-update' && offerLineEdit) {
    offerLineEdit.values = Object.fromEntries(new FormData(form));
    const { qty, unit } = offerLineEdit.values;
    const total = Number(qty) * Number(unit);
    main.querySelector('#offer-line-total').value = qty && unit && Number.isFinite(total) ? offerMoney(total) : '—';
  }
  if (form?.dataset.form && form.dataset.form !== 'filter') form.setAttribute('data-dirty', '');
});
main.addEventListener('submit', event => {
  if (event.submitter?.formMethod === 'dialog') return;
  const target = event.target;
  const name = target.dataset.form;
  if (['access-filter', 'offer-filter', 'catalog-filter', 'invoice-filter', 'crew-filter'].includes(name)) {
    event.preventDefault();
    return;
  }
  if (!name || !Object.hasOwn(forms, name)) return;
  event.preventDefault();
  const raw = new FormData(target);
  const data = Object.fromEntries([...raw].map(([key, value]) => [key, typeof value === 'string' ? value.trim() : value]));
  const [, id] = location.hash.match(/^#projekty\/([^/]+)/) ?? [];
  if (!projectMutationAllowed(name, data.p || id)) return;
  const empty = [...target.elements].find(input => input.required && typeof data[input.name] === 'string' && !data[input.name]);
  if (empty) {
    target.querySelector('[role=alert]').textContent = 'Doplňte povinný údaj.';
    empty.focus();
    return;
  }
  const message = forms[name](target.dataset.id || '', data, raw);
  if (typeof message === 'string') target.querySelector('[role=alert]').textContent = message;
});
const menu = document.querySelector('#menu-toggle');
const sidebar = document.querySelector('#sidebar');
const mobileLayout = matchMedia('(max-width: 48rem)');
const workspaceShell = document.querySelector('.workspace');
function closeMenu() {
  sidebar.classList.remove('is-open');
  workspaceShell.inert = false;
  menu.setAttribute('aria-expanded', 'false');
}
function dismissMenu() {
  closeMenu();
  menu.focus();
}
menu.addEventListener('click', () => {
  sidebar.classList.add('is-open');
  menu.setAttribute('aria-expanded', 'true');
  workspaceShell.inert = true;
  (sidebar.querySelector('#navigation [aria-current]') || document.querySelector('#sidebar-close')).focus();
});
document.querySelector('#sidebar-close').addEventListener('click', dismissMenu);
document.querySelector('#sidebar-scrim').addEventListener('click', dismissMenu);
mobileLayout.addEventListener('change', closeMenu);
sidebar.addEventListener('click', event => {
  const target = event.target.closest('a');
  if (!target || !sidebar.classList.contains('is-open')) return;
  closeMenu();
  if (target.hash === location.hash) menu.focus();
});
sidebar.addEventListener('keydown', event => {
  if (event.key === 'Escape' && sidebar.classList.contains('is-open')) dismissMenu();
});
roleSelect.addEventListener('change', () => {
  finishGanttDrag(false);
  offerLineEdit = undefined;
  catalogDrafts.clear();
  catalogEditing = undefined;
  role = roleSelect.value;
  projectId = ownedProjects()[0].id;
  const [, id] = location.hash.match(/^#projekty\/([^/]+)/) || [];
  if (id && accessible(id)) jump('projekty', id);
  else jump('prehled');
});
document.querySelector('.skip').addEventListener('click', event => { event.preventDefault(); main.focus(); });
document.querySelector('#network-toggle').addEventListener('click', () => {
  offline = !offline;
  const pending = offline ? 0 : sync();
  if (main.querySelector('form[data-dirty]')) {
    renderConnection();
    if (pending) for (const badge of main.querySelectorAll('[data-pending-sync]')) {
      badge.removeAttribute('data-pending-sync');
      badge.classList.replace('amber', 'green');
      badge.textContent = 'Synchronizováno';
    }
  }
  else render();
  notify(offline ? 'Simulace bez signálu zapnuta.' : pending ? 'Synchronizované záznamy: ' + pending + '.' : 'Připojení obnoveno.');
});
window.addEventListener('hashchange', () => {
  const [, offerId] = location.hash.match(/^#nabidky\/([^/]+)(?:\/tisk)?$/) || [];
  if (byId(offers, offerId) && !byId(filteredOffers(), offerId)) {
    Object.assign(offerFilters, { query: '', state: '', owner: '' });
  }
  const [, accessId] = location.hash.match(/^#pristupy\/([^/]+)$/) || [];
  if (allowed('pristupy') && byId(ownedProjects(), accessId) && !byId(filteredAccessProjects(), accessId)) {
    Object.assign(accessFilters, { query: '', state: '', owner: '' });
  }
  if (location.hash === '#nabidky/cenik') {
    const selected = main.querySelector('[data-active-offer]')?.dataset.activeOffer;
    offerCatalogReturn = selected ? url('nabidky', selected) : '#nabidky';
  }
  finishGanttDrag(false);
  offerLineEdit = undefined;
  catalogDrafts.clear();
  catalogEditing = undefined;
  ganttScrollLeft = 0;
  render(true);
});
render();
if (location.hash.endsWith('/souhrn/harmonogram')) focusProjectTimeline(false);

matchMedia('(max-width: 46rem)').addEventListener('change', () => {
  const chart = main.querySelector('[data-board-panel="plan"]');
  if (!chart || boardSelectedSizes.has('plan')) return;
  const focused = document.activeElement;
  const rows = [...chart.querySelectorAll('[data-board-row]')];
  const focusedRow = rows.indexOf(focused?.closest('[data-board-row]'));
  const anchor = focusedRow >= 0 ? focusedRow : Number(chart.dataset.boardPage) * Number(chart.dataset.boardSize);
  boardPage(chart, Math.floor(anchor / boardPageSize('plan')));
  if (chart.contains(focused) && (focused.closest('[hidden]') || focused.disabled)) chart.querySelector('select[data-board-page-size]')?.focus();
});
