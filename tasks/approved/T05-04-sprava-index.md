---
id: T05-04
nazev: Nastavení propojení ze serveru (sprava/index.php)
soubory:
  - public/sprava/index.php
akceptace: npx vitest run tests/davka-05/sprava-vstup.test.mjs -t "index.php" && npx vitest run tests/davka-04/sprava-index.test.mjs
zavisi_na: T05-03
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Správa načte klíč propojení, který na server nahraje ikona.

Uprav `public/sprava/index.php`, počet změn níže: 2. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď blok (kotva: `// Nastavení poptávek a hashe hesel jsou jen na serveru (nahrává nasazovací sada), nikdy v gitu.`)

```php
// Nastavení poptávek a hashe hesel jsou jen na serveru (nahrává nasazovací sada), nikdy v gitu.
```

tímto:

```php
// Nastavení poptávek, hashe hesel a klíč propojení se správou RSH jsou jen na serveru (nahrává nasazovací sada), nikdy v gitu.
```

2) Nahraď blok (kotva: `    : [dirname(__DIR__) . '/lib/poptavka-config.php', dirname(__DIR__) . '/lib/sprava-config.php'];`)

```php
    : [dirname(__DIR__) . '/lib/poptavka-config.php', dirname(__DIR__) . '/lib/sprava-config.php'];
```

tímto:

```php
    : [dirname(__DIR__) . '/lib/poptavka-config.php', dirname(__DIR__) . '/lib/sprava-config.php', dirname(__DIR__) . '/lib/propojeni-config.php'];
```
