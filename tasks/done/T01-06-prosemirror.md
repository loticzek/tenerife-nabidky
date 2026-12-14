---
id: T01-06
nazev: Popis nabídky z editoru Canarex na bezpečné HTML (prosemirror.php, nový)
soubory:
  - public/lib/prosemirror.php
akceptace: npx vitest run tests/davka-01/prosemirror.test.mjs
edit_format: whole
max_pokusu: 2
zavisi_na: T01-01
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Server umí převést popis nabídky z Canarex (odstavce, tučné, seznamy) na HTML bez rizika vložení cizího kódu.

Vytvoř nový soubor `public/lib/prosemirror.php` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```php
<?php
// Popis nabídky z editoru Canarex (ProseMirror/TipTap JSON) na bezpečné HTML. Veškerý text se escapuje,
// atributy z API se nepřebírají, odkazy se vypíšou jen jako text. Neznámé uzly: jen jejich obsah.
declare(strict_types=1);

const TN_PM_MAX_HLOUBKA = 20;

/** HTML popisu; pro nečitelný vstup prázdný řetězec. */
function tn_popis_html(mixed $doc): string
{
    if (!is_array($doc) || ($doc['type'] ?? '') !== 'doc') {
        return '';
    }
    return tn_pm_obsah($doc, 0);
}

function tn_pm_obsah(array $uzel, int $hloubka): string
{
    $obsah = $uzel['content'] ?? [];
    if (!is_array($obsah) || $hloubka > TN_PM_MAX_HLOUBKA) {
        return '';
    }
    $html = '';
    foreach ($obsah as $dite) {
        if (is_array($dite)) {
            $html .= tn_pm_uzel($dite, $hloubka + 1);
        }
    }
    return $html;
}

function tn_pm_uzel(array $uzel, int $hloubka): string
{
    $typ = is_string($uzel['type'] ?? null) ? $uzel['type'] : '';
    switch ($typ) {
        case 'text':
            return tn_pm_text($uzel);
        case 'hardBreak':
            return '<br>';
        case 'horizontalRule':
            return '<hr>';
        case 'paragraph':
            $vnitrek = tn_pm_obsah($uzel, $hloubka);
            return trim(str_replace('<br>', '', $vnitrek)) === '' ? '' : '<p>' . $vnitrek . '</p>';
        case 'heading':
            $uroven = (int) ($uzel['attrs']['level'] ?? 3);
            $znacka = $uroven <= 2 ? 'h3' : 'h4';
            $vnitrek = tn_pm_obsah($uzel, $hloubka);
            return trim($vnitrek) === '' ? '' : "<{$znacka}>" . $vnitrek . "</{$znacka}>";
        case 'bulletList':
            return '<ul>' . tn_pm_obsah($uzel, $hloubka) . '</ul>';
        case 'orderedList':
            return '<ol>' . tn_pm_obsah($uzel, $hloubka) . '</ol>';
        case 'listItem':
            return '<li>' . tn_pm_obsah($uzel, $hloubka) . '</li>';
        case 'blockquote':
            return '<blockquote>' . tn_pm_obsah($uzel, $hloubka) . '</blockquote>';
        default:
            return tn_pm_obsah($uzel, $hloubka);
    }
}

function tn_pm_text(array $uzel): string
{
    $text = is_string($uzel['text'] ?? null) ? $uzel['text'] : '';
    $text = (string) preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $text);
    $html = htmlspecialchars($text, ENT_QUOTES | ENT_SUBSTITUTE | ENT_HTML5, 'UTF-8');
    if ($html === '') {
        return '';
    }
    $znacky = ['bold' => 'strong', 'strong' => 'strong', 'italic' => 'em', 'em' => 'em', 'underline' => 'u'];
    $pouzite = [];
    foreach ((is_array($uzel['marks'] ?? null) ? $uzel['marks'] : []) as $znacka) {
        $nazev = is_array($znacka) && is_string($znacka['type'] ?? null) ? $znacka['type'] : '';
        if (isset($znacky[$nazev]) && !in_array($znacky[$nazev], $pouzite, true)) {
            $pouzite[] = $znacky[$nazev];
        }
    }
    foreach ($pouzite as $tag) {
        $html = "<{$tag}>" . $html . "</{$tag}>";
    }
    return $html;
}
```

## Výsledek runneru

- čas: 2026-12-14 20:45:41
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.4
- větev: task/T01-06
- základ: task/T01-01
- commit: b875f60e2a1dc187e32ac44a4503207e6cb729ca
- změněné soubory: public/lib/prosemirror.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
