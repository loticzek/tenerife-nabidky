---
id: T03-15
nazev: Spuštění mapy v prohlížeči (src/scripts/mapa.js, nový)
soubory:
  - src/scripts/mapa.js
akceptace: npx vitest run tests/davka-03/mapa-js.test.mjs -t "mapa.js"
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Mapa se načte v detailu hned a ve výpisu až po rozbalení (do té doby se nic nestahuje z OpenStreetMap).

Vytvoř nový soubor `src/scripts/mapa.js` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```js
// Mapa nabídek: prvky s atributem data-mapa (výpis i detail, HTML připraví PHP v render-mapa.php). Knihovna Leaflet
// se načte, až když je mapa potřeba: v detailu hned, ve výpisu až po rozbalení „Zobrazit na mapě“, takže se do té doby
// nestahují ani dlaždice z OpenStreetMap.
const spust = (prvek) => import('./mapa-leaflet.js').then(({ vykresliMapu }) => vykresliMapu(prvek));

for (const prvek of document.querySelectorAll('[data-mapa]')) {
  const obal = prvek.closest('details');
  if (!obal || obal.open) {
    spust(prvek);
  } else {
    obal.addEventListener('toggle', () => obal.open && spust(prvek));
  }
}
```

## Výsledek runneru

- čas: 2026-12-15 20:08:12
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.3
- větev: task/T03-15
- základ: main
- commit: d29ff4ccfec12810b01f3d1ceeb950ff4e0494b7
- změněné soubory: src/scripts/mapa.js
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
