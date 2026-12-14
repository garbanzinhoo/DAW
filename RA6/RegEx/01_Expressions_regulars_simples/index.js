"use strict";

/*
1 - Expressions regulars simples

Posa exemples de textos que compleixin les següents expressions regulars:

* .
* .?
* .+
* .*
* \.
* .{3,5}
* [A-Za-z]{3}
* \(\)
* \d{4}
* \d\d?\\\d{4}
*/

/*
SOLUCIONS (el text ha de complir l'expressió SENCERA, de principi a final)

Expressió          Què vol dir                                      Exemples
-----------------  -----------------------------------------------  ---------------------------
.                  1 caràcter qualsevol                             a   7   #   (un espai)
.?                 0 o 1 caràcter qualsevol                         (text buit)   a   9
.+                 1 o més caràcters qualsevol                      a   Hola   DAW 2026
.*                 0 o més caràcters qualsevol                      (text buit)   x   qualsevol cosa
\.                 un punt de veritat (\ treu el significat al .)   .
.{3,5}             entre 3 i 5 caràcters qualsevol                  abc   1234   Hola!
[A-Za-z]{3}        exactament 3 lletres (majúscula o minúscula)     abc   DAW   Pep
\(\)               els parèntesis ( i ) de veritat                  ()
\d{4}              exactament 4 dígits                              2026   0000   1234
\d\d?\\\d{4}       1 o 2 dígits, una barra \ i 4 dígits             1\2026   25\1999

Textos que NO compleixen (per comparar):
.             → "ab" (són 2 caràcters)
\.            → "a"  (ha de ser un punt)
.{3,5}        → "ab", "abcdef"
[A-Za-z]{3}   → "ab1", "àbc" (la à no és entre A-Z ni a-z)
\d{4}         → "123", "12a4"
\d\d?\\\d{4}  → "123\2026" (3 dígits al principi), "1/2026" (barra equivocada)
*/

// ===== Comprovació =====
// Provem cada exemple amb la seva expressió i ho mostrem en una taula.
// ^ i $ obliguen a que el text compleixi l'expressió SENCERA (no només un tros).
// A les cadenes de JavaScript, la barra \ s'escriu "\\".

const PROVES = [
    { expressio: ".",               exemples: ["a", "7", "#", " "] },
    { expressio: ".?",              exemples: ["", "a", "9"] },
    { expressio: ".+",              exemples: ["a", "Hola", "DAW 2026"] },
    { expressio: ".*",              exemples: ["", "x", "qualsevol cosa"] },
    { expressio: "\\.",             exemples: ["."] },
    { expressio: ".{3,5}",          exemples: ["abc", "1234", "Hola!"] },
    { expressio: "[A-Za-z]{3}",     exemples: ["abc", "DAW", "Pep"] },
    { expressio: "\\(\\)",          exemples: ["()"] },
    { expressio: "\\d{4}",          exemples: ["2026", "0000", "1234"] },
    { expressio: "\\d\\d?\\\\\\d{4}", exemples: ["1\\2026", "25\\1999"] }
];

const dResultat = document.getElementById("resultat");

let taula = "<table border='1' cellpadding='4'>";
taula += "<tr><th>Expressió</th><th>Exemple</th><th>Compleix?</th></tr>";

for (let i = 0; i < PROVES.length; i++) {
    let regex = new RegExp("^" + PROVES[i].expressio + "$");
    for (let j = 0; j < PROVES[i].exemples.length; j++) {
        let exemple = PROVES[i].exemples[j];
        let compleix = "NO";
        if (regex.test(exemple)) {
            compleix = "SÍ";
        }
        taula += "<tr><td>" + PROVES[i].expressio + "</td><td>\"" + exemple + "\"</td><td>" + compleix + "</td></tr>";
    }
}

taula += "</table>";
dResultat.innerHTML = taula;
