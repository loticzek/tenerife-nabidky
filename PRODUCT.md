# Tenerife nabídky (pracovní název) — PRODUCT.md

Zdroj: zadání PO 2026-12-14 (`_podklady/zadani-2026-12-14.md`), převedl Claude 2026-12-14. Rozhodnutí a jejich historie: `DECISIONS.md`.

## Co a proč

Web pro Roberta (REMAX West, klient realitnisuperhrdina.cz), který ukazuje aktuální nabídky nemovitostí na Tenerife od
partnera CanarexReal (canarexreal.com) a vede zájemce k Robertovi. Nabídky se berou automaticky z API Canarex, takže web
nikdo ručně neaktualizuje: nové a prodané nabídky se projeví do týdne bez nasazení.

## Pro koho

- Zájemci z Česka (a Slovenska) o koupi nemovitosti na Tenerife: druhý domov, investice, zimování.
- Robert: dostává poptávky k nabídkám a posílá klientům odkaz na web nebo na konkrétní nabídku.

## Rozsah první verze

| Část | Dávka | Stav |
|---|---|---|
| Výpis nabídek s filtry (typ, lokalita, cena od–do, ložnice, řazení, „Zobrazit i prodané“) a stránkováním | 1 | hotovo |
| Detail nabídky: galerie, popis, parametry, vybavení, odkaz pro sdílení s fotkou, kontakt na Roberta (zatím e-mail) | 1 | hotovo |
| Kostra a vzhled převzaté z RSH (brand REMAX West, hlavička, patička, 404, staging build) | 1 | hotovo |
| Dvě varianty vzhledu s přepínačem, Robert vybere: „REMAX West“ (věrná kopie výpisu remax-west.cz) a „Claude“ (dávka 1, za Roberta osobně) | 2 | hotovo |
| Mapa nabídek (výpis i detail), Leaflet + OpenStreetMap | 3 | hotovo |
| Poptávkový formulář u nabídky + upozornění e-mailem Robertovi, stránka o ochraně údajů (převzato z RSH) | 3 | hotovo |
| Nasazovací sada: staging FORPSI `staging.martinkosar.cz/tenerife-nabidky/` (web.config, CSP pro fotky Canarex a mapu) | 3 | hotovo |
| Po výběru varianty: odstranit přepínač a nevybranou variantu (u REMAX West i věrná kopie detailu) | po výběru Robertem | čeká |
| Správa poptávek `/sprava/` (převzato z RSH) | 4 | hotovo |
| Společné přihlášení do správy s RSH, fotka a telefon Roberta v detailu | 5 | hotovo |
| Oprava přechodu ze správy RSH, náhledové fotky při sdílení a odkazu v e-mailu na FORPSI | 6 | hotovo |
| Zmenšené náhledy fotek (první stránka výpisu má 8,6 MB fotek) | 7 | připraveno |
| Makléř a formulář podle remax-west.cz, při chybě odeslání zůstanou údaje vyplněné | 7 | připraveno |
| Bez zmínek o CanarexReal, fotky přes náš server (`foto.php` s mezipamětí), REMAX West výchozí + věrná kopie detailu | 4 | hotovo |
| Ostrý web na Active24 na doméně od Roberta, sitemap nabídek | 4+ | čeká na doménu |

## Mimo rozsah (teď)

- Vlastní správa nabídek: zdrojem pravdy je Canarex, web nabídky jen zobrazuje.

- Jiné jazyky než čeština, přihlášení zájemců, oblíbené nabídky, platby.
- Ceny v Kč (API má kurz, lze doplnit později).

## Hranice

- **Data:** veřejné nabídky z neoficiálního API Canarex. Canarex o webu ví a souhlasí (PO 2026-12-14); doporučeno, aby
  potvrdil i používání API a dal vědět o změnách. Web se ptá API jen ze serveru: seznam nejvýš jednou týdně, detail jen
  u nabídky, která je v seznamu.
- **Osobní údaje:** poptávkový formulář od dávky 3 jako RSH: úložiště mimo web (zamčené), mazání po 12 měsících,
  upozornění e-mailem Robertovi, správce BeDeko s.r.o.; text o ochraně údajů schvaluje Robert.
- **Obsah:** texty webu navrhuje Claude, schvaluje PO a Robert. Popisy nabídek se přebírají z Canarex beze změny.
- **Produkce:** nasazuje jen PO (ikona v dashboardu). Staging je vždy `noindex`. Pracovní název na webu
  „Nemovitosti na Tenerife“ se změní, až PO dodá název a doménu (slug `tenerife-nabidky` zůstává).
