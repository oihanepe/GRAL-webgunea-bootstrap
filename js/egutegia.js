/* EGUTEGIAREN ORRIA
   Mugikorrean (< 768px): Google Sheets-eko datuak CSV bidez irakurri eta
   txartel gisa erakusten dira (ardatz bakarra, scroll bertikala).
   Kargak huts egiten badu, iframe-a erabiltzen da, pantailara egokituta
   (zoom-out) eta "handitu" botoiarekin.

   Baldintza: kalkulu-orria "esteka duen edonork ikusi dezake" moduan
   partekatuta egon behar da (edo web-en argitaratuta). */

(function () {
    var kutxa = document.querySelector('.egutegia-kutxa');
    var txartelak = document.getElementById('egutegiaTxartelak');
    var markoa = document.getElementById('egutegiaMarkoa');
    var iframe = document.getElementById('egutegiaIframe');
    var botoia = document.getElementById('egutegiaZoomBtn');
    if (!kutxa || !markoa || !iframe) return;

    var MOBILE_MAX = 767;
    var BASE_WIDTH = 1100;   // iframe-aren zabalera birtuala (px)
    var BASE_HEIGHT = 1300;  // iframe-aren altuera birtuala (px)
    var handituta = false;

    /* ---------- Iframe-a pantailara egokitu (ordezko ikuspegia) ---------- */

    function berrezarri() {
        iframe.style.width = '';
        iframe.style.height = '';
        iframe.style.transform = '';
        iframe.style.transformOrigin = '';
        markoa.style.height = '';
    }

    function egokitu() {
        var mugikorra = window.innerWidth <= MOBILE_MAX;
        var iframeErakusten = kutxa.classList.contains('egutegia-fallback');

        if (!mugikorra || handituta || !iframeErakusten) {
            berrezarri();
            return;
        }

        var eskala = markoa.clientWidth / BASE_WIDTH;
        iframe.style.width = BASE_WIDTH + 'px';
        iframe.style.height = BASE_HEIGHT + 'px';
        iframe.style.transformOrigin = '0 0';
        iframe.style.transform = 'scale(' + eskala + ')';
        markoa.style.height = Math.round(BASE_HEIGHT * eskala) + 'px';
    }

    function erabiliIframea() {
        kutxa.classList.add('egutegia-fallback');
        if (txartelak) txartelak.style.display = 'none';
        egokitu();
    }

    if (botoia) {
        botoia.addEventListener('click', function () {
            handituta = !handituta;
            botoia.setAttribute('aria-pressed', String(handituta));
            botoia.textContent = handituta ? 'ORRI OSOA IKUSI' : 'HANDITU IRAKURTZEKO';
            egokitu();
        });
    }

    window.addEventListener('resize', egokitu);
    window.addEventListener('orientationchange', egokitu);

    /* ---------- CSV -> txartelak ---------- */

    // CSV parser txikia (komatxoak, komak eta lerro-jauziak onartzen ditu)
    function parseCSV(testua) {
        var errenkadak = [], errenkada = [], balioa = '', komatxoetan = false;
        for (var i = 0; i < testua.length; i++) {
            var k = testua[i];
            if (komatxoetan) {
                if (k === '"' && testua[i + 1] === '"') { balioa += '"'; i++; }
                else if (k === '"') { komatxoetan = false; }
                else { balioa += k; }
            } else if (k === '"') {
                komatxoetan = true;
            } else if (k === ',') {
                errenkada.push(balioa); balioa = '';
            } else if (k === '\n' || k === '\r') {
                if (k === '\r' && testua[i + 1] === '\n') i++;
                errenkada.push(balioa); balioa = '';
                errenkadak.push(errenkada); errenkada = [];
            } else {
                balioa += k;
            }
        }
        if (balioa !== '' || errenkada.length) {
            errenkada.push(balioa);
            errenkadak.push(errenkada);
        }
        return errenkadak;
    }

    function elementua(etiketa, klasea, testua) {
        var e = document.createElement(etiketa);
        if (klasea) e.className = klasea;
        if (testua !== undefined) e.textContent = testua;
        return e;
    }

    function erakutsi(errenkadak) {
        // Errenkada hutsak kendu
        errenkadak = errenkadak.filter(function (r) {
            return r.some(function (z) { return z.trim() !== ''; });
        });
        if (errenkadak.length < 2) throw new Error('Datu gutxiegi');

        var goiburuak = errenkadak[0].map(function (g) { return g.trim(); });
        var gorputza = errenkadak.slice(1);
        var hutsik = elementua('div');

        gorputza.forEach(function (r) {
            var beteak = r.filter(function (z) { return z.trim() !== ''; });

            // Lehen zutabea bakarrik beteta badago: sail-izenburua (hilabetea, fasea...)
            if (beteak.length === 1 && r[0].trim() !== '') {
                hutsik.appendChild(elementua('h3', 'egutegia-saila', r[0].trim()));
                return;
            }

            var txartela = elementua('article', 'egutegia-txartela');
            var titulua = r[0].trim() || beteak[0].trim();
            txartela.appendChild(elementua('h4', 'egutegia-txartela-titulua', titulua));

            var dl = elementua('dl');
            r.forEach(function (z, i) {
                if (i === 0 || z.trim() === '') return;
                var etiketa = goiburuak[i] || ('Datua ' + (i + 1));
                dl.appendChild(elementua('dt', '', etiketa));
                dl.appendChild(elementua('dd', '', z.trim()));
            });
            if (dl.children.length) txartela.appendChild(dl);
            hutsik.appendChild(txartela);
        });

        txartelak.replaceChildren.apply(txartelak, Array.prototype.slice.call(hutsik.childNodes));
    }

    function csvUrla() {
        if (txartelak.dataset.csvUrl) return txartelak.dataset.csvUrl;
        var url = 'https://docs.google.com/spreadsheets/d/' + txartelak.dataset.sheetId +
                  '/gviz/tq?tqx=out:csv';
        if (txartelak.dataset.gid) url += '&gid=' + encodeURIComponent(txartelak.dataset.gid);
        return url;
    }

    function kargatu() {
        if (!txartelak) return;
        fetch(csvUrla())
            .then(function (r) {
                if (!r.ok) throw new Error('HTTP ' + r.status);
                return r.text();
            })
            .then(function (testua) {
                if (/^\s*<(!doctype|html)/i.test(testua)) throw new Error('Ez da CSV');
                erakutsi(parseCSV(testua));
            })
            .catch(function () { erabiliIframea(); });
    }

    // Mugikorrean bakarrik kargatu; mahaigainean iframe-a erabiltzen da
    if (window.innerWidth <= MOBILE_MAX) {
        kargatu();
    }
    window.addEventListener('resize', function () {
        if (window.innerWidth <= MOBILE_MAX && txartelak &&
            txartelak.querySelector('.egutegia-kargatzen')) {
            kargatu();
        }
    });
})();
