---
id: T04-01
nazev: Texty z API bez zmínky o partnerovi (bez-partnera.php, nový)
soubory:
  - public/lib/bez-partnera.php
akceptace: npx vitest run tests/davka-04/bez-partnera.test.mjs
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Filtr, který z titulků a popisů vynechá věty se jménem CanarexReal.

Vytvoř nový soubor `public/lib/bez-partnera.php` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```php
<?php
// Web neuvádí, odkud nabídky pocházejí (rozhodnutí PO 2026-12-15). Texty z API proto projdou tímto filtrem: z krátkých
// textů (titulek, vybavení) zmizí jméno partnera, z popisu celá věta, ve které je jméno, web nebo e-mail partnera.
// Bez rozšíření mbstring a ctype.
declare(strict_types=1);

const TN_PARTNER = '/canarex/i';

/** Krátký text bez jména partnera, i s předložkou nebo oddělovačem před ním („Byt | CanarexReal“ => „Byt“). */
function tn_bez_partnera(string $text): string
{
    if (preg_match(TN_PARTNER, $text) !== 1) {
        return $text;
    }
    $vzor = '/\s*(?:[-–—|·,:(]\s*)?(?:(?:ve\s+spolupráci\s+)?(?:s|se|od|u)\s+)?[^\s(|]*canarex[^\s)|]*(?:\s+real(?:\s+estate)?\b)?\)?/iu';
    return trim((string) preg_replace($vzor, '', $text));
}

/** Popis nabídky (ProseMirror JSON) bez vět, které partnera zmiňují. Prázdné odstavce a položky seznamu zmizí. */
function tn_popis_bez_partnera(array $uzel): array
{
    if (!is_array($uzel['content'] ?? null) || preg_match(TN_PARTNER, tn_partner_text($uzel)) !== 1) {
        return $uzel;
    }
    $obsah = array_values(array_filter($uzel['content'], 'is_array'));
    foreach ($obsah as $dite) {
        if (in_array($dite['type'] ?? '', ['text', 'hardBreak'], true)) {
            $uzel['content'] = tn_partner_radek($obsah);
            return $uzel;
        }
    }
    $novy = [];
    foreach ($obsah as $dite) {
        $zminka = preg_match(TN_PARTNER, tn_partner_text($dite)) === 1;
        $dite = tn_popis_bez_partnera($dite);
        if (!$zminka || trim(tn_partner_text($dite)) !== '') {
            $novy[] = $dite;
        }
    }
    $uzel['content'] = $novy;
    return $uzel;
}

/** Prostý text uzlu; zalomení řádku je jeden znak „\n“. */
function tn_partner_text(array $uzel): string
{
    $typ = $uzel['type'] ?? '';
    if ($typ === 'text') {
        return is_string($uzel['text'] ?? null) ? $uzel['text'] : '';
    }
    if ($typ === 'hardBreak') {
        return "\n";
    }
    $text = '';
    foreach (is_array($uzel['content'] ?? null) ? $uzel['content'] : [] as $dite) {
        $text .= is_array($dite) ? tn_partner_text($dite) : '';
    }
    return $text;
}

/** Části jednoho odstavce (text, zalomení) bez vět se zmínkou; věta může jít přes víc částí (tučné, kurzíva). */
function tn_partner_radek(array $casti): array
{
    $text = implode('', array_map('tn_partner_text', $casti));
    // Věta končí tečkou, vykřičníkem, otazníkem nebo výpustkou a mezerou, nebo koncem řádku (tečka v adrese webu ne).
    preg_match_all('/(?:[^\n.!?…]|[.!?…](?!\s|$))*(?:[.!?…]+[^\S\n]*|\n|$)/u', $text, $nalezy, PREG_OFFSET_CAPTURE);
    $vyrezy = [];
    foreach ($nalezy[0] ?? [] as [$veta, $od]) {
        if (preg_match(TN_PARTNER, $veta) === 1) {
            $vyrezy[] = [$od, $od + strlen($veta)];
        }
    }
    // Když se text nepodaří rozdělit (neplatné UTF-8), odstavec se zmínkou se vynechá celý.
    if ($vyrezy === []) {
        return [];
    }
    $novy = [];
    $od = 0;
    foreach ($casti as $cast) {
        $puvodni = tn_partner_text($cast);
        $do = $od + strlen($puvodni);
        $zbytek = '';
        $pozice = $od;
        foreach ($vyrezy as [$a, $b]) {
            if ($b <= $pozice || $a >= $do) {
                continue;
            }
            $zbytek .= substr($puvodni, $pozice - $od, max(0, $a - $pozice));
            $pozice = min($do, $b);
        }
        $zbytek .= substr($puvodni, $pozice - $od);
        $od = $do;
        if ($zbytek === '') {
            continue;
        }
        if (($cast['type'] ?? '') === 'text') {
            $cast['text'] = $zbytek;
        }
        $novy[] = $cast;
    }
    return $novy;
}
```

## Výsledek runneru

- čas: 2026-12-15 22:33:27
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 1.3
- větev: task/T04-01
- základ: main
- commit: d5dafdfff15b37c17ece0ff22d86af017f9c1e25
- změněné soubory: public/lib/bez-partnera.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
