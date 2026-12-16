const povezave = [
  { pot: "/", naziv: "Domov" },
  { pot: "/dejavnost", naziv: "Dejavnosti" },
  { pot: "/informacije", naziv: "Informacije" },
  { pot: "/kontakt", naziv: "Kontakt" },
];

export default function Noga() {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div><p className="footer-brand">NK GORIŠNICA<span className="footer-dot">.</span></p><p>Lokalni nogomet. Skupna strast.</p></div>
        <nav aria-label="Navigacija v nogi">
          {povezave.map((p) => <a href={p.pot} key={p.pot}>{p.naziv}</a>)}
        </nav>
      </div>
      <div className="container footer-bottom">
        <small>Neuradna predstavitev kluba za šolski projekt. Stran ni uradno spletišče NK Gorišnica.</small>
        <small>Gorišnica, Slovenija</small>
      </div>
    </footer>
  );
}
