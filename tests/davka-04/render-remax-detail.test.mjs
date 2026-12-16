// T04-06: volitelný nadpis formuláře (render-poptavka.php); T04-07: public/lib/render-remax-detail.php – detail REMAX West.
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { libFile, lintPhp, out, php, phpAvailable, runPhp } from '../helpers/php.mjs';

const NB = '\u00a0';
const foto = (i) => `foto.php?id=260244&f=f${i}.jpg`;
const detail = {
  id: 260244, titulek: 'Apartmán s terasou', cena: 265000, loznice: 2, koupelny: 2, plocha: 76, typ: 'Apartmán', stav: 'na-prodej',
  lokalita: 'Costa del Silencio', obec: 'Arona', lat: 28.2347057, lng: -16.8414303, foto: foto(0), poradi: 1,
  fotky: Array.from({ length: 5 }, (_, i) => foto(i)),
  popis: { type: 'doc', content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Krásný byt.' }] }] },
  vybaveni: ['terasa', 'komunitní bazén']
};
const html = (zmena = {}, dalsi = '') => runPhp(`require '${libFile('render-remax-detail.php')}'; ${out(`tn_remax_detail_html(${php({ ...detail, ...zmena })}, 1800000000${dalsi})`)}`);

describe('render-poptavka.php – nadpis', () => {
  it('čtvrtý parametr s původním textem jako výchozím', () => {
    expect(readSource('public/lib/render-poptavka.php')).toContain("string $nadpis = 'Máte o tuto nemovitost zájem?'): string");
  });
  it.skipIf(!phpAvailable)('vlastní nadpis se escapuje, výchozí beze změny', () => {
    const call = (a) => runPhp(`require '${libFile('render-poptavka.php')}'; ${out(`tn_poptavka_html(1, 1${a})`)}`);
    expect(call('')).toContain('<h2 id="zajem-nadpis">Máte o tuto nemovitost zájem?</h2>');
    expect(call(", '', 'A <b>'")).toContain('<h2 id="zajem-nadpis">A &lt;b&gt;</h2>');
  });
});

describe('render-remax-detail.php – zdroj', () => {
  it('funkce a syntaxe', () => {
    const src = readSource('public/lib/render-remax-detail.php');
    expect(src).toContain("function tn_remax_detail_html(array $d, int $ted, string $poptavka = ''): string");
    if (phpAvailable) expect(lintPhp(libFile('render-remax-detail.php'))).toBeNull();
  });
});

describe.skipIf(!phpAvailable)('render-remax-detail.php – HTML', () => {
  it('pořadí jako remax-west.cz: titulek s adresou a cenou, fotky, popis, parametry, makléř, formulář, informace, mapa', () => {
    const h = html();
    const casti = ['<h1>Apartmán s terasou</h1>', '<p class="rd-adresa">Costa del Silencio, Arona <a class="rd-odkaz" href="#mapa">mapa', `<p class="rd-cena">265${NB}000${NB}€</p>`, '<div class="rd-fotky rd-fotky--3" id="fotky" data-galerie>', '<section class="rd-popis"><h2>Apartmán s terasou</h2><p>Krásný byt.</p></section>', '<dt>Číslo nabídky</dt><dd>260244</dd>', 'Kontaktujte makléře nemovitosti', 'Robert Benoni', '<h2 id="zajem-nadpis">Potřebujete poradit/máte zájem o prohlídku?</h2>', '<input type="hidden" name="t" value="1800000000">', '<h2>Podrobné informace</h2>', '<section class="rd-mapa" id="mapa"'];
    const pozice = casti.map((c) => h.indexOf(c));
    expect(pozice.every((i) => i >= 0), JSON.stringify(pozice)).toBe(true);
    expect(pozice).toEqual([...pozice].sort((a, b) => a - b));
    expect(h.match(/<h1>/g)).toHaveLength(1);
    expect(h).toContain('data-priblizeni="14"');
    expect(h).toContain('#map=15/28.23471/-16.84143');
  });

  it('všechny fotky jako odkazy a tlačítko s počtem; jedna fotka bez tlačítka, žádná bez galerie', () => {
    const h = html();
    expect(h.match(/<a class="rd-foto"/g)).toHaveLength(5);
    expect(h).toContain('<a class="rd-foto" href="foto.php?id=260244&amp;f=f0.jpg&amp;v=velka"><img src="foto.php?id=260244&amp;f=f0.jpg&amp;v=detail" alt="Apartmán s terasou"');
    expect(h).toContain('href="#fotky" data-galerie-vse>Zobrazit fotografie (5)</a>');
    const jedna = html({ fotky: [foto(0)] });
    expect(jedna).toContain('rd-fotky--1');
    expect(jedna).not.toContain('data-galerie-vse');
    expect(html({ fotky: [] })).not.toContain('rd-fotky');
  });

  it('podrobné informace: kategorie, plocha, ložnice, vybavení; prázdné hodnoty chybí', () => {
    const h = html();
    for (const [a, b] of [['Kategorie', 'Apartmán'], ['Stav nabídky', 'Prodej'], ['Plocha', `76${NB}m²`], ['Ložnice', '2'], ['Koupelny', '2'], ['Terasa', 'Ano'], ['Komunitní bazén', 'Ano']]) {
      expect(h).toContain(`<dt>${a}</dt><dd>${b}</dd>`);
    }
    const prazdna = html({ plocha: 0, loznice: 0, obec: '', typ: '', vybaveni: [], popis: null, lat: null, lng: null });
    expect(prazdna).not.toMatch(/Plocha|Ložnice|<dt>Obec|Kategorie|rd-popis|rd-mapa|#mapa/);
  });

  it('prodaná nabídka má štítek, výsledek odeslání poptávky se ukáže, texty se escapují', () => {
    expect(html()).not.toContain('rd-stav');
    expect(html({ stav: 'prodano' })).toContain('<p class="rd-stav">Prodáno</p>');
    expect(html({}, ", 'odeslano'")).toContain('poptavka-zprava--ok');
    const zla = html({ titulek: '<script>x</script>', lokalita: '"><i>', vybaveni: ['<b>y</b>'] });
    expect(zla).not.toMatch(/<script>|<i>|<b>/);
  });
});
