"use strict";

/*
3 - Expedients d'alumnes
*/

// ===== Dades =====

const ALUMNES = [
    { nom: "Bat",    cognoms: "Man",   curs: 2, notes: [9, 7, 5, 7] },
    { nom: "Iron",   cognoms: "Man",   curs: 1, notes: [5, 8, 7, 6] },
    { nom: "Spider", cognoms: "Man",   curs: 2, notes: [6, 4, 8, 9] },
    { nom: "Cat",    cognoms: "Woman", curs: 1, notes: [9, 8, 5, 6] },
    { nom: "Super",  cognoms: "Woman", curs: 2, notes: [3, 7, 5, 7] },
    { nom: "Wonder", cognoms: "Woman", curs: 2, notes: [8, 6, 7, 9] }
];

// ===== Elements de la pàgina =====

const dResultat = document.getElementById("resultat");

// ===== Funcions =====

// Calcula la mitjana de les notes d'UN alumne i la guarda a l'atribut "mitjana"
function calcularMitjana(alumne) {
    let suma = 0;

    for (let i = 0; i < alumne.notes.length; i++) {
        suma += alumne.notes[i];
    }

    alumne.mitjana = suma / alumne.notes.length;
}

// Mostra les dades dels alumnes en columnes (taula sense línies)
function mostrarAlumnes(alumnes) {
    let text = "<table>";

    // Capçalera: Alumne, Curs, M01...M04, Final
    text += "<tr><th>Alumne</th><th>Curs</th>";
    for (let j = 0; j < alumnes[0].notes.length; j++) {
        text += "<th>M0" + (j + 1) + "</th>";
    }
    text += "<th>Final</th></tr>";

    // Una fila per cada alumne
    for (let i = 0; i < alumnes.length; i++) {
        let notaFinal = alumnes[i].mitjana.toFixed(1).replace(".", ",");

        text += "<tr>";
        text += "<td>" + alumnes[i].cognoms + ", " + alumnes[i].nom + "</td>";
        text += "<td>" + alumnes[i].curs + "</td>";

        // Una cel·la per cada nota
        for (let j = 0; j < alumnes[i].notes.length; j++) {
            text += "<td>" + alumnes[i].notes[j] + "</td>";
        }

        text += "<td><b>" + notaFinal + "</b></td>";
        text += "</tr>";
    }

    text += "</table>";
    dResultat.innerHTML = text;
}

// ===== Programa principal =====

// 1. Calculem la mitjana de cada alumne
for (let i = 0; i < ALUMNES.length; i++) {
    calcularMitjana(ALUMNES[i]);
}

// 2. Mostrem les dades a la pàgina
mostrarAlumnes(ALUMNES);