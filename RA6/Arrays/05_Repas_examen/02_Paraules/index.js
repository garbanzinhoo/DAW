// Retorna true si l'array és capicua (es llegeix igual del dret i del revés)
// - llista: array que es vol comprovar
function esCapicua(llista) {
    let capicua = true;
    let ultim = llista.length - 1;

    // Només cal arribar a la meitat: cada volta compara dues posicions
    for (let i = 0; i < llista.length / 2 && capicua; i++) {
        if (llista[i] != llista[ultim - i]) {
            capicua = false;    // basta una parella diferent
        }
    }
    return capicua;
}

let numeros = [1, 4, 7, 4, 1];
if (esCapicua(numeros)) {
    alert(numeros.join(", ") + " és capicua");
} else {
    alert(numeros.join(", ") + " no és capicua");
}