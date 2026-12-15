---
id: T04-10
nazev: Prohlížení fotek (galerie.js, nový)
soubory:
  - src/scripts/galerie.js
akceptace: npx vitest run tests/davka-04/vzhled.test.mjs -t "galerie.js"
zavisi_na: T04-09
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Klik na fotku nebo „Zobrazit fotografie“ otevře fotky přes celou obrazovku (šipky, Esc, tažení prstem).

Vytvoř nový soubor `src/scripts/galerie.js` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```js
// Prohlížení fotek v detailu REMAX West (místo jejich lightGallery): prvek s atributem data-galerie, odkazy na fotky
// v něm a tlačítko data-galerie-vse. Ovládání: šipky, Esc, tlačítka a tažení prstem. Bez JavaScriptu vedou odkazy na fotky.
function tlacitko(trida, popis, znak, akce) {
  const prvek = document.createElement('button');
  prvek.type = 'button';
  prvek.className = trida;
  prvek.setAttribute('aria-label', popis);
  prvek.textContent = znak;
  prvek.addEventListener('click', akce);
  return prvek;
}

function pripravGalerii(galerie) {
  const odkazy = [...galerie.querySelectorAll('a:not([data-galerie-vse])')];
  const dialog = document.createElement('dialog');
  if (odkazy.length === 0 || typeof dialog.showModal !== 'function') return;
  let aktualni = 0;
  let dotyk = null;

  dialog.className = 'prohlizec';
  dialog.setAttribute('aria-label', 'Fotografie nemovitosti');
  const obrazek = document.createElement('img');
  const pocet = document.createElement('p');
  pocet.className = 'prohlizec-pocet';
  pocet.setAttribute('aria-live', 'polite');

  const ukaz = (index) => {
    aktualni = (index + odkazy.length) % odkazy.length;
    obrazek.src = odkazy[aktualni].href;
    obrazek.alt = odkazy[aktualni].querySelector('img')?.alt ?? '';
    pocet.textContent = `${aktualni + 1} / ${odkazy.length}`;
  };
  const otevri = (udalost, index) => {
    udalost.preventDefault();
    ukaz(index);
    dialog.showModal();
  };

  dialog.append(pocet, obrazek, tlacitko('prohlizec-zavrit', 'Zavřít', '×', () => dialog.close()));
  if (odkazy.length > 1) {
    dialog.append(
      tlacitko('prohlizec-predchozi', 'Předchozí fotka', '‹', () => ukaz(aktualni - 1)),
      tlacitko('prohlizec-dalsi', 'Další fotka', '›', () => ukaz(aktualni + 1))
    );
  }
  dialog.addEventListener('keydown', (udalost) => {
    if (udalost.key === 'ArrowLeft') ukaz(aktualni - 1);
    if (udalost.key === 'ArrowRight') ukaz(aktualni + 1);
  });
  dialog.addEventListener('touchstart', (udalost) => {
    dotyk = udalost.touches.length === 1 ? udalost.touches[0].clientX : null;
  }, { passive: true });
  dialog.addEventListener('touchend', (udalost) => {
    const posun = dotyk === null ? 0 : udalost.changedTouches[0].clientX - dotyk;
    dotyk = null;
    if (Math.abs(posun) > 50) ukaz(aktualni + (posun < 0 ? 1 : -1));
  });

  odkazy.forEach((odkaz, index) => odkaz.addEventListener('click', (udalost) => otevri(udalost, index)));
  galerie.querySelector('[data-galerie-vse]')?.addEventListener('click', (udalost) => otevri(udalost, 0));
  document.body.append(dialog);
}

document.querySelectorAll('[data-galerie]').forEach(pripravGalerii);
```

## Výsledek runneru

- čas: 2026-12-15 22:38:50
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.4
- větev: task/T04-10
- základ: task/T04-09
- commit: 0dfc006836d710876cf515f5cd608339c586f459
- změněné soubory: src/scripts/galerie.js
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
