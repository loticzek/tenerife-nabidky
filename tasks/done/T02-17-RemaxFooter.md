---
id: T02-17
nazev: Patička REMAX West (RemaxFooter.astro, nový)
soubory:
  - src/components/RemaxFooter.astro
akceptace: npx vitest run tests/davka-02/remax-astro.test.mjs -t "RemaxFooter" && npm run check
zavisi_na: T02-16
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Patička jako remax-west.cz: černý pruh s odkazy a adresou kanceláře, logo a věta o síti REMAX.

Vytvoř nový soubor `src/components/RemaxFooter.astro` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```astro
---
// Varianta REMAX West: věrná kopie patičky remax-west.cz (černý pruh s odkazy a adresou, logo a věta o síti REMAX).
// Adresa a e-mail kanceláře jako v RSH, bez telefonů (rozhodnutí PO 2026-12-14); věta o spolupráci s CanarexReal.
import logo from '../../data/brand/remax-logo.svg?url';

const web = 'https://www.remax-west.cz/';
const odkazy = [
  { text: 'Úvod', href: web },
  { text: 'Prodat', href: `${web}chci-prodat-s-remax/` },
  { text: 'Nemovitosti', href: import.meta.env.BASE_URL },
  { text: 'Služby', href: `${web}sluzby/` },
  { text: 'Realizované obchody', href: `${web}realizovano/` },
  { text: 'Nábor makléřů', href: `${web}nabor-makleru/` },
  { text: 'O nás', href: `${web}o-nas/` },
  { text: 'Aktuality', href: `${web}aktuality/` },
  { text: 'Náš tým', href: `${web}makleri/` },
  { text: 'Kontakty', href: `${web}kontakt/` }
];
---

<footer class="rw-paticka" id="kontakt">
  <div class="rw-paticka-obsah">
    <div class="rw-obal rw-paticka-sloupce">
      <nav class="rw-paticka-menu" aria-label="Odkazy v patičce">
        {odkazy.map((odkaz) => <span><a href={odkaz.href}>{odkaz.text}</a></span>)}
      </nav>
      <div class="rw-paticka-odkazy">
        <span><a href="https://klientska-zona.remax-czech.cz/" target="_blank" rel="noopener">REMAX Klientská zóna</a></span>
        <span><a href={`${web}ochrana-oznamovatelu/`}>Ochrana oznamovatelů</a></span>
        <span><a href={`${web}informace-o-zpracovani-osobnich-udaju/`}>Informační povinnost</a></span>
        <span><a href={`${web}podminky-pouzivani-cookies/`}>Podmínky používání cookies</a></span>
        <span class="rw-paticka-mezera"
          ><a href="https://www.remax-czech.cz/reality/vyhledavani/?sale=1#filter" target="_blank" rel="noopener"
            >Kompletní nabídka nemovitostí<br /> REMAX Česká republika zde</a
          ></span
        >
      </div>
      <address class="rw-paticka-adresa">
        <p>REMAX West</p>
        <p>náměstí Karla IV. 157</p>
        <p>362 21 Nejdek</p>
        <p class="rw-paticka-kontakt"><a href="mailto:west@re-max.cz">west@re-max.cz</a></p>
      </address>
    </div>
  </div>
  <div class="rw-paticka-remax">
    <div class="rw-obal rw-paticka-remax-obal">
      <div class="rw-logo rw-logo--paticka">
        <img src={logo} alt="REMAX" width="147" height="40" loading="lazy" />
        <span class="rw-logo-pobocka">West</span>
      </div>
      <div class="rw-paticka-text">
        <p>
          © REMAX je mezinárodní síť finančně a právně nezávislých kanceláří, které nabízejí širokou škálu realitních a
          relokačních služeb.
        </p>
        <p>Nabídky nemovitostí na Tenerife ve spolupráci s CanarexReal.</p>
      </div>
    </div>
  </div>
  <div class="rw-copyright">
    <div class="rw-obal">
      © 2026 | Ochranná známka REMAX West je provozována společností BeDeko s.r.o., IČ 28703456
    </div>
  </div>
</footer>
```

## Výsledek runneru

- čas: 2026-12-14 22:25:35
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.6
- větev: task/T02-17
- základ: task/T02-16
- commit: bec5e0630516cc20bedade7dd041c456424bb8dd
- změněné soubory: src/components/RemaxFooter.astro
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
