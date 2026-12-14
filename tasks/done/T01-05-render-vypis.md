---
id: T01-05
nazev: Výpis nabídek se stránkováním (render-vypis.php, nový)
soubory:
  - public/lib/render-vypis.php
akceptace: npx vitest run tests/davka-01/vypis.test.mjs
edit_format: whole
max_pokusu: 2
zavisi_na: T01-04
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Server umí složit celý výpis: filtry, „N nabídek“, 12 karet na stránku, stránkování a zprávy pro prázdný výsledek nebo výpadek dat.

Vytvoř nový soubor `public/lib/render-vypis.php` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```php
<?php
// Výpis nabídek: filtry, počet, karty a stránkování (HTML pro místo %%TN_VYPIS%% v šabloně).
declare(strict_types=1);

require_once __DIR__ . '/format.php';
require_once __DIR__ . '/nabidky-filtr.php';
require_once __DIR__ . '/render-karta.php';
require_once __DIR__ . '/render-filtry.php';

/** $polozky = všechny položky z tn_polozka, nebo null, když data nejsou k dispozici. $p = tn_parametry(). */
function tn_vypis_html(?array $polozky, array $p): string
{
    if ($polozky === null) {
        return '<p class="vypis-zprava" role="status">Nabídky se teď nepodařilo načíst. Zkuste to prosím za chvíli znovu.</p>';
    }
    $vysledky = tn_filtruj($polozky, $p);
    $stranka = tn_strankuj($vysledky, $p['strana']);
    $html = tn_filtry_html($p, tn_moznosti($polozky));
    $html .= '<p class="vypis-pocet" role="status">' . tn_e(tn_pocet($stranka['celkem'], 'nabídka', 'nabídky', 'nabídek')) . '</p>';
    if ($stranka['celkem'] === 0) {
        return $html . '<p class="vypis-zprava">Filtrům neodpovídá žádná nabídka. <a href="./">Zobrazit všechny nabídky</a></p>';
    }
    $html .= '<div class="vypis-mrizka">';
    foreach ($stranka['polozky'] as $n) {
        $html .= tn_karta($n);
    }
    $html .= '</div>';
    return $html . tn_strankovani_html($stranka, $p);
}

/** Odkazy na stránky; jen když je víc než jedna stránka. */
function tn_strankovani_html(array $stranka, array $p): string
{
    if ($stranka['stran'] <= 1) {
        return '';
    }
    $odkaz = fn (int $strana): string => './' . tn_dotaz($p, ['strana' => $strana]);
    $html = '<nav class="strankovani" aria-label="Stránkování"><ul>';
    if ($stranka['strana'] > 1) {
        $html .= '<li><a href="' . tn_e($odkaz($stranka['strana'] - 1)) . '" rel="prev">Předchozí</a></li>';
    }
    for ($i = 1; $i <= $stranka['stran']; $i++) {
        $html .= $i === $stranka['strana']
            ? '<li><span aria-current="page">' . $i . '</span></li>'
            : '<li><a href="' . tn_e($odkaz($i)) . '">' . $i . '</a></li>';
    }
    if ($stranka['strana'] < $stranka['stran']) {
        $html .= '<li><a href="' . tn_e($odkaz($stranka['strana'] + 1)) . '" rel="next">Další</a></li>';
    }
    return $html . '</ul></nav>';
}
```

## Výsledek runneru

- čas: 2026-12-14 20:45:16
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.4
- větev: task/T01-05
- základ: task/T01-04
- commit: 85413180c91954198e2df194202521fa769f0db7
- změněné soubory: public/lib/render-vypis.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
