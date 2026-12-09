"use strict";

const ARTICLES = [
    {
        codi: "123",
        descripcio: "Fregidora d'aire",
        preu: 123,
    },

    {
        codi: "456",
        descripcio: "Pantalla OLED 50\"",
        preu: 456,
    },

    {
        codi: "789",
        descripcio: "PC Gaming",
        preu: 789,
    }
];


let cistella = [];


const iCodi = document.getElementById("codi");
const bLlegir = document.getElementById("llegir");
const bEliminar = document.getElementById("eliminar");
const bFinalitzar = document.getElementById("finalitzar");
const dResultat = document.getElementById("resultat");

bLlegir.addEventListener("click", afegirArticle);
bEliminar.addEventListener("click", treureArticle);
bFinalitzar.addEventListener("click", pagarCompte);

function afegirArticle(){
    const codi = iCodi.value.trim(); // Codi introduït per l'usuari, sense espais
    let ndx = -1; // Posició de l'article a ARTICLES (-1 si no s'ha trobat)
    // Recorrem tots els articles de la botiga, de la posició 0 a l'última
    for (let i = 0; i < ARTICLES.length; i++){
        // Mirem si el codi de l'article de la posició i és el que busquem
        if (ARTICLES[i].codi == codi){
            ndx = i;   // L'hem trobat: guardem la seva posició
            break;     // Ja no cal seguir buscant, sortim del bucle
        }
    }

    if (ndx == -1) {
        alert("L'article no està a la llista"); // No s'ha trobat el codi
    } else {
        cistella.push(ARTICLES[ndx]); // Afegeix l'article trobat a la cistella
        mostrarCistella();
    }
    iCodi.value = ""; // Neteja el camp per poder escriure el següent codi
    iCodi.focus();
}

function mostrarCistella(){
    let text = "";
    // Recorrem la cistella: a cada volta, 'art' és un article (un objecte)
    for (const art of cistella){
        // Afegim la descripció i el preu de l'article al text, amb un salt de línia
        text += art.descripcio + " - " + art.preu + " €<br>";
    }
    dResultat.innerHTML = text; // Mostra els articles de la cistella a la pàgina
}

function treureArticle(){
    const codi = iCodi.value.trim(); // Codi introduït per l'usuari, sense espais
    // Recorrem la cistella buscant l'article que es vol treure
    for (let i = 0; i < cistella.length; i++){
        // Si el codi de l'article de la posició i coincideix...
        if (cistella[i].codi == codi){
            cistella.splice(i, 1); // Elimina l'article de la cistella
            mostrarCistella();
            return; // Surt per eliminar només una unitat
        }
    }
    alert("L'article no està a la cistella"); // No s'ha trobat el codi
}

function pagarCompte(){
    let total = 0;
    let text = "";
    // Recorrem la cistella: a cada volta, 'art' és un article comprat
    for (const art of cistella){
        // Afegim la línia del tiquet: descripció i preu
        text += art.descripcio + " - " + art.preu + " €<br>";
        // Sumem el preu de l'article al total (acumulador)
        total += art.preu;
    }

    dResultat.innerHTML = text + "<b>Total: " + total + " €</b>"; // Tiquet final
    cistella = []; // Buida la cistella un cop pagat
}