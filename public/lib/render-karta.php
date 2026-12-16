<?php
// Karta nabídky ve výpisu (HTML). Všechny texty z API se escapují přes tn_e.
declare(strict_types=1);

require_once __DIR__ . '/format.php';
require_once __DIR__ . '/foto-velikost.php';

const TN_STITKY = ['rezervovano' => 'Rezervováno', 'prodano' => 'Prodáno'];

function tn_karta(array $n): string
{
    $odkaz = 'nabidka.php?id=' . (int) $n['id'];
    $titulek = $n['titulek'] !== '' ? $n['titulek'] : 'Nabídka ' . (int) $n['id'];
    $html = '<article class="karta karta--' . tn_e($n['stav']) . '">';
    $html .= '<a class="karta-odkaz" href="' . tn_e($odkaz) . '">';
    $html .= '<div class="karta-foto">';
    if ($n['foto'] !== '') {
        $html .= '<img src="' . tn_e(tn_foto_velikost($n['foto'], 'karta')) . '" alt="" width="640" height="427" loading="lazy" decoding="async">';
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
