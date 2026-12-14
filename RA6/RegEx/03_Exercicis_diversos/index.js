"use strict";

/*
3 - Exercicis diversos

* NIF de persones:
   * Senzill: 8 dígits i una lletra majúscula
   * K, L, M, X, Y o Z, 7 dígits i una lletra majúscula que no sigui I, O o U
* Matrícula d'un cotxe:
   * Senzill: 4 dígits, un guió i 3 lletres majúscules
   * (1 o 2 lletres majúscules, un guió, 4 dígits, un guió i 1 o 2 lletres
     majúscules) o (el format actual)
* Adreça de correu electrònic:
   * Del SaPa: els dels profes consten d'una paraula amb lletres minúscules i
     poden incloure números al final; els dels alumnes, a més, porten una lletra
     minúscula i un punt al principi
   * Un qualsevol
* Número:
   * Senzill: enter positiu o negatiu
   * Positiu o negatiu, amb o sense decimals
* Data:
   * Senzill: un o dos dígits pel dia (el primer ha de ser 0, 1, 2 o 3), guió,
     un o dos pel mes (el primer ha de ser 0 o 1), guió i dos o quatre dígits
     per l'any
   * Igual que l'anterior però separant dia, mes i any amb \
   * Paraula pel dia de la setmana, una coma i un espai, un o dos dígits pel dia,
     la paraula " de ", una paraula pel mes, la paraula " de " i 4 dígits per
     l'any. Pots provar a fer que comprovi que el nom del dia de la setmana i
     el nom del mes siguin correctes
* Expressió d'un bucle (els punts suspensius indiquen qualsevol text; pot
  haver-hi espais o no):
   * for ( ... ; ... ; ... ) { ... }
* Definició d'un array de números enters, reals o text (el nom de la variable
  ha de començar amb una lletra o _, i pot contenir lletres, dígits i/o _):
   * Exemple: int[] nom_variable = new int[10];
* Text:
   * que comenci amb ABC i acabi amb 789
   * que comenci amb A, B o C i acabi amb 7, 8 o 9
* Graduació escalada: en el món de l'escalada es fa servir dos tipus de
  graduació diferent, la francesa i la estatunidenca. A casa nostra es fa servir
  la francesa, però ens demanen un programa que validi si la graduació entrada
  per pantalla és correcta o no, sigui quina sigui
*/

// ===== Expressions regulars =====
// Cada objecte té: el nom, l'expressió regular i exemples que SÍ i que NO la compleixen.
// Totes porten ^ al principi i $ al final perquè el text sencer compleixi el patró.

