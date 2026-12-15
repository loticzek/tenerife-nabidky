---
id: T03-11
nazev: Detail s mapou a formulářem (render-detail.php)
soubory:
  - public/lib/render-detail.php
akceptace: npx vitest run tests/davka-03/detail-poptavka-mapa.test.mjs && npx vitest run tests/davka-01/detail-render.test.mjs
zavisi_na: T03-10
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** V detailu nabídky přibude sekce „Poloha“ s mapou a místo tlačítka „Napsat Robertovi“ je formulář; e-mail zůstává jako druhá možnost.

Uprav `public/lib/render-detail.php` třemi změnami níže. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď blok (3 řádky) (kotva: `require_once __DIR__ . '/prosemirror.php';`)

```php
require_once __DIR__ . '/prosemirror.php';

const TN_KONTAKT_EMAIL = 'west@re-max.cz';
```

tímto:

```php
require_once __DIR__ . '/prosemirror.php';
require_once __DIR__ . '/render-poptavka.php';
require_once __DIR__ . '/render-mapa.php';
```

2) Nahraď blok (2 řádky) (kotva: `function tn_detail_html(array $d): string`)

```php
/** $d = tn_detail(). */
function tn_detail_html(array $d): string
```

tímto:

```php
/** $d = tn_detail(); $ted = čas zobrazení formuláře; $poptavka = výsledek odeslání z adresy (tn_poptavka_vysledek). */
function tn_detail_html(array $d, ?int $ted = null, string $poptavka = ''): string
```

3) Nahraď blok (6 řádků) (kotva: `    $html .= '<p><a class="tlacitko" href="mailto:' . TN_KONTAKT_EMAIL . '?subject=' . tn_e($predmet) . '">Napsat Robertovi</a></p>';`)

```php
    $predmet = rawurlencode('Zájem o nabídku ' . $id);
    $html .= '<aside class="detail-zajem" id="zajem" aria-labelledby="zajem-nadpis">';
    $html .= '<h2 id="zajem-nadpis">Máte o tuto nemovitost zájem?</h2>';
    $html .= '<p>Napište Robertovi, rád vám řekne víc a domluví prohlídku. Uveďte číslo nabídky ' . $id . '.</p>';
    $html .= '<p><a class="tlacitko" href="mailto:' . TN_KONTAKT_EMAIL . '?subject=' . tn_e($predmet) . '">Napsat Robertovi</a></p>';
    $html .= '</aside>';
```

tímto:

```php
    $html .= tn_mapa_detail_html($d);
    $html .= tn_poptavka_html($id, $ted ?? time(), $poptavka);
```

## Výsledek runneru

- čas: 2026-12-15 20:06:41
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.5
- větev: task/T03-11
- základ: task/T03-10
- commit: c72deec579c479a487917d702ce075b5fbcf2d5d
- změněné soubory: public/lib/render-detail.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
