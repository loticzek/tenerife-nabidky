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

