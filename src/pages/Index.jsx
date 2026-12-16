import { useEffect } from "react";
import Pozdrav from "../components/Pozdrav";
import "../css/index.css";

export default function Index() {
  useEffect(() => {
    document.title = "Domov | NK Gorišnica";
  }, []);
  return (
    <main id="vsebina">
<section className="hero" aria-labelledby="home-title">
<div className="hero-photo" role="img" aria-label="Nogometno igrišče v Gorišnici"></div>
<div className="container hero-content">
<span className="eyebrow eyebrow-light"><span className="eyebrow-rule"></span> NAŠ KLUB · NAŠ DOM</span>
<h1 id="home-title">SRCE NOGOMETA<br /><em>V GORIŠNICI.</em></h1>
<p>Od leta 1954 povezuje lokalni nogomet igralce, družine in navijače. Spoznaj ŠD Gorišnica in našo nogometno zgodbo.</p>
<div className="button-row"><a className="button button-white" href="/dejavnost">Odkrij klub <span aria-hidden="true">↗</span></a><a className="button button-ghost" href="/informacije">Praktične informacije <span aria-hidden="true">→</span></a></div>
</div>
<div className="container hero-caption"><span>01 / NK GORIŠNICA</span><span>SKUPAJ NA IGRIŠČU</span></div>
</section>
<Pozdrav />
<section className="quick-links-section section-pad" aria-labelledby="home-links">
<div className="container">
<div className="section-head"><div><p className="eyebrow">POZDRAVLJENI</p><h2 id="home-links">Več kot samo igra<span className="accent-dot">.</span></h2></div><p>Odkrij vse, kar potrebuješ na enem mestu.</p></div>
<div className="feature-grid">
<article className="feature-card"><div className="card-number">01 <span aria-hidden="true">↗</span></div><h3>Naš klub</h3><p>ŠD Gorišnica je lokalni nogometni klub, ustanovljen leta 1954, s tradicijo nogometa v domačem okolju.</p><a className="text-link" href="/dejavnost">Spoznaj dejavnosti <span aria-hidden="true">→</span></a></article>
<article className="feature-card"><div className="card-number">02 <span aria-hidden="true">↗</span></div><h3>Za mlade</h3><p>Nogometna šola Gorišnica je namenjena razvoju mladih igralcev in njihovemu vključevanju v nogomet.</p><a className="text-link" href="/dejavnost#sola">Nogometna šola <span aria-hidden="true">→</span></a></article>
<article className="feature-card"><div className="card-number">03 <span aria-hidden="true">↗</span></div><h3>Za navijače</h3><p>Podpri domačo ekipo. Podatke o razporedih tekem preveri na spletni strani MNZ Ptuj.</p><a className="text-link" href="/informacije">Obisk tekem <span aria-hidden="true">→</span></a></article>
</div>
</div>
</section>
<section className="editorial section-pad" aria-labelledby="editorial-title">
<div className="container editorial-layout">
<figure className="editorial-image"><img src="/slike/nogomet-gorisnica.jpg" alt="Pogled na nogometno dogajanje na igrišču v Gorišnici" width="1200" height="675" /><figcaption>Nogomet v Gorišnici</figcaption></figure>
<div className="editorial-copy"><p className="eyebrow">LOKALNA STRAST</p><h2 id="editorial-title">IGRA, KI<br />NAS <em>POVEZUJE.</em></h2><p>Nogomet v Gorišnici je prostor srečevanja igralcev, staršev, podpornikov in drugih ljubiteljev športa.</p><a className="button button-dark" href="/kontakt">Stopi v stik <span aria-hidden="true">↗</span></a></div>
</div>
</section>
<section className="closing-banner"><div className="container closing-layout"><div><p className="eyebrow eyebrow-light">PRIDRUŽI SE</p><h2>POSTANI DEL ZGODBE.</h2></div><a className="button button-white" href="/kontakt">Kontaktiraj nas <span aria-hidden="true">↗</span></a></div></section>
</main>
  );
}
