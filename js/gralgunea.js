// GrALgunea: idazkaritzako langile baten (Maite) ikasle baten egoera mugikorretik kontsultatzeko simulazioa.
// Ikasleak eta datuak fiktizioak dira.

const ikasleak = [
    {
        izena: "Ane Etxeberria",
        nan: "12345678A",
        kredituak: 228,
        guztira: 240,
        matrikula: "Automatrikula · GrAL matrikulatuta",
        ezohikoBaimena: true
    },
    {
        izena: "Unai Garmendia",
        nan: "23456789B",
        kredituak: 195,
        guztira: 240,
        matrikula: "Automatrikula · GrAL matrikulatu gabe",
        ezohikoBaimena: false
    },
    {
        izena: "Leire Urrutia",
        nan: "34567890C",
        kredituak: 240,
        guztira: 240,
        matrikula: "Automatrikula · GrAL matrikulatuta",
        ezohikoBaimena: true
    }
];

const pantailak = {
    sarbidea: document.getElementById("pantaila-sarbidea"),
    "2fa": document.getElementById("pantaila-2fa"),
    bilaketa: document.getElementById("pantaila-bilaketa"),
    panela: document.getElementById("pantaila-panela")
};

// Pantaila bakoitza ezkerreko zein pausori dagokion
const pausoZenbakia = { sarbidea: 1, "2fa": 1, bilaketa: 2, panela: 3 };

const pausoElementuak = document.querySelectorAll(".gralgunea-pausoa");
const sartuBotoia = document.getElementById("sartuBotoia");
const berretsiBotoia = document.getElementById("berretsiBotoia");
const berretsiTestua = document.getElementById("berretsiTestua");
const spinner = document.getElementById("spinner");
const bilaketaForma = document.getElementById("bilaketaForma");
const bilaketaInput = document.getElementById("bilaketaInput");
const eskaneatuBotoia = document.getElementById("eskaneatuBotoia");
const eskanerra = document.getElementById("eskanerra");
const ikasleZerrenda = document.getElementById("ikasleZerrenda");
const ikaslerikEz = document.getElementById("ikaslerikEz");
const atzeraBotoia = document.getElementById("atzeraBotoia");
const emaitza = document.getElementById("emaitza");
const emaitzaDenbora = document.getElementById("emaitzaDenbora");
const berrabiaraziBotoia = document.getElementById("berrabiarazi");

let hasieraDenbora = null;

function erakutsiPantaila(izena) {
    Object.keys(pantailak).forEach(k => {
        pantailak[k].hidden = (k !== izena);
    });
    eguneratuPausoak(pausoZenbakia[izena]);
}

function eguneratuPausoak(aktiboa) {
    pausoElementuak.forEach(li => {
        const n = Number(li.dataset.pausoa);
        li.classList.toggle("aktibo", n === aktiboa);
        li.classList.toggle("eginda", n < aktiboa);
    });
}

function normalizatu(testua) {
    return testua
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
}

function bilatu(kontsulta) {
    const q = normalizatu(kontsulta);
    if (!q) return ikasleak;
    return ikasleak.filter(i =>
        normalizatu(i.izena).includes(q) || normalizatu(i.nan).includes(q)
    );
}

function pintatuZerrenda() {
    const kontsulta = bilaketaInput.value;
    const emaitzak = bilatu(kontsulta);

    ikasleZerrenda.innerHTML = "";
    ikaslerikEz.hidden = emaitzak.length > 0;

    emaitzak.forEach(i => {
        const li = document.createElement("li");
        const botoia = document.createElement("button");
        botoia.type = "button";
        botoia.className = "gralgunea-ikaslea";
        botoia.innerHTML = "<strong></strong><small></small>";
        botoia.querySelector("strong").textContent = i.izena;
        botoia.querySelector("small").textContent = i.nan;
        botoia.addEventListener("click", () => irekiPanela(i));
        li.appendChild(botoia);
        ikasleZerrenda.appendChild(li);
    });
}

function irekiPanela(ikaslea) {
    document.getElementById("ikasleIzena").textContent = ikaslea.izena;
    document.getElementById("ikasleNAN").textContent = "NAN: " + ikaslea.nan;
    document.getElementById("ikasleKredituak").textContent =
        ikaslea.kredituak + " / " + ikaslea.guztira + " ECTS";
    document.getElementById("ikasleMatrikula").textContent = ikaslea.matrikula;

    const barra = document.getElementById("kredituBarra");
    barra.style.width = Math.round(ikaslea.kredituak / ikaslea.guztira * 100) + "%";

    const baimena = document.getElementById("ikasleBaimena");
    baimena.textContent = ikaslea.ezohikoBaimena ? "Baimenduta" : "Ez dago baimenduta";
    baimena.className = "gralgunea-etiketa-egoera " +
        (ikaslea.ezohikoBaimena ? "baimenduta" : "ez-baimenduta");

    erakutsiPantaila("panela");

    // Emaitza: arazoa segundotan konpondu da
    const segundoak = Math.max(1, Math.round((performance.now() - hasieraDenbora) / 1000));
    emaitzaDenbora.textContent = "Arazoa " + segundoak + " segundotan konpondu da";
    emaitza.hidden = false;
    eguneratuPausoak(4);
}

// 1. Sarbidea
sartuBotoia.addEventListener("click", () => {
    hasieraDenbora = performance.now();
    erakutsiPantaila("2fa");
});

berretsiBotoia.addEventListener("click", () => {
    berretsiBotoia.disabled = true;
    spinner.hidden = false;
    berretsiTestua.textContent = "Egiaztatzen...";

    setTimeout(() => {
        spinner.hidden = true;
        berretsiTestua.textContent = "Berretsi";
        berretsiBotoia.disabled = false;
        pintatuZerrenda();
        erakutsiPantaila("bilaketa");
        bilaketaInput.focus();
    }, 900);
});

// 2. Bilaketa
bilaketaInput.addEventListener("input", pintatuZerrenda);

bilaketaForma.addEventListener("submit", event => {
    event.preventDefault();
    const emaitzak = bilatu(bilaketaInput.value);
    if (emaitzak.length === 1) {
        irekiPanela(emaitzak[0]);
    } else {
        pintatuZerrenda();
    }
});

eskaneatuBotoia.addEventListener("click", () => {
    eskanerra.hidden = false;
    setTimeout(() => {
        eskanerra.hidden = true;
        const ausazkoa = ikasleak[Math.floor(Math.random() * ikasleak.length)];
        irekiPanela(ausazkoa);
    }, 1200);
});

// 3. Panela
atzeraBotoia.addEventListener("click", () => {
    bilaketaInput.value = "";
    pintatuZerrenda();
    erakutsiPantaila("bilaketa");
});

// Berrabiarazi
berrabiaraziBotoia.addEventListener("click", () => {
    bilaketaInput.value = "";
    emaitza.hidden = true;
    hasieraDenbora = null;
    erakutsiPantaila("sarbidea");
    window.scrollTo({ top: 0, behavior: "smooth" });
});

erakutsiPantaila("sarbidea");