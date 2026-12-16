// Integrace dávky 1 (není akceptací žádného úkolu, běží v celých testech po sloučení): staging build, kontrola buildu
// a skutečné stránky přes vestavěný server PHP nad dist/ s uloženými odpověďmi API (bez sítě).
import { spawn, spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { buildStaging } from '../helpers/staging-build.mjs';
import { fixtureDir, phpAvailable, tempDir } from '../helpers/php.mjs';

const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
const servery = [];

async function server(env) {
  for (let pokus = 0; pokus < 5; pokus += 1) {
    const port = 4400 + Math.floor(Math.random() * 500);
    const proc = spawn('php', ['-S', `127.0.0.1:${port}`, '-t', resolve('dist')], { env: { ...process.env, ...env }, stdio: 'ignore' });
    servery.push(proc);
    const base = `http://127.0.0.1:${port}`;
    for (let i = 0; i < 40; i += 1) {
      await sleep(150);
      if (proc.exitCode !== null) break;
      try {
        await fetch(`${base}/robots.txt`);
        return base;
      } catch {
        // server ještě neběží
      }
    }
    proc.kill();
  }
  throw new Error('Vestavěný server PHP se nespustil.');
}

async function stranka(base, cesta) {
  const odpoved = await fetch(base + cesta);
  return { status: odpoved.status, html: await odpoved.text() };
}

beforeAll(async () => {
  await buildStaging();
}, 180_000);

afterAll(() => {
  for (const proc of servery) proc.kill();
});

describe('staging build', () => {
  it('projde kontrolou verify-staging-build.mjs', () => {
    const vysledek = spawnSync(process.execPath, ['scripts/verify-staging-build.mjs'], { encoding: 'utf8' });
    expect(vysledek.stderr).toBe('');
    expect(vysledek.status).toBe(0);
  });
});

describe.skipIf(!phpAvailable)('stránky přes PHP', () => {
  let base;
  beforeAll(async () => {
    base = await server({ TN_CANAREX_FIXTURE: fixtureDir(), TN_DATA_DIR: tempDir() });
  }, 30_000);

  it('výpis: šablona vyplněná, 12 nabídek na prodej bez prodaných', async () => {
    const { status, html } = await stranka(base, '/?varianta=claude');
    expect(status).toBe(200);
    expect(html).toContain('<h1 id="uvod-nadpis">Nemovitosti na Tenerife</h1>');
    expect(html).toContain('<form class="filtry" id="filtry"');
    expect(html).toContain('12 nabídek');
    expect(html.match(/<article class="karta /g)).toHaveLength(12);
    expect(html).not.toContain('karta--prodano');
    expect(html).not.toContain('%%TN_');
    expect(html).toContain('name="robots" content="noindex,nofollow"');
  });

  it('výpis s filtry: vily včetně prodaných', async () => {
    const { html } = await stranka(base, '/?varianta=claude&typ=Vila&prodane=1&razeni=cena-sestupne');
    expect(html).toContain('3 nabídky');
    expect(html.indexOf('nabidka.php?id=260207')).toBeLessThan(html.indexOf('nabidka.php?id=250330'));
    expect(html).toContain('karta--prodano');
  });

  it('detail: titulek, popis a obrázek v hlavičce, obsah z PHP', async () => {
    const { status, html } = await stranka(base, '/nabidka.php?id=260244&varianta=claude');
    expect(status).toBe(200);
    expect(html).toContain('<title>Prodej prostorného apartmánu s terasou a bazénem v srdci Puerto de Santiago | Nemovitosti na Tenerife</title>');
    expect(html).toContain(`<meta property="og:image" content="${base}/foto.php?id=260244&amp;f=aa11906c-ae81-4984-9910-66c5a8a68f46.jpg&amp;v=detail"`);
    expect(html).toMatch(/<meta name="description" content="265 000 € · Apartmán · Puerto de Santiago · 76 m²/);
    expect(html).toContain('<h1>Prodej prostorného apartmánu s terasou a bazénem v srdci Puerto de Santiago</h1>');
    expect(html).toContain('<strong>Club La Mar</strong>');
    expect(html).toContain('Číslo nabídky: 260244');
    expect(html).not.toContain('%%TN_');
  });

  it('prodaná nabídka má detail se štítkem', async () => {
    const { status, html } = await stranka(base, '/nabidka.php?id=260173&varianta=claude');
    expect(status).toBe(200);
    expect(html).toContain('<p class="detail-stav">Prodáno</p>');
  });

  it('neznámé nebo chybné číslo = 404', async () => {
    for (const cesta of ['/nabidka.php?varianta=claude&id=999999', '/nabidka.php?varianta=claude&id=abc', '/nabidka.php?varianta=claude', '/nabidka.php?varianta=claude&id[]=1']) {
      const { status, html } = await stranka(base, cesta);
      expect(status, cesta).toBe(404);
      expect(html).toContain('<h1>Nabídka nenalezena</h1>');
      expect(html).toContain('<title>Nabídka nenalezena | Nemovitosti na Tenerife</title>');
    }
  });

  it('bez dat z API: 503 a srozumitelná zpráva', async () => {
    const bezDat = await server({ TN_CANAREX_FIXTURE: tempDir(), TN_DATA_DIR: tempDir() });
    const { status, html } = await stranka(bezDat, '/');
    expect(status).toBe(503);
    expect(html).toContain('Nabídky se teď nepodařilo načíst.');
  });
});
