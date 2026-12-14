# Tenerife nabídky (pracovní název) — DECISIONS.md

Rozhodnutí produktu a souhrny dávek (nejnovější nahoře). Zapisuje Claude.

## Rozhodnutí PO

**2026-12-14 večer** (odpovědi PO na otázky Clauda)
- Značka: web zatím vystupuje jako **Robert osobně**, ne pod značkou REMAX West. Dávka 1 má v hlavičce a patičce logo
  a údaje kanceláře REMAX West (už běží) → v dávce 2 přepnout na Roberta osobně (bez loga REMAX); barvy a písmo zůstávají,
  dokud PO nerozhodne jinak.
- Prodané nabídky zatím skryté se zaškrtávátkem „Zobrazit i prodané“; co s nimi dál, rozhodne PO později.
- Kontakt zatím beze změny (e-mail west@re-max.cz, bez telefonu a fotky).
- **Dávka 2, požadavek PO (upřesněno 20:54):** dvě varianty výpisu s přepínačem, Robert si vybere jednu:
  **varianta „REMAX West“** = věrná kopie https://www.remax-west.cz/reality/vse/ (vzhled, rozložení, filtry, karty
  i značka, jak je na jejich webu) a **varianta „Claude“** = výpis z dávky 1. „Robert osobně“ platí pro variantu Claude.
  Podklady od PO v `_podklady/remax-west/`: uložená stránka výpisu „Vše _ Nemovitosti _ REMAX West.html“ a detailu
  „Prodej bytu 2+1 … Rooseveltova 654 _ REMAX West.html“ (HTML, CSS, obrázky) + `dekstop_náhled.jpg`, `mobile_náhled.jpg`.
  Výpis RE/MAX: nadpis „Nabídka nemovitostí“, modrý panel filtrů (Typ nabídky, Typ nemovitosti, Lokalita zaškrtávátky
  s počty, Další parametry, červené „HLEDAT NABÍDKY (N)“), řazení záložkami, karty se štítkem „Prodej, Byty“, cena velkým
  písmem. Stránku remax-west.cz Claude sám nenačítá (ochrana proti robotům Anubis), pracuje jen z podkladů.
- Dávka 1 spuštěna PO 2026-12-14 ve 20:42.

**2026-12-14** (zadání PO, `_podklady/zadani-2026-12-14.md`)
- Pracovní název a slug `tenerife-nabidky` schváleny; název webu a doménu dodá PO později.
- Canarex o webu ví a souhlasí. Kontaktní osoba pro zájemce je zatím Robert (poptávky jdou jemu).
- Canarex mění nabídky v pátek; stačí obnova dat jednou týdně o víkendu, denní hlídání netřeba.
- Rozsah: výpis s filtry, detail, mapa, kontaktní formulář s upozorněním e-mailem (jako RSH). Data přes PHP na hostingu
  s mezipamětí (nové a prodané nabídky bez nasazení).
- Vzhled: výpis RE/MAX West (remax-west.cz/reality/vse/), brand guide RE/MAX 2026 a loga z RSH; další podklady z webu
  RE/MAX dodá PO, když budou potřeba.
- Nasazení jako RSH: staging `staging.martinkosar.cz/tenerife-nabidky/` (FORPSI), pak ostrý web na Active24, až Robert
  dodá doménu. Postup práce jako RSH (ATLAS runner, dávky, B2, nasazení ikonou PO).
- Z RSH převzít kód a konfiguraci (kostra, formulář, správa kontaktů, nasazení, testy), ne kvíz a náborové texty.

## Technická rozhodnutí (Claude, 2026-12-14)

- **Architektura:** Astro staví vzhled a šablony (`src/pages/sablony/`), PHP do nich vkládá výpis a detail
  (`public/index.php`, `public/nabidka.php`). Důvod: stránky jsou hotové HTML (vyhledávače, náhled s fotkou při sdílení
  na sítích), filtry fungují bez JavaScriptu, logika se dá testovat v PHP a smoke test je deterministický.
