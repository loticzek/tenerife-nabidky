---
id: T02-09
nazev: Místo pro lištu „Varianta vzhledu“ (BaseLayout.astro)
soubory:
  - src/layouts/BaseLayout.astro
akceptace: npx vitest run tests/davka-02/claude-robert.test.mjs -t "BaseLayout prepinac" && npx vitest run tests/davka-01/komponenty.test.mjs -t "BaseLayout" && npm run check
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Šablony varianty Claude dostanou místo pro lištu „Varianta vzhledu“ (stránka 404 ji mít nebude).

Uprav `src/layouts/BaseLayout.astro` třemi změnami níže. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď řádek (kotva: `import '../styles/nabidky.css';`)

```astro
import '../styles/nabidky.css';
```

tímto:

```astro
import '../styles/nabidky.css';
import '../styles/prepinac.css';
```

2) Nahraď blok (4 řádky) (kotva: `const { title, description = '', image = '', noindex = false } = Astro.props;`)

```astro
  noindex?: boolean;
}

const { title, description = '', image = '', noindex = false } = Astro.props;
```

tímto:

```astro
  noindex?: boolean;
  /** Šablona pro PHP: místo %%TN_PREPINAC%% pro lištu „Varianta vzhledu“ (404 ji nemá). */
  prepinac?: boolean;
}

const { title, description = '', image = '', noindex = false, prepinac = false } = Astro.props;
```

3) Nahraď řádek (kotva: `    <a class="skip-link" href="#obsah">Přeskočit na obsah</a>`)

```astro
    <a class="skip-link" href="#obsah">Přeskočit na obsah</a>
```

tímto:

```astro
    <a class="skip-link" href="#obsah">Přeskočit na obsah</a>
    {prepinac && '%%TN_PREPINAC%%'}
```

## Výsledek runneru

- čas: 2026-12-14 22:20:05
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.6
- větev: task/T02-09
- základ: main
- commit: 679bf60d0709aad35adb90caa47ce68005e8a920
- změněné soubory: src/layouts/BaseLayout.astro
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
