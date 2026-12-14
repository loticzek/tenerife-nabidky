---
id: T02-04
nazev: Výpis ve variantě REMAX West se „Zobrazit další“ (render-remax-vypis.php, nový)
soubory:
  - public/lib/render-remax-vypis.php
akceptace: npx vitest run tests/davka-02/remax-vypis.test.mjs
zavisi_na: T02-03
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Výpis REMAX West: filtry, řazení, karty po 12 a tlačítko „Zobrazit další“, které přidá další nabídky pod předchozí.

Vytvoř nový soubor `public/lib/render-remax-vypis.php` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```php
<?php
// Výpis ve variantě REMAX West (HTML pro místo %%TN_VYPIS%% v šabloně vypis-remax): filtry, řazení, karty a tlačítko
// „Zobrazit další“. Jako na remax-west.cz přibývají další nabídky pod předchozí: strana N ukáže prvních N × 12 nabídek.
declare(strict_types=1);

require_once __DIR__ . '/format.php';
require_once __DIR__ . '/nabidky-filtr.php';
require_once __DIR__ . '/render-remax-karta.php';
require_once __DIR__ . '/render-remax-filtry.php';

/** $polozky = všechny položky z tn_polozka, nebo null, když data nejsou k dispozici. $p = tn_parametry(). */
function tn_remax_vypis_html(?array $polozky, array $p): string
{
    if ($polozky === null) {
        return '<p class="rw-zprava" role="status">Nabídky se teď nepodařilo načíst. Zkuste to prosím za chvíli znovu.</p>';
    }
    $vysledky = tn_filtruj($polozky, $p);
    $nabizene = count(array_filter($polozky, fn (array $n): bool => $n['stav'] === 'na-prodej' || $n['stav'] === 'rezervovano'));
    $prodane = count(array_filter($polozky, fn (array $n): bool => $n['stav'] === 'prodano'));
    $html = tn_remax_filtry_html($p, tn_moznosti($polozky), count($vysledky), $nabizene, $nabizene + $prodane);
    $html .= tn_remax_razeni_html($p);
    if ($vysledky === []) {
        return $html . '<p class="rw-zprava" role="status">Filtrům neodpovídá žádná nabídka. <a href="./">Zobrazit všechny nabídky</a></p>';
    }
    $stran = (int) ceil(count($vysledky) / TN_NA_STRANU);
    $strana = min($p['strana'], $stran);
    $html .= '<div class="rw-karty">';
    foreach (array_slice($vysledky, 0, $strana * TN_NA_STRANU) as $i => $n) {
        $html .= tn_remax_karta($n, $i > 0 && $i % TN_NA_STRANU === 0 ? 'nabidka-' . ($i + 1) : '');
    }
    $html .= '</div>';
    if ($strana < $stran) {
        $odkaz = './' . tn_dotaz($p, ['strana' => $strana + 1]) . '#nabidka-' . ($strana * TN_NA_STRANU + 1);
        $html .= '<div class="rw-dalsi-strana"><a class="rw-tlacitko" href="' . tn_e($odkaz) . '">Zobrazit další</a></div>';
    }
    return $html;
}
```

## Výsledek runneru

- čas: 2026-12-14 22:17:54
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.5
- větev: task/T02-04
- základ: task/T02-03
- commit: 668149623a2ef3e47fcd68959bee9a0d6c065bdd
- změněné soubory: public/lib/render-remax-vypis.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
