const obrazec = document.getElementById("trening-form");
const rezultat = document.getElementById("rezultat");

obrazec.addEventListener("submit", function (dogodek) {
    // Preprečimo ponovno nalaganje strani.
    dogodek.preventDefault();

    const treningi = document.getElementById("stevilo-treningov").valueAsNumber;
    const minute = document.getElementById("trajanje-treninga").valueAsNumber;

    if (!Number.isInteger(treningi) || !Number.isInteger(minute) ||
        treningi < 0 || treningi > 100 || minute < 1 || minute > 1440) {
        rezultat.textContent = "Vnesi veljavni celi števili.";
        return;
    }

    const skupaj = treningi * minute;
    const ure = Math.floor(skupaj / 60);
    const ostanek = skupaj % 60;
    rezultat.textContent = "Tedenski čas treningov: " + skupaj +
        " min (" + ure + " h " + ostanek + " min).";
});
