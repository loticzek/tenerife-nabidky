<?php
// Detail nabídky (HTML pro místo %%TN_DETAIL%% v šabloně) a stránka „nabídka nenalezena“.
declare(strict_types=1);

require_once __DIR__ . '/format.php';
require_once __DIR__ . '/foto-velikost.php';
require_once __DIR__ . '/prosemirror.php';
require_once __DIR__ . '/render-poptavka.php';
require_once __DIR__ . '/render-mapa.php';
const TN_STAVY_DETAIL = ['na-prodej' => 'Na prodej', 'rezervovano' => 'Rezervováno', 'prodano' => 'Prodáno'];

/** $d = tn_detail(); $ted = čas zobrazení formuláře; $poptavka = výsledek odeslání z adresy (tn_poptavka_vysledek). */
function tn_detail_html(array $d, ?int $ted = null, string $poptavka = ''): string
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
    $html .= tn_mapa_detail_html($d);
    $html .= tn_poptavka_html($id, $ted ?? time(), $poptavka);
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
        return '<a class="galerie-foto' . ($i === 0 ? ' galerie-foto--hlavni' : '') . '" href="' . tn_e(tn_foto_velikost($fotky[$i], 'velka')) . '">'
            . '<img src="' . tn_e(tn_foto_velikost($fotky[$i], $i === 0 ? 'detail' : 'karta')) . '" alt="' . tn_e($alt) . '" width="1200" height="800"'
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
