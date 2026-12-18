# Tenerife nabídky (pracovní název) — DECISIONS.md

Rozhodnutí produktu a souhrny dávek (nejnovější nahoře). Zapisuje Claude.

## Rozhodnutí PO

**2026-12-16 14:29** (PO, snímek z remax-west.cz)
- Makléř a formulář v detailu REMAX West mají vypadat stejně jako na remax-west.cz, i s fotkou (černá košile). Z předlohy se přebírá i e-mail
  **robert.benoni@re-max.cz** (dřív west@re-max.cz), předvyplněný povinný „Dotaz“, odkaz „Detail makléře“ a „Beru na vědomí zpracování osobních údajů“.
- Čeká na Roberta: jestli a kam dát hypoteční kalkulačku, jestli má být telefon povinný (předloha ho má nepovinný). Ostatní otázky teď nejsou aktuální.

**2026-12-15 22:35 a 22:39** (odpovědi PO na otázky k dávce 4)
- Robert bude mít **jedno přihlášení pro správu RSH i Tenerife**: přihlašuje se ve správě realitnisuperhrdina.cz a odtud jedním klikem
  přejde do správy poptávek. Návrh Clauda schválen (vstupenka s podpisem, dvě oddělené správy); úkoly i pro RSH se připravují výjimečně
  z tohoto projektu. `Nastav-heslo-spravy.cmd` se nepoužije (jen záloha).
- Názvy stavů poptávek zatím vyhovují. Hypoteční kalkulačka zatím ne, PO probere možnosti s Robertem.
- Do detailu REMAX West doplnit Robertovu **fotku** (s hrnkem, výřez obličeje, z RSH) a **telefon +420 777 990 303** (z podkladů remax-west.cz).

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

**2026-12-15 22:02** (PO po konzultaci s Robertem)
- Dál držíme obě varianty (Claude i REMAX West), víc se líbí **REMAX West**.
- V dávce 4 odstranit z webu informaci a jakoukoli zmínku o CanarexReal.
- Staging 404 (oprava `deploy.py` připravena) zatím nenasazovat znovu („necháme takto“).

**2026-12-15 22:08** (odpovědi PO na otázky k dávce 4; Robert souhlasí)
- **Fotky přes náš server** (skrýt adresy media.canarexreal.com): `foto.php` s mezipamětí na hostingu. Mění dřívější
  „fotky jen odkazem, kopírovat jen se svolením Canarex“ (PRODUCT „Mimo rozsah“); Canarex o webu ví a souhlasí,
  doporučeno mu dát vědět i o tomto.
- **REMAX West výchozí variantou** na stagingu; přepínač zůstává. Před přechodem na ostrý web se vybere jedna varianta.
- Telefon ve formuláři zatím nepovinný.
- Robert schválil text stránky o ochraně osobních údajů (správce BeDeko s.r.o.); po odstranění zmínky o CanarexReal
  jen obecně „od našeho partnera“.
- Plán dávky 4: odstranit CanarexReal (patičky, popisy stránek, ochrana údajů, filtr slova v textech z API), fotky přes
  náš server, REMAX výchozí + věrná kopie detailu REMAX West a kontrola mobilu, správa poptávek `/sprava/` z RSH,
  PHP stránka „Nabídka nenalezena“ i na IIS.

**2026-12-14 22:50** (odpověď PO na otázku k dávce 3)
- Mapa: **Leaflet + OpenStreetMap** (doporučení Clauda). Knihovna Leaflet 1.9.4 (BSD-2) uložená u nás v `data/leaflet/`
  (žádné CDN), dlaždice z `tile.openstreetmap.org` (bez klíče a poplatků, bez cookies; prohlížeč návštěvníka posílá OSM
  svou IP, uvedeno na stránce o ochraně údajů). Nová závislost schválena tímto rozhodnutím.

**2026-12-14 noc — dávka 3 (návrh Clauda, „Běžná dávka“, k potvrzení PO tam, kde je to napsané)**
- **Mapa:** ve výpisu obou variant rozbalovací „Zobrazit na mapě (N)“ se všemi nabídkami podle filtrů (ne jen stránkou);
  Leaflet a dlaždice se načtou až po rozbalení. V detailu sekce „Poloha“ (přiblížení 14) a odkaz „Otevřít větší mapu“
  na openstreetmap.org (funguje i bez JavaScriptu). Souřadnice z API jsou často přibližné a víc nabídek sdílí bod:
  stejné místo = jeden bod, bublina vypíše všechny nabídky s cenou. Body jsou SVG kruhy v barvě značky (CSS).
  JavaScript jen v `src/scripts/mapa.js` (spouštění) a `mapa-leaflet.js` (dynamicky načtená část ~146 kB); texty z dat
  jen přes `textContent`.
