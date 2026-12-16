import { useEffect } from "react";
import Kalkulator from "../components/Kalkulator";
import "../css/informacije.css";

export default function Informacije() {
  useEffect(() => {
    document.title = "Informacije | NK Gorišnica";
  }, []);
  return (
    <main id="vsebina">
<section className="page-banner"><div className="container"><p className="eyebrow">VSE NA ENEM MESTU</p><h1>INFORMACIJE<span className="accent-dot">.</span></h1><p className="banner-lead">Lokacija, osnovni podatki in informacije za obiskovalce.</p></div></section>
<section className="section-pad"><div className="container">
<div className="facts-grid"><article className="fact"><span>USTANOVLJENO</span><strong>1954</strong><p>Leto ustanovitve kluba</p></article><article className="fact"><span>DOMAČE IGRIŠČE</span><strong>Gorišnica</strong><p>Igrišče Gorišnica</p></article><article className="fact"><span>NOGOMETNA ZVEZA</span><strong>MNZ Ptuj</strong><p>Tekmovanja in razporedi</p></article></div>
<div className="section-head info-heading"><div><p className="eyebrow">PRAKTIČNI PODATKI</p><h2>O klubu<span className="accent-dot">.</span></h2></div><p>Pregled najpomembnejših informacij za obiskovalce.</p></div>
<section className="table-panel" aria-labelledby="info-title"><h3 id="info-title" className="visually-hidden">Pregled osnovnih podatkov</h3><div className="table-scroll" tabIndex="0" role="region" aria-label="Tabela podatkov o klubu; na ozkih zaslonih se pomika vodoravno"><table><caption>Osnovni podatki o ŠD Gorišnica</caption><thead><tr><th scope="col">Podatek</th><th scope="col">Vrednost</th></tr></thead><tbody><tr><th scope="row">Polno ime</th><td>ŠD Gorišnica (NK Gorišnica)</td></tr><tr><th scope="row">Leto ustanovitve</th><td>1954</td></tr><tr><th scope="row">Naslov</th><td>Gorišnica 83A, 2272 Gorišnica</td></tr><tr><th scope="row">Igrišče</th><td>Igrišče Gorišnica</td></tr><tr><th scope="row">Nogometna zveza</th><td>MNZ Ptuj</td></tr></tbody></table></div></section>
</div></section>
<section className="section-pad info-bottom"><div className="container info-panels"><article className="info-panel"><span className="panel-label">01 / OBISK TEKME</span><h2>Na tekmo?</h2><p>Tekme se odvijajo po aktualnem tekmovalnem razporedu. Pred odhodom preveri termin, lokacijo in morebitne spremembe.</p><a className="button button-dark" href="https://www.mnzveza-ptuj.si/tekmovanja" target="_blank" rel="noopener noreferrer">Odpri razpored <span aria-hidden="true">↗</span></a></article><article className="info-panel"><span className="panel-label">02 / VPIS IN TRENINGI</span><h2>Želiš igrati?</h2><p>Za starostne skupine, možnosti vpisa, urnike treningov in morebitne stroške kontaktiraj klub. Urnikov ne navajamo, ker se spreminjajo.</p><a className="button button-outline-dark" href="/kontakt">Kontaktni podatki <span aria-hidden="true">→</span></a></article></div></section>
<section className="section-pad" aria-labelledby="calc-title">
<div className="container">
<div className="section-head"><div><p className="eyebrow">NAČRTUJ TRENINGE</p><h2 id="calc-title">Kalkulator časa treningov<span className="accent-dot">.</span></h2></div></div>
<div className="calculator">
<p>Izračunaj, koliko časa na teden nameniš nogometnim treningom.</p>
<Kalkulator />
</div>
</div>
</section>
</main>
  );
}
