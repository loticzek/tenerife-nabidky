<?php
// Úložiště poptávek v souboru SQLite (převzato z RSH lead-storage.php a zjednodušeno). Složka je mimo web, nebo je
// zamčená proti stažení (.htaccess pro Apache, web.config pro IIS). Čte a mění je správa poptávek (lib/sprava.php).
declare(strict_types=1);

const TN_PROSTREDI = ['staging', 'production'];
// Stavy poptávky; mění je jen člověk ve správě.
const TN_POPTAVKA_STAVY = ['NEW', 'CONTACTED', 'VIEWING', 'SOLD', 'NO_INTEREST', 'NO_RESPONSE'];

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
    $pdo->exec(
        'CREATE TABLE IF NOT EXISTS poptavky_stavy ('
        . 'id INTEGER PRIMARY KEY AUTOINCREMENT, '
        . 'poptavka INTEGER NOT NULL, '
        . 'status TEXT NOT NULL, '
        . 'changed_at INTEGER NOT NULL, '
        . 'kdo TEXT NOT NULL)'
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

/** Smaže poptávky starší než 12 měsíců i s historií stavů. Vrací počet smazaných poptávek. */
function tn_uloziste_procisti(PDO $pdo, int $ted): int
{
    $hranice = (new DateTimeImmutable('@' . $ted))->modify('-12 months')->getTimestamp();
    $smaz = $pdo->prepare('DELETE FROM poptavky WHERE created_at < :hranice');
    $smaz->bindValue(':hranice', $hranice, PDO::PARAM_INT);
    $smaz->execute();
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