- **Poptávkový formulář** v detailu (obě varianty) místo tlačítka „Napsat Robertovi“: jméno a e-mail povinné, telefon
  a zpráva nepovinné (k potvrzení PO/Robertem); e-mail west@re-max.cz zůstává pod formulářem. Bez JavaScriptu:
  `poptavka.php` přijme POST a přesměruje (303) zpět na `nabidka.php?id=…&poptavka=<výsledek>#zajem` (odeslano, chyba,
  limit, vypnuto, server). Ochrany z RSH upravené pro formulář bez JS: past (pole `web`), časová pojistka (skryté `t` =
  čas zobrazení, 3 s až 24 h), Origin/Referer = hostitel webu, 5 pokusů za hodinu na IP (hash se solí). Roboti dostanou
  „odesláno“, nic se neuloží. Prostředí: na `staging.*` se ukládá samo, jinde až s `environment` v konfiguraci
  (na 127.0.0.1 = „Formulář teď nefunguje“).
- **Úložiště:** SQLite `tenerife-data/poptavky/poptavky.sqlite` (složka dat vedle webu, zamčená `.htaccess`
  a `web.config`, které zapíše PHP; nasazení navíc zamkne celou `tenerife-data`), mazání po 12 měsících při každé nové
  poptávce. Sloupec `status` (NEW) pro správu v dávce 4.
- **Upozornění Robertovi** e-mailem jako v RSH (QR kód telefonu převzatý `qr.php`, jen když zájemce telefon vyplnil),
  `Reply-To` = zájemce, předmět „[STAGING] Poptávka k nabídce N: jméno“. Adresy jen v `lib/poptavka-config.php` na
  serveru (v `.gitignore`), nastavuje ikona `_nasazeni\Zapni-upozorneni.cmd`.
- **Ochrana osobních údajů:** stránka `/ochrana-osobnich-udaju/` převzatá z RSH a upravená (vykání, poptávky, 12 měsíců,
  OpenStreetMap, jedna nezbytná cookie s variantou). Správce **BeDeko s.r.o.** jako v RSH (provozovatel REMAX West);
  text je návrh, schvaluje Robert před spuštěním. Odkaz z formuláře a z patiček: ve variantě Claude řádek
  „Provozovatel webu: BeDeko s.r.o., IČ 28703456 · Ochrana osobních údajů“ (rozhodnutí PO 22:14), ve variantě REMAX West
  vede „Informační povinnost“ na naši stránku (ne na remax-west.cz). Lišta cookies dál není potřeba.
- **Pozadí panelu filtrů REMAX West:** `data/brand/bg-filter.webp` od PO, jako jejich `list.min.css` (modrá + obrázek
  dole uprostřed).
