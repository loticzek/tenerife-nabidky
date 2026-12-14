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

**2026-12-14 22:14** (odpovědi PO na otázky k dávce 2; dávka 2 už běží, změny proto až v dávce 3)
- Adresa kanceláře REMAX West: platí **nám. Karla IV. 157, Nejdek** (jak je ve webu); Chodov z jejich webu se nepoužije.
- Pozadí panelu filtrů: PO uložil `_podklady/remax-west/bg-filter.webp` → v dávce 3 do `data/brand/` a do
  `.rw-filtr-panel` (modrá + obrázek dole uprostřed, jako jejich `list.min.css`).
- Provozovatel webu ve variantě Claude: zatím (předběžně) **BeDeko s.r.o.** → v dávce 3 do patičky varianty Claude
  řádek o provozovateli, bez loga a značky REMAX West.

**2026-12-14 noc — dávka 2 (návrh Clauda podle požadavku PO z 20:54, „Běžná dávka“)**
- Přepínač variant: `?varianta=claude|remax` v adrese, volba se pamatuje v cookie `tn_varianta` (180 dní, HttpOnly,
  SameSite=Lax, `Vary: Cookie`), výchozí je Claude. Lišta „Varianta vzhledu: Claude | REMAX West“ je nad hlavičkou
  výpisu i detailu obou variant (PHP, místo `%%TN_PREPINAC%%`), zachová filtry a číslo nabídky. Po výběru Robertem se
  lišta i nevybraná varianta odstraní.
- **Varianta REMAX West** = věrná kopie výpisu z podkladů (`_podklady/remax-west`, hodnoty z jejich CSS: modrá #0c284b,
  červená #ff1100, Montserrat, šířka 1400 px, karty 3 vedle sebe se štítkem a bílým rámečkem přes fotku). Bez
  JavaScriptu: „Skrýt podrobný filtr“ a „Další parametry“ přes `details`, menu na mobilu zaškrtávátkem, „Zobrazit další“
  = strana N ukáže prvních N × 12 nabídek a skočí na první novou. Data do jejich filtrů: Typ nabídky = Prodej / Prodej
  i prodané, Lokalita = zaškrtávátka (nově víc lokalit najednou, `lokalita[]`), Další parametry = cena od–do a ložnice.
  Řazení „od nejstarší“ přibylo i ve variantě Claude.
- Detail ve variantě REMAX West má hlavičku a patičku REMAX West, obsah stejný jako Claude; věrnou kopii detailu
  (podklad je v `_podklady`) až když Robert vybere REMAX West.
- Odchylky od remax-west.cz (k potvrzení PO): pozadí panelu filtrů bez obrázku města (`bg-filter.webp` není
  v podkladech); patička bez telefonů (kontakt beze změny); adresa kanceláře z RSH (nám. Karla IV. 157, Nejdek), jejich
  web uvádí Karlovarská 288, Chodov; místo „Webové stránky vytvořilo Poski.com“ provozovatel BeDeko; bez Google
  Překladače; menu a odkazy patičky vedou na remax-west.cz.
- Logo REMAX West ve variantě REMAX: SVG z jejich stránky v `data/brand/remax-logo.svg`. Build ho vloží jako `data:` URL,
  při nasazení musí CSP mít `img-src 'self' data: https://media.canarexreal.com`.
- **Varianta Claude za Roberta osobně:** hlavička „Robert Benoni / Nemovitosti na Tenerife“, patička Robert Benoni,
  west@re-max.cz a věta o CanarexReal; bez loga, adresy a provozovatele REMAX West. Údaje provozovatele webu doplnit,
  až PO rozhodne, pod kým web poběží.
- Testy dávky 1 upravené jen tam, kde dávka 2 mění chování (hlavička, patička, titulek výpisu, index/nabidka.php,
  `tn_parametry` má klíč `lokality`); REMAX prvky hlídá `tests/davka-02`.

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

**Dávka 2 (2026-12-14, spuštěna PO, běh 22:37):** varianta REMAX West (věrná kopie) + přepínač, varianta
Claude za Roberta osobně. 21 úkolů T02-01 až T02-21, všechny s přesným kódem od Clauda (HTML výstup hlídaný testem,
vizuální CSS). Řetězy: PHP T02-01 → 02 → 03 → 04; vzhled Claude T02-09 → 12 a T02-09 → 13; REMAX T02-16 → 17 → 18 →
19 a T02-18 → 20; ostatní nezávislé. Testy `tests/davka-02/` (+ `integrace-varianty.test.mjs` jen v celých testech),
`smoke.toml` doplněn o 2 stránky REMAX West. Redcheck (skutečný `runner.py`, Linux) 21/21 červených, bez nálezů lintu;
vzorové řešení: akceptace 21/21 zelených, po sloučení 121 testů, `astro check` 0 chyb, staging build + verify OK,
smoke 4/4. Mapa, formulář a nasazení se posouvají do dávky 3.
Výsledek běhu 22:37: 21/21 hotovo napoprvé (gemma ~13 min), zelená; zkušební sloučení bez konfliktů, 121/121 testů
za 6 s, smoke 4/4. Pre-review 1 nález u T02-04 (chybí require pro `tn_remax_razeni_html`) je falešný: funkce je
v `render-remax-filtry.php`, které výpis načítá. **B2 nesloučeno:** celé testy na `atlas/integration` (22:36, hned po
pre-review gpt-oss:20b) 23 z 121 neprošlo, všechny na limit 5 s u testů spouštějících PHP (43 s místo 6 s), stejný
kód 22:27 prošel celý → přetížené PC, ne chyba kódu. Sloučí PO ručně (PLAYBOOK, krok 5). Do dávky 3: delší
`testTimeout` pro PHP testy, ať B2 nepadá na zátěži.

**Dávka 1 (2026-12-14, schválena a spuštěna PO 20:42):** základ webu a nabídky. 24 úkolů T01-01 až T01-24, všechny
s přesným kódem od Clauda (PLAYBOOK B3: bezpečnost, HTML výstup hlídaný testem, převzaté soubory z RSH).
Řetězy: PHP T01-01 → 02 → 03 → 04 → 05 a T01-01 → 06 → 07; vzhled T01-13 → 14 → … → 21; ostatní nezávislé.
Testy `tests/davka-01/` (+ `integrace.test.mjs` jen v celých testech), pomocníci `tests/helpers/`, uložené odpovědi
API `tests/fixtures/canarex/` (16 nabídek, 3 detaily). Redcheck (skutečný `runner.py`, Linux) 24/24 červených, bez
nálezů lintu. Vzorové řešení úkol po úkolu na své větvi 24/24 zelených; po sloučení 77 testů, `astro check` 0 chyb,
staging build + verify OK, smoke 2/2 (Linux, `smoke.toml` pro Windows spouští build + `php -S` s uloženými daty).
Výsledek běhu 20:56: 24/24 hotovo napoprvé, zelená, B2 sloučeno a odesláno. Pre-review 2 nálezy u T01-09
(přejmenovaná konstanta, prefix adresy fotek s lomítkem) jsou falešné: kód je konzistentní a testy prošly.
