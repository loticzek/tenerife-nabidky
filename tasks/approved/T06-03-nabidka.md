---
id: T06-03
nazev: Správná adresa náhledové fotky (nabidka.php)
soubory:
  - public/nabidka.php
akceptace: npx vitest run tests/davka-06/cesta-hostingu.test.mjs -t "nabidka.php" && npx vitest run tests/davka-04/nabidka-php.test.mjs && npx vitest run tests/davka-01/nabidka-php.test.mjs && npx vitest run tests/davka-02/stranky-php.test.mjs && npx vitest run tests/davka-03/nabidka-php.test.mjs
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Při sdílení odkazu na nabídku se ukáže fotka.

Uprav `public/nabidka.php`, počet změn níže: 1. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď blok (kotva: `$slozka = rtrim(str_replace('\\', '/', dirname((string) ($_SERVER['SCRIPT_NAME'] ?? '/'))), '/');`)

```php
$slozka = rtrim(str_replace('\\', '/', dirname((string) ($_SERVER['SCRIPT_NAME'] ?? '/'))), '/');
```

tímto:

```php
// Cesta z adresy, kterou otevřel prohlížeč: do SCRIPT_NAME přidává FORPSI složku navíc (/staging/…).
$cesta = (string) parse_url((string) ($_SERVER['REQUEST_URI'] ?? ''), PHP_URL_PATH);
if (preg_match('#^(?:/[A-Za-z0-9_.-]+)*/nabidka\.php$#', $cesta) !== 1) {
    $cesta = (string) ($_SERVER['SCRIPT_NAME'] ?? '/');
}
$slozka = rtrim(str_replace('\\', '/', dirname($cesta)), '/');
```