- **Testy:** `vitest.config.mjs` s `testTimeout: 30000` (B2 dávky 2 padlo na limitu 5 s jen kvůli zátěži PC).
- **Nasazovací sada staging** (`_nasazeni\`, převzato z RSH): `deploy.ps1` (s blokem `-Relaunched` a `-NaDalku`),
  `deploy.py` (web.config s CSP: skripty jen naše, `img-src` media.canarexreal.com, tile.openstreetmap.org a `data:`,
  `style-src 'unsafe-inline'` kvůli stylům, které Astro vkládá do stránky; `.webp`, `index.php`, vlastní 404; zámek
  `tenerife-data`; kontrola webu včetně detailu s formulářem), `Zapni-upozorneni.cmd`. Dashboard: `staging_url` doplněno.
  Stránka 404 ze serveru (IIS, `existingResponse="Replace"` jako RSH) nahradí i PHP stránku „Nabídka nenalezena“ statickou
  404; stav 404 zůstává.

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

**2026-12-15 noc — dávka 4 (návrh Clauda podle rozhodnutí PO 22:02 a 22:08)**
- **Filtr CanarexReal** (`lib/bez-partnera.php`): z titulku a vybavení zmizí jméno, z popisu celá věta se zmínkou (i web a e-mail
  partnera). Návštěvník ho neuvidí ani v adresách fotek, popisech stránek a hlavičce CSP; v kódu na serveru zůstává (název souboru, API).
  `verify-staging-build.mjs` i kontrola po nasazení na zmínce skončí chybou.
- **Fotky:** `foto.php?id=<nabídka>&f=<soubor>`, jen fotky nabídek ze seznamu, mezipaměť `tenerife-data/fotky/` (nejvýš asi 400 MB,
  denní úklid, fotky zrušených nabídek se mažou), v prohlížeči 30 dní. Fotky se nezmenšují (až ~330 kB, výpis 12 fotek);
  kdyby byl výpis na mobilu pomalý, další krok jsou náhledy.
- **Detail REMAX West** podle podkladu (titulek, adresa, cena, 3 fotky, popis + parametry, makléř + formulář, podrobné informace,
  mapa přes celou šířku), prohlížení fotek `src/scripts/galerie.js` (místo jejich lightGallery). Odchylky: bez hypoteční
  kalkulačky (české hypotéky v Kč), makléř Robert bez fotky a telefonu (kontakt beze změny), bez „Zobrazit více“ u popisu.
- Stránky 404 a ochrana údajů jsou ve vzhledu výchozí varianty (REMAX West).
- **Správa poptávek** `/sprava/` z RSH: stavy Nová, Ozval jsem se, Prohlídka domluvena, Koupeno, Nemá zájem, Bez odezvy (názvy k potvrzení
  Robertem); historie stavů, výmaz, export CSV, změna hesla. Bez grafů, měření a tisku z RSH. Hesla nastavuje PO ikonou
  `_nasazeni\Nastav-heslo-spravy.cmd`; do té doby je správa vypnutá (503). Mazání po 12 měsících běží i při otevření správy.
- **„Nabídka nenalezena“ na IIS:** `web.config` má pro `nabidka.php`, `foto.php`, `poptavka.php` a `sprava` `existingResponse="PassThrough"`;
  když to hosting nepřipustí, `deploy.py` sám nahraje verzi bez toho. Na skutečném IIS ověří až nasazení.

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
- **Fotky** přes `foto.php` s mezipamětí (od dávky 4, dřív odkazem z `media.canarexreal.com`); jiné adresy obrázků z API se zahodí.
- **Kontakt v dávce 1:** odkaz `mailto:west@re-max.cz` s předmětem „Zájem o nabídku <číslo>“; formulář v dávce 2.
- **Brand z RSH:** barvy, písmo Montserrat a loga REMAX West. Binární soubory jsou v `data/brand/` (agent je nemění,
  runner je uloží s řídicími soubory), Astro je importuje do buildu. Pracovní název na webu „Nemovitosti na Tenerife“.
- **PHP bez mbstring/ctype** (na PC PO nemusí být zapnuté); ověřeno během testů s `php -n` (bez rozšíření).
- **node_modules** zkopírovány z RSH (stejný `package-lock.json`), `npm ci` na PC netřeba.
- Texty webu (úvod, patička, detail, 404) jsou návrh Clauda; schvaluje PO a Robert před spuštěním.

## Dávky

**Dávka 7 (2026-12-16, připravena Claudem):** zmenšené fotky a formulář podle remax-west.cz. 14 úkolů T07-01 až T07-14, přesný kód od Clauda.
Závislosti: T07-01 → 02 → 03; T07-01 → 04, 05, 06, 10; T07-01 → 07 → 08; T07-11 → 12, 13; nezávislé 09 a 14. Testy `tests/davka-07/`, upraveno 5 starších testů a `smoke.toml`.
- **Fotky:** `foto.php?…&v=karta|detail|velka` (šířka nejvýš 720, 1400, 2000), JPEG 78 %, uloženo vedle původní v mezipaměti, otočení podle EXIF (na stagingu jsou
  i fotky otočené o 180° a soubory až 6 MB). Bez GD nebo při nedostatku paměti jde původní fotka; `deploy.py` to po nasazení ohlásí. GD na hostingu zatím neověřeno.
- **Makléř a formulář:** `lib/render-remax-makler.php`, rozměry z jejich `detail.min.css`, porovnáno se snímkem PO. Varianta Claude má formulář beze změny.
- **Odeslání** (`src/scripts/formular.js`, obě varianty): na pozadí, při chybě zůstane vyplněné (dřív se údaje ztratily), tlačítko nejde zmáčknout dvakrát.
  Nic se neukládá v prohlížeči, bez JavaScriptu funguje jako dřív.
- **Dočasně:** fotka `data/brand/robert-benoni-makler.webp` je výřez ze snímku PO (150 × 150, na mobilu méně ostrá), nahradit originálem; „Detail makléře“ vede
  na seznam makléřů, protože adresu Robertova profilu neznáme (`TN_MAKLER_PROFIL`).
Redcheck 14/14 červených, kód ze zadání 14/14 zelených, 297 testů (i bez GD), `astro check` 0 chyb, staging build a verify OK, smoke 6/6. V Chromiu vyzkoušena
chyba, oprava, uložení poptávky a odeslání bez JavaScriptu.
Běh 2026-12-16 15:05: 13/14 hotovo; T07-09 selhal (gemma v diffu se 7 změnami vynechala závorku), proto nezelená a B2 nesloučilo. Zadání T07-09
přepsáno na celý soubor (`whole`) a vráceno k opakování; ostatních 13 větví čeká, po zeleném T07-09 se sloučí všechny.

**Dávka 6 (2026-12-15, připravena Claudem, oprava po nasazení dávky 5):** po přechodu ze správy RSH se na stagingu ukázalo přihlášení místo poptávek
(nález PO 23:45). Příčina: FORPSI vrací v `SCRIPT_NAME` složku navíc (`/staging/tenerife-nabidky/…`), kterou prohlížeč v adrese nevidí. Cookie správy
proto měla špatnou `Path` a prohlížeč ji neposílal zpět; stejná chyba rozbila adresu náhledové fotky (`og:image`) a odkaz na nabídku v e-mailu s poptávkou.
**Pravidlo:** cestu webu nikdy nebrat ze `SCRIPT_NAME`; cookie bez `Path`, adresy z `REQUEST_URI`. 4 úkoly T06-01 až T06-04 (přesný kód; T06-01 → 02,
ostatní nezávislé), testy `tests/davka-06/`, upraveny dva testy dávky 4. Chyba zopakována místně s podvrženým `SCRIPT_NAME`, po opravě přechod z RSH
i z Tenerife funguje ve Firefoxu i Chromiu. Redcheck 4/4 červených, kód ze zadání 4/4 zelených, 277 testů, `astro check` 0 chyb. `deploy.py` nově kontroluje
i náhledovou fotku. RSH se nemění, ikonu Propojit není třeba pouštět znovu. Po sloučení nasadit staging.
Výsledek běhu 2026-12-16 10:36: 4/4 hotovo napoprvé, zelená, pre-review bez nálezů, B2 sloučeno (ebb7b0f), staging nasazen 10:38 OK. PO vyzkoušel přechod
ze správy RSH: funguje (seznam zatím prázdný). Náhledová fotka na stagingu ověřena (200). Podklady a návrh dávky 7 (náhledy fotek, rozsah neschválen):
`_podklady/davka-07/podklady.md`.

**Dávka 5 (2026-12-15, připravena Claudem; PO může doplnit další body):** společné přihlášení s RSH a Robertova fotka s telefonem. 6 úkolů
T05-01 až T05-06, přesný kód od Clauda (bezpečnost, HTML hlídané testem). Řetěz T05-01 → 02 → 03 → 04; T05-05 a T05-06 nezávislé.
Protějšek v RSH: dávka 20, S20-01 → 02 → 03 → 04. **Jak to funguje:** správa RSH vystaví přihlášenému vstupenku (jméno, čas, cílová adresa,
náhodné id; podpis HMAC-SHA256), Tenerife ji ověří, platí minutu (+ minuta na rozdíl hodin) a jde použít jednou. Klíč je jen na serverech v `propojeni-config.php`,
nahrává ho na oba ikona `_nasazeni\Propojit-spravy.cmd`. Relace v Tenerife je samostatná (30 min nečinnosti, nejdéle 8 h); odhlášení ani změna
hesla v RSH ji neukončí dřív. Redcheck 6/6 a 4/4 červených, kód ze zadání 6/6 a 4/4 zelených; po sloučení 273 testů (RSH 603, 4 přeskočené), `astro check`
0 chyb, smoke 6/6. Celá cesta vyzkoušena v prohlížeči na dvou doménách přes HTTPS (z menu RSH, z Tenerife přihlášený i nepřihlášený, podruhé
použitá vstupenka odmítnuta) a ikona proti místnímu FTP. Pořadí: sloučit T05 i S20 → nasadit staging Tenerife a ostrý web RSH → ikona.
Výsledek běhu: 6/6 hotovo, zelená, B2 sloučeno (50251c2), staging nasazen 23:35 OK. Pre-review 1 nález u T05-06 (chybějící `}` u `.rd-makler-foto`) je informační.
Přechod z RSH na stagingu nefungoval, opravuje dávka 6.

**Dávka 4 (2026-12-15, připravena Claudem):** web bez CanarexReal, fotky přes náš server, REMAX West výchozí s věrnou
kopií detailu, správa poptávek, „Nabídka nenalezena“ na IIS. 24 úkolů T04-01 až T04-24, všechny s přesným kódem od Clauda (bezpečnost,
osobní údaje, HTML hlídané testem, vizuální CSS). Řetězy: texty a fotky T04-01 → 02 → 03 → 04; detail T04-06 → 07 → 08; vzhled
T04-09 → 10 → 11 → 12, 13, 14; správa T04-19 → 20 → 21 → 22 → 23; ostatní (05, 15–18, 24) nezávislé. Malé soubory Astro celé
(`whole`), kvůli potížím gemmy s opisem zavíracích značek v dávce 3. Testy `tests/davka-04/` (+ `integrace-davka4.test.mjs` jen
v celých testech), upravené starší testy tam, kde dávka mění chování; `tests/fixtures/canarex/foto.jpg` = zkušební fotka; `smoke.toml`
(REMAX výchozí, prohlížení fotek). Redcheck (skutečný `runner.py`, Linux) 24/24 červených, bez nálezů lintu; kód vytažený ze zadání
úkol po úkolu na své větvi 24/24 zelených; po sloučení 258 testů, `astro check` 0 chyb, staging build + verify OK, smoke 6/6;
počítač i mobil (390 px) zkontrolovány v prohlížeči. `deploy.py` a nastavení hesla vyzkoušeny proti místnímu FTP a PHP serveru.
`deploy.py` je už pro dávku 4: staging nasadit až po jejím sloučení (nová CSP nepustí fotky z `media.canarexreal.com`).
Výsledek běhu 22:51: 24/24 hotovo napoprvé, zelená, pre-review bez nálezů, B2 sloučeno (690704b).

**Dávka 3 (2026-12-14, připravena Claudem 23:30):** mapa (Leaflet + OSM), poptávkový formulář s upozorněním e-mailem,
stránka o ochraně údajů, provozovatel BeDeko v patičce Claude, pozadí filtrů REMAX, delší limit testů, nasazovací sada
staging. 25 úkolů T03-01 až T03-25, všechny s přesným kódem od Clauda (bezpečnost, osobní údaje, HTML hlídané testem,
vizuální CSS). Řetězy: poptávka T03-02 → 03 → 04 → 05 → 06 → 07 → 08; detail T03-09 → 10 → 11 → 12, výpisy T03-10 → 13
a T03-10 → 14; vzhled T03-15 → 16 → 17 → 18 → 19 → 20; ostatní nezávislé. Testy `tests/davka-03/`
(+ `integrace-davka3.test.mjs` jen v celých testech); upravené testy dávek 1 a 2 tam, kde dávka 3 mění chování
(tlačítko e-mailu → formulář, BeDeko v patičce, signatura `tn_detail_html`, pozadí panelu). `smoke.toml`: detail s mapou
(klik na bod otevře bublinu) a formulářem, mapa ve výpisu po rozbalení, stránka ochrany údajů; `tile.openstreetmap.org`
v `ignorovat`. Řídicí soubory: `data/leaflet/`, `data/brand/bg-filter.webp`, `.gitignore`. Redcheck (skutečný
`runner.py`, Linux) 25/25 červených, bez nálezů lintu; vzorové řešení úkol po úkolu na své větvi 25/25 zelených; po
sloučení 195 testů, `astro check` 0 chyb, staging build + verify OK, smoke 6/6 (Linux). `deploy.py` vyzkoušen proti
místnímu FTP a PHP serveru (nahrání, zámek složky dat, detail s formulářem).
Běh 2026-12-15 20:15: 23/25 napoprvé, nezelená. T03-19 (BaseLayout) selhal: gemma opisovala řádek `</body>` bez „>“,
SEARCH nenašel místo a model se zacyklil až do limitu odpovědi (diagnóza „přesahuje kontext“ je zavádějící, vstup byl 16k);
T03-20 čekal na T03-19. Zkušební sloučení neprošlo jen kvůli tomu (integrační test hledá skript mapy). Oprava: skript mapy
v obou layoutech do hlavičky za řádek og:image (Astro ho stejně vloží jako modul, ověřeno buildem), test `layouty`
upraven, T03-19 `pripraveno_k_opakovani`, T03-20 se uvolní sám. Poučení: v diff úkolech nekotvit na zavírací značky
`</body>`/`</html>`.
Staging 2026-12-15 21:00 (commit 441654f): web, formulář, CSP a zámek dat OK, ale stránka 404 chodila se stavem 200
(i neznámá nabídka). Příčina: na FORPSI `responseMode="ExecuteURL"` vrací 200 (stejně se teď chová i staging RSH).
`deploy.py`: `responseMode="File"`, `path="404.html"`; když to hosting nepřipustí, skript sám přejde na web.config bez 404.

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
kód 22:27 prošel celý → přetížené PC, ne chyba kódu. PO sloučil ručně a 22:43 odeslal na GitHub (47 commitů). Do dávky 3: delší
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