const VALIDACIONS = [
    {
        nom: "NIF senzill",
        // 8 dígits + 1 lletra majúscula
        regex: /^\d{8}[A-Z]$/,
        si: ["12345678Z", "00000000T"],
        no: ["1234567Z", "12345678z", "X1234567L"]
    },
    {
        nom: "NIF estranger (K, L, M, X, Y, Z)",
        // K/L/M/X/Y/Z + 7 dígits + 1 majúscula que no sigui I, O ni U
        // [A-HJ-NP-TV-Z] = de la A a la H, de la J a la N, de la P a la T i de la V a la Z
        regex: /^[KLMXYZ]\d{7}[A-HJ-NP-TV-Z]$/,
        si: ["X1234567L", "Y7654321A"],
        no: ["A1234567L", "X1234567I", "X123456L"]
    },
    {
        nom: "Matrícula senzilla",
        // 4 dígits + guió + 3 majúscules
        regex: /^\d{4}-[A-Z]{3}$/,
        si: ["1234-BCD", "0001-XYZ"],
        no: ["1234BCD", "123-ABC", "1234-abc"]
    },
    {
        nom: "Matrícula antiga o actual",
        // (1-2 lletres - 4 dígits - 1-2 lletres) o (format actual)
        regex: /^([A-Z]{1,2}-\d{4}-[A-Z]{1,2}|\d{4}-[A-Z]{3})$/,
        si: ["GI-1234-AB", "B-5678-Z", "1234-BCD"],
        no: ["GIR-1234-AB", "GI-123-AB", "1234-BC"]
    },
    {
        nom: "Correu del SaPa (profes i alumnes)",
        // alumnes: lletra + punt al principi (opcional, per això el ?)
        // després: lletres minúscules + números opcionals al final
        regex: /^([a-z]\.)?[a-z]+\d*@sapalomera\.cat$/,
        si: ["psanchez@sapalomera.cat", "jgarcia2@sapalomera.cat", "a.zoilo@sapalomera.cat"],
        no: ["a.zoilo@gmail.com", "Zoilo@sapalomera.cat", "ab.zoilo@sapalomera.cat", "2pep@sapalomera.cat"]
    },
    {
        nom: "Correu qualsevol",
        // usuari (lletres, dígits, . _ + -) @ domini . extensió de 2 o més lletres
        regex: /^[\w.+-]+@[\w-]+(\.[\w-]+)*\.[A-Za-z]{2,}$/,
        si: ["aitor@gmail.com", "pep.garcia+daw@correu.edu.cat"],
        no: ["aitor@gmail", "@gmail.com", "aitor gmail.com", "aitor@@gmail.com"]
    },
    {
        nom: "Número enter",
        // signe opcional + 1 o més dígits
        regex: /^[+-]?\d+$/,
        si: ["42", "-7", "+100"],
        no: ["4.5", "--3", "abc", ""]
    },
    {
        nom: "Número amb o sense decimals",
        // signe opcional + dígits + (punt o coma + dígits) opcional
        regex: /^[+-]?\d+([.,]\d+)?$/,
        si: ["42", "-3.14", "+0,5"],
        no: ["3.", ".5", "1.2.3"]
    },
    {
        nom: "Data amb guions",
        // dia: [0-3] + dígit opcional · mes: [01] + dígit opcional · any: 2 o 4 dígits
        regex: /^[0-3]\d?-[01]\d?-(\d{2}|\d{4})$/,
        si: ["14-12-2026", "1-1-26", "31-01-1999"],
        no: ["14/12/2026", "14-12-202", "4-22-2026", "42-1-2026"]
    },
    {
        nom: "Data amb \\",
        // igual que l'anterior, però amb \ (a la regex s'escriu \\)
        regex: /^[0-3]\d?\\[01]\d?\\(\d{2}|\d{4})$/,
        si: ["14\\12\\2026", "1\\1\\26"],
        no: ["14-12-2026", "14/12/2026"]
    },
    {
        nom: "Data amb paraules",
        // paraula, coma i espai, 1-2 dígits, " de ", paraula, " de ", 4 dígits
        // [A-Za-zÀ-ÿ·] = lletres, també amb accent, i la ela geminada
        regex: /^[A-Za-zÀ-ÿ]+, \d{1,2} de [A-Za-zÀ-ÿ·]+ de \d{4}$/,
        si: ["dilluns, 14 de desembre de 2026", "Divendres, 3 de març de 2025"],
        no: ["dilluns 14 de desembre de 2026", "dilluns, 14 desembre 2026"]
    },
    {
        nom: "Data amb paraules (dies i mesos correctes)",
        // en lloc de "qualsevol paraula", només els noms vàlids separats per |
        regex: /^(dilluns|dimarts|dimecres|dijous|divendres|dissabte|diumenge), \d{1,2} de (gener|febrer|març|abril|maig|juny|juliol|agost|setembre|octubre|novembre|desembre) de \d{4}$/,
        si: ["dilluns, 14 de desembre de 2026", "diumenge, 1 de gener de 2027"],
        no: ["dillums, 14 de desembre de 2026", "dilluns, 14 de decembre de 2026"]
    },
    {
        nom: "Bucle for",
        // for ( ... ; ... ; ... ) { ... }  ·  \s* = espais opcionals  ·  .* = qualsevol text
        regex: /^for\s*\(.*;.*;.*\)\s*\{.*\}$/,
        si: ["for (let i = 0; i < 10; i++) { suma += i; }", "for(;;){}"],
        no: ["for (let i = 0, i < 10, i++) { }", "while (i < 10) { }", "for (let i = 0; i < 10; i++)"]
    },
    {
        nom: "Definició d'array",
        // tipus[] nom = new tipus[número];  ·  el nom comença per lletra o _ i després lletres, dígits o _
        regex: /^(int|float|double|String)\[\]\s+[A-Za-z_]\w*\s*=\s*new\s+(int|float|double|String)\[\d+\];$/,
        si: ["int[] nom_variable = new int[10];", "String[] _noms = new String[5];", "double[] notes2=new double[30];"],
        no: ["int[] 2noms = new int[10];", "int nom = new int[10];", "int[] nom = new int[];"]
    },
    {
        nom: "Text: comença per ABC i acaba en 789",
        regex: /^ABC.*789$/,
        si: ["ABC789", "ABC hola 789"],
        no: ["AB789", "ABC78", "xABC789"]
    },
    {
        nom: "Text: comença per A, B o C i acaba en 7, 8 o 9",
        regex: /^[ABC].*[789]$/,
        si: ["A7", "Bhola9", "C 123 8"],
        no: ["D7", "A6", "a7"]
    },
    {
        nom: "Graduació d'escalada",
        // francesa: 1 a 5 (lletra i + opcionals) o 6 a 9 + a/b/c + opcional
        // estatunidenca: 5. + (0 a 9) o 5. + (10 a 15) + lletra a-d opcional
        regex: /^([1-5][abc]?\+?|[6-9][abc]\+?|5\.([0-9]|1[0-5][a-d]?))$/,
        si: ["4", "5+", "6a", "7c+", "9a", "5.9", "5.10a", "5.15d"],
        no: ["6", "6d", "10a", "5.16a", "5.10e", "5.", "7a++"]
    }
];

