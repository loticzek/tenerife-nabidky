# Pre-review 14. 12. 2026 — tenerife-nabidky

## Běh 2026-12-14 20:56:37 — zelená, pre-review (gpt-oss:20b) našel 2 (jen informace)

### T01-01 Formátování cen, plochy a počtů (format.php, nový) (0.9 min)

- bez nálezů
- php -l bez chyb: public/lib/format.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇ
```

</details>

### T01-02 Filtry, řazení a stránkování nabídek (nabidky-filtr.php, nový) (0.0 min)

- bez nálezů
- php -l bez chyb: public/lib/nabidky-filtr.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T01-03 Karta nabídky ve výpisu (render-karta.php, nový) (0.0 min)

- bez nálezů
- php -l bez chyb: public/lib/render-karta.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇů
```

</details>

### T01-04 Formulář filtrů nad výpisem (render-filtry.php, nový) (0.0 min)

- bez nálezů
- php -l bez chyb: public/lib/render-filtry.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T01-05 Výpis nabídek se stránkováním (render-vypis.php, nový) (0.0 min)

- bez nálezů
- php -l bez chyb: public/lib/render-vypis.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇ
```

</details>

### T01-06 Popis nabídky z editoru Canarex na bezpečné HTML (prosemirror.php, nový) (0.0 min)

- bez nálezů
- php -l bez chyb: public/lib/prosemirror.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇ
```

</details>

### T01-07 Detail nabídky a stránka „nenalezena“ (render-detail.php, nový) (0.0 min)

- bez nálezů
- php -l bez chyb: public/lib/render-detail.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T01-08 Data z API Canarex s týdenní mezipamětí (canarex-data.php, nový) (0.1 min)

- bez nálezů
- php -l bez chyb: public/lib/canarex-data.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T01-09 Převod nabídek z API na jednotný tvar (nabidky-model.php, nový) (0.1 min)

- NÁLEZ: public/lib/nabidky-model.php: Konstanta TN_LOKALITY_ALIASY je v diffu přejmenována na TN_LOKALITY_ALIASES, ale funkce tn_lokalita stále odkazuje na TN_LOKALITY_ALIASY. To způsobí chybu Undefined constant a selhání funkce.
- NÁLEZ: public/lib/nabidky-model.php: Konstanta TN_FOTO_PREFIX je v diffu změněna na 'https://media.canarexreal.com/' (s lomítkem), zatímco původní kód očekával 'https://media.canarexreal.com'. To ovlivní funkci tn_foto a může vést k nefunkčnímu filtrování URL.
- php -l bez chyb: public/lib/nabidky-model.php

<details><summary>odpověď modelu</summary>

```
NÁLEZ: public/lib/nabidky-model.php: Konstanta TN_LOKALITY_ALIASY je v diffu přejmenována na TN_LOKALITY_ALIASES, ale funkce tn_lokalita stále odkazuje na TN_LOKALITY_ALIASY. To způsobí chybu Undefined constant a selhání funkce.  
NÁLEZ: public/lib/nabidky-model.php: Konstanta TN_FOTO_PREFIX je v diffu změněna na 'https://media.canarexreal.com/' (s lomítkem), zatímco původní kód očekával 'https://media.canarexreal.com'. To ovlivní funkci tn_foto a může vést k nefunkčnímu filtrování URL.  
BEZ NÁLEZŮ
```

</details>

### T01-10 Doplnění obsahu do šablon z Astra (sablona.php, nový) (0.0 min)

- bez nálezů
- php -l bez chyb: public/lib/sablona.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇů
```

</details>

### T01-11 Úvodní stránka s výpisem nabídek (index.php, nový) (0.0 min)

- bez nálezů
- php -l bez chyb: public/index.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T01-12 Stránka detailu nabídky (nabidka.php, nový) (0.0 min)

- bez nálezů
- php -l bez chyb: public/nabidka.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T01-13 Barvy a písmo REMAX (brand.css, převzato z RSH) (0.0 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇ
```

</details>

### T01-14 Základní styly stránky (zaklad.css, nový) (0.0 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇ
```

</details>

### T01-15 Vzhled výpisu a detailu nabídek (nabidky.css, nový) (0.1 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇů
```

</details>

### T01-16 Hlavička webu (SiteHeader.astro, převzato z RSH) (0.0 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇ
```

</details>

### T01-17 Patička webu (SiteFooter.astro, převzato z RSH) (0.0 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T01-18 Společná kostra stránek (BaseLayout.astro, nový) (0.0 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇ
```

</details>

