---
id: T03-16
nazev: Vykreslení mapy knihovnou Leaflet (src/scripts/mapa-leaflet.js, nový)
soubory:
  - src/scripts/mapa-leaflet.js
akceptace: npx vitest run tests/davka-03/mapa-js.test.mjs -t "mapa-leaflet"
zavisi_na: T03-15
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Mapa OpenStreetMap s červenými body; klik na bod ukáže nabídky v tom místě s cenou a odkazem.

Vytvoř nový soubor `src/scripts/mapa-leaflet.js` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```js
// Vykreslení mapy knihovnou Leaflet (uložená v data/leaflet, verze 1.9.4) nad dlaždicemi OpenStreetMap.
// Body a texty jsou z atributu data-mapa; do stránky jdou jen jako text (textContent), nikdy jako HTML.
import { circleMarker, latLngBounds, map, tileLayer } from '../../data/leaflet/leaflet-src.esm.js';
import '../../data/leaflet/leaflet.css';

const DLAZDICE = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const PODPIS = '&copy; <a href="https://www.openstreetmap.org/copyright">přispěvatelé OpenStreetMap</a>';

/** Obsah bubliny bodu: odkaz na každou nabídku v tomto místě a její cena. */
function obsahBodu(bod) {
  const obal = document.createElement('div');
  obal.className = 'mapa-bublina';
  for (const nabidka of bod.nabidky) {
    const radek = document.createElement('p');
    const odkaz = document.createElement('a');
    odkaz.href = `nabidka.php?id=${encodeURIComponent(String(nabidka.id))}`;
    odkaz.textContent = String(nabidka.titulek);
    const cena = document.createElement('span');
    cena.textContent = String(nabidka.cena);
    radek.append(odkaz, cena);
    obal.append(radek);
  }
  return obal;
}

/** Vykreslí mapu do prvku s atributem data-mapa (jen jednou). */
export function vykresliMapu(prvek) {
  if (prvek.dataset.vykresleno === 'ano') return;
  let body;
  try {
    body = JSON.parse(prvek.dataset.mapa ?? '[]');
  } catch {
    return;
  }
  if (!Array.isArray(body) || body.length === 0) return;
  prvek.dataset.vykresleno = 'ano';

  const mapa = map(prvek, { scrollWheelZoom: false });
  tileLayer(DLAZDICE, { maxZoom: 19, attribution: PODPIS }).addTo(mapa);
  const hranice = latLngBounds([]);
  for (const bod of body) {
    const misto = [Number(bod.lat), Number(bod.lng)];
    hranice.extend(misto);
    circleMarker(misto, { className: 'mapa-bod', radius: 9 + Math.min(bod.nabidky.length - 1, 6), weight: 2, fillOpacity: 0.9 })
      .bindPopup(obsahBodu(bod))
      .addTo(mapa);
  }
  const priblizeni = Number(prvek.dataset.priblizeni) || 15;
  if (body.length === 1) {
    mapa.setView(hranice.getCenter(), priblizeni);
  } else {
    mapa.fitBounds(hranice, { padding: [24, 24], maxZoom: priblizeni });
  }
}
```

## Výsledek runneru

- čas: 2026-12-15 20:08:35
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.4
- větev: task/T03-16
- základ: task/T03-15
- commit: 64fd95eaf190f0b183b46f7731c9fd55fb4bd0d6
- změněné soubory: src/scripts/mapa-leaflet.js
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
