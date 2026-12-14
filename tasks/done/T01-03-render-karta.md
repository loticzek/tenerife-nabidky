---
id: T01-03
nazev: Karta nabídky ve výpisu (render-karta.php, nový)
soubory:
  - public/lib/render-karta.php
akceptace: npx vitest run tests/davka-01/karta.test.mjs
edit_format: whole
max_pokusu: 2
zavisi_na: T01-02
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Server umí vykreslit kartu nabídky: fotka, štítek Rezervováno/Prodáno, cena, název, místo a parametry.

Vytvoř nový soubor `public/lib/render-karta.php` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```php
<?php
// Karta nabídky ve výpisu (HTML). Všechny texty z API se escapují přes tn_e.
declare(strict_types=1);

require_once __DIR__ . '/format.php';

const TN_STITKY = ['rezervovano' => 'Rezervováno', 'prodano' => 'Prodáno'];

function tn_karta(array $n): string
{
    $odkaz = 'nabidka.php?id=' . (int) $n['id'];
    $titulek = $n['titulek'] !== '' ? $n['titulek'] : 'Nabídka ' . (int) $n['id'];
    $html = '<article class="karta karta--' . tn_e($n['stav']) . '">';
    $html .= '<a class="karta-odkaz" href="' . tn_e($odkaz) . '">';
    $html .= '<div class="karta-foto">';
    if ($n['foto'] !== '') {
        $html .= '<img src="' . tn_e($n['foto']) . '" alt="" width="640" height="427" loading="lazy" decoding="async">';
    }
    if (isset(TN_STITKY[$n['stav']])) {
        $html .= '<span class="karta-stitek">' . TN_STITKY[$n['stav']] . '</span>';
    }
    $html .= '</div>';
    $html .= '<div class="karta-telo">';
    $html .= '<p class="karta-cena">' . tn_e(tn_cena($n['cena'])) . '</p>';
    $html .= '<h2 class="karta-titulek">' . tn_e($titulek) . '</h2>';
    $misto = tn_misto_text($n);
    if ($misto !== '') {
        $html .= '<p class="karta-misto">' . tn_e($misto) . '</p>';
    }
    $parametry = tn_parametry_text($n);
    if ($parametry !== '') {
        $html .= '<p class="karta-parametry">' . tn_e($parametry) . '</p>';
    }
    $html .= '</div></a></article>';
    return $html;
}
```

## Výsledek runneru

- čas: 2026-12-14 20:44:27
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.3
- větev: task/T01-03
- základ: task/T01-02
- commit: f3af233285228a2e9d1aede2e7ed8eb0a83a7e3d
- změněné soubory: public/lib/render-karta.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
