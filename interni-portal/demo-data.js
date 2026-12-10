'use strict';

const portalDemo = (() => {
  const martin = 'Martin Vacek';
  const lenka = 'Lenka Müllerová';
  const ondrej = 'Ondřej Havel';
  const petra = 'Petra Krátká';
  const filip = 'Filip Marek';

  const projects = [
    { id: 'Z-035', name: 'Revitalizace bytového domu', place: 'Čelákovice', client: 'SVJ Na Nábřeží', address: 'Na Nábřeží 12, Čelákovice', owner: lenka, phase: 'Zateplení fasády', next: 'Kontrola kotev fasády', due: '2026-12-10', value: 3640000, cost: 1920000, state: 'V realizaci', lead: 'P-061', offer: 'N-025', tasks: [{ name: 'Převzít lešení od dodavatele', done: true }, { name: 'Potvrdit vzorek omítky se SVJ', done: false }] },
    { id: 'Z-036', name: 'Přestavba podkroví na byt', place: 'Úvaly', client: 'Adéla Bílá', address: 'Jiráskova 8, Úvaly', owner: martin, phase: 'Rozvody a izolace', next: 'Zakrytí rozvodů', due: '2026-12-15', value: 1520000, cost: 685000, state: 'V realizaci' },
    { id: 'Z-037', name: 'Bezbariérový vstup do školy', place: 'Mnichovice', client: 'ZŠ Mnichovice', address: 'Školní 6, Mnichovice', owner: ondrej, phase: 'Úpravy povrchů', next: 'Kontrola sklonu rampy', due: '2026-12-09', value: 720000, cost: 457500, state: 'V realizaci', tasks: [{ name: 'Zaměřit sklon a zdokumentovat měření', done: false }] },
    { id: 'Z-038', name: 'Novostavba dvojdomu', place: 'Kostelec nad Černými lesy', client: 'Michal Pospíšil', address: 'U Vodojemu 3, Kostelec nad Černými lesy', owner: lenka, phase: 'Příprava', next: 'Vytyčení pozemku', due: '2026-12-21', value: 8690000, cost: 84000, state: 'Příprava', lead: 'P-062', offer: 'N-026' },
    { id: 'Z-039', name: 'Oprava střechy obecního úřadu', place: 'Svojetice', client: 'Obec Svojetice', address: 'Náves 3, Svojetice', owner: ondrej, phase: 'Klempířské práce', next: 'Přejímka střechy', due: '2026-12-16', value: 1150000, cost: 647500, state: 'V realizaci' },
    { id: 'Z-040', name: 'Vestavba nové ordinace', place: 'Český Brod', client: 'MUDr. Klára Veselá', address: 'Sokolská 31, Český Brod', owner: martin, phase: 'Příprava', next: 'Potvrzení rozvodů s projektantem', due: '2026-12-17', value: 2080000, cost: 34000, state: 'Příprava', tasks: [{ name: 'Prověřit napojení vzduchotechniky', done: false }] },
    { id: 'Z-041', name: 'Úprava dvora a odvodnění', place: 'Mukařov', client: 'Lukáš Urban', address: 'K Rybníku 14, Mukařov', owner: ondrej, phase: 'Zemní práce', next: 'Zkouška odtoku', due: '2026-12-14', value: 680000, cost: 255000, state: 'V realizaci' },
    { id: 'Z-042', name: 'Rekonstrukce bytu 3+1', place: 'Praha 10', client: 'Jan Růžička', address: 'Jabloňová 21, Praha 10', owner: martin, phase: 'Dokončovací práce', next: 'Přejímka bytu', due: '2026-12-11', value: 976000, cost: 691500, state: 'V realizaci' },
    { id: 'Z-043', name: 'Oprava opěrné zdi', place: 'Říčany', client: 'Sandra Horáková', address: 'Na Stráni 9, Říčany', owner: lenka, phase: 'Příprava', next: 'Stavebně-technický průzkum', due: '2027-01-07', value: 415000, cost: 8000, state: 'Příprava' },
    { id: 'Z-044', name: 'Zázemí sportovního areálu', place: 'Říčany', client: 'TJ Hřiště', address: 'Sportovní 10, Říčany', owner: ondrej, phase: 'Předání', next: 'Přejímka zázemí', due: '2026-11-27', value: 1920000, cost: 1525000, state: 'Předáno' },
    { id: 'Z-045', name: 'Výměna oken v mateřské škole', place: 'Louňovice', client: 'MŠ Louňovice', address: 'Školní 12, Louňovice', owner: lenka, phase: 'Předání', next: 'Přejímka výměny oken', due: '2026-12-04', value: 485000, cost: 340000, state: 'Předáno' },
    { id: 'Z-046', name: 'Přístřešek a dílna', place: 'Tehov', client: 'Petr Procházka', address: 'Ke Hřišti 5, Tehov', owner: martin, phase: 'Montáž konstrukce', next: 'Kontrola spoje sloupů', due: '2026-12-18', value: 590000, cost: 180000, state: 'V realizaci' },
  ].map(p => ({ tasks: [], ...p }));

  const dated = date => '2026-' + date;
  const plans = [
    ['Z-035', [
      ['Lešení a příprava podkladu', '11-23', '11-30', 'Hotovo', 'Lešenáři'],
      ['Zateplení fasády', '12-01', '12-11', 'Probíhá', 'Fasádníci'],
      ['Finální omítka', '12-14', '12-18', 'Plánováno', 'Fasádníci'],
      ['Demontáž lešení', '12-21', '12-22', 'Plánováno', 'Lešenáři'],
    ], [['Převzetí lešení', '11-30', 1, true], ['Kontrola kotev fasády', '12-10', 2, false], ['Přejímka fasády', '12-22', 4, false]]],
    ['Z-036', [
      ['Demontáže', '11-23', '12-02', 'Hotovo', 'Parta Martin'],
      ['Rozvody a izolace', '12-03', '12-15', 'Probíhá', 'Instalatéři'],
      ['Sádrokarton a podlahy', '12-16', '12-22', 'Plánováno', 'Parta Martin'],
    ], [['Zakrytí rozvodů', '12-15', 2, false], ['Kontrola podlah', '12-22', 3, false]]],
    ['Z-037', [
      ['Úprava podkladu', '11-30', '12-03', 'Hotovo', 'Parta Ondřej'],
      ['Úpravy povrchů', '12-04', '12-09', 'Probíhá', 'Dlaždiči'],
      ['Osazení zábradlí', '12-10', '12-11', 'Plánováno', 'Zámečníci'],
    ], [['Kontrola sklonu rampy', '12-09', 2, false], ['Přejímka vstupu', '12-14', 3, false]]],
    ['Z-039', [
      ['Demontáž krytiny', '11-25', '11-30', 'Hotovo', 'Pokrývači'],
      ['Krytina a klempířské práce', '12-01', '12-15', 'Probíhá', 'Klempíři'],
      ['Předání střechy', '12-16', '12-16', 'Plánováno', 'Parta Ondřej'],
    ], [['Přejímka střechy', '12-16', 3, false]]],
    ['Z-044', [['Dokončení zázemí', '11-16', '11-26', 'Hotovo', 'Parta Ondřej'], ['Předání', '11-27', '11-27', 'Hotovo', 'Parta Ondřej']], [['Přejímka zázemí', '11-27', 2, true]]],
    ['Z-045', [['Montáž oken', '11-23', '12-03', 'Hotovo', 'Montážní parta'], ['Předání', '12-04', '12-04', 'Hotovo', 'Montážní parta']], [['Přejímka výměny oken', '12-04', 2, true]]],
  ];
  for (const [id, stages, milestones] of plans) {
    const p = projects.find(item => item.id === id);
    p.plan = {
      stages: stages.map(([name, start, end, status, resource], i) => ({ id: 'E' + (i + 1), name, start: dated(start), end: dated(end), status, owner: p.owner, resource })),
      milestones: milestones.map(([name, due, stage, done], i) => ({ id: 'M' + (i + 1), name, due: dated(due), stage: 'E' + stage, owner: p.owner, done })),
      sequence: Math.max(stages.length, milestones.length),
    };
  }

  const leads = [
    ['P-049', 'Zateplení rodinného domu', 'Ivana Pokorná', 'Říčany', 'Web', 'Nová', petra, '12-08', 'Vyžádat fotografie fasády'],
    ['P-050', 'Výměna koupelnového jádra', 'Rudolf Král', 'Benice', 'Doporučení', 'Nová', filip, '12-09', 'Ověřit rozsah a termín'],
    ['P-051', 'Přestavba venkovní terasy', 'Martina Němcová', 'Jevany', 'Telefon', 'Kontaktováno', filip, '12-09', 'Poslat přehled potřebných podkladů'],
    ['P-052', 'Rekonstrukce šaten', 'SK Úvaly', 'Úvaly', 'E-mail', 'Kontaktováno', petra, '12-10', 'Dohodnout prohlídku s vedením klubu'],
    ['P-053', 'Dílna se skladem', 'Zdeněk Bartoš', 'Škvorec', 'Doporučení', 'Schůzka', filip, '12-11', 'Projednat napojení na příjezd'],
    ['P-054', 'Přízemní dům se zahradou', 'Veronika Šťastná', 'Tehov', 'Web', 'Schůzka', petra, '12-14', 'Připravit srovnání variant konstrukce'],
    ['P-055', 'Výměna vodovodních stoupaček', 'SVJ Dubová', 'Praha 10', 'E-mail', 'Zaměření', filip, '12-10', 'Změřit prostupy ve třech vchodech'],
    ['P-056', 'Venkovní schodiště', 'Marek Sedlák', 'Senohraby', 'Telefon', 'Rozpočet', filip, '12-11', 'Doplnit cenu zábradlí'],
    ['P-057', 'Obnova fasády řadového domu', 'Anna Holubová', 'Český Brod', 'Web', 'Rozpočet', petra, '12-14', 'Ověřit dostupnost lešení'],
    ['P-058', 'Rekonstrukce kuchyně a jídelny', 'Lucie Tichá', 'Mukařov', 'Doporučení', 'Nabídka', petra, '12-09', 'Probrat cenu elektroinstalace s klientkou'],
    ['P-059', 'Výměna střešních oken', 'Vilém Beneš', 'Strančice', 'Web', 'Vyjednávání', filip, '12-10', 'Porovnat dvě varianty oken'],
    ['P-060', 'Úprava vstupní haly', 'SVJ Dlouhá', 'Praha 4', 'E-mail', 'Vyjednávání', petra, '12-15', 'Dohodnout práce mimo špičku'],
    ['P-061', 'Revitalizace bytového domu', 'SVJ Na Nábřeží', 'Čelákovice', 'Doporučení', 'Vyhráno', filip, '', 'Převedeno na zakázku Z-035'],
    ['P-062', 'Novostavba dvojdomu', 'Michal Pospíšil', 'Kostelec nad Černými lesy', 'E-mail', 'Vyhráno', petra, '', 'Převedeno na zakázku Z-038'],
    ['P-063', 'Oprava balkonu', 'Olga Skálová', 'Říčany', 'Telefon', 'Prohráno', filip, '', 'Klientka vybrala jiného dodavatele'],
    ['P-064', 'Vestavba garáže', 'Karel Malý', 'Jevany', 'Web', 'Prohráno', petra, '', 'Klient odložil investici'],
  ].map(([id, name, client, place, source, status, owner, due, next]) => ({
    id, name, client, place, source, status, owner, due: due ? dated(due) : '', next,
    contact: 'poptavka.' + id.slice(2) + '@example.com',
    note: next + '.', history: ['8. 12. · ' + next + '.'],
  }));

  const offerLines = rows => rows.map(([name, qty, unit]) => ({ name, qty, unit }));
  const offers = [
    ['N-020', 'P-056', 'Rozpracováno', [['Bourání původních schodů', 1, 18000], ['Betonové stupně', 14, 3400], ['Zábradlí', 7, 2900]]],
    ['N-021', 'P-057', 'Schváleno', [['Lešení', 215, 187], ['Oprava omítky', 215, 620], ['Nátěr fasády', 215, 295]]],
    ['N-022', 'P-058', 'Odesláno', [['Demontáže a odvoz', 1, 28000], ['Elektroinstalace', 1, 64000], ['Obklady a pokládka', 62, 1150]]],
    ['N-023', 'P-059', 'Odesláno', [['Střešní okno s lemováním', 4, 22500], ['Montáž a úprava ostění', 4, 6700]], [['Střešní okno s lemováním', 4, 24900], ['Montáž a úprava ostění', 4, 6700]]],
    ['N-024', 'P-060', 'Odesláno', [['Oprava vstupních dveří', 1, 55000], ['Dlažba ve vstupu', 84, 1500], ['Osvětlení a elektroinstalace', 1, 32000]]],
    ['N-025', 'P-061', 'Přijato klientem', [['Lešení a příprava', 1, 450000], ['Zateplení a fasádní omítka', 1900, 1300], ['Sokl a klempířské prvky', 1, 720000]]],
    ['N-026', 'P-062', 'Přijato klientem', [['Základy a zemní práce', 1, 1250000], ['Hrubá stavba', 1, 3860000], ['Střecha a výplně otvorů', 1, 2010000], ['Příprava instalací', 1, 1570000]]],
  ].map(([id, lead, status, lines, previous]) => ({ id, lead, status, lines: offerLines(lines), versions: previous ? [offerLines(previous)] : [] }));

  const entries = [
    ['Z-026', '12-08', martin, 'Bourání', 3, 'Odstraněny obklady a nenosné příčky. Přívod vody byl uzavřen a označen.', 'Odsávání prachu', true],
    ['Z-031', '12-08', lenka, 'Hrubá stavba', 5, 'Zkontrolována poloha výztuže a připraveny prostupy pro elektroinstalaci.', 'Staveništní jeřáb'],
    ['Z-035', '12-08', lenka, 'Zateplení fasády', 6, 'Doplněny mechanické kotvy na východní fasádě. Vzorek omítky předán zástupci SVJ.', 'Fasádní lešení', true],
    ['Z-035', '12-07', lenka, 'Zateplení fasády', 6, 'Vyměněna část uvolněné omítky pod severním parapetem.', 'Fasádní lešení', true],
    ['Z-035', '12-04', lenka, 'Zateplení fasády', 5, 'Založena první řada izolace na severní straně objektu.', 'Fasádní lešení', true],
    ['Z-035', '12-03', lenka, 'Zateplení fasády', 5, 'Začištěny ostění a osazeny rohové profily u dvorního vstupu.', 'Míchadlo'],
    ['Z-035', '12-02', lenka, 'Zateplení fasády', 4, 'Provedena kontrola rovinnosti severní stěny. Dutá místa označena k opravě.', 'Laser'],
    ['Z-035', '12-01', lenka, 'Zateplení fasády', 4, 'Zaměřeny detaily soklu a osazena zakládací lišta.', 'Laser'],
    ['Z-035', '11-30', lenka, 'Lešení a příprava podkladu', 4, 'Převzato lešení a vyznačen bezpečný průchod ke vchodu.', 'Fasádní lešení', true],
    ['Z-036', '12-07', martin, 'Rozvody a izolace', 3, 'Uloženy přívody vody při severní stěně a vyznačeny trasy elektroinstalace.', 'Lisovací kleště', true],
    ['Z-036', '12-04', martin, 'Rozvody a izolace', 3, 'Připraveny prostupy pro odpad v koupelně. Dořeší se rozměr servisního otvoru.', 'Jádrová vrtačka'],
    ['Z-036', '12-02', martin, 'Demontáže', 3, 'Dokončena demontáž podhledu a odvezena suť.', 'Odsávání prachu'],
    ['Z-037', '12-08', ondrej, 'Úpravy povrchů', 4, 'Dokončena pokládka dlažby na rampě. Vstup zůstává uzavřen do měření sklonu.', 'Řezačka dlažby', true],
    ['Z-037', '12-07', ondrej, 'Úpravy povrchů', 4, 'Srovnána ložná vrstva u nástupní hrany rampy.', 'Vibrační deska'],
    ['Z-037', '12-04', ondrej, 'Úpravy povrchů', 3, 'Založena pokládka od horní podesty. Změřena výška prahu.', 'Laser', true],
    ['Z-039', '12-07', ondrej, 'Klempířské práce', 3, 'Namontováno oplechování u jižního štítu a zaměřeny napojovací díly.', 'Pracovní plošina', true],
    ['Z-039', '12-04', ondrej, 'Klempířské práce', 3, 'Osazeny závěsy žlabu na východní straně.', 'Pracovní plošina'],
    ['Z-041', '12-08', ondrej, 'Zemní práce', 3, 'Položeno drenážní potrubí od dvora k revizní šachtě.', 'Minibagr'],
    ['Z-041', '12-07', ondrej, 'Zemní práce', 3, 'Odkryt stávající odtok. Poškozený úsek vyznačen k výměně.', 'Minibagr'],
    ['Z-042', '12-07', martin, 'Dokončovací práce', 3, 'Seřízeny dveře a namontovány soklové lišty v obývacím pokoji.', 'Pokosová pila'],
    ['Z-042', '12-04', martin, 'Dokončovací práce', 2, 'Doplněn finální nátěr v chodbě. Zůstává oprava soklu u komory.', 'Ruční nářadí'],
    ['Z-044', '11-27', ondrej, 'Předání', 2, 'Předány revize, klíče a návod k větrání. Do protokolu zapsána oprava těsnění.', 'Ruční nářadí', true],
    ['Z-045', '12-04', lenka, 'Předání', 2, 'Ověřeno ovládání všech oken. Předány záruční listy a čisticí pokyny.', 'Ruční nářadí', true],
    ['Z-046', '12-07', martin, 'Montáž konstrukce', 3, 'Osazeny čtyři sloupy a provizorně zavětrovány směrem k dílně.', 'Montážní podpěry'],
  ].map(([p, date, author, phase, crew, text, equipment, shared = false], i) => ({
    id: 'D-' + String(82 + i).padStart(3, '0'), p, date: dated(date), phase, people: crew + (crew < 5 ? ' osoby' : ' osob'),
    weather: date === '12-08' ? 'Zataženo, 5 °C' : 'Oblačno, 4 °C',
    equipment, text, photos: [], online: true, author, shared,
  }));

  const hours = [
    ['Z-026', '12-08', 'Parta Martin', 'Bourání', 3, 8, 'Ke schválení'],
    ['Z-031', '12-08', 'Parta Lenka', 'Kontrola výztuže', 5, 8, 'Ke schválení'],
    ['Z-035', '12-08', 'Fasádníci', 'Kotvení izolace', 6, 8, 'Ke schválení'],
    ['Z-035', '12-07', 'Fasádníci', 'Oprava podkladu', 6, 8, 'Schváleno'],
    ['Z-035', '12-04', 'Fasádníci', 'Zakládání izolace', 5, 8, 'Schváleno'],
    ['Z-035', '11-30', 'Lešenáři', 'Převzetí lešení', 4, 6, 'Schváleno'],
    ['Z-036', '12-07', 'Instalatéři', 'Rozvody vody', 3, 8, 'Ke schválení'],
    ['Z-036', '12-04', 'Instalatéři', 'Prostupy pro odpad', 3, 6, 'Schváleno'],
    ['Z-037', '12-08', 'Dlaždiči', 'Pokládka dlažby', 4, 8, 'Ke schválení'],
    ['Z-037', '12-07', 'Dlaždiči', 'Příprava ložné vrstvy', 4, 8, 'Schváleno'],
    ['Z-039', '12-07', 'Klempíři', 'Oplechování štítu', 3, 8, 'Schváleno'],
    ['Z-041', '12-07', 'Parta Ondřej', 'Odkrytí odtoku', 3, 6, 'Ke schválení'],
    ['Z-042', '12-07', 'Parta Martin', 'Dokončení podlah', 3, 8, 'Ke schválení'],
    ['Z-044', '11-27', 'Parta Ondřej', 'Předání', 2, 4, 'Schváleno'],
    ['Z-045', '12-04', 'Montážní parta', 'Seřízení oken', 2, 4, 'Schváleno'],
    ['Z-046', '12-07', 'Parta Martin', 'Osazení sloupů', 3, 8, 'Ke schválení'],
  ].map(([p, date, team, task, peopleCount, duration, state], i) => ({
    id: 'H-' + (102 + i), p, date: dated(date), name: team + ' · ' + peopleCount + (peopleCount < 5 ? ' osoby' : ' osob'),
    task, start: '07:00', end: (7 + duration) + ':30', hours: peopleCount * duration, state, online: true, peopleCount,
  }));

  const changes = [
    { id: 'V-015', p: 'Z-035', name: 'Oprava podkladu pod severním parapetem', text: 'Při demontáži se odkryla uvolněná omítka. Oprava zahrnuje lokální penetraci a nový podklad.', price: 28500, days: 0, state: 'Schváleno', evidence: 'Potvrzení e-mailem od SVJ z 7. 12.', method: 'E-mail', signed: '2026-12-07', entry: 'D-085' },
    { id: 'V-016', p: 'Z-036', name: 'Servisní otvor v koupelně', text: 'Přístup k hlavnímu uzávěru bude větší kvůli hloubce instalační předstěny.', price: 6900, days: 0, state: 'Čeká na klienta', evidence: '', entry: 'D-092' },
    { id: 'V-017', p: 'Z-041', name: 'Výměna poškozené odtokové větve', text: 'Původní potrubí je v odkrytém úseku prasklé a nelze je napojit na novou šachtu.', price: 42000, days: 2, state: 'Čeká na klienta', evidence: '', entry: 'D-100' },
  ];

  const invoices = [
    ['Z-035', 'Záloha před montáží lešení', 728000, 'Zálohová', '11-23', 'Uhrazeno', '', '', '', 'FV-26098', '11-30'],
    ['Z-035', 'Převzetí lešení a příprava fasády', 432000, 'Dílčí', '12-10', 'Vystaveno', 'M1', '', 'Montáž a převzetí lešení, zakrytí vstupů a očištění podkladu.', 'FV-26108', '12-14'],
    ['Z-035', 'Vícepráce na severní fasádě', 28500, 'Dílčí', '12-17', 'Rozpracováno', '', 'V-015'],
    ['Z-036', 'Demontáže podkroví a odvoz suti', 215000, 'Dílčí', '12-11', 'Vystaveno', '', '', '', 'FV-26106', '12-07'],
    ['Z-036', 'Rozvody před zakrytím', 248000, 'Dílčí', '12-16', 'Rozpracováno', 'M1'],
    ['Z-037', 'Záloha na materiál pro rampu', 144000, 'Zálohová', '11-30', 'Uhrazeno', '', '', '', 'FV-26100', '12-03'],
    ['Z-038', 'Záloha před zahájením stavby dvojdomu', 869000, 'Zálohová', '12-21', 'Rozpracováno'],
    ['Z-039', 'Demontáž a dodávka krytiny', 485000, 'Dílčí', '12-08', 'Vystaveno', '', '', '', 'FV-26110', '12-18'],
    ['Z-039', 'Doplatek po přejímce střechy', 435000, 'Konečná', '12-21', 'Rozpracováno', 'M1'],
    ['Z-041', 'Záloha na zemní práce', 136000, 'Zálohová', '12-02', 'Uhrazeno', '', '', '', 'FV-26102', '12-07'],
    ['Z-042', 'Doplatek po přejímce bytu', 195000, 'Konečná', '12-15', 'Rozpracováno'],
    ['Z-044', 'Konečné vyúčtování zázemí', 384000, 'Konečná', '12-04', 'Uhrazeno', 'M1', '', '', 'FV-26103', '12-10'],
    ['Z-045', 'Konečné vyúčtování výměny oken', 145500, 'Konečná', '12-10', 'Vystaveno', 'M1', '', '', 'FV-26112', '12-28'],
    ['Z-045', 'Příprava účetních podkladů k výměně oken', 48200, 'Dílčí', '12-09', 'Předáno účetní', '', '', 'Montáž oken a kontrola spár po osazení.'],
  ].map(([p, title, amount, type, due, state, milestone = '', change = '', work = '', document = '', payDue = ''], i) => ({
    id: 'F-0' + (68 + i), p, title, amount, type, due: dated(due), state, milestone, change, work, document, payDue: payDue ? dated(payDue) : '',
  }));

  const shared = 'Sdíleno s dozorem';
  const documents = [
    ['Z-035', 'Smlouva o dílo – revitalizace', 'Smlouva', '11-20'],
    ['Z-035', 'Kladečský plán fasády', 'Projekt', '12-02', shared, '11-25'],
    ['Z-035', 'Protokol o převzetí lešení', 'Protokol', '11-30', shared],
    ['Z-035', 'Vzorkovník omítek pro SVJ', 'Podklad', '12-08'],
    ['Z-036', 'Výkres rozvodů podkroví', 'Projekt', '12-07', shared, '11-26'],
    ['Z-036', 'Soupis demontovaných konstrukcí', 'Podklad', '12-02'],
    ['Z-037', 'Výkres rampy a zábradlí', 'Projekt', '12-01', shared, '11-27'],
    ['Z-038', 'Situace pro vytyčení dvojdomu', 'Projekt', '12-04', shared],
    ['Z-039', 'Detaily napojení krytiny', 'Projekt', '12-03', shared],
    ['Z-040', 'Podklady pro rozvody ordinace', 'Projekt', '12-08'],
    ['Z-041', 'Schéma drenáže a šachet', 'Projekt', '12-01', shared],
    ['Z-042', 'Revizní zpráva elektroinstalace', 'Revize', '12-07', shared],
    ['Z-044', 'Předávací protokol zázemí', 'Protokol', '11-27', shared],
    ['Z-045', 'Předávací protokol výměny oken', 'Protokol', '12-04', shared],
    ['Z-046', 'Dílenský výkres sloupů', 'Projekt', '12-02', shared],
  ].map(([p, name, type, date, share = 'Interní', previous], i) => ({
    id: 'DOC-' + String(4 + i).padStart(2, '0'), p, name, type, date: dated(date), share,
    version: previous ? 2 : 1,
    versions: previous ? [{ version: 1, date: dated(previous), share: 'Interní' }] : [],
  }));

  const defects = [
    { id: 'VD-04', p: 'Z-035', name: 'Dočistit ostění u vstupu B', owner: lenka, due: '2026-12-10', done: false },
    { id: 'VD-05', p: 'Z-035', name: 'Opravit kryt průchodu u vchodu A', owner: lenka, due: '2026-12-07', done: true },
    { id: 'VD-06', p: 'Z-037', name: 'Doplnit kontrastní pás na horní podestu', owner: ondrej, due: '2026-12-11', done: false },
    { id: 'VD-07', p: 'Z-042', name: 'Opravit sokl u komory', owner: martin, due: '2026-12-10', done: false },
    { id: 'VD-08', p: 'Z-044', name: 'Vyměnit těsnění dveří šatny', owner: ondrej, due: '2026-12-02', done: true },
  ];
  const controls = [
    { id: 'KD-02', p: 'Z-035', date: '2026-12-10', name: 'Kontrola kotev fasády', text: 'Ověřit počet kotev u východního vstupu. Přizván technický dozor.' },
    { id: 'KD-03', p: 'Z-035', date: '2026-12-15', name: 'Schválení vzorku omítky', text: 'Vzorek porovnat s fasádou za denního světla společně se zástupcem SVJ.' },
    { id: 'KD-04', p: 'Z-036', date: '2026-12-15', name: 'Kontrola před zakrytím rozvodů', text: 'Zkontrolovat těsnost a zakreslit skutečné trasy do výkresu.' },
    { id: 'KD-05', p: 'Z-037', date: '2026-12-09', name: 'Měření sklonu rampy', text: 'Zapsat měření podélného a příčného sklonu a přiložit fotodokumentaci.' },
    { id: 'KD-06', p: 'Z-039', date: '2026-12-16', name: 'Kontrola odvodnění střechy', text: 'Prověřit napojení žlabů a průchodnost svodů před přejímkou.' },
  ];
  const handovers = [
    { p: 'Z-044', person: 'Viktor Benda, správce areálu', date: '2026-11-27', proof: 'PP-044 · podepsáno oběma stranami', pending: 'VD-08' },
    { p: 'Z-045', person: 'Alena Moravcová, ředitelka MŠ', date: '2026-12-04', proof: 'PP-045 · podepsáno oběma stranami', pending: '' },
  ];
  const sitePhotos = [
    { p: 'Z-031', date: '2026-12-07', phase: 'Hrubá stavba', photoNote: 'Ilustrační pohled na průběh hrubé stavby.', photos: [{ name: 'Hrubá stavba – ilustrační fotografie', url: '../assets/hruba.webp' }], online: true },
    { p: 'Z-039', date: '2026-12-07', phase: 'Klempířské práce', photoNote: 'Ilustrační fotografie střechy.', photos: [{ name: 'Střecha – ilustrační fotografie', url: '../assets/strecha.jpg' }], online: true },
  ];
  const audit = [
    { date: '8. 12.', text: 'Lenka Müllerová uložila zápis ke kotvení fasády.' },
    { date: '8. 12.', text: 'Podklad k výměně oken byl předán účetní.' },
    { date: '7. 12.', text: 'SVJ potvrdilo opravu podkladu na zakázce Z-035.' },
    { date: '4. 12.', text: 'Mateřská škola převzala dokončenou výměnu oken.' },
  ];
  const cennik = [
    ['Montáž fasádního lešení', 'm²', 128, 187],
    ['Penetrace podkladu', 'm²', 34, 62],
    ['Montáž fasádní izolace', 'm²', 470, 680],
    ['Tenkovrstvá fasádní omítka', 'm²', 310, 495],
    ['Sádrokartonový podhled', 'm²', 540, 790],
    ['Položení tepelné izolace v podkroví', 'm²', 415, 630],
    ['Elektroinstalační práce', 'hod.', 525, 815],
    ['Jádrové vrtání', 'ks', 850, 1290],
    ['Montáž oplechování atiky', 'bm', 390, 610],
    ['Montáž okapového žlabu', 'bm', 340, 530],
    ['Položení drenážní trubky', 'bm', 210, 350],
    ['Ruční výkop', 'm³', 1150, 1730],
    ['Výkop minibagrem', 'hod.', 820, 1190],
    ['Osazení betonového obrubníku', 'bm', 460, 690],
    ['Osazení a seřízení okna', 'ks', 1820, 2850],
    ['Malba interiéru ve dvou vrstvách', 'm²', 85, 145],
  ].map(([name, unit, cost, price]) => ({ name, unit, cost, price }));

  return { projects, leads, offers, entries, hours, changes, invoices, documents, defects, handovers, controls, sitePhotos, audit, cennik };
})();
