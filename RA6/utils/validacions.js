"use strict";

// Retorna true si un valor és null, undefined o text buit/només espais
export function esBuit(valor){
    return(valor == null || String(valor).trim() == "");
}

// Retorna true si el valor és un número vàlid
export function esNumero(valor){
    return !esBuit(valor) && !isNaN(Number(valor));
}

// Retorna true si el valor és un número enter
export function esEnter(valor){
    return esNumero(valor) && Number.isInteger(Number(valor));
}

// Retorna true si el número és major que 0
export function esPositiu(valor){
    return esNumero(valor) && Number(valor) > 0;
}

// Retorna true si valor està entre min i max (inclosos)
export function estaEntre(valor, min, max){
    return valor >= min && valor <= max;
}

//Retorna quin número es mes gran
function esMesGran(valor1, valor2){
    if (valor1 > valor2){
        return valor1 + " és més gran que " + valor2;
    } else if (valor1 < valor2){
        return valor2 + " és més gran que " + valor1;
    } else {
        return "Són iguals";
    }
}

export function comprovaMenu(opcio, min, max) {
    return esEnter(opcio) && estaEntre(opcio, min, max);
}

export function prova (){
    alert("Funciona")
}

// Intercanvia els elements de les posicions i i j (modifica l'array)
export function intercanviar(llista, i, j){
    let temp = llista[i];
    llista[i] = llista[j];
    llista[j] = temp;
}

// Retorna una còpia ordenada (bombolla). creixent = true de petit a gran, false al revés
export function ordenarArray(llista, creixent = true){
    let copia = llista.slice();
    for (let i = 0; i < copia.length - 1; i++){
        for (let j = 0; j < copia.length - 1 - i; j++){
            if ((creixent && copia[j] > copia[j + 1]) || (!creixent && copia[j] < copia[j + 1])){
                intercanviar(copia, j, j + 1);
            }
        }
    }
    return copia;
}

// Retorna la posició del valor dins un array ordenat de petit a gran, o -1 si no hi és
export function cercaBinaria(llista, valor){
    let inici = 0;
    let fi = llista.length - 1;
    while (inici <= fi){
        let mig = Math.floor((inici + fi) / 2);
        if (llista[mig] == valor){
            return mig;
        } else if (llista[mig] < valor){
            inici = mig + 1;   // el valor està a la meitat de la dreta
        } else {
            fi = mig - 1;      // el valor està a la meitat de l'esquerra
        }
    }
    return -1;
}

// Calculadora: fa l'operació indicada (+, -, *, /, %) entre dos números
function calculadora(num1, num2, operacio){
    if (!esNumero(num1) || !esNumero(num2)){
        return "Error: cal introduir números vàlids";
    }
    num1 = Number(num1);
    num2 = Number(num2);

    let resultat;

    switch (operacio){
        case "+":
            resultat = num1 + num2;
            break;
        case "-":
            resultat = num1 - num2;
            break;
        case "*":
            resultat = num1 * num2;
            break;
        case "/":
            if (num2 == 0){
                resultat = "Error: no es pot dividir entre 0";
            } else {
                resultat = num1 / num2;
            }
            break;
        case "%":
            if (num2 == 0){
                resultat = "Error: no es pot dividir entre 0";
            } else {
                resultat = num1 % num2;
            }
            break;
        default:
            resultat = "Error: operació no vàlida";
            break;
    }

    return resultat;
}

// Compara dos valors i retorna el símbol corresponent: ">", "<" o "="
function compararSimbols(valor1, valor2){
    if (valor1 > valor2){
        return ">";
    } else if (valor1 < valor2){
        return "<";
    } else {
        return "=";
    }
}

// Retorna el text invertit (ex: "hola" -> "aloh")
function invertirText(text){
    let resultat = "";
    text = String(text);
    for (let i = text.length - 1; i >= 0; i--){
        resultat += text[i];
    }
    return resultat;
}


//