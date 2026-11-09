// GrAL autoebaluazio galdetegia
// Galderak Araudia atalean (araudia.html) jasotako informazioan oinarritzen dira.

const galderak = [
    {
        galdera: "GrALa nola egin behar da?",
        aukerak: ["Banaka", "Bikoteka", "Gehienez lau lagunen taldean"],
        zuzena: 0,
        azalpena: "GrALa banaka egin behar da."
    },
    {
        galdera: "Zein da hausnarketaren gutxieneko luzera (printzipio eta balio demokratikoei eta GJHei buruzkoa)?",
        aukerak: ["100 hitz", "220 hitz", "500 hitz"],
        zuzena: 1,
        azalpena: "Gutxienez 220 hitzeko hausnarketa egin behar da, printzipio eta balio demokratikoak eta GJHak kontuan hartuta."
    },
    {
        galdera: "Besteren baten datuak erabiltzen badira, zer egin behar da?",
        aukerak: ["Ezer ez, publikoak badira", "Anonimizatu egin behar dira", "Zuzendariari bakarrik jakinarazi"],
        zuzena: 1,
        azalpena: "Besteren baten datuak erabiliz gero, anonimizatu egin behar dira."
    },
    {
        galdera: "Zer erabili behar da lanaren garapenean?",
        aukerak: [
            "Edozein tipografia eta irudi",
            "EHUren irudi korporatiboa eta tipografia ofiziala",
            "Zuzendariak aukeratutako irudia bakarrik"
        ],
        zuzena: 1,
        azalpena: "Garapenean EHUren irudi korporatiboa eta tipografia ofiziala erabili behar dira."
    },
    {
        galdera: "Nork zehazten ditu aurkezpenaren formatua, epeak eta prozedura?",
        aukerak: ["Ikasleak", "Dagokion zentroak", "Zuzendariak"],
        zuzena: 1,
        azalpena: "Dagokion zentroak ezarritako formatu, epe eta prozeduraren arabera aurkeztu behar da."
    },
    {
        galdera: "Nolakoa da GrALaren defentsa?",
        aukerak: ["Pribatua eta online soilik", "Publikoa eta aurrez aurrekoa", "Idatzizkoa soilik"],
        zuzena: 1,
        azalpena: "Defentsa publikoa eta aurrez aurrekoa da."
    },
    {
        galdera: "Zein da zuzendariaren eginkizuna?",
        aukerak: [
            "Lana ikaslearen ordez garatzea",
            "Ikaslea orientatu eta laguntzea, eta lanaren alderdi etikoak aztertzea",
            "Lana kalifikatzea"
        ],
        zuzena: 1,
        azalpena: "Zuzendariak ikaslea orientatu eta lagundu behar du, eta lanaren alderdi etikoak aztertu; baina ez du lanaren garapenaren ardura."
    },
    {
        galdera: "Nork ebaluatzen eta kalifikatzen du GrALa?",
        aukerak: ["Zuzendariak bakarrik", "Ebaluazio-epaimahaiak", "Ikasle-taldeak"],
        zuzena: 1,
        azalpena: "GrALa dagokion ebaluazio-epaimahaiaren aurrean defendatzen da, eta epaimahaiak ebaluatu eta kalifikatuko du."
    },
    {
        galdera: "Zein hizkuntzatan egin daiteke GrALaren aurkezpena eta defentsa?",
        aukerak: [
            "Euskaraz soilik",
            "Gaztelaniaz soilik",
            "Graduaren irakaskuntzan erabilitako hizkuntzetan"
        ],
        zuzena: 2,
        azalpena: "Aurkezpena eta defentsa graduaren irakaskuntzan erabilitako hizkuntzetan egin daiteke."
    },
    {
        galdera: "Zer hizkuntza mota erabili behar da GrALean?",
        aukerak: ["Hizkuntza inklusiboa", "Hizkuntza teknikoa soilik", "Hizkuntza informala"],
        zuzena: 0,
        azalpena: "Hizkuntza inklusiboa erabili behar da."
    }
];

const galderakEdukiontzia = document.getElementById("galderak");
const formularioa = document.getElementById("galdetegia");
const erantzunakEl = document.getElementById("erantzunak");
const guztiraEl = document.getElementById("guztira");
const abisua = document.getElementById("abisua");
const emaitza = document.getElementById("emaitza");
const emaitzaPuntuak = document.getElementById("emaitzaPuntuak");
const emaitzaMezua = document.getElementById("emaitzaMezua");
const berrezarriBotoia = document.getElementById("berrezarri");

