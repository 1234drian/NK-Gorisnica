// Vzorčne kapacitete za šolski projekt, ne dejanski podatki kluba.
const dejavnosti = [
    { naziv: "Članska ekipa", opis: "Treningi in tekmovanja članske ekipe.", prostaMesta: 3 },
    { naziv: "Nogometna šola", opis: "Učenje osnov nogometa za otroke.", prostaMesta: 8 },
    { naziv: "Selekcija U15", opis: "Nogometni treningi mlajše selekcije.", prostaMesta: 5 },
    { naziv: "Kadeti (U17)", opis: "Razvoj igre in tekmovalne izkušnje kadetov.", prostaMesta: 0 },
    { naziv: "Mladinci (U19)", opis: "Treningi in priprava na članski nogomet.", prostaMesta: 2 }
];

const vsebnik = document.getElementById("dejavnosti-kartice");

// Za vsak objekt ustvarimo eno kartico, brez ročnega pisanja HTML-ja.
dejavnosti.forEach(function (dejavnost, indeks) {
    const kartica = document.createElement("article");
    kartica.className = "activity-tile";

    const oznaka = document.createElement("span");
    oznaka.className = "tile-index";
    oznaka.textContent = "PROGRAM " + (indeks + 1);

    const naslov = document.createElement("h3");
    naslov.textContent = dejavnost.naziv;

    const opis = document.createElement("p");
    opis.textContent = dejavnost.opis;

    const mesta = document.createElement("p");
    mesta.className = "availability";
    if (dejavnost.prostaMesta === 0) {
        mesta.textContent = "Zasedeno";
        mesta.classList.add("zasedeno");
    } else {
        mesta.textContent = "Prosta mesta: " + dejavnost.prostaMesta;
    }

    kartica.append(oznaka, naslov, opis, mesta);
    vsebnik.appendChild(kartica);
});
