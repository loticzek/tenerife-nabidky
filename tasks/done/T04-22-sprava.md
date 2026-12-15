---
id: T04-22
nazev: Logika správy poptávek (sprava.php, nový)
soubory:
  - public/lib/sprava.php
akceptace: npx vitest run tests/davka-04/sprava.test.mjs
zavisi_na: T04-21
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Správa hlídá přihlášení, pokusy o heslo a každou změnu.

Vytvoř nový soubor `public/lib/sprava.php` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```php
<?php
// Správa poptávek pro Roberta (převzato z RSH admin-handler.php a upraveno): přihlášení, seznam, detail, změna stavu,
// výmaz na žádost, export CSV a změna hesla. Nic nevypisuje ani neloguje osobní údaje; odpověď vrací sprava/index.php.
declare(strict_types=1);

require_once __DIR__ . '/poptavka.php';
require_once __DIR__ . '/sprava-prihlaseni.php';
require_once __DIR__ . '/sprava-vzhled.php';

/**
 * @param array<string, mixed> $server údaje požadavku (REQUEST_METHOD, HTTP_HOST, HTTP_ORIGIN, HTTP_REFERER, REMOTE_ADDR, SCRIPT_NAME)
 * @param array<string, mixed> $get parametry adresy (a = akce, id, ulozeno, smazano, zmeneno)
 * @param array<string, mixed> $post pole formuláře
 * @param array<string, mixed> $cookies cookies požadavku (tn_sprava)
 * @param array<string, mixed> $config dir (složka úložiště), environment (volitelné), users (jméno => hash hesla)
 * @return array{0: int, 1: list<string>, 2: string} stavový kód, hlavičky a tělo odpovědi
 */
function tn_sprava_zpracuj(array $server, array $get, array $post, array $cookies, array $config, int $ted): array
{
    // Stránky s hláškou vracejí 200: IIS na stagingu může tělo chybových odpovědí nahradit svou stránkou.
    $stranka = fn (string $html, int $stav = 200): array => [$stav, ['Content-Type: text/html; charset=utf-8'], $html];
    $presmeruj = fn (string $kam, string ...$hlavicky): array => [303, ['Location: ?a=' . $kam, ...$hlavicky], ''];
    $text = fn (array $zdroj, string $klic): string => is_string($zdroj[$klic] ?? null) ? $zdroj[$klic] : '';

    $host = (string) preg_replace('/:\d+$/', '', $text($server, 'HTTP_HOST'));
    $prostredi = tn_poptavka_prostredi($config, $host);
    $dir = $text($config, 'dir');
    $hesla = is_array($config['users'] ?? null) ? $config['users'] : [];
    if ($prostredi === null || $dir === '' || $hesla === []) {
        return $stranka(tn_sprava_stranka('Správa je vypnutá', '<p>Správa poptávek zatím nemá nastavené přihlášení.</p>'), 503);
    }

    $odeslano = $text($server, 'REQUEST_METHOD') === 'POST';
    $akce = $text($get, 'a') !== '' ? $text($get, 'a') : 'seznam';
    $id = preg_match('/^[1-9]\d{0,9}$/', $text($get, 'id')) === 1 ? (int) $get['id'] : 0;
    $cesta = rtrim(str_replace('\\', '/', dirname($text($server, 'SCRIPT_NAME'))), '/') . '/';

    if ($odeslano && !tn_ochrana_puvod($text($server, 'HTTP_ORIGIN'), $text($server, 'HTTP_REFERER'), $host)) {
        return $stranka(tn_sprava_html_prihlaseni('Požadavek nepřišel ze správy. Načti stránku znovu.'));
    }

    try {
        // Otevření úložiště složku zároveň zamkne, takže relace a hesla vznikají až v zamčené složce.
        $pdo = tn_uloziste_otevri($dir);
        $hesla = tn_sprava_hesla($hesla, $dir);

        if ($akce === 'prihlasit' && $odeslano) {
            $ip = $text($server, 'REMOTE_ADDR') !== '' ? $text($server, 'REMOTE_ADDR') : 'neznama';
            if (!tn_ochrana_limit($dir . DIRECTORY_SEPARATOR . 'limit-sprava', $ip, $ted, 5, 900)) {
                return $stranka(tn_sprava_html_prihlaseni('Příliš mnoho pokusů. Zkus to znovu za 15 minut.'));
            }
            $kdo = tn_sprava_over($hesla, trim($text($post, 'jmeno')), $text($post, 'heslo'));
            if ($kdo === null) {
                return $stranka(tn_sprava_html_prihlaseni('Přihlášení se nepovedlo.'));
            }
            return $presmeruj('seznam', tn_sprava_cookie(tn_sprava_relace_zaloz($dir, $kdo, $ted), $cesta));
        }

        $token = $text($cookies, 'tn_sprava');
        $relace = tn_sprava_relace($dir, $token, $ted);
        // Účet odebraný z konfigurace ztratí přístup hned, ne až s koncem relace.
        if ($relace === null || !array_key_exists($relace['kdo'], $hesla)) {
            return $stranka(tn_sprava_html_prihlaseni($odeslano ? 'Přihlášení vypršelo. Přihlas se znovu.' : ''));
        }
        $kdo = $relace['kdo'];
        $csrf = $relace['csrf'];
        if ($odeslano && !tn_sprava_csrf_ok($relace, $post['csrf'] ?? null)) {
            return $stranka(tn_sprava_stranka('Formulář vypršel', '<p>Načti stránku znovu a akci opakuj. Nic se nezměnilo.</p>', $kdo, $csrf));
        }

        if ($akce === 'odhlasit' && $odeslano) {
            tn_sprava_relace_zrus($dir, $token);
            return $presmeruj('seznam', tn_sprava_cookie('', $cesta));
        }

        if ($akce === 'heslo' && !$odeslano) {
            return $stranka(tn_sprava_html_heslo($kdo, $csrf, $text($get, 'zmeneno') === '1' ? 'Heslo změněno. Ostatní přihlášení tohoto účtu byla odhlášena.' : ''));
        }
        if ($akce === 'heslo') {
            if (!tn_ochrana_limit($dir . DIRECTORY_SEPARATOR . 'limit-heslo', $kdo, $ted, 5, 900)) {
                return $stranka(tn_sprava_html_heslo($kdo, $csrf, 'Příliš mnoho pokusů. Zkus to znovu za 15 minut.'));
            }
            $problem = tn_sprava_over($hesla, $kdo, $text($post, 'heslo')) === null
                ? 'Současné heslo nesouhlasí.'
                : tn_sprava_heslo_problem($text($post, 'heslo'), $text($post, 'nove'), $text($post, 'nove2'));
            if ($problem !== '') {
                return $stranka(tn_sprava_html_heslo($kdo, $csrf, $problem . ' Nic se nezměnilo.'));
            }
            tn_sprava_heslo_uloz($dir, $kdo, $text($post, 'nove'));
            tn_sprava_relace_zrus_ostatni($dir, $kdo, $token);
            return $presmeruj('heslo&zmeneno=1');
        }

        // Mazání po 12 měsících běží i při práci ve správě, nejen s novou poptávkou.
        tn_uloziste_procisti($pdo, $ted);
        if ($akce === 'seznam' && !$odeslano) {
            return $stranka(tn_sprava_html_seznam(tn_uloziste_seznam($pdo, $prostredi), $kdo, $csrf, $text($get, 'smazano') === '1' ? 'Poptávka byla smazána i s historií.' : ''));
        }
        if ($akce === 'export' && $odeslano) {
            $soubor = 'poptavky-' . tn_sprava_datum($ted, 'Y-m-d') . '.csv';
            return [200, ['Content-Type: text/csv; charset=utf-8', 'Content-Disposition: attachment; filename="' . $soubor . '"'], tn_sprava_csv(tn_uloziste_seznam($pdo, $prostredi))];
        }
        if (in_array($akce, ['detail', 'stav', 'smazat'], true)) {
            $poptavka = tn_uloziste_najdi($pdo, $id, $prostredi);
            if ($poptavka === null) {
                return $stranka(tn_sprava_stranka('Poptávka nenalezena', '<p>Poptávka neexistuje nebo byla smazána.</p>', $kdo, $csrf), 404);
            }
            if ($akce === 'detail' && !$odeslano) {
                return $stranka(tn_sprava_html_detail($poptavka, tn_uloziste_historie($pdo, $id), $kdo, $csrf, $text($get, 'ulozeno') === '1' ? 'Stav uložen.' : ''));
            }
            if ($akce === 'stav' && $odeslano) {
                if (!in_array($text($post, 'stav'), TN_POPTAVKA_STAVY, true)) {
                    return $stranka(tn_sprava_html_detail($poptavka, tn_uloziste_historie($pdo, $id), $kdo, $csrf, 'Neznámý stav, nic se nezměnilo.'));
                }
                tn_uloziste_zmen_stav($pdo, $id, $prostredi, $text($post, 'stav'), $kdo, $ted);
                return $presmeruj('detail&id=' . $id . '&ulozeno=1');
            }
            if ($akce === 'smazat' && !$odeslano) {
                return $stranka(tn_sprava_html_smazat($id, $kdo, $csrf));
            }
            if ($akce === 'smazat') {
                tn_uloziste_smaz($pdo, $id, $prostredi);
                return $presmeruj('seznam&smazano=1');
            }
        }
    } catch (Throwable $vyjimka) {
        error_log('tn_sprava_selhala');
        return $stranka(tn_sprava_stranka('Chyba', '<p>Něco se nepovedlo. Zkus to prosím znovu.</p>'), 500);
    }
    return $stranka(tn_sprava_stranka('Nenalezeno', '<p>Tahle stránka správy neexistuje.</p>'), 404);
}
```

## Výsledek runneru

- čas: 2026-12-15 22:46:29
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.9
- větev: task/T04-22
- základ: task/T04-21
- commit: 2f5a1de8dd733afc2f74221cce363622fcb37fb7
- změněné soubory: public/lib/sprava.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
