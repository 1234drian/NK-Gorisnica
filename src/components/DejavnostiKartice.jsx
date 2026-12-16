import { dejavnosti } from "../data/dejavnosti";

export default function DejavnostiKartice() {
  return (
    <div className="activity-grid" id="dejavnosti-kartice">
      {dejavnosti.map((dejavnost, indeks) => (
        <article className="activity-tile" key={dejavnost.id}>
          <span className="tile-index">PROGRAM {indeks + 1}</span>
          <h3>{dejavnost.naziv}</h3>
          <p>{dejavnost.opis}</p>
          <p className={`availability ${dejavnost.prostaMesta === 0 ? "zasedeno" : ""}`}>
            {dejavnost.prostaMesta === 0 ? "Zasedeno" : `Prosta mesta: ${dejavnost.prostaMesta}`}
          </p>
        </article>
      ))}
    </div>
  );
}
