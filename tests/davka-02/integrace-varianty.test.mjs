// Integrace dávky 2 (není akceptací žádného úkolu, běží v celých testech po sloučení): obě varianty vzhledu přes
// vestavěný server PHP nad stagingovým buildem s uloženými odpověďmi API (bez sítě).
import { spawn } from 'node:child_process';
import { resolve } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { buildStaging } from '../helpers/staging-build.mjs';
import { fixtureDir, phpAvailable, tempDir } from '../helpers/php.mjs';

const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
const servery = [];

async function server(env) {
  for (let pokus = 0; pokus < 5; pokus += 1) {
    const port = 4900 + Math.floor(Math.random() * 500);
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

async function stranka(base, cesta, cookie = '') {
  const odpoved = await fetch(base + cesta, { headers: cookie ? { Cookie: cookie } : {} });
  return { status: odpoved.status, html: await odpoved.text(), cookie: odpoved.headers.get('set-cookie') || '', vary: odpoved.headers.get('vary') || '' };
}

const karty = (html) => (html.match(/<article class="rw-karta /g) || []).length;

beforeAll(async () => {
  await buildStaging();
}, 180_000);

afterAll(() => {
  for (const proc of servery) proc.kill();
});

describe.skipIf(!phpAvailable)('varianty vzhledu přes PHP', () => {
  let base;
  beforeAll(async () => {
    base = await server({ TN_CANAREX_FIXTURE: fixtureDir(), TN_DATA_DIR: tempDir() });
  }, 30_000);

  it('varianta Claude (uložená v cookie): Robert osobně, lišta s přepínačem', async () => {
    const { status, html, cookie, vary } = await stranka(base, '/', 'tn_varianta=claude');
    expect(status).toBe(200);
    expect(html).toMatch(/<span class="brand-jmeno"[^>]*>Robert Benoni<\/span>/);
    expect(html).not.toContain('alt="REMAX West"');
    expect(html).toContain('<nav class="prepinac" aria-label="Varianta vzhledu">');
    expect(html).toContain('aria-current="true">Claude</a>');
    expect(html).toContain('href="./?varianta=remax"');
    expect(html).toContain('<form class="filtry" id="filtry"');
    expect(html).not.toContain('%%TN_');
    expect(cookie).toBe('');
    expect(vary).toContain('Cookie');
  });

  it('varianta REMAX West z adresy: šablona, panel filtrů, 12 karet, cookie na 180 dní', async () => {
    const { status, html, cookie } = await stranka(base, '/?varianta=remax');
    expect(status).toBe(200);
    expect(html).toContain('<body class="rw">');
    expect(html).toContain('<h1 class="rw-nadpis"><span>Nabídka</span> nemovitostí</h1>');
    expect(html).toContain('<details class="rw-filtr" open>');
    expect(html).toContain('Hledat nabídky (12)');
    expect(karty(html)).toBe(12);
    expect(html).not.toContain('Zobrazit další');
    expect(html).toContain('aria-current="true">REMAX West</a>');
    expect(html).toContain('name="robots" content="noindex,nofollow"');
    expect(html).not.toContain('%%TN_');
    expect(cookie).toContain('tn_varianta=remax');
    expect(cookie).toMatch(/Max-Age=15552000/);
    expect(cookie).toMatch(/HttpOnly/i);
    expect(cookie).toMatch(/SameSite=Lax/i);
  });

  it('volba z cookie platí bez parametru a i pro detail', async () => {
    const vypis = await stranka(base, '/', 'tn_varianta=remax');
    expect(vypis.html).toContain('<body class="rw">');
    expect(vypis.cookie).toBe('');
    const detail = await stranka(base, '/nabidka.php?id=260244', 'tn_varianta=remax');
    expect(detail.status).toBe(200);
    expect(detail.html).toContain('<title>Prodej prostorného apartmánu s terasou a bazénem v srdci Puerto de Santiago | REMAX West</title>');
    expect(detail.html).toContain('<div class="rw-detail"><article class="rd">');
    expect(detail.html).toContain('<dt>Číslo nabídky</dt><dd>260244</dd>');
    expect(detail.html).toContain('href="nabidka.php?id=260244&amp;varianta=claude"');
    const zpet = await stranka(base, '/?varianta=claude', 'tn_varianta=remax');
    expect(zpet.html).toMatch(/<span class="brand-jmeno"[^>]*>Robert Benoni<\/span>/);
    expect(zpet.cookie).toContain('tn_varianta=claude');
  });

  it('REMAX West: filtry lokalit, řazení a Zobrazit další (prodané: 16 nabídek)', async () => {
    const prvni = await stranka(base, '/?varianta=remax&prodane=1');
    expect(karty(prvni.html)).toBe(12);
    expect(prvni.html).toContain('href="./?prodane=1&amp;strana=2#nabidka-13">Zobrazit další</a>');
    const druha = await stranka(base, '/?varianta=remax&prodane=1&strana=2');
    expect(karty(druha.html)).toBe(16);
    expect(druha.html).toContain('id="nabidka-13"');
    const lokality = await stranka(base, '/?varianta=remax&lokalita[]=Los%20Gigantes&lokalita[]=Adeje&razeni=nejstarsi');
    expect(karty(lokality.html)).toBe(3);
    expect(lokality.html).toContain('<li class="rw-aktivni"><a href="./?lokalita%5B0%5D=Los%20Gigantes&amp;lokalita%5B1%5D=Adeje&amp;razeni=nejstarsi" aria-current="true">od nejstarší</a></li>');
    expect(lokality.html).toContain('href="./?lokalita%5B0%5D=Los%20Gigantes&amp;lokalita%5B1%5D=Adeje&amp;razeni=nejstarsi&amp;varianta=claude"');
  });

  it('neznámá nabídka ve variantě REMAX West: 404 v kostře REMAX', async () => {
    const { status, html } = await stranka(base, '/nabidka.php?id=999999&varianta=remax');
    expect(status).toBe(404);
    expect(html).toContain('<body class="rw">');
    expect(html).toContain('<h1>Nabídka nenalezena</h1>');
  });
});
