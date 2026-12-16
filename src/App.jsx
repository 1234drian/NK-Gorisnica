import Glava from "./components/Glava";
import Noga from "./components/Noga";
import Index from "./pages/Index";
import Dejavnost from "./pages/Dejavnost";
import Informacije from "./pages/Informacije";
import Kontakt from "./pages/Kontakt";
import "./css/style.css";

const strani = {
  "/": Index,
  "/dejavnost": Dejavnost,
  "/informacije": Informacije,
  "/kontakt": Kontakt,
};

export default function App() {
  // Enostavno usmerjanje brez dodatnih paketov.
  const pot = window.location.pathname.replace(/\/$/, "") || "/";
  const Stran = strani[pot] || Index;
  return (
    <>
      <Glava pot={pot} />
      <Stran />
      <Noga />
    </>
  );
}
