---
id: T03-04
nazev: Úložiště poptávek (poptavka-uloziste.php, nový)
soubory:
  - public/lib/poptavka-uloziste.php
akceptace: npx vitest run tests/davka-03/poptavka-uloziste.test.mjs
zavisi_na: T03-03
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Poptávky se ukládají do SQLite v zamčené složce dat, po 12 měsících se mažou.

Vytvoř nový soubor `public/lib/poptavka-uloziste.php` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```php
<?php
// Úložiště poptávek v souboru SQLite (převzato z RSH lead-storage.php a zjednodušeno). Složka je mimo web, nebo je
// zamčená proti stažení (.htaccess pro Apache, web.config pro IIS). Správa poptávek přijde v další dávce.
declare(strict_types=1);

const TN_PROSTREDI = ['staging', 'production'];

/** Otevře (a při prvním použití vytvoří) úložiště ve složce $dir a zamkne ji proti stažení přes web. */
function tn_uloziste_otevri(string $dir): PDO
{
    if (!is_dir($dir) && !@mkdir($dir, 0700, true) && !is_dir($dir)) {
        throw new RuntimeException('uloziste_dir');
    }
    $htaccess = $dir . DIRECTORY_SEPARATOR . '.htaccess';
    if (!is_file($htaccess)) {
        file_put_contents($htaccess, "Require all denied\n");
    }
    // IIS (staging FORPSI): složka nevydá přes web žádný soubor, ani dočasný poptavky.sqlite-journal.
    $webConfig = $dir . DIRECTORY_SEPARATOR . 'web.config';
    $webConfigText = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<configuration><system.webServer><security><requestFiltering>"
        . "<fileExtensions allowUnlisted=\"false\" applyToWebDAV=\"false\" /></requestFiltering></security></system.webServer></configuration>\n";
    if (!is_file($webConfig) || (string) file_get_contents($webConfig) !== $webConfigText) {
        file_put_contents($webConfig, $webConfigText);
    }

    $pdo = new PDO('sqlite:' . $dir . DIRECTORY_SEPARATOR . 'poptavky.sqlite');
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->exec(
        'CREATE TABLE IF NOT EXISTS poptavky ('
        . 'id INTEGER PRIMARY KEY AUTOINCREMENT, '
        . 'created_at INTEGER NOT NULL, '
        . 'nabidka INTEGER NOT NULL, '
        . 'nabidka_titulek TEXT NOT NULL DEFAULT \'\', '
        . 'jmeno TEXT NOT NULL, '
        . 'email TEXT NOT NULL, '
        . 'telefon TEXT NOT NULL DEFAULT \'\', '
        . 'zprava TEXT NOT NULL DEFAULT \'\', '
        . 'environment TEXT NOT NULL CHECK (environment IN (\'staging\', \'production\')), '
        . 'status TEXT NOT NULL DEFAULT \'NEW\')'
    );
    return $pdo;
}

/**
 * Uloží ověřenou poptávku (výstup tn_poptavka_over) k nabídce $nabidka. Vrací id poptávky.
 *
 * @param array<string, string> $cista
 */
function tn_uloziste_vloz(PDO $pdo, array $cista, int $nabidka, string $titulek, string $prostredi, int $ted): int
{
    if (!in_array($prostredi, TN_PROSTREDI, true)) {
        throw new InvalidArgumentException('prostredi');
    }
    $vloz = $pdo->prepare(
        'INSERT INTO poptavky (created_at, nabidka, nabidka_titulek, jmeno, email, telefon, zprava, environment) '
        . 'VALUES (:created_at, :nabidka, :titulek, :jmeno, :email, :telefon, :zprava, :environment)'
    );
    $vloz->execute([
        ':created_at' => $ted,
        ':nabidka' => $nabidka,
        ':titulek' => $titulek,
        ':jmeno' => $cista['jmeno'],
        ':email' => $cista['email'],
        ':telefon' => $cista['telefon'] ?? '',
        ':zprava' => $cista['zprava'] ?? '',
        ':environment' => $prostredi,
    ]);
    return (int) $pdo->lastInsertId();
}

/** Smaže poptávky starší než 12 měsíců. Vrací počet smazaných. */
function tn_uloziste_procisti(PDO $pdo, int $ted): int
{
    $hranice = (new DateTimeImmutable('@' . $ted))->modify('-12 months')->getTimestamp();
    $smaz = $pdo->prepare('DELETE FROM poptavky WHERE created_at < :hranice');
    $smaz->bindValue(':hranice', $hranice, PDO::PARAM_INT);
    $smaz->execute();
    return $smaz->rowCount();
}
```

## Výsledek runneru

- čas: 2026-12-15 20:01:53
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.5
- větev: task/T03-04
- základ: task/T03-03
- commit: c25f0796ff4cc733e849332341eee3c2c7450dda
- změněné soubory: public/lib/poptavka-uloziste.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
