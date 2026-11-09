// GrAL autoebaluazio galdetegia: "Ulermena autoebaluatzeko galdetegia" (Google Forms) originaleko galderak.

const galderak = [
    {
        galdera: "Gure web guneko informazioa guztiz fidagarria da?",
        aukerak: [
            "Fidagarria da, baina EHUko web ofizialean informazioa egiaztatu behar da.",
            "Bai, guztiz fidagarria da, webgune honetan begiratzearekin nahikoa da."
        ],
        zuzena: 0,
        azalpena: "Webgune honek EHUko iturrietatik jasotako informazioa eskaintzen du, baina ez ditu iturri ofizialak ordezkatzen: beti egiaztatu EHUko web ofizialean."
    },
    {
        galdera: "Zure saileko aurreko urteko GrALen memoriak non daude?",
        aukerak: [
            "Sail guztietako memoriak batera daude",
            "Sail bakoitzeko memoriak gure webguneko botoien bidez atzitu daitezke",
            "Ez daude aurreko urteko"
        ],
        zuzena: 1,
        azalpena: "Memoriak atalean, sail bakoitzeko memoriak dagozkion botoien bidez atzitu daitezke."
    },
    {
        galdera: "Noiz matrikulatu behar zara GAURen lehenengo deialdirako?",
        aukerak: ["Urriaren 16a arte", "Otsailaren 5 arte", "Ekainaren 15 arte"],
        zuzena: 0,
        azalpena: "Egiaztatu data Egutegia atalean eta EHUko web ofizialean."
    },
    {
        galdera: "Zein dago gaizki?",
        aukerak: [
            "GrALa banaka egin behar da.",
            "Hizkuntza inklusiboa erabili behar da.",
            "Gutxienez 500 hitzeko hausnarketa egin behar da printzipio eta balio demokratikoak eta GJHak kontuan hartuta"
        ],
        zuzena: 2,
        azalpena: "Hausnarketak gutxienez 220 hitzekoa izan behar du, ez 500ekoa."
    },
    {
        galdera: "Zuzendariak ez du lanaren garapenaren ardura",
        aukerak: ["Egia", "Gezurra"],
        zuzena: 0,
        azalpena: "Zuzendariak ikaslea orientatu eta lagundu behar du, baina ez du lanaren garapenaren ardura."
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