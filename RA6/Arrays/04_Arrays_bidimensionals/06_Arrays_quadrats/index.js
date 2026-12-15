"use strict";

/*
6 - Arrays quadrats
*/

import { demanarEnterEntre } from "../../../utils/validacions.js";

const MIDA_MIN = 1;
const MIDA_MAX = 10;

// Demanar la mida de l'array
let m = demanarEnterEntre("Mida de l'array (M)", MIDA_MIN, MIDA_MAX);

// Crear un array de M x M
let array = [];
for (let i = 0; i < m; i++) {
    array[i] = [];
}

// Omplir l'array amb els números de l'1 al MxM
let numero = 1;
for (let i = 0; i < m; i++) {
    for (let j = 0; j < m; j++) {
        array[i][j] = numero;
        numero++;
    }
}

// Mostrar l'array (cada fila en una línia)
let text = "Array de l'1 al " + (m * m) + ":\n";
for (let i = 0; i < m; i++) {
    text += array[i].join("  ") + "\n";
}
alert(text);

// 1. Posar 1 a la diagonal major i del 2 a l'M a les altres diagonals
for (let i = 0; i < m; i++) {
    for (let j = 0; j < m; j++) {
        if (j >= i) {
            array[i][j] = j - i + 1;    // diagonal major o per sobre
        } else {
            array[i][j] = i - j + 1;    // per sota de la diagonal major
        }
    }
}

// 2. Mostrar l'array
text = "Array amb 1 a la diagonal major:\n";
for (let i = 0; i < m; i++) {
    text += array[i].join("  ") + "\n";
}
alert(text);

// 3, 4 i 5. Sumar la diagonal major i els dos triangles
let sumaDiagonal = 0;
let sumaSuperior = 0;
let sumaInferior = 0;
for (let i = 0; i < m; i++) {
    for (let j = 0; j < m; j++) {
        if (i == j) {
            sumaDiagonal += array[i][j];    // a la diagonal: fila igual a columna
        } else if (j > i) {
            sumaSuperior += array[i][j];    // per sobre: columna més gran que la fila
        } else {
            sumaInferior += array[i][j];    // per sota: columna més petita que la fila
        }
    }
}
alert("Suma de la diagonal major: " + sumaDiagonal +
      "\nSuma del triangle superior: " + sumaSuperior +
      "\nSuma del triangle inferior: " + sumaInferior);

// 6. Omplir el triangle superior amb 0s
for (let i = 0; i < m; i++) {
    for (let j = 0; j < m; j++) {
        if (j > i) {
            array[i][j] = 0;
        }
    }
}

// 7. Omplir el triangle inferior amb 0s
for (let i = 0; i < m; i++) {
    for (let j = 0; j < m; j++) {
        if (j < i) {
            array[i][j] = 0;
        }
    }
}

// 8. Mostrar l'array
text = "Triangles a 0:\n";
for (let i = 0; i < m; i++) {
    text += array[i].join("  ") + "\n";
}
alert(text);