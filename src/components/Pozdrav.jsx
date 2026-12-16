import { useEffect, useState } from "react";

function trenutnoSporocilo() {
  const zdaj = new Date();
  const ura = zdaj.getHours();
  const pozdrav = ura < 12 ? "Dobro jutro" : ura < 18 ? "Dober dan" : "Dober večer";
  const cas = zdaj.toLocaleTimeString("sl-SI", {
    hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
  });
  return { pozdrav, cas };
}

export default function Pozdrav() {
  const [prikaz, setPrikaz] = useState(trenutnoSporocilo);
  useEffect(() => {
    const interval = window.setInterval(() => setPrikaz(trenutnoSporocilo()), 1000);
    return () => window.clearInterval(interval);
  }, []);
  return (
    <section className="greeting-strip" aria-label="Pozdrav in trenutni čas">
      <div className="container greeting-inner">
        <strong>{prikaz.pozdrav}</strong> <span aria-hidden="true">–</span>
        <time dateTime={prikaz.cas}>{prikaz.cas}</time>
      </div>
    </section>
  );
}
