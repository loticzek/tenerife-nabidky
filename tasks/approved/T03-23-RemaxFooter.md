---
id: T03-23
nazev: Informační povinnost na naši stránku (RemaxFooter.astro)
soubory:
  - src/components/RemaxFooter.astro
akceptace: npx vitest run tests/davka-03/ochrana-paticky.test.mjs -t "RemaxFooter" && npx vitest run tests/davka-02/remax-astro.test.mjs -t "RemaxFooter" && npm run check
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** V patičce REMAX West vede odkaz „Informační povinnost“ na naši stránku o ochraně osobních údajů (ne na remax-west.cz).

Uprav `src/components/RemaxFooter.astro` jednou změnou níže. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď řádek (kotva: `${web}informace-o-zpracovani-osobnich-udaju/`)

```astro
        <span><a href={`${web}informace-o-zpracovani-osobnich-udaju/`}>Informační povinnost</a></span>
```

tímto:

```astro
        <span><a href={`${import.meta.env.BASE_URL}ochrana-osobnich-udaju/`}>Informační povinnost</a></span>
```
