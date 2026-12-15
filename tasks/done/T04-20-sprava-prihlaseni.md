---
id: T04-20
nazev: Přihlášení do správy (sprava-prihlaseni.php, nový)
soubory:
  - public/lib/sprava-prihlaseni.php
akceptace: npx vitest run tests/davka-04/sprava-prihlaseni.test.mjs
zavisi_na: T04-19
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Přihlášení heslem, odhlášení po 30 minutách nečinnosti, změna hesla.

Vytvoř nový soubor `public/lib/sprava-prihlaseni.php` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```php
<?php
// Přihlášení do správy poptávek (převzato z RSH admin-auth.php): hesla jen jako hash, relace v souborech (na serveru
// jen hash tokenu), CSRF token v relaci, změna vlastního hesla. Nic nevypisuje a neloguje.
declare(strict_types=1);

// Relace vyprší po 30 minutách nečinnosti a nejpozději 8 hodin po přihlášení.
const TN_SPRAVA_NECINNOST = 1800;
const TN_SPRAVA_NEJDELE = 28800;

/**
 * Ověří jméno a heslo proti hashům (jméno => výsledek password_hash). Vrací jméno, nebo null.
 *
 * @param array<string, mixed> $hesla
 */
function tn_sprava_over(array $hesla, string $jmeno, string $heslo): ?string
{
    $hash = $hesla[$jmeno] ?? null;
    if (preg_match('/^[a-z]{1,20}$/', $jmeno) !== 1 || !is_string($hash) || $hash === '') {
        // Stejná práce i pro neznámé jméno, aby se podle doby odpovědi nedalo poznat, které jméno existuje.
        password_verify($heslo, '$2y$10$abcdefghijklmnopqrstuuF7NmiIHRJ6WbHHyLhZ3o9pKmF0LkxpC');
        return null;
    }
    return password_verify($heslo, $hash) ? $jmeno : null;
}

/** Soubor relace: jméno je hash tokenu, takže samotný soubor k přihlášení nestačí. */
function tn_sprava_relace_soubor(string $dir, string $token): string
{
    return $dir . DIRECTORY_SEPARATOR . 'relace' . DIRECTORY_SEPARATOR . hash('sha256', $token) . '.relace';
}

/** Založí relaci a vrátí náhodný token pro cookie. Když ji nelze uložit, vyhodí RuntimeException. */
function tn_sprava_relace_zaloz(string $dir, string $kdo, int $ted): string
{
    $slozka = $dir . DIRECTORY_SEPARATOR . 'relace';
    if (!is_dir($slozka) && !@mkdir($slozka, 0700, true) && !is_dir($slozka)) {
        throw new RuntimeException('relace_dir');
    }
    tn_sprava_relace_uklid($dir, $ted);
    $token = bin2hex(random_bytes(32));
    $data = ['kdo' => $kdo, 'zalozena' => $ted, 'videna' => $ted, 'csrf' => bin2hex(random_bytes(32))];
    if (file_put_contents(tn_sprava_relace_soubor($dir, $token), (string) json_encode($data), LOCK_EX) === false) {
        throw new RuntimeException('relace_zapis');
    }
    return $token;
}

/**
 * Platná relace (kdo, csrf), nebo null. Platnou relaci prodlouží, propadlou smaže.
 *
 * @return array{kdo: string, csrf: string}|null
 */
function tn_sprava_relace(string $dir, string $token, int $ted): ?array
{
    if (preg_match('/^[0-9a-f]{64}$/', $token) !== 1) {
        return null;
    }
    $soubor = tn_sprava_relace_soubor($dir, $token);
    if (!is_file($soubor)) {
        return null;
    }
    $data = json_decode((string) file_get_contents($soubor), true);
    if (!tn_sprava_relace_plati($data, $ted)) {
        @unlink($soubor);
        return null;
    }
    $data['videna'] = $ted;
    file_put_contents($soubor, (string) json_encode($data), LOCK_EX);
    return ['kdo' => $data['kdo'], 'csrf' => $data['csrf']];
}

/** Odhlášení: smaže relaci na serveru. */
function tn_sprava_relace_zrus(string $dir, string $token): void
{
    if (preg_match('/^[0-9a-f]{64}$/', $token) === 1) {
        @unlink(tn_sprava_relace_soubor($dir, $token));
    }
}

/** Smaže propadlé relace (nečinnost nebo stáří). */
function tn_sprava_relace_uklid(string $dir, int $ted): void
{
    foreach (glob($dir . DIRECTORY_SEPARATOR . 'relace' . DIRECTORY_SEPARATOR . '*.relace') ?: [] as $soubor) {
        if (!tn_sprava_relace_plati(json_decode((string) @file_get_contents($soubor), true), $ted)) {
            @unlink($soubor);
        }
    }
}

/** Relace má všechny údaje a ještě nepropadla. */
function tn_sprava_relace_plati(mixed $data, int $ted): bool
{
    return is_array($data)
        && is_string($data['kdo'] ?? null)
        && is_string($data['csrf'] ?? null)
        && is_int($data['zalozena'] ?? null)
        && is_int($data['videna'] ?? null)
        && $ted - $data['videna'] <= TN_SPRAVA_NECINNOST
        && $ted - $data['zalozena'] <= TN_SPRAVA_NEJDELE;
}

/**
 * CSRF: token z formuláře se musí shodovat s tokenem relace.
 *
 * @param array{kdo: string, csrf: string} $relace
 */
function tn_sprava_csrf_ok(array $relace, mixed $token): bool
{
    return is_string($token) && $token !== '' && hash_equals($relace['csrf'], $token);
}

/** Hlavička Set-Cookie pro relaci; prázdný token cookie smaže. */
function tn_sprava_cookie(string $token, string $cesta): string
{
    return 'Set-Cookie: tn_sprava=' . $token . '; Path=' . $cesta . '; HttpOnly; Secure; SameSite=Strict'
        . ($token === '' ? '; Max-Age=0' : '');
}

/** Hesla změněná ve správě: soubor ve stejné zamčené složce jako úložiště a relace (ne v souboru PHP). */
function tn_sprava_hesla_soubor(string $dir): string
{
    return $dir . DIRECTORY_SEPARATOR . 'hesla.json';
}

/**
 * Hashe pro přihlášení: z konfigurace (sprava-config.php), přepsané hashem z hesla.json. Soubor smí přepsat jen jméno,
 * které už je v konfiguraci, takže jím nejde přidat nový účet; poškozený soubor nebo neplatný hash se nepoužije.
 *
 * @param array<string, mixed> $hesla
 * @return array<string, mixed>
 */
function tn_sprava_hesla(array $hesla, string $dir): array
{
    $soubor = tn_sprava_hesla_soubor($dir);
    $ulozena = is_file($soubor) ? json_decode((string) @file_get_contents($soubor), true) : null;
    foreach (is_array($ulozena) ? $ulozena : [] as $jmeno => $hash) {
        if (is_string($jmeno) && array_key_exists($jmeno, $hesla) && is_string($hash)
            && preg_match('/^\$2y\$\d{2}\$[.\/A-Za-z0-9]{53}$/', $hash) === 1) {
            $hesla[$jmeno] = $hash;
        }
    }
    return $hesla;
}

/** Kontrola nového hesla: obě zadání stejná, 12 až 72 znaků (bcrypt delší heslo zkrátí), jiné než současné. Vrací hlášku, nebo ''. */
function tn_sprava_heslo_problem(string $stare, string $nove, string $znovu): string
{
    if (!hash_equals($nove, $znovu)) {
        return 'Nová hesla se neshodují.';
    }
    $delka = preg_match_all('/./us', $nove);
    if ($delka === false || $delka < 12 || strlen($nove) > 72) {
        return 'Nové heslo musí mít 12 až 72 znaků.';
    }
    if (hash_equals($stare, $nove)) {
        return 'Nové heslo musí být jiné než současné.';
    }
    return '';
}

/** Uloží hash nového hesla do hesla.json (ostatní zachová). Zápis pod zámkem přes dočasný soubor a přejmenování. */
function tn_sprava_heslo_uloz(string $dir, string $kdo, string $heslo): void
{
    $soubor = tn_sprava_hesla_soubor($dir);
    $zamek = @fopen($soubor . '.lock', 'c');
    if ($zamek === false || !flock($zamek, LOCK_EX)) {
        throw new RuntimeException('heslo_zamek');
    }
    try {
        $ulozena = is_file($soubor) ? json_decode((string) file_get_contents($soubor), true) : [];
        $ulozena = is_array($ulozena) ? $ulozena : [];
        $ulozena[$kdo] = password_hash($heslo, PASSWORD_BCRYPT);
        $docasny = $soubor . '.' . bin2hex(random_bytes(8)) . '.tmp';
        if (file_put_contents($docasny, (string) json_encode($ulozena, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES)) === false || !rename($docasny, $soubor)) {
            @unlink($docasny);
            throw new RuntimeException('heslo_zapis');
        }
    } finally {
        flock($zamek, LOCK_UN);
        fclose($zamek);
    }
}

/** Odhlásí ostatní relace uživatele (po změně hesla); relace s tokenem $nechat zůstane. */
function tn_sprava_relace_zrus_ostatni(string $dir, string $kdo, string $nechat): void
{
    $zustane = basename(tn_sprava_relace_soubor($dir, $nechat));
    foreach (glob($dir . DIRECTORY_SEPARATOR . 'relace' . DIRECTORY_SEPARATOR . '*.relace') ?: [] as $soubor) {
        $data = basename($soubor) === $zustane ? null : json_decode((string) @file_get_contents($soubor), true);
        if (is_array($data) && ($data['kdo'] ?? null) === $kdo) {
            @unlink($soubor);
        }
    }
}
```

## Výsledek runneru

- čas: 2026-12-15 22:44:23
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.9
- větev: task/T04-20
- základ: task/T04-19
- commit: 7320b03c0c9144d77e9a3c76c769c832b49152f5
- změněné soubory: public/lib/sprava-prihlaseni.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
