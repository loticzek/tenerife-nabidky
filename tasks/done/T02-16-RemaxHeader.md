---
id: T02-16
nazev: Hlavička REMAX West (RemaxHeader.astro, nový)
soubory:
  - src/components/RemaxHeader.astro
akceptace: npx vitest run tests/davka-02/remax-astro.test.mjs -t "RemaxHeader" && npm run check
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Hlavička jako remax-west.cz: logo REMAX West, menu s odkazy na jejich web, modrý pruh „Úvod > Nemovitosti > …“.

Vytvoř nový soubor `src/components/RemaxHeader.astro` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```astro
---
// Varianta REMAX West: věrná kopie hlavičky remax-west.cz (logo REMAX West, hlavní menu s odkazy na jejich web, modrý
// pruh s drobečkovou navigací). Menu na mobilu otevírá zaškrtávátko s hamburgerem (bez JavaScriptu).
import logo from '../../data/brand/remax-logo.svg?url';

interface Props {
  drobecek: string;
}

const { drobecek } = Astro.props;
const home = import.meta.env.BASE_URL;
const web = 'https://www.remax-west.cz/';
const menu = [
  { text: 'Úvod', href: web },
  { text: 'Prodat', href: `${web}chci-prodat-s-remax/` },
  { text: 'Nemovitosti', href: home, aktivni: true },
  { text: 'Služby', href: `${web}sluzby/` },
  { text: 'Realizované obchody', href: `${web}realizovano/` },
  { text: 'Nábor makléřů', href: `${web}nabor-makleru/` },
  { text: 'O nás', href: `${web}o-nas/` },
  { text: 'Aktuality', href: `${web}aktuality/` },
  { text: 'Náš tým', href: `${web}makleri/` },
  { text: 'Kontakty', href: `${web}kontakt/` }
];
---

<header class="rw-hlavicka">
  <div class="rw-obal rw-hlavicka-obal">
    <a class="rw-logo" href={home} title="domů">
      <img src={logo} alt="REMAX" width="147" height="40" />
      <span class="rw-logo-pobocka">West</span>
    </a>
    <input class="rw-menu-prepinac" type="checkbox" id="rw-menu-prepinac" />
    <label class="rw-hamburger" for="rw-menu-prepinac"><span class="rw-skryte">Menu</span><span class="rw-hamburger-cara"></span></label>
    <nav class="rw-menu" aria-label="Hlavní navigace">
      <ul>
        {
          menu.map((polozka) => (
            <li class:list={{ 'rw-aktivni': polozka.aktivni }}>
              <a href={polozka.href} aria-current={polozka.aktivni ? 'page' : undefined}>
                {polozka.text}
              </a>
            </li>
          ))
        }
      </ul>
    </nav>
  </div>
</header>
<div class="rw-drobecky">
  <nav class="rw-obal" aria-label="Drobečková navigace">
    <a href={web}>Úvod</a><span class="rw-oddelovac" aria-hidden="true">&gt;</span><a href={home}>Nemovitosti</a><span
      class="rw-oddelovac"
      aria-hidden="true">&gt;</span
    ><span>{drobecek}</span>
  </nav>
</div>
```

## Výsledek runneru

- čas: 2026-12-14 22:24:58
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.5
- větev: task/T02-16
- základ: main
- commit: 24e2ef486dae90f30f4297c4fd7a8b8fff99afa0
- změněné soubory: src/components/RemaxHeader.astro
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
