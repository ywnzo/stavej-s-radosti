# Interní portál Stavěj s radostí

Podklad pro návrh rozhraní podle implementační studie v1.0 z prosince 2026, zejména kapitol 3, 5, 6, 7 a 11. Studie je návrh k připomínkám. Rozložení, názvy obrazovek a ukázkový průchod níže jsou návrhová rozhodnutí.

## Jak je systém uspořádaný

Portál se otevírá na **Dashboardu** podle role. **Projekty** jsou stálý vstup k projektovým datům a dají se hledat podle názvu, místa, čísla nebo klienta a filtrovat podle stavu. Otevření projektu vede přímo do **Stavebního deníku**. Záhlaví ukazuje identitu, etapu a stav projektu. Hlavní navigace po otevření projektu zobrazí jeho sekce v jednom seznamu pod názvem projektu a vede přímo do deníku, fotek, vad a kontrol, docházky, přehledu, harmonogramu, víceprací, dokumentů, předání a financí podle oprávnění. Dokumenty a přejímky lze otevřít také přímo ze stavebního deníku podle oprávnění. Na jedné stránce **Finance** jsou rozpočet, platební kalendář a fakturační podklady projektu. Při otevření projektu nahradí projektové odkazy firemní menu. **Zpět** vrátí uživatele na seznam projektů. Na telefonu otevírá tlačítko **Menu** právě dostupné sekce. Přehled projektu soustřeďuje klienta, adresu, odpovědnou osobu, nejbližší milník, otevřené úkoly a vady. Role s přístupem k financím vidí také náklady a fakturační podklady.

Na telefonu vidí stavbyvedoucí v **Dnes na stavbách** přidělené aktivní projekty a stav jejich denních zápisů. Uvnitř konkrétního projektu otevře z deníku **Dnes na stavbě** a rovnou zapíše provedenou práci, přidá fotku nebo zaznamená příchod či odchod party. Nový denní zápis začíná textem a fotkami. Předvyplněné datum, etapa, počasí a přítomní se dají upravit v podrobnostech.

### Archiv stavebního deníku

V deníku projektu je **Archiv deníku**. Uživatel vybere období, otevře náhled chronologického výpisu včetně fotek u zápisů a může jej vytisknout nebo uložit do PDF. Zápisy čekající na synchronizaci se do výpisu nezahrnují. Náhled uvádí jejich počet, pokud jsou ve zvoleném období.

Vedení a stavbyvedoucí mohou uložit kopii výpisu, ve které zůstane období, obsah zápisů, jejich fotky, autor archivace a čas uložení. Kopii lze znovu otevřít a vytisknout. Externí dozor má přístup pouze k výpisům obsahujícím výhradně zápisy sdílené s dozorem. V HTML prototypu je soukromí podle rolí simulované a výpisy zůstávají v úložišti prohlížeče. Pro nasazení studie počítá se sdíleným úložištěm a ověřením právních náležitostí a archivace.

Na dashboardu se grafy a hodnoty počítají z aktuálních záznamů prototypu. Vedení má porovnání smluvních cen a evidovaných nákladů s filtrem stavu projektu a obchodní pipeline. Obchod vidí také zdroje poptávek, účetní částky podle stavu podkladů. Na stavbě mají přednost přímé akce pro dnešní zápis, fotky a docházku.

| Výchozí pohled | Co má být po přihlášení po ruce |
| --- | --- |
| Vedení | Změny čekající na rozhodnutí, nové poptávky, fakturační podklady a otevřené vady. Vedle jsou nejbližší milníky a aktivní projekty. |
| Obchod a rozpočtář | Další krok u otevřených poptávek podle termínu a nabídky rozpracované nebo čekající na odpověď. |
| Projektová příprava | Úkoly, vady a nejbližší milníky napříč projekty. |
| Stavbyvedoucí a mistr | Přidělené stavby, další krok v deníku nebo docházce, rychlá fotka a výkazy k vyřízení. |
| Administrativa a účetní | Fakturační fronta, schválené výkazy k exportu a výkazy čekající na kontrolu. Podklady odkazují na projekt. |
| Externí dozor | Přidělené projekty a sdílené záznamy v rozsahu oprávnění. |

