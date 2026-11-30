"use strict";

/*
5 - Batalla naval
*/

const MIDA = 8;
const VAIXELLS = [4, 3, 3, 2, 2, 2, 1, 1, 1, 1];
const REGEXP_DISPAR = /^[A-H][1-8]$/;

// Comprova que la casella (f, c) i totes les veïnes (diagonals incloses) siguin aigua
function espaiLliure(tauler, f, c) {
    for (let i = f - 1; i <= f + 1; i++) {
        for (let j = c - 1; j <= c + 1; j++) {
            if (i >= 0 && i < MIDA && j >= 0 && j < MIDA && tauler[i][j] === "B") {
                return false;
            }
        }
    }
    return true;
}

function generarTauler() {
    const tauler = [];
    for (let i = 0; i < MIDA; i++) {
        tauler.push(new Array(MIDA).fill("~"));
    }

    for (const mida of VAIXELLS) {
        let colocat = false;
        while (!colocat) {
            const horitzontal = Math.random() < 0.5;
            const f = Math.floor(Math.random() * (horitzontal ? MIDA : MIDA - mida + 1));
            const c = Math.floor(Math.random() * (horitzontal ? MIDA - mida + 1 : MIDA));

            let valid = true;
            for (let k = 0; k < mida && valid; k++) {
                const fk = horitzontal ? f : f + k;
                const ck = horitzontal ? c + k : c;
                valid = espaiLliure(tauler, fk, ck);
            }

            if (valid) {
                for (let k = 0; k < mida; k++) {
                    tauler[horitzontal ? f : f + k][horitzontal ? c + k : c] = "B";
                }
                colocat = true;
            }
        }
    }
    return tauler;
}

function mostrarTauler(vista) {
    let text = "  1 2 3 4 5 6 7 8\n";
    for (let i = 0; i < MIDA; i++) {
        text += String.fromCharCode(65 + i) + " " + vista[i].join(" ") + "\n";
    }
    console.log(text);
}

const tauler = generarTauler();
const vista = [];
for (let i = 0; i < MIDA; i++) {
    vista.push(new Array(MIDA).fill("·"));
}

let vaixellsRestants = VAIXELLS.reduce((a, b) => a + b, 0);
let intents = 0;

while (vaixellsRestants > 0) {
    const entrada = prompt("Dispara (lletra A-H i número 1-8, per exemple C4):");
    if (entrada === null) {
        console.log("Joc cancel·lat.");
        break;
    }

    const dispar = entrada.trim().toUpperCase();
    if (!REGEXP_DISPAR.test(dispar)) {
        alert("Format incorrecte. Ha de ser una lletra de la A a la H i un número de l'1 al 8.");
        continue;
    }

    const f = dispar.charCodeAt(0) - 65;
    const c = Number(dispar[1]) - 1;

    if (vista[f][c] !== "·") {
        alert("Ja havies disparat a " + dispar + ".");
        continue;
    }

    intents++;
    if (tauler[f][c] === "B") {
        vista[f][c] = "X";
        vaixellsRestants--;
        alert("Tocat!");
    } else {
        vista[f][c] = "O";
        alert("Aigua!");
    }
    mostrarTauler(vista);
}

if (vaixellsRestants === 0) {
    alert("Has enfonsat tots els vaixells en " + intents + " intents!");
    console.log("Has enfonsat tots els vaixells en " + intents + " intents!");
}
