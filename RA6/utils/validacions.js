"use strict";
/* ============================ VALIDACIÓ ============================ */

// Retorna true si un valor és null, undefined o text buit/només espais
export function esBuit(valor){
    return (valor == null || String(valor).trim() == "");
}

// Retorna true si el valor és un número vàlid
export function esNumero(valor){
    return !esBuit(valor) && !isNaN(Number(valor));
}

// Retorna true si el valor és un número enter
export function esEnter(valor){
    return esNumero(valor) && Number.isInteger(Number(valor));
}


// Retorna true si valor està entre min i max (inclosos)
export function estaEntre(valor, min, max){
    return valor >= min && valor <= max;
}

// Retorna true si l'opció és un enter dins del rang del menú
export function comprovaMenu(opcio, min, max) {
    return esEnter(opcio) && estaEntre(opcio, min, max);
}



// Retorna true si el valor és dins la llista d'opcions (array o text)
export function esOpcioValida(valor, opcions){
    return opcions.includes(valor);
}


// Retorna true si el text té format HH:MM o HH:MM:SS amb valors correctes
export function esHoraValida(text){
    if (esBuit(text)){
        return false;
    }
    let parts = String(text).trim().split(":");
    if (parts.length != 2 && parts.length != 3){
        return false;
    }
    for (let i = 0; i < parts.length; i++){
        if (parts[i].length != 2 || !nomesDigits(parts[i])){
            return false;
        }
    }
    let hores = Number(parts[0]);
    let minuts = Number(parts[1]);
    let segons = 0;
    if (parts.length == 3){
        segons = Number(parts[2]);
    }
    return estaEntre(hores, 0, 23) && estaEntre(minuts, 0, 59) && estaEntre(segons, 0, 59);
}

// Retorna true si el text conté algun dels caràcters de la llista
export function teCaractersEspecials(text, llista = "!@#$%&*()_-+=[]{};:,.<>/?¿¡'\"\\|"){
    text = String(text);
    for (let i = 0; i < llista.length; i++){
        if (text.includes(llista[i])){
            return true;
        }
    }
    return false;
}


/* ======================= INTRODUCCIÓ DE DADES ======================= */

// Demana un enter entre min i max (inclosos). Si min > max, els intercanvia
export function demanarEnterEntre(pregunta, min, max){
    if (min > max){
        let aux = min;
        min = max;
        max = aux;
    }
    let text = pregunta + " (entre " + min + " i " + max + ")";
    let numero = demanarEnter(text);
    while (!estaEntre(numero, min, max)){
        alert("ERROR: el número ha d'estar entre " + min + " i " + max + ".");
        numero = demanarEnter(text);
    }
    return numero;
}


/* ============================== CÀLCUL ============================== */

//Retorna quin número es mes gran
export function esMesGran(valor1, valor2){
    if (valor1 > valor2){
        return valor1 + " és més gran que " + valor2;
    } else if (valor1 < valor2){
        return valor2 + " és més gran que " + valor1;
    } else {
        return "Són iguals";
    }
}

// Compara dos valors i retorna el símbol corresponent: ">", "<" o "="
export function compararSimbols(valor1, valor2){
    if (valor1 > valor2){
        return ">";
    } else if (valor1 < valor2){
        return "<";
    } else {
        return "=";
    }
}

