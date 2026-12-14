"use strict";

//Exercici 1

// Retorna true si l'array és capicua (es llegeix igual del dret i del revés)
function esCapicua(llista) {
    for (let i = 0; i < llista.length / 2; i++) {
        // Comparem la posició i amb la seva posició "mirall" des del final
        if (llista[i] != llista[llista.length - 1 - i]) {
            return false;   // una parella diferent: no és capicua
        }
    }
    return true;            // totes les parelles iguals: és capicua
}

alert(esCapicua([1, 4, 7, 4, 1]));   // true
alert(esCapicua([1, 4, 7, 4, 7]));   // false


//Exercici 2


// Mou els 0 al final intercanviant posicions dins el mateix array
function zerosAlFinal(llista) {
    let pos = 0;   // on s'ha de posar el següent número que no sigui 0

    for (let i = 0; i < llista.length; i++) {
        if (llista[i] != 0) {
            // Intercanviem llista[i] i llista[pos] amb una variable auxiliar
            let aux = llista[i];
            llista[i] = llista[pos];
            llista[pos] = aux;
            pos++;   // la següent casella lliure és la del costat
        }
    }

    return llista;
}

alert(zerosAlFinal([0, 1, 3, 0, 12, 0]));   // 1,3,12,0,0,0

//Exercici 3

function diagonalMagica(matriu) {
    let m = matriu.length;     // mida de la matriu (quadrada: m files i m columnes)
    let sumaMajor = 0;
    let sumaInversa = 0;

    for (let i = 0; i < m; i++) {
        sumaMajor += matriu[i][i];              // diagonal major: fila == columna
        sumaInversa += matriu[i][m - 1 - i];    // diagonal inversa: columna "mirall"
    }

    return sumaMajor == sumaInversa;
}