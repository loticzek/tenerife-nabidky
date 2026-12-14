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
| Dvě varianty vzhledu s přepínačem, Robert vybere: „REMAX West“ (věrná kopie výpisu remax-west.cz) a „Claude“ (dávka 1, za Roberta osobně) | 2 | připraveno |
| Mapa nabídek (výpis i detail) | 3 | plán |
| Kontaktní formulář u nabídky + upozornění e-mailem Robertovi, stránka o ochraně údajů (převzato z RSH) | 3 | plán |
| Nasazovací sada: staging FORPSI `staging.martinkosar.cz/tenerife-nabidky/` (.htaccess/web.config, CSP pro fotky Canarex) | 3 | plán |
| Po výběru varianty: odstranit přepínač a nevybranou variantu (u REMAX West i věrná kopie detailu) | 3 | plán |
| Správa kontaktů (převzato z RSH) | 4 | plán |
| Ostrý web na Active24 na doméně od Roberta, sitemap nabídek | 4+ | čeká na doménu |

## Mimo rozsah (teď)

- Vlastní správa nabídek: zdrojem pravdy je Canarex, web nabídky jen zobrazuje.
- Kopírování fotek na náš hosting (jen se svolením Canarex); fotky se načítají z `media.canarexreal.com`.
- Jiné jazyky než čeština, přihlášení zájemců, oblíbené nabídky, platby.
- Ceny v Kč (API má kurz, lze doplnit později).

## Hranice

- **Data:** veřejné nabídky z neoficiálního API Canarex. Canarex o webu ví a souhlasí (PO 2026-12-14); doporučeno, aby
  potvrdil i používání API a dal vědět o změnách. Web se ptá API jen ze serveru: seznam nejvýš jednou týdně, detail jen
  u nabídky, která je v seznamu.
- **Osobní údaje:** dávka 1 žádné nesbírá (kontakt je odkaz na e-mail). Formulář od dávky 2 jako RSH: úložiště mimo web,
  upozornění e-mailem Robertovi, texty o údajích schvaluje Robert.
- **Obsah:** texty webu navrhuje Claude, schvaluje PO a Robert. Popisy nabídek se přebírají z Canarex beze změny.
- **Produkce:** nasazuje jen PO (ikona v dashboardu). Staging je vždy `noindex`. Pracovní název na webu
  „Nemovitosti na Tenerife“ se změní, až PO dodá název a doménu (slug `tenerife-nabidky` zůstává).