Pořadí práce vychází z problémů v kapitolách 2.2, 3.2, 5.13 a 5.14. Výchozí obrazovky jsou návrhem podle uvedených rolí. Jejich praktické pořadí a názvy se mají ověřit s pracovníky firmy v pilotu.

## První verze

| Oblast studie | Obrazovky a práce |
| --- | --- |
| M1 Poptávky | Seznam a obchodní nástěnka. Detail s kontaktem, zdrojem, podklady, komunikací, odpovědnou osobou, fází a příštím krokem. Příjem z webu a e-mailu nebo ruční záznam telefonátu. Duplicity, souhlasy a důvody prohry. |
| M2 Rozpočty a nabídky | Ceník, šablony, položky po etapách, množství, ceny, rezerva a DPH. Verze, porovnání, import podkladů, interní schválení, výstup nabídky, odeslání a přijetí. Převod přijaté nabídky na zakázku. |
| M3 Zakázky | Seznam, karta zakázky, tým, adresa, úkoly a Ganttův diagram podle § 5.3. V grafu se etapy a milníky přidávají a upravují společně. Pruh nebo milník jde posunout myší, dotykem či šipkami, okraje pruhu mění začátek a konec. Kliknutí otevře editor. Etapa může mít přiřazenou partu nebo subdodavatele. Graf označuje překrývající se nedokončené etapy se shodným přiřazením ve viditelných projektech. Nejbližší nesplněný milník se promítá do přehledu projektu a firmy. Vazba na platby, rizika a předání patří do řešení podle studie. |
| M4 Deník a dokumentace | Denní zápisy s kontextem, fotky a anotace, kontrolní dny, vady s odpovědností a termínem, vstup oprávněného dozoru. Dokumentace s verzemi, protokoly, podpis při přejímce, export a archiv. |
| M5 Docházka | Příchod a odchod na stavbě, záznam celé party, rozpad hodin na zakázku a činnost. Kontrola, vrácení k doplnění, schválení a export mzdových podkladů. |
| M6 Vícepráce | Změnový list ze zápisu nebo ručně. Popis, fotky, ocenění a dopad na termín. Doložení podpisu na místě nebo elektronického potvrzení. Schválený dopad promítnout do rozpočtu, milníků a fakturace. |
| M7 Fakturace, základ | Platební kalendář, zálohové, dílčí a konečné podklady. Vazba na milník a vícepráce. Kontrola, předání účetnímu systému a stav dokladu či úhrady. |
| M13 Přehledy, základ | Vedení vidí termíny a finance, obchodník stav poptávek, stavbyvedoucí vlastní zakázky a úkoly, účetní podklady k fakturaci a docházce. |
| Mobilní práce a přístup | Režim bez signálu pro deník, fotky a docházku. Stavy rozpracováno, uloženo v zařízení, synchronizuje se, synchronizováno a vyžaduje zásah. Správa lidí, rolí, přiřazení k zakázkám, externího sdílení a audit změn. |

## Pracovní toky

