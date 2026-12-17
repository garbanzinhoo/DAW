"use strict";

/*
5 - Matriu simètrica i diagonals  (★★★)

Fes les funcions:
- esSimetrica(m): retorna true si m[i][j] és igual a m[j][i] per a tots els i, j;
- sumaDiagonals(m): retorna un array amb [suma diagonal principal, suma diagonal secundària].
Prova-les amb A (simètrica) i amb B (no simètrica).
*/

// Si et cal, pots importar funcions de validacions:
// import { esBuit, esEnter, estaEntre } from "../../../../utils/validacions.js";

const A = [
    [1, 2, 3],
    [2, 5, 4],
    [3, 4, 9]
];
const B = [
    [1, 2, 3],
    [0, 5, 4],
    [3, 7, 9]
];
