import { useEffect } from "react";
import "../css/kontakt.css";

export default function Kontakt() {
  useEffect(() => {
    document.title = "Kontakt | NK Gorišnica";
  }, []);
  return (
    <main id="vsebina">
<section className="page-banner"><div className="container"><p className="eyebrow">OSTANIMO V STIKU</p><h1>KONTAKT<span className="accent-dot">.</span></h1><p className="banner-lead">Vprašanja o klubu, tekmah ali nogometni šoli? Tukaj najdeš kontakt.</p></div></section>
<section className="section-pad"><div className="container contact-grid">
<section className="contact-aside" aria-labelledby="details-title"><p className="eyebrow">KJE NAS NAJDEŠ</p><h2 id="details-title">POVEŽIMO SE<span className="accent-dot">.</span></h2><p>Za dejanski stik uporabi objavljeni e-poštni naslov kluba. Obrazec na tej strani je samo demonstracija in ne pošilja sporočil.</p><div className="contact-method"><span>KLUB</span><strong>ŠD Gorišnica</strong></div><div className="contact-method"><span>NASLOV</span><address>Gorišnica 83A<br />2272 Gorišnica</address></div><div className="contact-method"><span>E-POŠTA</span><a href="mailto:sdgorisnica@gmail.com">sdgorisnica@gmail.com <span aria-hidden="true">↗</span></a></div></section>
<section className="form-panel" aria-labelledby="form-title"><p className="eyebrow">VZORČNI OBRAZEC</p><h2 id="form-title">Napiši sporočilo.</h2><p className="form-notice">Demonstracijski obrazec: podatki se <strong>ne pošiljajo</strong> in ne shranjujejo.</p><form className="contact-form"><fieldset><legend>Podatki obiskovalca</legend><div className="form-row"><div className="field"><label htmlFor="ime">Ime in priimek <span aria-hidden="true">*</span></label><input type="text" id="ime" name="ime" placeholder="Ime in priimek" minLength="2" maxLength="100" autoComplete="name" required={true} /></div><div className="field"><label htmlFor="email">E-poštni naslov <span aria-hidden="true">*</span></label><input type="email" id="email" name="email" placeholder="ime@primer.si" autoComplete="email" required={true} /></div></div></fieldset><fieldset><legend>Sporočilo</legend><div className="field"><label htmlFor="razlog">Razlog za stik <span aria-hidden="true">*</span></label><select id="razlog" name="razlog" required={true}><option value="">Izberi razlog</option><option value="vpis">Vpis v nogometno šolo</option><option value="tekme">Informacije o tekmah</option><option value="drugo">Drugo vprašanje</option></select></div><div className="field"><label htmlFor="sporocilo">Sporočilo <span aria-hidden="true">*</span></label><textarea id="sporocilo" name="sporocilo" rows="6" placeholder="Vpiši svoje vprašanje ..." minLength="10" maxLength="2000" required={true}></textarea></div></fieldset><p className="required-note">* Obvezna polja. Pošiljanje ni omogočeno, ker projekt nima strežnika.</p><button type="submit" disabled={true}>Pošiljanje ni omogočeno</button></form></section>
</div></section>
</main>
  );
}
