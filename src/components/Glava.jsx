const povezave = [
  { pot: "/", naziv: "Domov" },
  { pot: "/dejavnost", naziv: "Dejavnosti" },
  { pot: "/informacije", naziv: "Informacije" },
  { pot: "/kontakt", naziv: "Kontakt" },
];

export default function Glava({ pot }) {
  return (
    <>
      <a className="skip-link" href="#vsebina">Preskoči na vsebino</a>
      <header className="site-header">
        <div className="header-shell container">
          <a href="/" className="navbar-logo">
            <img src="/slike/logo.jpg" alt="Logotip NK Gorišnica" />
            <span>NK Gorišnica</span>
          </a>
          <nav className="site-nav" aria-label="Glavna navigacija">
            {povezave.map((p) => (
              <a key={p.pot} href={p.pot} aria-current={pot === p.pot ? "page" : undefined}>{p.naziv}</a>
            ))}
          </nav>
          <a className="header-cta" href="/kontakt">Poveži se <span aria-hidden="true">↗</span></a>
        </div>
      </header>
    </>
  );
}