guztiraEl.textContent = galderak.length;

function sortuGalderak() {
    galderakEdukiontzia.innerHTML = "";

    galderak.forEach((g, i) => {
        const txartela = document.createElement("div");
        txartela.className = "galdera-txartela";
        txartela.id = "galdera-" + i;
        txartela.setAttribute("role", "radiogroup");
        txartela.setAttribute("aria-labelledby", "galdera-izenburua-" + i);

        const legenda = document.createElement("h3");
        legenda.className = "galdera-izenburua";
        legenda.id = "galdera-izenburua-" + i;
        legenda.innerHTML = '<span class="zenbaki-txikia">' +
            String(i + 1).padStart(2, "0") + "</span>";
        const testua = document.createElement("span");
        testua.textContent = g.galdera;
        legenda.appendChild(testua);
        txartela.appendChild(legenda);

        g.aukerak.forEach((aukera, j) => {
            const id = "g" + i + "-a" + j;
            const div = document.createElement("div");
            div.className = "form-check galdera-aukera";

            const input = document.createElement("input");
            input.className = "form-check-input";
            input.type = "radio";
            input.name = "galdera" + i;
            input.id = id;
            input.value = j;

            const label = document.createElement("label");
            label.className = "form-check-label";
            label.htmlFor = id;
            label.textContent = aukera;

            div.appendChild(input);
            div.appendChild(label);
            txartela.appendChild(div);
        });

        const azalpena = document.createElement("p");
        azalpena.className = "galdera-azalpena";
        azalpena.hidden = true;
        txartela.appendChild(azalpena);

        galderakEdukiontzia.appendChild(txartela);
    });
}

function erantzundakoak() {
    return galderak.filter((g, i) =>
        formularioa.querySelector('input[name="galdera' + i + '"]:checked')
    ).length;
}

function eguneratuAurrerapena() {
    erantzunakEl.textContent = erantzundakoak();
}

function zuzendu(event) {
    event.preventDefault();

    if (erantzundakoak() < galderak.length) {
        abisua.hidden = false;
        return;
    }
    abisua.hidden = true;

    let zuzenak = 0;

    galderak.forEach((g, i) => {
        const txartela = document.getElementById("galdera-" + i);
        const aukeratua = Number(
            formularioa.querySelector('input[name="galdera' + i + '"]:checked').value
        );
        const bidezkoa = aukeratua === g.zuzena;
        if (bidezkoa) zuzenak++;

        txartela.classList.remove("zuzena", "okerra");
        txartela.classList.add(bidezkoa ? "zuzena" : "okerra");

        txartela.querySelectorAll(".galdera-aukera").forEach((div, j) => {
            div.classList.toggle("aukera-zuzena", j === g.zuzena);
            div.classList.toggle("aukera-okerra", j === aukeratua && !bidezkoa);
        });

        const azalpena = txartela.querySelector(".galdera-azalpena");
        azalpena.textContent = (bidezkoa ? "Zuzena! " : "Okerra. ") + g.azalpena;
        azalpena.hidden = false;

        txartela.querySelectorAll("input").forEach(inp => inp.disabled = true);
    });

    emaitzaPuntuak.textContent = zuzenak + " / " + galderak.length + " zuzen";

    const ehunekoa = zuzenak / galderak.length;
    if (ehunekoa === 1) {
        emaitzaMezua.textContent = "Bikain! Araudiaren oinarriak oso garbi dauzkazu.";
    } else if (ehunekoa >= 0.7) {
        emaitzaMezua.textContent = "Oso ondo! Errepasatu okerreko galderak eta prest zaude.";
    } else if (ehunekoa >= 0.5) {
        emaitzaMezua.textContent = "Bidean zaude. Irakurri berriro Araudia atala eta saiatu berriro.";
    } else {
        emaitzaMezua.textContent = "Komeni zaizu Araudia atala xehetasunez berrikustea. Animo, saiatu berriro!";
    }

    emaitza.hidden = false;
    emaitza.focus();
    emaitza.scrollIntoView({ behavior: "smooth", block: "center" });
}

function berrezarri() {
    formularioa.reset();
    sortuGalderak();
    eguneratuAurrerapena();
    abisua.hidden = true;
    emaitza.hidden = true;
    window.scrollTo({ top: 0, behavior: "smooth" });
}

formularioa.addEventListener("submit", zuzendu);
formularioa.addEventListener("change", eguneratuAurrerapena);
berrezarriBotoia.addEventListener("click", berrezarri);

sortuGalderak();
eguneratuAurrerapena();