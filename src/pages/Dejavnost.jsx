import { useEffect } from "react";
import DejavnostiKartice from "../components/DejavnostiKartice";
import "../css/dejavnost.css";

export default function Dejavnost() {
  useEffect(() => {
    document.title = "Dejavnosti | NK Gorišnica";
  }, []);
  return (
    <main id="vsebina">
<section className="page-banner"><div className="container"><p className="eyebrow">NAŠ KLUB</p><h1>DEJAVNOSTI<span className="accent-dot">.</span></h1><p className="banner-lead">Od članske ekipe do nogometne šole – nogomet, ki nas povezuje.</p></div></section>
<section className="section-pad"><div className="container">
<div className="section-head"><div><p className="eyebrow">KAJ POČNEMO</p><h2>Življenje na igrišču<span className="accent-dot">.</span></h2></div><p>Tri področja, ena nogometna skupnost.</p></div>
<div className="activity-grid">
<article className="activity-tile"><span className="tile-index">01 / ČLANSKA EKIPA</span><h3>Članski nogomet</h3><p>ŠD Gorišnica sodeluje v lokalnih nogometnih tekmovanjih. Tekme, nasprotnike in rezultate preveri v uradnih razporedih MNZ Ptuj.</p><a className="text-link" href="https://www.mnzveza-ptuj.si/tekmovanja" target="_blank" rel="noopener noreferrer">Tekmovanja MNZ Ptuj <span aria-hidden="true">↗</span></a></article>
<article className="activity-tile" id="sola"><span className="tile-index">02 / NOGOMETNA ŠOLA</span><h3>Šola nogometa</h3><p>Šola nogometa Gorišnica vključuje mlajše nogometaše. Za aktualne pogoje vpisa in treninge se obrni na organizatorje.</p><a className="text-link" href="/kontakt">Vprašaj za vpis <span aria-hidden="true">→</span></a></article>
<article className="activity-tile"><span className="tile-index">03 / SKUPNOST</span><h3>Tekme in navijači</h3><p>Tekme so priložnost, da obiskovalci spremljajo igralce in podprejo domači nogomet. Pred obiskom preveri aktualni razpored.</p><a className="text-link" href="/informacije">Informacije za obiskovalce <span aria-hidden="true">→</span></a></article>
</div>
</div></section>
<section className="section-pad" aria-labelledby="program-title">
<div className="container">
<div className="section-head"><div><p className="eyebrow">NOGOMETNI PROGRAM</p><h2 id="program-title">Dejavnosti in prosta mesta<span className="accent-dot">.</span></h2></div></div>
<p className="demo-note">Število prostih mest je prikazano z vzorčnimi podatki za šolsko nalogo, ne z dejanskimi podatki kluba.</p>
<DejavnostiKartice />

</div>
</section>
<section className="dark-section section-pad" aria-labelledby="selection-title"><div className="container selection-grid"><div><p className="eyebrow eyebrow-light">MLADE SELEKCIJE</p><h2 id="selection-title">PRIHODNOST<br />JE <em>NA IGRIŠČU.</em></h2><p>V sezoni 2026/27 selekcije U15, U17 (kadeti) in U19 (mladinci) nastopajo v drugih slovenskih ligah svojih starostnih kategorij. Tekmovalno stanje preveri pri organizatorju oziroma zvezi.</p></div><div className="selection-list" aria-label="Selekcije nogometne šole"><div><strong>U15</strong><span>2. slovenska liga</span></div><div><strong>U17</strong><span>Kadeti · 2. slovenska liga</span></div><div><strong>U19</strong><span>Mladinci · 2. slovenska liga</span></div></div></div></section>
<section className="section-pad"><div className="container image-story"><figure><img src="/slike/nogomet-gorisnica.jpg" alt="Nogometna dejavnost na igrišču v Gorišnici" width="1200" height="675" /><figcaption>Dogajanje na nogometnem igrišču v Gorišnici.</figcaption></figure><div><p className="eyebrow">TRENINGI IN TEKME</p><h2>Za vse, ki živijo za nogomet<span className="accent-dot">.</span></h2><p>Dejavnosti kluba vključujejo:</p><ul className="styled-list"><li>tekmovanja članske ekipe,</li><li>nogometno šolo in mlajše selekcije,</li><li>domače in gostujoče tekme,</li><li>povezovanje igralcev in navijačev.</li></ul><p>Za podrobnejše informacije o terminih obišči <a href="https://www.mnzveza-ptuj.si/tekmovanja" target="_blank" rel="noopener noreferrer">spletno stran MNZ Ptuj</a>.</p></div></div></section>
</main>
  );
}
