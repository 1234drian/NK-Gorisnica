// Pozdrav in ura uporabljata lokalni čas obiskovalca.
function posodobiPozdrav() {
    const zdaj = new Date();
    const ura = zdaj.getHours();
    let pozdrav;

    if (ura < 12) {
        pozdrav = "Dobro jutro";
    } else if (ura < 18) {
        pozdrav = "Dober dan";
    } else {
        pozdrav = "Dober večer";
    }

    document.getElementById("pozdrav").textContent = pozdrav;
    const cas = zdaj.toLocaleTimeString("sl-SI", {
        hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
    });
    document.getElementById("ura").textContent = cas;
    document.getElementById("ura").dateTime = cas;
}

posodobiPozdrav();
setInterval(posodobiPozdrav, 1000);
