---
id: T03-06
nazev: E-mail Robertovi o poptávce (poptavka-upozorneni.php, nový)
soubory:
  - public/lib/poptavka-upozorneni.php
akceptace: npx vitest run tests/davka-03/poptavka-upozorneni.test.mjs
zavisi_na: T03-05
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu nic. Robert dostane e-mail s nabídkou, údaji zájemce, zprávou a QR kódem telefonu; odpovědí píše rovnou zájemci.

Vytvoř nový soubor `public/lib/poptavka-upozorneni.php` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```php
<?php
// Upozornění e-mailem Robertovi na novou poptávku (převzato z RSH lead-notify.php a upraveno). Poptávka je uložená
// v úložišti, e-mail je jen upozornění: když se nepovede, poptávka zůstává. Když zájemce vyplnil telefon, je v e-mailu
// QR kód: Robert ho načte telefonem a rovnou volá.
declare(strict_types=1);

require_once __DIR__ . '/qr.php';

/** Telefon pro odkaz tel: a QR kód: jen číslice s předvolbou, devět číslic bez předvolby = Česko (+420). */
function tn_upozorneni_tel(string $telefon): string
{
    $cislice = (string) preg_replace('/\D/', '', $telefon);
    if (str_starts_with(trim($telefon), '+')) {
        return '+' . $cislice;
    }
    if (str_starts_with($cislice, '00')) {
        return '+' . substr($cislice, 2);
    }
    if (strlen($cislice) === 9) {
        return '+420' . $cislice;
    }
    return '+' . $cislice;
}

/** Hlavička e-mailu v UTF-8 (RFC 2047). */
function tn_upozorneni_hlavicka(string $text): string
{
    return '=?UTF-8?B?' . base64_encode($text) . '?=';
}

/**
 * Sestaví e-mail o nové poptávce.
 *
 * @param array<string, string> $p výstup tn_poptavka_over (jmeno, email, telefon, zprava)
 * @param array<string, mixed> $config notify_to, notify_from
 * @return array{to: string, subject: string, headers: string, body: string}
 */
function tn_upozorneni_zprava(array $p, int $nabidka, string $titulek, string $odkaz, string $prostredi, int $ted, array $config): array
{
    $e = fn (string $hodnota): string => htmlspecialchars($hodnota, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $telefon = $p['telefon'] ?? '';
    $tel = $telefon === '' ? '' : tn_upozorneni_tel($telefon);
    $cas = (new DateTimeImmutable('@' . $ted))->setTimezone(new DateTimeZone('Europe/Prague'))->format('j. n. Y G:i');
    $prefix = $prostredi === 'production' ? '' : '[' . strtoupper($prostredi) . '] ';
    $nadpis = $prefix . 'Nová poptávka z webu Nemovitosti na Tenerife';

    $radky = [
        'Nabídka' => $nabidka . ' – ' . $titulek,
        'Jméno' => $p['jmeno'],
        'E-mail' => $p['email'],
        'Telefon' => $telefon === '' ? 'neuvedl' : $telefon,
        'Přijato' => $cas,
    ];

    $text = $nadpis . "\r\n\r\n";
    $html = '<!doctype html><html lang="cs"><head><meta charset="utf-8"><title>Nová poptávka</title></head>'
        . '<body style="margin:0;padding:24px;background:#f7f5ee;color:#0c2749;font-family:Arial,sans-serif;font-size:16px;line-height:1.5">'
        . '<h1 style="margin:0 0 16px;font-size:22px">' . $e($nadpis) . '</h1>'
        . '<table role="presentation" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:0 0 20px">';
    foreach ($radky as $popis => $hodnota) {
        $text .= $popis . ': ' . $hodnota . "\r\n";
        $bunka = $e($hodnota);
        if ($popis === 'Nabídka') {
            $bunka = '<a href="' . $e($odkaz) . '" style="color:#0043ff">' . $bunka . '</a>';
        } elseif ($popis === 'Telefon' && $tel !== '') {
            $bunka = '<a href="tel:' . $e($tel) . '" style="color:#0043ff;font-weight:bold">' . $bunka . '</a>';
        } elseif ($popis === 'E-mail') {
            $bunka = '<a href="mailto:' . $e($hodnota) . '" style="color:#0043ff">' . $bunka . '</a>';
        }
        $html .= '<tr><th align="left" style="padding:4px 16px 4px 0;font-weight:normal;color:#4a5a70">' . $e($popis) . '</th>'
            . '<td style="padding:4px 0">' . $bunka . '</td></tr>';
    }
    $html .= '</table>';
    $text .= 'Odkaz na nabídku: ' . $odkaz . "\r\n";
    $zprava = $p['zprava'] ?? '';
    if ($zprava !== '') {
        $html .= '<p style="margin:0 0 4px;font-weight:bold">Zpráva:</p>'
            . '<p style="margin:0 0 20px;white-space:pre-line">' . $e($zprava) . '</p>';
        $text .= "\r\nZpráva:\r\n" . str_replace("\n", "\r\n", $zprava) . "\r\n";
    }
    if ($tel !== '') {
        $html .= '<p style="margin:0 0 8px;font-weight:bold">Načti kód fotoaparátem telefonu a rovnou voláš:</p>'
            . '<p style="margin:0 0 20px"><img src="cid:qr-telefon" width="264" height="264" alt="QR kód s telefonem ' . $e($tel) . '" style="display:block;border:0"></p>';
        $text .= "\r\nZavolat: tel:" . $tel . "\r\n";
    }
    $poznamka = 'Odpověz přímo na tento e-mail, odpověď půjde zájemci. Poptávka je uložená i na webu.';
    $html .= '<p style="margin:0;font-size:13px;color:#4a5a70">' . $e($poznamka) . '</p></body></html>';
    $text .= "\r\n" . $poznamka . "\r\n";

    $cast = fn (string $obsah): string => rtrim(chunk_split(base64_encode($obsah), 76, "\r\n"));
    $vnejsi = 'tn-alt-' . bin2hex(random_bytes(8));
    $body = '--' . $vnejsi . "\r\n"
        . "Content-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . $cast($text) . "\r\n"
        . '--' . $vnejsi . "\r\n";
    if ($tel === '') {
        $body .= "Content-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . $cast($html) . "\r\n";
    } else {
        $vnitrni = 'tn-rel-' . bin2hex(random_bytes(8));
        $png = tn_qr_png(tn_qr_matrix('tel:' . $tel));
        $body .= 'Content-Type: multipart/related; boundary="' . $vnitrni . '"' . "\r\n\r\n"
            . '--' . $vnitrni . "\r\n"
            . "Content-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . $cast($html) . "\r\n"
            . '--' . $vnitrni . "\r\n"
            . "Content-Type: image/png; name=\"qr-telefon.png\"\r\nContent-Transfer-Encoding: base64\r\n"
            . "Content-ID: <qr-telefon>\r\nContent-Disposition: inline; filename=\"qr-telefon.png\"\r\n\r\n" . $cast($png) . "\r\n"
            . '--' . $vnitrni . "--\r\n";
    }
    $body .= '--' . $vnejsi . "--\r\n";

    $hlavicky = implode("\r\n", [
        'From: ' . tn_upozorneni_hlavicka('Nemovitosti na Tenerife') . ' <' . (string) $config['notify_from'] . '>',
        'Reply-To: ' . $p['email'],
        'MIME-Version: 1.0',
        'Content-Type: multipart/alternative; boundary="' . $vnejsi . '"',
        'X-Auto-Response-Suppress: All',
    ]);

    return [
        'to' => (string) $config['notify_to'],
        'subject' => tn_upozorneni_hlavicka($prefix . 'Poptávka k nabídce ' . $nabidka . ': ' . $p['jmeno']),
        'headers' => $hlavicky,
        'body' => $body,
    ];
}

/**
 * Pošle upozornění, když je v konfiguraci platný příjemce i odesílatel. Vrací „off“ (vypnuto), „sent“ nebo „failed“.
 * $config['notify_send'] (jen Closure, pro testy) nahradí funkci mail().
 *
 * @param array<string, string> $p
 * @param array<string, mixed> $config
 */
function tn_upozorni(array $config, array $p, int $nabidka, string $titulek, string $odkaz, string $prostredi, int $ted): string
{
    $komu = $config['notify_to'] ?? null;
    $od = $config['notify_from'] ?? null;
    if (!is_string($komu) || !is_string($od) || filter_var($komu, FILTER_VALIDATE_EMAIL) === false || filter_var($od, FILTER_VALIDATE_EMAIL) === false) {
        return 'off';
    }
    $zprava = tn_upozorneni_zprava($p, $nabidka, $titulek, $odkaz, $prostredi, $ted, $config);
    $posli = ($config['notify_send'] ?? null) instanceof Closure
        ? $config['notify_send']
        : fn (string $komu, string $predmet, string $telo, string $hlavicky): bool => mail($komu, $predmet, $telo, $hlavicky);
    return $posli($zprava['to'], $zprava['subject'], $zprava['body'], $zprava['headers']) === true ? 'sent' : 'failed';
}
```

## Výsledek runneru

- čas: 2026-12-15 20:03:56
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.9
- větev: task/T03-06
- základ: task/T03-05
- commit: c5af8d0ecc2c31ea843f04c4e0217986e5b56a5d
- změněné soubory: public/lib/poptavka-upozorneni.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
