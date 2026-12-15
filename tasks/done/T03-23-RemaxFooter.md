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

## Výsledek runneru

- čas: 2026-12-15 20:13:15
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.6
- větev: task/T03-23
- základ: main
- commit: 2da8697f9fdfe3e23ce5936ccf52d88f28163e8c
- změněné soubory: src/components/RemaxFooter.astro
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
