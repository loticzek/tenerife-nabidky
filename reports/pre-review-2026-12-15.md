# Pre-review 15. 12. 2026 — tenerife-nabidky

## Běh 2026-12-15 20:15:38 — nezelená

- nehotové úkoly (2): T03-19, T03-20-RemaxLayout
- celé testy po zkušebním sloučení neprošly
- smoke: kód 1: SELHÁNÍ /nabidka.php?id=260244  [200]  „Prodej prostorného apartmánu s terasou a bazénem v srdci Pue“ | - kliknutí na `.detail-mapa .mapa-bod` selhalo: Locator.click: Timeout 5000ms exceeded. | - po kliknutí: chybí prvek `.detail-mapa .mapa.leaflet-container` | - po kliknutí: chybí prvek `.leaflet-popup .mapa-bublina a[href='nabidka.php?id=260244']` | SELHÁNÍ /  [200]  „Nemovitosti na Tenerife | Robert Benoni“ | - kliknutí na `.mapa-obal path.mapa-bod:last-child` selhalo: Locator.click: Timeout 5000ms exceeded. | - po kliknutí: chybí prvek `details.mapa-obal[open] .mapa.leaflet-container` | - po kliknutí: chybí prvek `.leaflet-popup .mapa-bublina a[href^='nabidka.php?id=']`

## Běh 2026-12-15 20:40:53 — zelená, pre-review (gpt-oss:20b) našel 1 (jen informace)

- prošel i větve z dřívějších běhů: task/T03-01, task/T03-02, task/T03-03, task/T03-04, task/T03-05, task/T03-06, task/T03-07, task/T03-08, task/T03-09, task/T03-10, task/T03-11, task/T03-12, task/T03-13, task/T03-14, task/T03-15, task/T03-16, task/T03-17, task/T03-18, task/T03-21, task/T03-22, task/T03-23, task/T03-24, task/T03-25

### T03-19 Styly a skript mapy ve variantě Claude (BaseLayout.astro) (0.9 min)

- NÁLEZ: src/layouts/BaseLayout.astro: V `<script>` tagu je použit `import '../scripts/mapa.js';` bez atributu `type="module"`, což je v HTML neplatné a může způsobit chybu při načítání skriptu.

<details><summary>odpověď modelu</summary>

```
NÁLEZ: src/layouts/BaseLayout.astro: V `<script>` tagu je použit `import '../scripts/mapa.js';` bez atributu `type="module"`, což je v HTML neplatné a může způsobit chybu při načítání skriptu.
```

</details>

### T03-20 Styly a skript mapy ve variantě REMAX West (RemaxLayout.astro) (0.0 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇ
```

</details>

### T03-01 Delší limit pro testy (vitest.config.mjs, nový) (0.0 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇů
```

</details>

### T03-02 Ověření údajů z poptávky (poptavka-validace.php, nový) (0.0 min)

- bez nálezů
- php -l bez chyb: public/lib/poptavka-validace.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T03-03 Ochrany formuláře proti robotům (poptavka-ochrana.php, nový) (0.0 min)

- bez nálezů
- php -l bez chyb: public/lib/poptavka-ochrana.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇ
```

</details>

### T03-04 Úložiště poptávek (poptavka-uloziste.php, nový) (0.0 min)

- bez nálezů
- php -l bez chyb: public/lib/poptavka-uloziste.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇ
```

</details>

### T03-05 QR kód s telefonem (qr.php, převzato z RSH) (0.1 min)

- bez nálezů
- php -l bez chyb: public/lib/qr.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T03-06 E-mail Robertovi o poptávce (poptavka-upozorneni.php, nový) (0.1 min)

- bez nálezů
- php -l bez chyb: public/lib/poptavka-upozorneni.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T03-07 Zpracování poptávky (lib/poptavka.php, nový) (0.0 min)