### T01-19 Šablona úvodní stránky s výpisem (sablony/vypis.astro, nový) (0.0 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇů
```

</details>

### T01-20 Šablona detailu nabídky (sablony/detail.astro, nový) (0.0 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T01-21 Stránka 404 (404.astro, převzato z RSH) (0.0 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇů
```

</details>

### T01-22 Ikona webu (favicon.svg, převzato z RSH) (0.0 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T01-23 Build pro staging (build-staging.mjs, převzato z RSH) (0.0 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T01-24 Kontrola stagingového buildu (verify-staging-build.mjs, převzato z RSH) (0.0 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇů
```

</details>

## Běh 2026-12-14 22:35:44 — zelená, pre-review (gpt-oss:20b) našel 1 (jen informace)

### T02-01 Víc lokalit najednou a řazení od nejstarší (nabidky-filtr.php) (4.9 min)

- bez nálezů
- php -l bez chyb: public/lib/nabidky-filtr.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T02-02 Panel filtrů a řazení ve variantě REMAX West (render-remax-filtry.php, nový) (0.3 min)

- bez nálezů
- php -l bez chyb: public/lib/render-remax-filtry.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T02-03 Karta nabídky ve variantě REMAX West (render-remax-karta.php, nový) (0.1 min)

- bez nálezů
- php -l bez chyb: public/lib/render-remax-karta.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T02-04 Výpis ve variantě REMAX West se „Zobrazit další“ (render-remax-vypis.php, nový) (0.1 min)

- NÁLEZ: public/lib/render-remax-vypis.php: Chybí `require_once __DIR__ . '/render-remax-razeni.php';` (nebo jiný soubor, kde je definována funkce `tn_remax_razeni_html`). Funkce `tn_remax_razeni_html` je volána, ale není nikde zahrnuta, což způsobí chybu „Call to undefined function tn_remax_razeni_html()“.
- php -l bez chyb: public/lib/render-remax-vypis.php

<details><summary>odpověď modelu</summary>

```
NÁLEZ: public/lib/render-remax-vypis.php: Chybí `require_once __DIR__ . '/render-remax-razeni.php';` (nebo jiný soubor, kde je definována funkce `tn_remax_razeni_html`). Funkce `tn_remax_razeni_html` je volána, ale není nikde zahrnuta, což způsobí chybu „Call to undefined function tn_remax_razeni_html()“.
```

</details>

### T02-05 Volba varianty vzhledu a lišta s přepínačem (varianta.php, nový) (0.1 min)

- bez nálezů
- php -l bez chyb: public/lib/varianta.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T02-06 Úvodní stránka podle zvolené varianty (index.php) (0.0 min)

- bez nálezů
- php -l bez chyb: public/index.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T02-07 Detail nabídky podle zvolené varianty (nabidka.php) (0.1 min)

- bez nálezů
- php -l bez chyb: public/nabidka.php

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇ
```

</details>

### T02-08 Vzhled lišty „Varianta vzhledu“ (prepinac.css, nový) (0.2 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T02-09 Místo pro lištu „Varianta vzhledu“ (BaseLayout.astro) (0.1 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T02-10 Hlavička za Roberta osobně (SiteHeader.astro) (0.1 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇů
```

</details>

### T02-11 Patička za Roberta osobně (SiteFooter.astro) (0.1 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇů
```

</details>

### T02-12 Titulek výpisu za Roberta a místo pro lištu (sablony/vypis.astro) (0.1 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇů
```

</details>

### T02-13 Místo pro lištu v detailu (sablony/detail.astro) (0.1 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇů
```

</details>

### T02-14 Vzhled REMAX West: hlavička, patička, tlačítko (remax.css, nový) (0.3 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇů
```

</details>

### T02-15 Vzhled výpisu REMAX West (remax-vypis.css, nový) (0.2 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇů
```

</details>

### T02-16 Hlavička REMAX West (RemaxHeader.astro, nový) (0.1 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T02-17 Patička REMAX West (RemaxFooter.astro, nový) (0.1 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇů
```

</details>

### T02-18 Kostra stránky REMAX West (RemaxLayout.astro, nový) (0.1 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T02-19 Šablona výpisu REMAX West (sablony/vypis-remax.astro, nový) (0.0 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŮ
```

</details>

### T02-20 Šablona detailu REMAX West (sablony/detail-remax.astro, nový) (0.0 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇů
```

</details>

### T02-21 Kontrola stagingového buildu i pro variantu REMAX West (verify-staging-build.mjs) (0.1 min)

- bez nálezů

<details><summary>odpověď modelu</summary>

```
BEZ NÁLEZŇů
```

</details>

