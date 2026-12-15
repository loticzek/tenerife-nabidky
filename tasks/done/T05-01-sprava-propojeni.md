---
id: T05-01
nazev: Společné přihlášení se správou RSH: ověření vstupenky (sprava-propojeni.php, nový)
soubory:
  - public/lib/sprava-propojeni.php
akceptace: npx vitest run tests/davka-05/sprava-propojeni.test.mjs
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Správa umí ověřit podepsanou vstupenku z realitnisuperhrdina.cz (platí minutu a jen jednou).

Vytvoř nový soubor `public/lib/sprava-propojeni.php` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```php
<?php
// Společné přihlášení se správou realitnisuperhrdina.cz (RSH): správa RSH vystaví přihlášenému uživateli podepsanou
// vstupenku (HMAC-SHA256, platí minutu, jde použít jednou) a tahle správa ho podle ní pustí dovnitř bez dalšího hesla.
// Stejný formát vystavuje public/api/admin-propojeni.php v RSH. Nastavení nahrává jen ikona Propojit-spravy.cmd.
declare(strict_types=1);

require_once __DIR__ . '/format.php';

const TN_VSTUPENKA_PLATI = 60;     // sekund po vystavení
const TN_VSTUPENKA_ODCHYLKA = 60;  // o kolik sekund se smějí rozcházet hodiny obou serverů

/**
 * Nastavení propojení z konfigurace, nebo null, když chybí nebo není úplné.
 *
 * @param array<string, mixed> $config
 * @return array{klic: string, odkud: string, kam: string, kdo: list<string>}|null
 */
function tn_propojeni(array $config): ?array
{
    $p = $config['propojeni'] ?? null;
    if (!is_array($p) || !is_string($p['klic'] ?? null) || preg_match('/^[0-9a-f]{64}$/', $p['klic']) !== 1
        || !is_string($p['odkud'] ?? null) || !str_starts_with($p['odkud'], 'https://')
        || !is_string($p['kam'] ?? null) || $p['kam'] === '' || !is_array($p['kdo'] ?? null)) {
        return null;
    }
    $kdo = array_values(array_filter($p['kdo'], fn (mixed $j): bool => is_string($j) && preg_match('/^[a-z]{1,20}$/', $j) === 1));
    return ['klic' => $p['klic'], 'odkud' => $p['odkud'], 'kam' => $p['kam'], 'kdo' => $kdo];
}

/**
 * Ověří vstupenku „<data>.<podpis>“ a označí ji za použitou. Vrací jméno uživatele, nebo null (podvržená, pro jiný web,
 * prošlá, už použitá, neznámé jméno). Podpis se ověří dřív, než se data začnou číst.
 *
 * @param array{klic: string, odkud: string, kam: string, kdo: list<string>} $propojeni
 */
function tn_propojeni_over(array $propojeni, string $vstupenka, string $dir, int $ted): ?string
{
    if (preg_match('/^([A-Za-z0-9_-]{1,600})\.([0-9a-f]{64})$/D', $vstupenka, $m) !== 1
        || !hash_equals(hash_hmac('sha256', $m[1], $propojeni['klic']), $m[2])) {
        return null;
    }
    $data = json_decode((string) base64_decode(strtr($m[1], '-_', '+/'), true), true);
    $kdo = is_array($data) ? ($data['kdo'] ?? null) : null;
    $cas = is_array($data) ? ($data['cas'] ?? null) : null;
    $id = is_array($data) ? ($data['id'] ?? null) : null;
    if (!is_string($kdo) || !in_array($kdo, $propojeni['kdo'], true) || ($data['kam'] ?? null) !== $propojeni['kam']
        || !is_int($cas) || $ted - $cas > TN_VSTUPENKA_PLATI + TN_VSTUPENKA_ODCHYLKA || $cas - $ted > TN_VSTUPENKA_ODCHYLKA
        || !is_string($id) || preg_match('/^[0-9a-f]{32}$/D', $id) !== 1) {
        return null;
    }
    return tn_propojeni_pouzij($dir, $id, $ted) ? $kdo : null;
}

/** Zapíše vstupenku jako použitou; false, když už použitá byla. Když zápis nejde, vyhodí výjimku (nikoho nepustí). */
function tn_propojeni_pouzij(string $dir, string $id, int $ted): bool
{
    $slozka = $dir . DIRECTORY_SEPARATOR . 'vstupenky';
    if (!is_dir($slozka) && !@mkdir($slozka, 0700, true) && !is_dir($slozka)) {
        throw new RuntimeException('vstupenky_dir');
    }
    // Staré záznamy už nejsou potřeba: vstupenka s tímhle id by mezitím stejně propadla.
    foreach (glob($slozka . DIRECTORY_SEPARATOR . '*.pouzita') ?: [] as $soubor) {
        if ($ted - (int) @filemtime($soubor) > 3600) {
            @unlink($soubor);
        }
    }
    $soubor = $slozka . DIRECTORY_SEPARATOR . $id . '.pouzita';
    // Režim „x“ soubor jen založí: ze dvou souběžných pokusů uspěje jediný.
    $zapis = @fopen($soubor, 'x');
    if ($zapis === false) {
        if (is_file($soubor)) {
            return false;
        }
        throw new RuntimeException('vstupenky_zapis');
    }
    fclose($zapis);
    @touch($soubor, $ted);
    return true;
}

/**
 * Mezistránka po ověření vstupenky: cookie relace má SameSite=Strict a prohlížeč by ji při přesměrování z cizího webu
 * neposlal. Přechod proto musí začít tady (meta refresh, bez JavaScriptu), odkaz je záloha.
 */
function tn_propojeni_mezistranka(string $kam): string
{
    $odkaz = tn_e($kam);
    return '<!doctype html><html lang="cs"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow">'
        . '<meta name="viewport" content="width=device-width, initial-scale=1">'
        . '<meta http-equiv="refresh" content="0;url=' . $odkaz . '"><title>Přihlašuji | Správa poptávek</title></head>'
        . '<body><p>Přihlášení proběhlo. <a href="' . $odkaz . '">Pokračovat do správy poptávek</a></p></body></html>';
}
```

## Výsledek runneru

- čas: 2026-12-15 23:27:13
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 1.5
- větev: task/T05-01
- základ: main
- commit: bfb50ea641c5e6c4aad31a7245b87d34a06b840e
- změněné soubory: public/lib/sprava-propojeni.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
