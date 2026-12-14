"use strict";

/*
4 - Biblioteca
*/

// ===== Dades =====

const BIBLIOTECA = [];   // comença buida: els llibres els afegeix l'usuari

// ===== Elements de la pàgina =====

const iIsbn = document.getElementById("isbn");
const iTitol = document.getElementById("titol");
const iAutor = document.getElementById("autor");
const sTematica = document.getElementById("tematica");
const tResum = document.getElementById("resum");
const bAfegir = document.getElementById("afegir");
const bMostrar = document.getElementById("mostrar");
const bFiltrar = document.getElementById("filtrar");
const dResultat = document.getElementById("resultat");

// Connectem cada botó amb la seva funció
bAfegir.addEventListener("click", afegirLlibre);
bMostrar.addEventListener("click", mostrarLlibres);
bFiltrar.addEventListener("click", mostrarPerTematica);

// ===== Funcions =====

// Retorna la posició del llibre amb aquest ISBN, o -1 si no hi és
function buscarISBN(codi) {
    let ndx = -1;
    for (let i = 0; i < BIBLIOTECA.length; i++) {
        if (BIBLIOTECA[i].isbn == codi) {
            ndx = i;     // trobat: guardem la posició
            break;       // ja no cal seguir buscant
        }
    }
    return ndx;
}

// Afegeix el llibre del formulari a la biblioteca, si no hi és
function afegirLlibre() {
    // 1. Llegim les dades dels camps
    let isbn = iIsbn.value.trim();
    let titol = iTitol.value.trim();
    let autor = iAutor.value.trim();
    let tematica = sTematica.value;
    let resum = tResum.value.trim();

    // 2. Comprovem que els camps obligatoris no estiguin buits
    if (isbn == "" || titol == "" || autor == "") {
        alert("Cal omplir l'ISBN, el títol i l'autor");
        return;
    }

    // 3. Comprovem que el llibre no existeixi
    if (buscarISBN(isbn) != -1) {
        alert("El llibre amb ISBN " + isbn + " ja està a la biblioteca");
        return;
    }

    // 4. Creem l'objecte i l'afegim a l'array
    let llibre = {
        isbn: isbn,
        titol: titol,
        autor: autor,
        tematica: tematica,
        resum: resum
    };
    BIBLIOTECA.push(llibre);

    // 5. Avisem i buidem els camps per al següent llibre
    dResultat.innerHTML = "S'ha afegit el llibre \"" + titol + "\"";
    iIsbn.value = "";
    iTitol.value = "";
    iAutor.value = "";
    tResum.value = "";
    iIsbn.focus();
}

// Retorna el text HTML d'una taula amb els llibres que rep
function crearTaula(llibres) {
    let text = "<table>";
    text += "<tr><th>ISBN</th><th>Títol</th><th>Autor</th><th>Temàtica</th><th>Resum</th></tr>";

    // Una fila per cada llibre
    for (let i = 0; i < llibres.length; i++) {
        text += "<tr>";
        text += "<td>" + llibres[i].isbn + "</td>";
        text += "<td>" + llibres[i].titol + "</td>";
        text += "<td>" + llibres[i].autor + "</td>";
        text += "<td>" + llibres[i].tematica + "</td>";
        text += "<td>" + llibres[i].resum + "</td>";
        text += "</tr>";
    }

    text += "</table>";
    return text;
}

// Mostra les dades de tots els llibres de la biblioteca
function mostrarLlibres() {
    if (BIBLIOTECA.length == 0) {
        dResultat.innerHTML = "No hi ha cap llibre a la biblioteca";
        return;
    }
    dResultat.innerHTML = crearTaula(BIBLIOTECA);
}

// OPCIONAL: mostra només els llibres de la temàtica seleccionada
function mostrarPerTematica() {
    let tematica = sTematica.value;
    let seleccionats = [];

    // Guardem en un array nou els llibres d'aquesta temàtica
    for (let i = 0; i < BIBLIOTECA.length; i++) {
        if (BIBLIOTECA[i].tematica == tematica) {
            seleccionats.push(BIBLIOTECA[i]);
        }
    }

    if (seleccionats.length == 0) {
        dResultat.innerHTML = "No hi ha cap llibre de la temàtica " + tematica;
        return;
    }
    dResultat.innerHTML = crearTaula(seleccionats);
}