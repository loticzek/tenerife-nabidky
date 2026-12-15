---
id: T04-19
nazev: Čtení, stavy a výmaz poptávek (poptavka-uloziste.php)
soubory:
  - public/lib/poptavka-uloziste.php
akceptace: npx vitest run tests/davka-04/uloziste-sprava.test.mjs && npx vitest run tests/davka-03/poptavka-uloziste.test.mjs
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Úložiště umí poptávky vypsat, změnit stav s historií a smazat.

Uprav `public/lib/poptavka-uloziste.php`, počet změn níže: 5. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď blok (kotva: `// zamčená proti stažení (.htaccess pro Apache, web.config pro IIS). Správa poptávek přijde v další dávce.`)

```php
// zamčená proti stažení (.htaccess pro Apache, web.config pro IIS). Správa poptávek přijde v další dávce.
```

tímto:

```php
// zamčená proti stažení (.htaccess pro Apache, web.config pro IIS). Čte a mění je správa poptávek (lib/sprava.php).
```

2) Nahraď blok (kotva: `const TN_PROSTREDI = ['staging', 'production'];`)

```php
const TN_PROSTREDI = ['staging', 'production'];
```

tímto:

```php
const TN_PROSTREDI = ['staging', 'production'];
// Stavy poptávky; mění je jen člověk ve správě.
const TN_POPTAVKA_STAVY = ['NEW', 'CONTACTED', 'VIEWING', 'SOLD', 'NO_INTEREST', 'NO_RESPONSE'];
```

3) Nahraď blok (kotva: `        . 'status TEXT NOT NULL DEFAULT \'NEW\')'`)

```php
        . 'status TEXT NOT NULL DEFAULT \'NEW\')'
    );
```

tímto:

```php
        . 'status TEXT NOT NULL DEFAULT \'NEW\')'
    );
    $pdo->exec(
        'CREATE TABLE IF NOT EXISTS poptavky_stavy ('
        . 'id INTEGER PRIMARY KEY AUTOINCREMENT, '
        . 'poptavka INTEGER NOT NULL, '
        . 'status TEXT NOT NULL, '
        . 'changed_at INTEGER NOT NULL, '
        . 'kdo TEXT NOT NULL)'
    );
```

4) Nahraď blok (kotva: `/** Smaže poptávky starší než 12 měsíců. Vrací počet smazaných. */`)

```php
/** Smaže poptávky starší než 12 měsíců. Vrací počet smazaných. */
```

tímto:

```php
/** Smaže poptávky starší než 12 měsíců i s historií stavů. Vrací počet smazaných poptávek. */
```

5) Nahraď blok (kotva: `    return $smaz->rowCount();`)

```php
    return $smaz->rowCount();
}

```

tímto:

```php
    $pocet = $smaz->rowCount();
    $pdo->exec('DELETE FROM poptavky_stavy WHERE poptavka NOT IN (SELECT id FROM poptavky)');
    return $pocet;
}

/**
 * Poptávky jednoho prostředí pro správu, nejnovější nahoře.
 *
 * @return list<array<string, mixed>>
 */
function tn_uloziste_seznam(PDO $pdo, string $prostredi): array
{
    $dotaz = $pdo->prepare('SELECT * FROM poptavky WHERE environment = :prostredi ORDER BY created_at DESC, id DESC');
    $dotaz->execute([':prostredi' => $prostredi]);
    return $dotaz->fetchAll(PDO::FETCH_ASSOC);
}

/**
 * Jedna poptávka, jen když patří do daného prostředí; jinak null.
 *
 * @return array<string, mixed>|null
 */
function tn_uloziste_najdi(PDO $pdo, int $id, string $prostredi): ?array
{
    $dotaz = $pdo->prepare('SELECT * FROM poptavky WHERE id = :id AND environment = :prostredi');
    $dotaz->execute([':id' => $id, ':prostredi' => $prostredi]);
    $radek = $dotaz->fetch(PDO::FETCH_ASSOC);
    return is_array($radek) ? $radek : null;
}

/**
 * Změny stavu poptávky, nejnovější nahoře.
 *
 * @return list<array<string, mixed>>
 */
function tn_uloziste_historie(PDO $pdo, int $id): array
{
    $dotaz = $pdo->prepare('SELECT status, changed_at, kdo FROM poptavky_stavy WHERE poptavka = :id ORDER BY changed_at DESC, id DESC');
    $dotaz->execute([':id' => $id]);
    return $dotaz->fetchAll(PDO::FETCH_ASSOC);
}

/** Změní stav poptávky a zapíše do historie, kdo ho změnil. Vrací false, když poptávka v prostředí není. */
function tn_uloziste_zmen_stav(PDO $pdo, int $id, string $prostredi, string $stav, string $kdo, int $ted): bool
{
    if (!in_array($stav, TN_POPTAVKA_STAVY, true)) {
        throw new InvalidArgumentException('stav');
    }
    $pdo->beginTransaction();
    try {
        $zmen = $pdo->prepare('UPDATE poptavky SET status = :stav WHERE id = :id AND environment = :prostredi');
        $zmen->execute([':stav' => $stav, ':id' => $id, ':prostredi' => $prostredi]);
        $nalezeno = $zmen->rowCount() === 1;
        if ($nalezeno) {
            $zapis = $pdo->prepare('INSERT INTO poptavky_stavy (poptavka, status, changed_at, kdo) VALUES (:id, :stav, :cas, :kdo)');
            $zapis->execute([':id' => $id, ':stav' => $stav, ':cas' => $ted, ':kdo' => $kdo]);
        }
        $pdo->commit();
        return $nalezeno;
    } catch (Throwable $vyjimka) {
        $pdo->rollBack();
        throw $vyjimka;
    }
}

/** Výmaz na žádost: smaže poptávku i s historií stavů. Vrací false, když poptávka v prostředí není. */
function tn_uloziste_smaz(PDO $pdo, int $id, string $prostredi): bool
{
    $pdo->beginTransaction();
    try {
        $smaz = $pdo->prepare('DELETE FROM poptavky WHERE id = :id AND environment = :prostredi');
        $smaz->execute([':id' => $id, ':prostredi' => $prostredi]);
        $nalezeno = $smaz->rowCount() === 1;
        if ($nalezeno) {
            $pdo->prepare('DELETE FROM poptavky_stavy WHERE poptavka = :id')->execute([':id' => $id]);
        }
        $pdo->commit();
        return $nalezeno;
    } catch (Throwable $vyjimka) {
        $pdo->rollBack();
        throw $vyjimka;
    }
}

```

## Výsledek runneru

- čas: 2026-12-15 22:43:26
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.7
- větev: task/T04-19
- základ: main
- commit: 69ed59ab3661816c57c9a0c8dccfc3ffd3e75211
- změněné soubory: public/lib/poptavka-uloziste.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
