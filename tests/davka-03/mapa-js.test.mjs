// T03-15 a T03-16: src/scripts/mapa.js (spuštění až při potřebě) a mapa-leaflet.js (vykreslení knihovnou Leaflet).
// Chování v prohlížeči hlídá smoke test (smoke.toml); tady jen struktura a bezpečnost (texty jen přes textContent).
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';

describe('mapa.js', () => {
  it('najde [data-mapa], Leaflet načte dynamicky; ve výpisu až po rozbalení details', () => {
    const src = readSource('src/scripts/mapa.js');
    expect(src).toContain("document.querySelectorAll('[data-mapa]')");
    expect(src).toContain("import('./mapa-leaflet.js')");
    expect(src).not.toMatch(/^import .*leaflet/m);
    expect(src).toContain("prvek.closest('details')");
    expect(src).toContain("addEventListener('toggle'");
    expect(src).toContain('vykresliMapu(prvek)');
  });
});

describe('mapa-leaflet.js', () => {
  it('Leaflet z data/leaflet, dlaždice OpenStreetMap s podpisem, body jako kruhy s třídou mapa-bod', () => {
    const src = readSource('src/scripts/mapa-leaflet.js');
    expect(src).toContain("from '../../data/leaflet/leaflet-src.esm.js';");
    expect(src).toContain("import '../../data/leaflet/leaflet.css';");
    expect(src).toContain("'https://tile.openstreetmap.org/{z}/{x}/{y}.png'");
    expect(src).toContain('https://www.openstreetmap.org/copyright');
    expect(src).toMatch(/export function vykresliMapu\(prvek\)/);
    expect(src).toContain("className: 'mapa-bod'");
    expect(src).toContain('scrollWheelZoom: false');
    expect(src).toContain('JSON.parse(');
    expect(src).toContain('.bindPopup(');
    expect(src).toContain('fitBounds(');
  });

  it('texty z dat jen jako text, odkaz jen na nabidka.php s číslem', () => {
    const src = readSource('src/scripts/mapa-leaflet.js');
    expect(src).not.toMatch(/innerHTML|insertAdjacentHTML|outerHTML/);
    expect(src).toContain('.textContent = String(nabidka.titulek)');
    expect(src).toContain('nabidka.php?id=${encodeURIComponent(String(nabidka.id))}');
  });
});

describe('data/leaflet (uložil Claude)', () => {
  it('knihovna, styly a licence jsou v repu', () => {
    expect(readSource('data/leaflet/leaflet-src.esm.js')).toContain('var version = "1.9.4";');
    expect(readSource('data/leaflet/leaflet.css')).toContain('.leaflet-container');
    expect(readSource('data/leaflet/LICENSE.txt')).toContain('BSD 2-Clause License');
  });
});
