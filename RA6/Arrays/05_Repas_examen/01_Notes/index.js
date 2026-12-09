"use strict";

/*
1 - Notes

Demana quantes notes s'introduiran (entre 1 i 10), demana cada nota (enter entre 0 i 10,
si no és vàlida es torna a demanar) i les guarda en un array.
Mostra en un sol alert: les notes separades per comes, la mitjana, la màxima,
la mínima i quants aprovats hi ha (nota >= 5).
*/

import { esEnter, estaEntre } from "../../utils/validacions.js";
import { demanarEnterEntre, maxArray, minArray, mitjanaArray } from "../../utils/validacions2.js";

const MIN = 0;
const MAX = 10;
const MIN_NOTES = 1;
const MAX_NOTES = 10;
const NOTA_APROVAT = 5;

// Demana quantes notes s'introduiran i les retorna en un array
function demanarNotes() {
    let notes = [];
    let numNotes = demanarEnterEntre("Quantes notes vols introduir?", MIN_NOTES, MAX_NOTES);

    for (let i = 0; i < numNotes; i++) {
        let nota;
        // Es torna a demanar mentre no sigui un enter entre 0 i 10
        do {
            nota = prompt("Nota " + (i + 1) + " (entre " + MIN + " i " + MAX + "):");
        } while (!esEnter(nota) || !estaEntre(Number(nota), MIN, MAX));

        notes.push(Number(nota));   // es guarda com a número, no com a text
    }
    return notes;
}

// Calcula i mostra la mitjana, la màxima, la mínima i els aprovats
function calculs(notes) {
    let aprovats = 0;

    // Comptem els aprovats
    for (let i = 0; i < notes.length; i++) {
        if (notes[i] >= NOTA_APROVAT) {
            aprovats++;
        }
    }

    alert("Notes: " + notes.join(", ") +
        "\nMitjana: " + mitjanaArray(notes).toFixed(2) +
        "\nMàxima: " + maxArray(notes) +
        "\nMínima: " + minArray(notes) +
        "\nAprovats: " + aprovats);
}

// Programa principal
const notes = demanarNotes();
calculs(notes);