- bez nálezů
- php -l bez chyb: public/lib/poptavka.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇů
```

</details>

### T03-08 Příjem formuláře (poptavka.php, nový) (0.0 min)

- bez nálezů
- php -l bez chyb: public/poptavka.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇů
```

</details>

### T03-09 Poptávkový formulář (render-poptavka.php, nový) (0.0 min)

- bez nálezů
- php -l bez chyb: public/lib/render-poptavka.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T03-10 Mapa nabídek v PHP (render-mapa.php, nový) (0.0 min)

- bez nálezů
- php -l bez chyb: public/lib/render-mapa.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T03-11 Detail s mapou a formulářem (render-detail.php) (0.1 min)

- bez nálezů
- php -l bez chyb: public/lib/render-detail.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T03-12 Detail předá formuláři výsledek odeslání (nabidka.php) (0.0 min)

- bez nálezů
- php -l bez chyb: public/nabidka.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T03-13 Mapa ve výpisu, varianta Claude (render-vypis.php) (0.0 min)

- bez nálezů
- php -l bez chyb: public/lib/render-vypis.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇů
```

</details>

### T03-14 Mapa ve výpisu, varianta REMAX West (render-remax-vypis.php) (0.0 min)

- bez nálezů
- php -l bez chyb: public/lib/render-remax-vypis.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇů
```

</details>

### T03-15 Spuštění mapy v prohlížeči (src/scripts/mapa.js, nový) (0.0 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T03-16 Vykreslení mapy knihovnou Leaflet (src/scripts/mapa-leaflet.js, nový) (0.0 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T03-17 Vzhled mapy (src/styles/mapa.css, nový) (0.0 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇů
```

</details>

### T03-18 Vzhled formuláře (src/styles/poptavka.css, nový) (0.0 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇ
```

</details>

### T03-21 Stránka o ochraně osobních údajů (ochrana-osobnich-udaju.astro, nový) (0.0 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T03-22 Provozovatel a ochrana údajů v patičce varianty Claude (SiteFooter.astro) (0.0 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T03-23 Informační povinnost na naši stránku (RemaxFooter.astro) (0.0 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T03-24 Obrázek města v panelu filtrů REMAX West (remax-vypis.css) (0.0 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇů
```

</details>

### T03-25 Kontrola stagingového buildu: formulář, mapa, ochrana údajů (verify-staging-build.mjs) (0.0 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇ
```

</details>

## Běh 2026-12-15 22:50:45 — zelená, pre-review (gpt-oss:20b) bez nálezů

### T04-01 Texty z API bez zmínky o partnerovi (bez-partnera.php, nový) (0.9 min)

- bez nálezů
- php -l bez chyb: public/lib/bez-partnera.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T04-02 Fotky přes náš server a texty přes filtr (nabidky-model.php) (0.1 min)

- bez nálezů
- php -l bez chyb: public/lib/nabidky-model.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇů
```

</details>

### T04-03 Stažení a mezipaměť fotek (lib/foto.php, nový) (0.1 min)

- bez nálezů
- php -l bez chyb: public/lib/foto.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇů
```

</details>

### T04-04 Odeslání fotky návštěvníkovi (foto.php, nový) (0.0 min)

- bez nálezů
- php -l bez chyb: public/foto.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T04-05 REMAX West jako výchozí varianta (varianta.php) (0.0 min)

- bez nálezů
- php -l bez chyb: public/lib/varianta.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T04-06 Volitelný nadpis formuláře (render-poptavka.php) (0.0 min)

- bez nálezů
- php -l bez chyb: public/lib/render-poptavka.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇ
```

</details>

### T04-07 Detail nabídky jako na remax-west.cz (render-remax-detail.php, nový) (0.1 min)

- bez nálezů
- php -l bez chyb: public/lib/render-remax-detail.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇů
```

</details>

### T04-08 Vlastní detail varianty REMAX West (nabidka.php) (0.0 min)