// ===== Elements de la pàgina =====

const sExpressio = document.getElementById("expressio");
const iText = document.getElementById("text");
const bValidar = document.getElementById("validar");
const bExemples = document.getElementById("exemples");
const dResultat = document.getElementById("resultat");

bValidar.addEventListener("click", validarText);
bExemples.addEventListener("click", provarExemples);

// ===== Funcions =====

// Omple el desplegable amb el nom de cada validació (el value és la posició a l'array)
function omplirDesplegable() {
    let opcions = "";
    for (let i = 0; i < VALIDACIONS.length; i++) {
        opcions += "<option value='" + i + "'>" + VALIDACIONS[i].nom + "</option>";
    }
    sExpressio.innerHTML = opcions;
}

// Valida el text escrit amb l'expressió triada al desplegable
function validarText() {
    let validacio = VALIDACIONS[Number(sExpressio.value)];
    let text = iText.value.trim();

    if (validacio.regex.test(text)) {
        dResultat.innerHTML = "✅ \"" + text + "\" és vàlid per: " + validacio.nom;
    } else {
        dResultat.innerHTML = "❌ \"" + text + "\" NO és vàlid per: " + validacio.nom;
    }
}

// Prova tots els exemples de totes les expressions i ho mostra en una taula
function provarExemples() {
    let taula = "<table border='1' cellpadding='4'>";
    taula += "<tr><th>Validació</th><th>Text</th><th>Esperat</th><th>Resultat</th></tr>";
    let errors = 0;

    for (let i = 0; i < VALIDACIONS.length; i++) {
        // Exemples que SÍ l'han de complir
        for (let j = 0; j < VALIDACIONS[i].si.length; j++) {
            let compleix = VALIDACIONS[i].regex.test(VALIDACIONS[i].si[j]);
            if (!compleix) {
                errors++;
            }
            taula += fila(VALIDACIONS[i].nom, VALIDACIONS[i].si[j], "SÍ", compleix);
        }
        // Exemples que NO l'han de complir
        for (let j = 0; j < VALIDACIONS[i].no.length; j++) {
            let compleix = VALIDACIONS[i].regex.test(VALIDACIONS[i].no[j]);
            if (compleix) {
                errors++;
            }
            taula += fila(VALIDACIONS[i].nom, VALIDACIONS[i].no[j], "NO", compleix);
        }
    }

    taula += "</table>";
    dResultat.innerHTML = "<p>Errors: " + errors + "</p>" + taula;
}

// Retorna una fila de la taula de proves
function fila(nom, text, esperat, compleix) {
    let resultat = "NO";
    if (compleix) {
        resultat = "SÍ";
    }
    return "<tr><td>" + nom + "</td><td>\"" + text + "\"</td><td>" + esperat + "</td><td>" + resultat + "</td></tr>";
}

// ===== Programa principal =====

omplirDesplegable();