1. **Obchod.** Poptávka přistane v CRM včetně podkladů. Obchodník převezme odpovědnost, naplánuje kontakt nebo zaměření a založí rozpočet. Poptávky se v seznamu a na nástěnce berou ze stejné evidence. Na nástěnce lze přesunout kartu přetažením úchytu nebo tlačítkem Přesunout. Změna se zaznamená do historie, při prohře lze doplnit důvod. Zakázka se zakládá z přijaté nabídky a přebírá klienta, místo a rozpočet. Původní verze nabídky zůstane dohledatelná.
2. **Příprava a realizace.** Projektový manažer přiřadí tým, rozloží zakázku na etapy a určí milníky. Stavbyvedoucí otevře dnešek, zkontroluje docházku a zapíše provedené práce. Kancelář uvidí záznam po synchronizaci. Vadu lze předat k nápravě s odpovědnou osobou a termínem.
3. **Změna rozsahu.** Stavbyvedoucí založí návrh ze zápisu. Oprávněný pracovník doplní cenu a dopad na termín. Klient potvrdí konkrétní verzi změny na místě nebo elektronicky. Kancelář vidí potvrzení a může změnu zahrnout do fakturačního podkladu. Pokud se mění cena nebo rozsah, vzniká nová verze k potvrzení.
4. **Docházka a mzdy.** Mistr ráno uloží příchod, počet lidí a činnost. Denní zápis převezme údaj o partě. Při odchodu doplní čas a přestávku. Z toho se spočítají celkové hodiny party a po synchronizaci vznikne podklad ke schválení stavbyvedoucím. Účetní exportuje schválené výkazy. Chybný nebo neúplný výkaz lze vrátit k opravě s důvodem.
5. **Fakturace a předání.** V celofiremní agendě účetní nejdřív vybere projekt. Při založení podkladu z projektu se projekt převezme automaticky. Vybraný milník může předvyplnit název a termín podkladu. Na uložený podklad se dá přejít z projektového platebního kalendáře, celofiremního seznamu i z navázaného milníku v Ganttu. V prototypu se stav předání účetní a úhrada zadávají ručně. K předání stavby patří seznam vad, záznam o přejímce a sada dokumentů. Otevřené vady zůstávají dohledatelné i po předání.

## Role a rozhodnutí k potvrzení

- **Vedení** sleduje provoz a schvaluje. **Obchod a rozpočtář** spravují poptávky a nabídky. **Přípravář a projektový manažer** plánují a koordinují. **Stavbyvedoucí a mistr** pracují hlavně na přidělených zakázkách. **Administrativa a účetní** zpracují podklady a doklady. Oprávnění vyplývá z role i konkrétní zakázky. Klient a dozor dostávají vymezený přístup.
- Před realizací ověřit, kdo schvaluje nabídky a změny, jak se eviduje podpis nebo elektronické potvrzení, kdy lze uzavřít zápis, jak se řeší souběžné offline úpravy a které dokumenty se sdílejí. Studium právních náležitostí a archivace deníku je samostatný krok původní studie.
- Ověřit konkrétní účetní a mzdový software, formáty rozpočtů, pravidla pro ceny a DPH, údaje, které se z veřejného formuláře skutečně přebírají, a seznam rolí v pilotu. Produkce také potřebuje přihlášení s MFA, audit, řízené sdílení, zálohování a ověřené obnovení dat podle studie.

## Rozšíření po pilotu

M8 Nákup a sklad zahrnuje požadavek ze stavby, schválení, objednávku, příjem, výdej a inventuru. M9 Technika řeší rezervace, předání, revize a náklady. M10 Subdodavatelé přidává databázi, přidělené práce, doklady a hodnocení. M12 Servis pokrývá reklamaci, záruku, přidělení a uzavření. Následuje pokročilý reporting a podle potřeby M14 Personalistika. Plný klientský portál M11 je pozdější navazující rozhraní. V návrhu prvního interního systému je potřebné pouze zachycení výsledku klientského schválení vícepráce.

## Co lze projít v HTML

Ukázka spojuje jednu existující stavbu a jednu novou poptávku. Lze projít převod nabídky na zakázku, zápis a fotku bez signálu, schválení výkazu, schválení vícepráce a založení fakturačního podkladu. Přepínač rolí a síťového stavu slouží k demonstraci. Stav se mění v otevřené stránce. Údaje, soubory a integrace jsou ukázkové.

## Zbývající mezery mezi studií a ukázkou

- **Milník → fakturace.** Ukázka umí založit podklad ručně nebo ze schválené vícepráce. Dokončení platebního milníku zatím samo nepředá práci účetnímu. Chybí kontrola soupisu prací a viditelný stav převzetí podkladu účetním systémem.
- **Vícepráce → rozhodnutí klienta.** Interní uživatel ukládá doklad o schválení. Ukázka nepokrývá samotné předložení oceněné verze klientovi, její vrácení k doplnění ani podpis na tabletu.
- **Spolehlivost na stavbě.** Fronta zápisů, fotek a docházky simuluje čekání na síť v otevřené stránce. Pro pilot je potřeba ověřit obnovu rozepsané práce po zavření aplikace, opakování neúspěšné synchronizace a chování při souběžných úpravách.