// Calculadora: fa l'operació indicada (+, -, *, /, %) entre dos números
export function calculadora(num1, num2, operacio){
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

// Retorna el percentatge d'un valor (ex: 21% de 100 -> 21)
export function calcularPercentatge(valor, percentatge){
    return valor * percentatge / 100;
}

// Retorna un enter aleatori entre min i max (inclosos). Si min > max, els intercanvia
export function aleatori(min, max){
    if (min > max){
        let aux = min;
        min = max;
        max = aux;
    }
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Retorna true si l'any és de traspàs
export function esTraspas(any){
    return (any % 4 == 0 && any % 100 != 0) || any % 400 == 0;
}


// Passa un nombre de segons a text HH:MM:SS (ex: 3725 -> "01:02:05")
export function segonsAHoresMinutsSegons(segons){
    let hores = Math.floor(segons / 3600);
    let minuts = Math.floor((segons % 3600) / 60);
    let seg = segons % 60;
    return dosDigits(hores) + ":" + dosDigits(minuts) + ":" + dosDigits(seg);
}


/* ============================== STRINGS ============================= */

// Retorna el valor amb dos dígits com a mínim (ex: 5 -> "05", 12 -> "12")
export function dosDigits(valor){
    return String(valor).padStart(2, "0");
}

// Retorna el text invertit (ex: "hola" -> "aloh")
export function invertirText(text){
    let resultat = "";
    text = String(text);
    for (let i = text.length - 1; i >= 0; i--){
        resultat += text[i];
    }
    return resultat;
}

// Primera lletra en majúscula i la resta en minúscula (ex: "aITOR" -> "Aitor")
export function capitalitzar(text){
    text = String(text).trim();
    if (text.length == 0){
        return "";
    }
    return text[0].toUpperCase() + text.substring(1).toLowerCase();
}

// Retorna un array amb les paraules de la frase (ignora espais repetits)
export function separarParaules(frase){
    let trossos = String(frase).trim().split(" ");
    let paraules = [];
    for (let i = 0; i < trossos.length; i++){
        if (trossos[i] != ""){
            paraules.push(trossos[i]);
        }
    }
    return paraules;
}

// Retorna la primera paraula del text
export function primeraParaula(text){
    text = String(text).trim();
    let espai = text.indexOf(" ");
    if (espai == -1){
        return text;
    }
    return text.substring(0, espai);
}

// Retorna les inicials de cada paraula en majúscula (ex: "unió europea" -> "UE")
export function acronim(frase){
    let paraules = separarParaules(frase);
    let resultat = "";
    for (let i = 0; i < paraules.length; i++){
        resultat += paraules[i][0].toUpperCase();
    }
    return resultat;
}


// Diu quina de les dues paraules va abans alfabèticament
export function comparaParaules(p1, p2){
    let resultat = String(p1).localeCompare(String(p2));
    if (resultat < 0){
        return p1 + " va abans que " + p2;
    } else if (resultat > 0){
        return p2 + " va abans que " + p1;
    } else {
        return "Són iguals";
    }
}

// Retorna una lletra majúscula aleatòria de l'abecedari
export function lletraAleatoria(){
    return ABECEDARI[aleatori(0, ABECEDARI.length - 1)];
}


/* ============================== ARRAYS ============================== */

// Intercanvia els elements de les posicions i i j (modifica l'array)
export function intercanviar(llista, i, j){
    let temp = llista[i];
    llista[i] = llista[j];
    llista[j] = temp;
}

// Retorna un array amb 'quantitat' enters aleatoris entre min i max
export function generarNumeros(quantitat, min, max){
    let numeros = [];
    for (let i = 0; i < quantitat; i++){
        numeros.push(aleatori(min, max));
    }
    return numeros;
}

// Retorna un array amb 'quantitat' lletres aleatòries
export function generarLletres(quantitat){
    let lletres = [];
    for (let i = 0; i < quantitat; i++){
        lletres.push(lletraAleatoria());
    }
    return lletres;
}

// Retorna quantes vegades apareix el valor (serveix per arrays i per textos)
export function comptar(llista, valor){
    let comptador = 0;
    for (let i = 0; i < llista.length; i++){
        if (llista[i] == valor){
            comptador++;
        }
    }
    return comptador;
}

// Retorna un array amb les posicions on apareix el valor
export function posicionsDe(llista, valor){
    let posicions = [];
    for (let i = 0; i < llista.length; i++){
        if (llista[i] == valor){
            posicions.push(i);
        }
    }
    return posicions;
}

// Retorna la suma dels elements
export function sumaArray(llista){
    let suma = 0;
    for (let i = 0; i < llista.length; i++){
        suma += Number(llista[i]);
    }
    return suma;
}

// Retorna la mitjana dels elements (0 si l'array és buit)
export function mitjanaArray(llista){
    if (llista.length == 0){
        return 0;
    }
    return sumaArray(llista) / llista.length;
}

// Retorna el valor mínim (undefined si l'array és buit)
export function minArray(llista){
    let min = llista[0];
    for (let i = 1; i < llista.length; i++){
        if (llista[i] < min){
            min = llista[i];
        }
    }
    return min;
}

// Retorna el valor màxim (undefined si l'array és buit)
export function maxArray(llista){
    let max = llista[0];
    for (let i = 1; i < llista.length; i++){
        if (llista[i] > max){
            max = llista[i];
        }
    }
    return max;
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

// Retorna un array amb els valors que estan entre min i max (inclosos)
export function arrayEntre(llista, min, max){
    if (min > max){
        let aux = min;
        min = max;
        max = aux;
    }
    let resultat = [];
    for (let i = 0; i < llista.length; i++){
        if (estaEntre(llista[i], min, max)){
            resultat.push(llista[i]);
        }
    }
    return resultat;
}

// Retorna una còpia invertida de l'array (fent swap)
export function invertirArray(llista){
    let copia = llista.slice();
    for (let i = 0; i < Math.floor(copia.length / 2); i++){
        intercanviar(copia, i, copia.length - 1 - i);
    }
    return copia;
}

// Retorna els primers 'quantitat' números parells de la llista
export function filtrarParells(llista, quantitat){
    let parells = [];
    for (let i = 0; i < llista.length && parells.length < quantitat; i++){
        if (llista[i] % 2 == 0){
            parells.push(llista[i]);
        }
    }
    return parells;
}

// Retorna "creixent", "decreixent", "iguals" o "no"
export function estaOrdenat(llista){
    let puja = false;
    let baixa = false;
    for (let i = 0; i < llista.length - 1; i++){
        if (llista[i] < llista[i + 1]){
            puja = true;
        } else if (llista[i] > llista[i + 1]){
            baixa = true;
        }
    }
    if (puja && baixa){
        return "no";
    } else if (puja){
        return "creixent";
    } else if (baixa){
        return "decreixent";
    } else {
        return "iguals";
    }
}

// Intercala dues llistes (ex: [1,2,3] i [a,b] -> [1,a,2,b,3])
export function barrejar(llista1, llista2){
    let resultat = [];
    let llargada = Math.max(llista1.length, llista2.length);
    for (let i = 0; i < llargada; i++){
        if (i < llista1.length){
            resultat.push(llista1[i]);
        }
        if (i < llista2.length){
            resultat.push(llista2[i]);
        }
    }
    return resultat;
}

// Desplaça els elements cap a la dreta (positiu) o l'esquerra (negatiu)
// ex: desplacar([1,2,3,4], 1) -> [4,1,2,3]
export function desplacar(llista, posicions){
    let n = llista.length;
    let resultat = [];
    if (n == 0){
        return resultat;
    }
    let p = ((posicions % n) + n) % n;
    for (let i = 0; i < n; i++){
        resultat[(i + p) % n] = llista[i];
    }
    return resultat;
}


export function ordenarAscendent(llista) {
    for (let i = 0; i < llista.length - 1; i++) {
        for (let j = i + 1; j < llista.length; j++) {
            // Si estan al revés, s'intercanvien
            if (llista[i] > llista[j]) {
                let aux = llista[i];
                llista[i] = llista[j];
                llista[j] = aux;
            }
        }
    }
    return llista;
}
