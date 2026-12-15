# Pravidla projektu Tenerife nabídky (pracovní název) (pro lokálního agenta)

Agent tento soubor nemění. Zadání úkolu má přednost; když si s tímto souborem odporuje, zastav se a nic nehádej.

## Stack a architektura

- **Astro 7 + TypeScript** staví vzhled: `src/layouts/BaseLayout.astro`, `src/components/`, `src/styles/`
  (`brand.css` barvy a písmo, `zaklad.css`, `nabidky.css`), stránky v `src/pages/`.
- **Šablony:** `src/pages/sablony/vypis.astro` a `detail.astro` obsahují místa `%%TN_…%%`. PHP je vyplní daty.
  Žádná Astro stránka nesmí vzniknout jako `dist/index.html` (přebila by `index.php`).
- **PHP 8** (`public/`): `index.php` = výpis, `nabidka.php?id=<číslo>` = detail; knihovny v `public/lib/`:
  `canarex-data.php` (API Canarex + mezipaměť), `nabidky-model.php`, `nabidky-filtr.php`, `format.php`,
  `prosemirror.php`, `render-*.php`, `sablona.php`, `foto.php` (fotky s mezipamětí, vstup `public/foto.php`),
  `bez-partnera.php`, `poptavka*.php`, `sprava*.php` (správa poptávek, vstup `public/sprava/index.php`).
- **Partner se na webu neuvádí:** CanarexReal nesmí být v žádném textu ani adrese, kterou uvidí návštěvník (jen v kódu na serveru).
- **Brand:** písmo a loga REMAX West jsou v `data/brand/` (převzato z RSH); Astro je importuje. Agent `data/` nemění.
- **Testy:** Vitest v `tests/` (píše Claude). PHP testy spouštějí `php -r`; integrační test staví staging a pouští
  vestavěný server PHP nad `dist/` s uloženými odpověďmi API v `tests/fixtures/canarex/`.
- Žádné další závislosti, frameworky ani CDN bez schválení PO.

## Pravidla pro agenta

- 1 úkol = 1 soubor ze zadání. Jiné soubory neměň.
- Neměň `tests/`, `tasks/`, `reports/`, `data/`, `package.json`, `package-lock.json`, `tsconfig.json`,
  `astro.config.mjs`, `runner.toml`, `smoke.toml` ani `.md` dokumenty.
- Když zadání obsahuje přesný obsah souboru, zapiš ho přesně, bez vlastních úprav a bez vysvětlujícího textu.
- PHP: `declare(strict_types=1);`, funkce s předponou `tn_`, každý text z API nebo z adresy do HTML jen přes `tn_e()`
  (nebo `htmlspecialchars`). Bez rozšíření `mbstring` a `ctype` (na PC ani na hostingu nemusí být zapnuté).
  Síť jen v `canarex-data.php` a `lib/foto.php`.
- Texty v UI česky, UTF-8, konce řádků LF. Žádná hesla, klíče ani osobní údaje v repozitáři.

## Kontroly

- Úkol: příkaz z `akceptace` v zadání.
- Celé testy: `npm test -- --run && npm run check`.
- Staging build: `npm run build:staging && npm run verify:staging`.
- Nasazení do provozu jen ručně Martinem (PO), nikdy agent.
