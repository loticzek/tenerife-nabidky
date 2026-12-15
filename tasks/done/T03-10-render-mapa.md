---
id: T03-10
nazev: Mapa nabídek v PHP (render-mapa.php, nový)
soubory:
  - public/lib/render-mapa.php
akceptace: npx vitest run tests/davka-03/render-mapa.test.mjs
zavisi_na: T03-09
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Body pro mapu (nabídky na stejném místě jako jeden bod), mapa výpisu a sekce Poloha v detailu.

Vytvoř nový soubor `public/lib/render-mapa.php` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```php
<?php
// Mapa nabídek (výpis i detail): PHP připraví body se souřadnicemi do atributu data-mapa, mapu vykreslí
// src/scripts/mapa.js (Leaflet, dlaždice OpenStreetMap). Souřadnice z API Canarex jsou často jen přibližné a víc
// nabídek mívá stejný bod: takové nabídky jsou jeden bod se seznamem.
declare(strict_types=1);

require_once __DIR__ . '/format.php';

/** Body mapy z položek (tn_polozka / tn_detail): [{lat, lng, nabidky: [{id, titulek, cena}]}], bez souřadnic se vynechají. */
function tn_mapa_body(array $polozky): array
{
    $body = [];
    foreach ($polozky as $n) {
        $lat = $n['lat'] ?? null;
        $lng = $n['lng'] ?? null;
        if (!is_float($lat) || !is_float($lng) || abs($lat) > 90 || abs($lng) > 180 || ($lat == 0.0 && $lng == 0.0)) {
            continue;
        }
        $klic = sprintf('%.5F,%.5F', $lat, $lng);
        if (!isset($body[$klic])) {
            $body[$klic] = ['lat' => round($lat, 5), 'lng' => round($lng, 5), 'nabidky' => []];
        }
        $body[$klic]['nabidky'][] = [
            'id' => (int) $n['id'],
            'titulek' => $n['titulek'] !== '' ? $n['titulek'] : 'Nabídka ' . $n['id'],
            'cena' => tn_cena($n['cena']),
        ];
    }
    return array_values($body);
}

/** Body jako JSON pro atribut data-mapa (escapovaný). */
function tn_mapa_data(array $body): string
{
    $json = json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
    return tn_e($json === false ? '[]' : $json);
}

/** Mapa ve výpisu: rozbalovací „Zobrazit na mapě (N)“ se všemi nabídkami, které odpovídají filtrům. */
function tn_mapa_vypis_html(array $vysledky): string
{
    $body = tn_mapa_body($vysledky);
    if ($body === []) {
        return '';
    }
    $pocet = 0;
    foreach ($body as $bod) {
        $pocet += count($bod['nabidky']);
    }
    return '<details class="mapa-obal"><summary>Zobrazit na mapě (' . $pocet . ')</summary>'
        . '<div class="mapa" data-mapa="' . tn_mapa_data($body) . '" role="region" aria-label="Mapa nabídek"></div>'
        . '<p class="mapa-poznamka">Poloha nabídek je přibližná.</p></details>';
}

/** Mapa v detailu: sekce „Poloha“ s jedním bodem a odkazem na větší mapu (funguje i bez JavaScriptu). */
function tn_mapa_detail_html(array $d): string
{
    $body = tn_mapa_body([$d]);
    if ($body === []) {
        return '';
    }
    $lat = sprintf('%.5F', $body[0]['lat']);
    $lng = sprintf('%.5F', $body[0]['lng']);
    $odkaz = 'https://www.openstreetmap.org/?mlat=' . $lat . '&mlon=' . $lng . '#map=15/' . $lat . '/' . $lng;
    return '<section class="detail-mapa" aria-labelledby="mapa-nadpis"><h2 id="mapa-nadpis">Poloha</h2>'
        . '<div class="mapa mapa--detail" data-mapa="' . tn_mapa_data($body) . '" data-priblizeni="14" role="region" aria-label="Mapa s polohou nabídky"></div>'
        . '<p class="mapa-poznamka">Poloha je přibližná. <a href="' . tn_e($odkaz) . '" rel="noopener">Otevřít větší mapu</a></p></section>';
}
```

## Výsledek runneru

- čas: 2026-12-15 20:06:12
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.5
- větev: task/T03-10
- základ: task/T03-09
- commit: f26f56d49230a12512d5a70b3dc6877fad44cca0
- změněné soubory: public/lib/render-mapa.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
