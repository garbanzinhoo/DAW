"use strict";

/*
3 - Exercicis diversos
*/

// ===== Expressions regulars =====
// Cada objecte té: el nom i l'expressió regular.
// Totes porten ^ al principi i $ al final perquè el text sencer compleixi el patró.

const VALIDACIONS = [
    {
        nom: "NIF senzill",
        // 8 dígits + 1 lletra majúscula
        regex: /^\d{8}[A-Z]$/
    },
    {
        nom: "NIF estranger (K, L, M, X, Y, Z)",
        // K/L/M/X/Y/Z + 7 dígits + 1 majúscula que no sigui I, O ni U
        // [A-HJ-NP-TV-Z] = de la A a la H, de la J a la N, de la P a la T i de la V a la Z
        regex: /^[KLMXYZ]\d{7}[A-HJ-NP-TV-Z]$/
    },
    {
        nom: "Matrícula senzilla",
        // 4 dígits + guió + 3 majúscules
        regex: /^\d{4}-[A-Z]{3}$/
    },
    {
        nom: "Matrícula antiga o actual",
        // (1-2 lletres - 4 dígits - 1-2 lletres) o (format actual)
        regex: /^([A-Z]{1,2}-\d{4}-[A-Z]{1,2}|\d{4}-[A-Z]{3})$/
    },
    {
        nom: "Correu del SaPa (profes i alumnes)",
        // alumnes: lletra + punt al principi (opcional, per això el ?)
        // després: lletres minúscules + números opcionals al final
        regex: /^([a-z]\.)?[a-z]+\d*@sapalomera\.cat$/
    },
    {
        nom: "Correu qualsevol",
        // usuari (lletres, dígits, . _ + -) @ domini . extensió de 2 o més lletres
        regex: /^[\w.+-]+@[\w-]+(\.[\w-]+)*\.[A-Za-z]{2,}$/
    },
    {
        nom: "Número enter",
        // signe opcional + 1 o més dígits
        regex: /^[+-]?\d+$/
    },
    {
        nom: "Número amb o sense decimals",
        // signe opcional + dígits + (punt o coma + dígits) opcional
        regex: /^[+-]?\d+([.,]\d+)?$/
    },
    {
        nom: "Data amb guions",
        // dia: [0-3] + dígit opcional · mes: [01] + dígit opcional · any: 2 o 4 dígits
        regex: /^[0-3]\d?-[01]\d?-(\d{2}|\d{4})$/
    },
    {
        nom: "Data amb \\",
        // igual que l'anterior, però amb \ (a la regex s'escriu \\)
        regex: /^[0-3]\d?\\[01]\d?\\(\d{2}|\d{4})$/
    },
    {
        nom: "Data amb paraules",
        // paraula, coma i espai, 1-2 dígits, " de ", paraula, " de ", 4 dígits
        // [A-Za-zÀ-ÿ·] = lletres, també amb accent, i la ela geminada
        regex: /^[A-Za-zÀ-ÿ]+, \d{1,2} de [A-Za-zÀ-ÿ·]+ de \d{4}$/
    },
    {
        nom: "Data amb paraules (dies i mesos correctes)",
        // en lloc de "qualsevol paraula", només els noms vàlids separats per |
        regex: /^(dilluns|dimarts|dimecres|dijous|divendres|dissabte|diumenge), \d{1,2} de (gener|febrer|març|abril|maig|juny|juliol|agost|setembre|octubre|novembre|desembre) de \d{4}$/
    },
    {
        nom: "Bucle for",
        // for ( ... ; ... ; ... ) { ... }  ·  \s* = espais opcionals  ·  .* = qualsevol text
        regex: /^for\s*\(.*;.*;.*\)\s*\{.*\}$/
    },
    {
        nom: "Definició d'array",
        // tipus[] nom = new tipus[número];  ·  el nom comença per lletra o _ i després lletres, dígits o _
        regex: /^(int|float|double|String)\[\]\s+[A-Za-z_]\w*\s*=\s*new\s+(int|float|double|String)\[\d+\];$/
    },
    {
        nom: "Text: comença per ABC i acaba en 789",
        regex: /^ABC.*789$/
    },
    {
        nom: "Text: comença per A, B o C i acaba en 7, 8 o 9",
        regex: /^[ABC].*[789]$/
    },
    {
        nom: "Graduació d'escalada",
        // francesa: 1 a 5 (lletra i + opcionals) o 6 a 9 + a/b/c + opcional
        // estatunidenca: 5. + (0 a 9) o 5. + (10 a 15) + lletra a-d opcional
        regex: /^([1-5][abc]?\+?|[6-9][abc]\+?|5\.([0-9]|1[0-5][a-d]?))$/
    }
];

// ===== Elements de la pàgina =====

const sExpressio = document.getElementById("expressio");
const iText = document.getElementById("text");
const bValidar = document.getElementById("validar");
const dResultat = document.getElementById("resultat");

bValidar.addEventListener("click", validarText);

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
        dResultat.innerHTML = "\"" + text + "\" és vàlid";
    } else {
        dResultat.innerHTML = "\"" + text + "\" NO és vàlid";
    }
}

// ===== Programa principal =====

omplirDesplegable();