- bez nálezů
- php -l bez chyb: public/nabidka.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇ
```

</details>

### T04-09 Vzhled detailu REMAX West (remax-detail.css, nový) (0.1 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T04-10 Prohlížení fotek (galerie.js, nový) (0.0 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T04-11 Kostra REMAX West s novým detailem (RemaxLayout.astro) (0.0 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T04-12 Šablona detailu REMAX West (detail-remax.astro) (0.0 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇ
```

</details>

### T04-13 Ochrana osobních údajů bez CanarexReal (ochrana-osobnich-udaju.astro) (0.0 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇů
```

</details>

### T04-14 Stránka 404 ve vzhledu REMAX West (404.astro) (0.0 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇ
```

</details>

### T04-15 Patička Claude bez CanarexReal (SiteFooter.astro) (0.0 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇů
```

</details>

### T04-16 Patička REMAX West bez CanarexReal (RemaxFooter.astro) (0.0 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T04-17 Popis úvodní stránky Claude bez CanarexReal (vypis.astro) (0.0 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇů
```

</details>

### T04-18 Popis úvodní stránky REMAX West bez CanarexReal (vypis-remax.astro) (0.0 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇů
```

</details>

### T04-19 Čtení, stavy a výmaz poptávek (poptavka-uloziste.php) (0.1 min)

- bez nálezů
- php -l bez chyb: public/lib/poptavka-uloziste.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T04-20 Přihlášení do správy (sprava-prihlaseni.php, nový) (0.1 min)

- bez nálezů
- php -l bez chyb: public/lib/sprava-prihlaseni.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T04-21 Stránky správy poptávek (sprava-vzhled.php, nový) (0.1 min)

- bez nálezů
- php -l bez chyb: public/lib/sprava-vzhled.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇů
```

</details>

### T04-22 Logika správy poptávek (sprava.php, nový) (0.1 min)

- bez nálezů
- php -l bez chyb: public/lib/sprava.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T04-23 Vstup do správy poptávek (sprava/index.php, nový) (0.0 min)

- bez nálezů
- php -l bez chyb: public/sprava/index.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇů
```

</details>

### T04-24 Kontrola stagingu pro dávku 4 (verify-staging-build.mjs) (0.0 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

## Běh 2026-12-15 23:34:18 — zelená, pre-review (gpt-oss:20b) našel 1 (jen informace)

### T05-01 Společné přihlášení se správou RSH: ověření vstupenky (sprava-propojeni.php, nový) (1.0 min)

- bez nálezů
- php -l bez chyb: public/lib/sprava-propojeni.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T05-02 Tlačítko „Přihlásit přes realitnisuperhrdina.cz“ (sprava-vzhled.php) (0.2 min)

- bez nálezů
- php -l bez chyb: public/lib/sprava-vzhled.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T05-03 Vstup do správy bez druhého hesla (sprava.php) (0.2 min)

- bez nálezů
- php -l bez chyb: public/lib/sprava.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇ
```

</details>

### T05-04 Nastavení propojení ze serveru (sprava/index.php) (0.0 min)

- bez nálezů
- php -l bez chyb: public/sprava/index.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇů
```

</details>

### T05-05 Fotka a telefon Roberta v detailu (render-remax-detail.php) (0.1 min)

- bez nálezů
- php -l bez chyb: public/lib/render-remax-detail.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T05-06 Kulatá fotka makléře (remax-detail.css) (0.1 min)

- NÁLEZ: src/styles/remax-detail.css: Chybí ukončovací závorka `}` po definici třídy `.rd-makler-foto` v přidaném bloku, což způsobí syntaktickou chybu v CSS.

<details><summary>odpověď modelu</summary>

```
NÁLEZ: src/styles/remax-detail.css: Chybí ukončovací závorka `}` po definici třídy `.rd-makler-foto` v přidaném bloku, což způsobí syntaktickou chybu v CSS.
```

</details>

