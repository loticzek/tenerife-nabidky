---
id: T07-11
nazev: Odeslání bez ztráty údajů (formular.js)
soubory:
  - src/scripts/formular.js
akceptace: npx vitest run tests/davka-07/formular.test.mjs -t "formular.js"
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Zatím nic; skript pro formulář.

Vytvoř nový soubor `src/scripts/formular.js` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```js
// Poptávkový formulář bez opuštění stránky: odešle data na poptavka.php na pozadí. Když se odeslání nepovede, zpráva se
// ukáže nad formulářem a vyplněné údaje zůstanou. Nic se neukládá v prohlížeči. Bez JavaScriptu se formulář odešle běžně.
const CHYBA_SITE = 'Poptávku se nepodařilo odeslat. Zkontrolujte prosím připojení k internetu a zkuste to znovu.';

function ukazChybu(formular, text) {
  let zprava = formular.parentElement.querySelector('.poptavka-zprava');
  if (!zprava) {
    zprava = document.createElement('p');
    formular.before(zprava);
  }
  zprava.className = 'poptavka-zprava poptavka-zprava--chyba';
  zprava.setAttribute('role', 'alert');
  zprava.textContent = text;
  zprava.scrollIntoView({ block: 'center' });
}

async function odesli(formular) {
  const odpoved = await fetch(formular.action, { method: 'POST', body: new URLSearchParams(new FormData(formular)) });
  const vysledek = new URL(odpoved.url).searchParams.get('poptavka');
  if (!odpoved.ok || !vysledek) throw new Error('necekana odpoved');
  if (vysledek === 'odeslano') {
    // Děkovná zpráva je na stránce, kam server přesměroval; otevře se místo formuláře.
    window.location.replace(`${odpoved.url.split('#')[0]}#zajem`);
    return true;
  }
  const stranka = new DOMParser().parseFromString(await odpoved.text(), 'text/html');
  ukazChybu(formular, stranka.querySelector('.poptavka-zprava')?.textContent || CHYBA_SITE);
  return false;
}

function pripravFormular(formular) {
  const tlacitko = formular.querySelector('button[type="submit"]');
  const popisek = tlacitko.textContent;
  formular.addEventListener('submit', async (udalost) => {
    udalost.preventDefault();
    if (tlacitko.disabled) return;
    tlacitko.disabled = true;
    tlacitko.textContent = 'Odesílám…';
    let hotovo = false;
    try {
      hotovo = await odesli(formular);
    } catch {
      ukazChybu(formular, CHYBA_SITE);
    }
    if (!hotovo) {
      tlacitko.disabled = false;
      tlacitko.textContent = popisek;
    }
  });
}

document.querySelectorAll('form.poptavka').forEach(pripravFormular);
```

## Výsledek runneru

- čas: 2026-12-16 15:05:50
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.4
- větev: task/T07-11
- základ: main
- commit: c934ae1f3717f38154515a676df45440084fa2e9
- změněné soubory: src/scripts/formular.js
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
