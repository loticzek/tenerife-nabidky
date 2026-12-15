// Integrace dávky 3 (není akceptací žádného úkolu, běží v celých testech po sloučení): mapa, poptávkový formulář
// a stránka o ochraně údajů přes vestavěný server PHP nad stagingovým buildem s uloženými odpověďmi API (bez sítě).
import { spawn } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { buildStaging } from '../helpers/staging-build.mjs';
import { fixtureDir, phpAvailable, tempDir } from '../helpers/php.mjs';

const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
let proc;
let base;

async function server(env) {
  for (let pokus = 0; pokus < 5; pokus += 1) {
    const port = 6000 + Math.floor(Math.random() * 500);
    proc = spawn('php', ['-S', `127.0.0.1:${port}`, '-t', resolve('dist')], { env: { ...process.env, ...env }, stdio: 'ignore' });
    const adresa = `http://127.0.0.1:${port}`;
    for (let i = 0; i < 40; i += 1) {
      await sleep(150);
      if (proc.exitCode !== null) break;
      try {
        await fetch(`${adresa}/robots.txt`);
        return adresa;
      } catch {
        // server ještě neběží
      }
    }
    proc.kill();
  }
  throw new Error('Vestavěný server PHP se nespustil.');
}

const html = async (cesta) => (await fetch(base + cesta)).text();

beforeAll(async () => {
  await buildStaging();
}, 180_000);

afterAll(() => {
  proc?.kill();
});

describe('build dávky 3', () => {
  it('skript mapy je soubor (ne vložený do stránky), Leaflet v samostatné části načítané až při potřebě', () => {
    const vypis = readFileSync('dist/sablony/vypis/index.html', 'utf8');
    expect(vypis).toMatch(/<script type="module" src="\/tenerife-nabidky\/_astro\/[^"]+\.js"><\/script>/);
    expect(vypis).not.toMatch(/<script type="module">/);
    const soubory = readdirSync('dist/_astro');
    const leaflet = soubory.filter((f) => f.endsWith('.js') && readFileSync(`dist/_astro/${f}`, 'utf8').includes('tile.openstreetmap.org'));
    expect(leaflet).toHaveLength(1);
    expect(vypis).not.toContain(leaflet[0]);
  });
});

describe.skipIf(!phpAvailable)('dávka 3 přes PHP', () => {
  beforeAll(async () => {
    base = await server({ TN_CANAREX_FIXTURE: fixtureDir(), TN_DATA_DIR: tempDir() });
  }, 30_000);

  it('výpis (obě varianty): rozbalovací mapa s 12 nabízenými nabídkami', async () => {
    for (const cesta of ['/', '/?varianta=remax']) {
      const stranka = await html(cesta);
      expect(stranka).toContain('<details class="mapa-obal"><summary>Zobrazit na mapě (12)</summary>');
      expect(stranka).toContain('data-mapa="[{&quot;lat&quot;:');
    }
  });

  it('detail (obě varianty): Poloha a formulář; po odeslání poděkování', async () => {
    for (const varianta of ['claude', 'remax']) {
      const stranka = await html(`/nabidka.php?id=260244&varianta=${varianta}`);
      expect(stranka).toContain(varianta === 'claude' ? '<h2 id="mapa-nadpis">Poloha</h2>' : '<section class="rd-mapa" id="mapa" aria-label="Poloha nemovitosti">');
      expect(stranka).toContain('<form class="poptavka" method="post" action="poptavka.php">');
      expect(stranka).toContain('<input type="hidden" name="nabidka" value="260244">');
    }
    const odeslano = await html('/nabidka.php?id=260244&poptavka=odeslano');
    expect(odeslano).toContain('Děkujeme, poptávka je odeslaná.');
    expect(odeslano).not.toContain('<form class="poptavka"');
  });

  it('ochrana osobních údajů a odkazy na ni z patiček', async () => {
    const odpoved = await fetch(`${base}/ochrana-osobnich-udaju/`);
    expect(odpoved.status).toBe(200);
    expect(await odpoved.text()).toContain('Správcem je BeDeko s.r.o.');
    expect(await html('/?varianta=claude')).toContain('href="/tenerife-nabidky/ochrana-osobnich-udaju/"');
    expect(await html('/?varianta=remax')).toContain('href="/tenerife-nabidky/ochrana-osobnich-udaju/">Informační povinnost</a>');
  });

  it('odeslání na 127.0.0.1 bez nastavení: formulář vypnutý, zpět na detail', async () => {
    const odpoved = await fetch(`${base}/poptavka.php`, {
      method: 'POST',
      redirect: 'manual',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', Origin: base },
      body: new URLSearchParams({ nabidka: '260244', t: '1', jmeno: 'Jana', email: 'jana@example.cz' }).toString()
    });
    expect(odpoved.status).toBe(303);
    expect(odpoved.headers.get('location')).toBe('nabidka.php?id=260244&poptavka=vypnuto#zajem');
  });
});
