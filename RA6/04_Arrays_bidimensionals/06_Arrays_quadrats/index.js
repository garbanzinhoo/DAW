"use strict";

/*
6 - Arrays quadrats
*/

function mostrar(array) {
    console.log(array.map(fila => fila.map(n => String(n).padStart(3)).join(" ")).join("\n"));
}

function crear(m, valor) {
    return Array.from({ length: m }, (_, i) => Array.from({ length: m }, (_, j) => valor(i, j)));
}

// esDiagonal(i, j): true si està a la diagonal; distancia(i, j): separació respecte la diagonal
// esSuperior(i, j) / esInferior(i, j): posició respecte la diagonal
function processar(m, nom, distancia, esSuperior, esInferior) {
    console.log("=== Diagonal " + nom + " ===");

    const array = crear(m, (i, j) => distancia(i, j) + 1);
    mostrar(array);

    let diagonal = 0, superior = 0, inferior = 0;
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < m; j++) {
            if (distancia(i, j) === 0) diagonal += array[i][j];
            else if (esSuperior(i, j)) superior += array[i][j];
            else if (esInferior(i, j)) inferior += array[i][j];
        }
    }
    console.log("Suma de la diagonal: " + diagonal);
    console.log("Suma del triangle superior: " + superior);
    console.log("Suma del triangle inferior: " + inferior);

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < m; j++) {
            if (esSuperior(i, j)) array[i][j] = 0;
        }
    }
    console.log("Triangle superior a 0:");
    mostrar(array);

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < m; j++) {
            if (esInferior(i, j)) array[i][j] = 0;
        }
    }
    console.log("Triangle inferior també a 0:");
    mostrar(array);
}

const m = Number(prompt("Mida de l'array (M):"));

if (!Number.isInteger(m) || m < 1) {
    alert("La mida ha de ser un enter positiu.");
} else {
    const inicial = crear(m, (i, j) => i * m + j + 1);
    console.log("=== Array 1..MxM ===");
    mostrar(inicial);

    // Diagonal major (de dalt-esquerra a baix-dreta)
    processar(m, "major",
        (i, j) => Math.abs(i - j),
        (i, j) => j > i,
        (i, j) => j < i);

    // Diagonal major inversa (de dalt-dreta a baix-esquerra)
    processar(m, "major inversa",
        (i, j) => Math.abs(i + j - (m - 1)),
        (i, j) => i + j < m - 1,
        (i, j) => i + j > m - 1);
}
