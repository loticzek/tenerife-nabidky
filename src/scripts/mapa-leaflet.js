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
