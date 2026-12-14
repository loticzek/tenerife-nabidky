// T01-09: public/lib/nabidky-model.php (převod položek API Canarex).
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { libFile, out, php, phpAvailable, runPhp } from '../helpers/php.mjs';

const seznam = JSON.parse(readFileSync('tests/fixtures/canarex/listings-1.json', 'utf8')).thumbnails;
const detail = JSON.parse(readFileSync('tests/fixtures/canarex/listing-260244.json', 'utf8')).listing;
const call = (expr) => runPhp(`require '${libFile('nabidky-model.php')}'; ${out(expr)}`);

describe('nabidky-model.php – zdroj', () => {
  it('existuje a definuje převody', () => {
    const src = readSource('public/lib/nabidky-model.php');
    for (const fn of ['tn_klic', 'tn_lokalita', 'tn_foto', 'tn_polozka', 'tn_detail']) {
      expect(src).toMatch(new RegExp(`function ${fn}\\(`));
    }
  });
});

describe.skipIf(!phpAvailable)('nabidky-model.php – chování', () => {
  it('položka výpisu ze seznamu API', () => {
    const n = call(`tn_polozka(${php(seznam[0])})`);
    expect(n).toEqual({
      id: 260244,
      titulek: 'Prodej prostorného apartmánu s terasou a bazénem v srdci Puerto de Santiago',
      cena: 265000,
      loznice: 2,
      koupelny: 2,
      plocha: 76,
      typ: 'Apartmán',
      stav: 'na-prodej',
      lokalita: 'Puerto de Santiago',
      obec: '',
      lat: 28.2347057,
      lng: -16.8414303,
      foto: 'https://media.canarexreal.com/properties/260244/aa11906c-ae81-4984-9910-66c5a8a68f46.jpg',
      poradi: 256
    });
  });

  it('stavy 1/2/3 a neznámý stav', () => {
    const stavy = call(`array_map(fn ($id) => tn_polozka(['index' => 1, 'statusy_id' => $id])['stav'], [1, 2, 3, 9])`);
    expect(stavy).toEqual(['na-prodej', 'prodano', 'rezervovano', 'jiny']);
  });

  it('sjednotí zápisy lokalit a neznámé jen ořízne', () => {
    const vstup = ['Playa de las América', 'Play de las Americas', 'Playa Las Americas', 'Puerto Santiago', 'El.-Palm Mar', 'Madroňal', '  Los Cristianos ', 'Chío'];
    expect(call(`array_map('tn_lokalita', ${php(vstup)})`)).toEqual([
      'Playa de las Américas', 'Playa de las Américas', 'Playa de las Américas', 'Puerto de Santiago', 'Palm-Mar', 'El Madroñal', 'Los Cristianos', 'Chío'
    ]);
  });

  it('fotky jen z media.canarexreal.com, chybějící údaje nespadnou', () => {
    expect(call(`tn_foto('https://evil.example/x.jpg')`)).toBe('');
    expect(call(`tn_foto('https://media.canarexreal.com/a" onerror="x.jpg')`)).toBe('');
    expect(call(`tn_polozka(['index' => '0'])`)).toBeNull();
    const prazdna = call(`tn_polozka(['index' => 5, 'cena_v_eur' => null, 'adresy' => null, 'obrazky' => []])`);
    expect(prazdna).toMatchObject({ id: 5, cena: null, lokalita: '', foto: '', lat: null, typ: '', titulek: '' });
  });

  it('detail: fotky podle pořadí, vybavení bez ložnic/koupelen/plochy, popis jako dokument', () => {
    const d = call(`tn_detail(${php(detail)})`);
    expect(d.id).toBe(260244);
    expect(d.fotky).toHaveLength(21);
    expect(d.fotky[0]).toBe(d.foto);
    expect(d.vybaveni).toEqual(['terasa', 'vybavení', 'blízko pláže', 'komunitní bazén']);
    expect(d.vybaveni).not.toContain('ložnice');
    expect(d.vybaveni).not.toContain('velikost');
    expect(d.popis.type).toBe('doc');
    const prehozene = call(`tn_detail(['index' => 7, 'obrazky' => [
      ['poradi' => 2, 'url' => 'https://media.canarexreal.com/c.jpg'],
      ['poradi' => 0, 'url' => 'https://media.canarexreal.com/a.jpg'],
      ['poradi' => 1, 'url' => 'http://jinde.cz/b.jpg']
    ]])`);
    expect(prehozene.fotky).toEqual(['https://media.canarexreal.com/a.jpg', 'https://media.canarexreal.com/c.jpg']);
    expect(prehozene.popis).toBeNull();
    expect(prehozene.vybaveni).toEqual([]);
  });
});