- **API Canarex** (ověřeno 2026-12-14): `GET /listings?limit=200&page=N` (víc než 200 API odmítne), 254 nabídek
  (164 na prodej, 87 prodáno, 3 rezervováno); detail `GET /listings/<číslo nabídky>`; popis v ProseMirror JSON
  (odstavce, tučné, kurzíva, seznamy). Fotky jen `https://media.canarexreal.com/…` (~110 kB).
- **Obnova dat bez cronu:** platí stažená kopie do poslední soboty 3:00 (Praha); první návštěva po hranici stáhne
  seznam znovu (zámek, ostatní mezitím dostanou starou kopii). Když API neodpoví, web ukazuje poslední kopii a znovu
  zkusí nejdřív za hodinu. Detail se stahuje jen u nabídky ze seznamu (žádné dotazy na libovolná čísla) a obnovuje se
  stejně. Nezávisí na hostingu (FORPSI staging je IIS, Active24 Apache).
- **Mezipaměť:** složka `tenerife-data` o dvě úrovně nad `lib/` (na Active24 mimo `/web`; na stagingu
  `/www/staging/tenerife-data`, jsou v ní jen veřejné nabídky), přepsat jde proměnnou `TN_DATA_DIR`. Uzamčení složky
  (.htaccess/web.config) v dávce nasazení.
- **Výpis:** výchozí jen „Na prodej“ a „Rezervováno“, prodané zaškrtávátkem „Zobrazit i prodané“; 12 nabídek na stránku;
  řazení nejnovější / cena / plocha. Lokality sjednocené tabulkou zápisů (např. 6 zápisů Playa de las Américas).
- **Fotky** odkazem z `media.canarexreal.com` (nekopírujeme); jiné adresy obrázků z API se zahodí. Při nasazení
  povolit v CSP `img-src https://media.canarexreal.com`.
- **Kontakt v dávce 1:** odkaz `mailto:west@re-max.cz` s předmětem „Zájem o nabídku <číslo>“; formulář v dávce 2.
- **Brand z RSH:** barvy, písmo Montserrat a loga REMAX West. Binární soubory jsou v `data/brand/` (agent je nemění,
  runner je uloží s řídicími soubory), Astro je importuje do buildu. Pracovní název na webu „Nemovitosti na Tenerife“.
- **PHP bez mbstring/ctype** (na PC PO nemusí být zapnuté); ověřeno během testů s `php -n` (bez rozšíření).
- **node_modules** zkopírovány z RSH (stejný `package-lock.json`), `npm ci` na PC netřeba.
- Texty webu (úvod, patička, detail, 404) jsou návrh Clauda; schvaluje PO a Robert před spuštěním.

## Dávky

**Dávka 1 (2026-12-14, schválena a spuštěna PO 20:42):** základ webu a nabídky. 24 úkolů T01-01 až T01-24, všechny
s přesným kódem od Clauda (PLAYBOOK B3: bezpečnost, HTML výstup hlídaný testem, převzaté soubory z RSH).
Řetězy: PHP T01-01 → 02 → 03 → 04 → 05 a T01-01 → 06 → 07; vzhled T01-13 → 14 → … → 21; ostatní nezávislé.
Testy `tests/davka-01/` (+ `integrace.test.mjs` jen v celých testech), pomocníci `tests/helpers/`, uložené odpovědi
API `tests/fixtures/canarex/` (16 nabídek, 3 detaily). Redcheck (skutečný `runner.py`, Linux) 24/24 červených, bez
nálezů lintu. Vzorové řešení úkol po úkolu na své větvi 24/24 zelených; po sloučení 77 testů, `astro check` 0 chyb,
staging build + verify OK, smoke 2/2 (Linux, `smoke.toml` pro Windows spouští build + `php -S` s uloženými daty).
