---
id: T02-03
nazev: Karta nabídky ve variantě REMAX West (render-remax-karta.php, nový)
soubory:
  - public/lib/render-remax-karta.php
akceptace: npx vitest run tests/davka-02/remax-karta.test.mjs
zavisi_na: T02-02
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Karta jako na remax-west.cz: štítek „Prodej, Apartmán“, fotka, bílý rámeček s nadpisem, lokalitou a cenou.

Vytvoř nový soubor `public/lib/render-remax-karta.php` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```php
<?php
// Karta nabídky ve variantě REMAX West: věrná kopie karty z remax-west.cz/reality/vse/ (štítek „Prodej, Apartmán“,
// fotka, bílý rámeček s nadpisem, lokalitou a cenou). Všechny texty z API se escapují přes tn_e.
declare(strict_types=1);

require_once __DIR__ . '/format.php';

const TN_REMAX_STAVY = ['na-prodej' => 'Prodej', 'rezervovano' => 'Rezervováno', 'prodano' => 'Prodáno'];
const TN_REMAX_PIN = '<svg class="rw-pin" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">'
    . '<path d="M12 4a5.3 5.3 0 0 0-5.3 5.3c0 .7.1 1.3.4 1.9l3.8 8.1a1.2 1.2 0 0 0 2.2 0l3.8-8.1c.3-.6.4-1.2.4-1.9A5.3 5.3 0 0 0 12 4zm0 7.3a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/></svg>';

/** $n = položka z tn_polozka; $kotva = id karty (první karta další stránky, cíl odkazu „Zobrazit další“), nebo ''. */
function tn_remax_karta(array $n, string $kotva = ''): string
{
    $id = (int) $n['id'];
    $odkaz = tn_e('nabidka.php?id=' . $id);
    $titulek = $n['titulek'] !== '' ? $n['titulek'] : 'Nabídka ' . $id;
    $stitek = implode(', ', array_filter([TN_REMAX_STAVY[$n['stav']] ?? '', (string) $n['typ']], fn (string $s): bool => $s !== ''));
    $html = '<article class="rw-karta rw-karta--' . tn_e($n['stav']) . '"' . ($kotva !== '' ? ' id="' . tn_e($kotva) . '"' : '') . '>';
    if ($stitek !== '') {
        $html .= '<div class="rw-stitky">' . tn_e($stitek) . '</div>';
    }
    // Fotka je druhý odkaz na tutéž nabídku: čtečky ho přeskočí, nadpis níž je hlavní odkaz.
    $html .= '<figure class="rw-karta-foto"><a href="' . $odkaz . '" tabindex="-1" aria-hidden="true">';
    if ($n['foto'] !== '') {
        $html .= '<img src="' . tn_e($n['foto']) . '" alt="" width="415" height="405" loading="lazy" decoding="async">';
    }
    $html .= '</a></figure>';
    $html .= '<div class="rw-karta-text">';
    $html .= '<h2 class="rw-karta-titulek"><a href="' . $odkaz . '">' . tn_e($titulek) . '</a></h2>';
    $misto = $n['lokalita'] !== '' ? $n['lokalita'] : (string) $n['obec'];
    if ($misto !== '') {
        $html .= '<div class="rw-karta-misto">' . TN_REMAX_PIN . '<span>' . tn_e($misto) . '</span></div>';
    }
    $html .= $n['cena'] === null || $n['cena'] <= 0
        ? '<span class="rw-karta-cena rw-karta-cena--dotaz">Cena na dotaz</span>'
        : '<span class="rw-karta-cena">' . tn_cislo((int) $n['cena']) . ' <span class="rw-mena">€</span></span>';
    return $html . '</div></article>';
}
```

## Výsledek runneru

- čas: 2026-12-14 22:17:22
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.5
- větev: task/T02-03
- základ: task/T02-02
- commit: 442cf2843425be343386dd3acb72ef67b6f6fd33
- změněné soubory: public/lib/render-remax-karta.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
