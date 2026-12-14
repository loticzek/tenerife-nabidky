---
id: T01-07
nazev: Detail nabídky a stránka „nenalezena“ (render-detail.php, nový)
soubory:
  - public/lib/render-detail.php
akceptace: npx vitest run tests/davka-01/detail-render.test.mjs
edit_format: whole
max_pokusu: 2
zavisi_na: T01-06
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Server umí vykreslit detail: nadpis, cena, místo, galerie (9 fotek + rozbalení dalších), popis, vybavení a box „Napsat Robertovi“.

Vytvoř nový soubor `public/lib/render-detail.php` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```php
<?php
// Detail nabídky (HTML pro místo %%TN_DETAIL%% v šabloně) a stránka „nabídka nenalezena“.
declare(strict_types=1);

require_once __DIR__ . '/format.php';
require_once __DIR__ . '/prosemirror.php';

const TN_KONTAKT_EMAIL = 'west@re-max.cz';
const TN_STAVY_DETAIL = ['na-prodej' => 'Na prodej', 'rezervovano' => 'Rezervováno', 'prodano' => 'Prodáno'];

/** $d = tn_detail(). */
function tn_detail_html(array $d): string
{
    $id = (int) $d['id'];
    $titulek = $d['titulek'] !== '' ? $d['titulek'] : 'Nabídka ' . $id;
    $html = '<p class="detail-zpet"><a href="./">← Všechny nabídky</a></p>';
    $html .= '<article class="detail detail--' . tn_e($d['stav']) . '">';
    $html .= '<header class="detail-hlavicka">';
    if (isset(TN_STAVY_DETAIL[$d['stav']])) {
        $html .= '<p class="detail-stav">' . TN_STAVY_DETAIL[$d['stav']] . '</p>';
    }
    $html .= '<h1>' . tn_e($titulek) . '</h1>';
    $misto = tn_misto_text($d);
    if ($d['obec'] !== '' && $d['obec'] !== $d['lokalita']) {
        $misto .= ($misto !== '' ? ', ' : '') . $d['obec'];
    }
    if ($misto !== '') {
        $html .= '<p class="detail-misto">' . tn_e($misto) . '</p>';
    }
    $html .= '<p class="detail-cena">' . tn_e(tn_cena($d['cena'])) . '</p>';
    $parametry = tn_parametry_text($d);
    if ($parametry !== '') {
        $html .= '<p class="detail-parametry">' . tn_e($parametry) . '</p>';
    }
    $html .= '</header>';
    $html .= tn_galerie_html($d['fotky'], $titulek);
    $popis = tn_popis_html($d['popis']);
    if ($popis !== '') {
        $html .= '<section class="detail-popis" aria-labelledby="popis-nadpis"><h2 id="popis-nadpis">Popis</h2>' . $popis . '</section>';
    }
    if ($d['vybaveni'] !== []) {
        $html .= '<section class="detail-vybaveni" aria-labelledby="vybaveni-nadpis"><h2 id="vybaveni-nadpis">Vybavení a okolí</h2><ul>';
        foreach ($d['vybaveni'] as $polozka) {
            // ucfirst zvětší jen písmeno bez diakritiky (názvy z Canarex tak začínají); mbstring nepotřebuje.
            $html .= '<li>' . tn_e(ucfirst($polozka)) . '</li>';
        }
        $html .= '</ul></section>';
    }
    $predmet = rawurlencode('Zájem o nabídku ' . $id);
    $html .= '<aside class="detail-zajem" id="zajem" aria-labelledby="zajem-nadpis">';
    $html .= '<h2 id="zajem-nadpis">Máte o tuto nemovitost zájem?</h2>';
    $html .= '<p>Napište Robertovi, rád vám řekne víc a domluví prohlídku. Uveďte číslo nabídky ' . $id . '.</p>';
    $html .= '<p><a class="tlacitko" href="mailto:' . TN_KONTAKT_EMAIL . '?subject=' . tn_e($predmet) . '">Napsat Robertovi</a></p>';
    $html .= '</aside>';
    $html .= '<p class="detail-cislo">Číslo nabídky: ' . $id . '</p>';
    return $html . '</article>';
}

/** Galerie: první fotka velká a dalších 8 menších; zbytek se rozbalí (details, bez JavaScriptu). Bez fotek nic. */
function tn_galerie_html(array $fotky, string $titulek): string
{
    $fotky = array_values($fotky);
    if ($fotky === []) {
        return '';
    }
    $foto = function (int $i) use ($fotky, $titulek): string {
        $alt = $i === 0 ? $titulek : 'Fotka ' . ($i + 1) . ' z ' . count($fotky);
        return '<a class="galerie-foto' . ($i === 0 ? ' galerie-foto--hlavni' : '') . '" href="' . tn_e($fotky[$i]) . '">'
            . '<img src="' . tn_e($fotky[$i]) . '" alt="' . tn_e($alt) . '" width="1200" height="800"'
            . ($i === 0 ? ' fetchpriority="high"' : ' loading="lazy"') . ' decoding="async"></a>';
    };
    $html = '<div class="galerie">';
    for ($i = 0; $i < min(9, count($fotky)); $i++) {
        $html .= $foto($i);
    }
    $html .= '</div>';
    if (count($fotky) > 9) {
        $html .= '<details class="galerie-dalsi"><summary>Další fotky (' . (count($fotky) - 9) . ')</summary><div class="galerie">';
        for ($i = 9; $i < count($fotky); $i++) {
            $html .= $foto($i);
        }
        $html .= '</div></details>';
    }
    return $html;
}

function tn_nenalezeno_html(): string
{
    return '<div class="detail-nenalezeno"><h1>Nabídka nenalezena</h1>'
        . '<p>Tato nabídka už není v nabídce, nebo je číslo v odkazu chybné.</p>'
        . '<p><a class="tlacitko" href="./">Zobrazit všechny nabídky</a></p></div>';
}
```

## Výsledek runneru

- čas: 2026-12-14 20:46:13
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.5
- větev: task/T01-07
- základ: task/T01-06
- commit: eda1b3e417919611b0dd3841ff69232c4b05fd7f
- změněné soubory: public/lib/render-detail.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
