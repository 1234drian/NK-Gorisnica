import { useState } from "react";

export default function Kalkulator() {
  const [treningi, setTreningi] = useState("");
  const [minute, setMinute] = useState("");
  const [rezultat, setRezultat] = useState("Rezultat bo prikazan tukaj.");

  function izracunaj(dogodek) {
    dogodek.preventDefault();
    const stevilo = Number(treningi);
    const trajanje = Number(minute);
    if (!Number.isInteger(stevilo) || !Number.isInteger(trajanje) ||
        stevilo < 0 || stevilo > 100 || trajanje < 1 || trajanje > 1440) {
      setRezultat("Vnesi veljavni celi števili.");
      return;
    }
    const skupaj = stevilo * trajanje;
    setRezultat(`Tedenski čas treningov: ${skupaj} min (${Math.floor(skupaj / 60)} h ${skupaj % 60} min).`);
  }

  return (
    <form id="trening-form" onSubmit={izracunaj}>
      <div className="calc-fields">
        <div>
          <label htmlFor="stevilo-treningov">Število treningov na teden</label>
          <input id="stevilo-treningov" name="treningi" type="number" min="0" max="100" step="1" required
            placeholder="npr. 3" value={treningi} onChange={(e) => setTreningi(e.target.value)} />
        </div>
        <div>
          <label htmlFor="trajanje-treninga">Trajanje treninga (minute)</label>
          <input id="trajanje-treninga" name="minute" type="number" min="1" max="1440" step="1" required
            placeholder="npr. 90" value={minute} onChange={(e) => setMinute(e.target.value)} />
        </div>
      </div>
      <button className="button button-dark" type="submit">Izračunaj</button>
      <p className="calc-result" id="rezultat" role="status">{rezultat}</p>
    </form>
  );
}
