"use strict";

/*
6 - Agenda de contactes

Cada contacte té: nom, telèfon, email i una llista de telèfons addicionals
(un array dins l'objecte, que pot estar buit).
1. Formulari amb nom, telèfon i email, i un botó Afegir contacte. No es pot afegir
   si ja hi ha un contacte amb el mateix telèfon.
2. Un camp i un botó Afegir telèfon addicional que, a partir del telèfon principal
   d'un contacte, li afegeixi un número a la seva llista.
3. Un botó Mostrar agenda que mostri tots els contactes amb tots els seus telèfons.
4. OPCIONAL: un botó per eliminar un contacte a partir del seu telèfon (splice).
*/

const CONTACTES = [];

// ===== Elements de la pàgina =====

// Nou contacte
const iNom = document.getElementById("nom");
const iTelefon = document.getElementById("telefon");
const iEmail = document.getElementById("email");
const bAfegir = document.getElementById("afegir");

// Contacte existent
const iTelefonPrincipal = document.getElementById("telefonPrincipal");
const iTelefonAddicional = document.getElementById("telefonAddicional");
const bAfegirTelefon = document.getElementById("afegirTelefon");
const bEliminar = document.getElementById("eliminar");

// Mostrar
const bMostrar = document.getElementById("mostrar");
const dResultat = document.getElementById("resultat");

// Connectem cada botó amb la seva funció
bAfegir.addEventListener("click", afegirContacte);
bAfegirTelefon.addEventListener("click", afegirTelefonAddicional);
bMostrar.addEventListener("click", mostrarAgenda);
bEliminar.addEventListener("click", eliminarContacte);

// ===== Funcions =====

// Afegeix un contacte nou si no n'hi ha cap amb el mateix telèfon
function afegirContacte() {
   // 1. Llegim les dades dels camps
   let nom = iNom.value.trim();
   let telefon = iTelefon.value.trim();
   let email = iEmail.value.trim();

   // 2. Comprovem que no estiguin buits
   if (nom == "" || telefon == "") {
      alert("Cal omplir el nom i el telèfon");
      return;
   }

   // 3. Comprovem que no hi hagi cap contacte amb aquest telèfon
   if (revisarTelefon(telefon) != -1) {
      alert("El contacte ja està a la llista");
      return;
   }

   // 4. Creem el contacte (amb la llista d'addicionals buida) i l'afegim
   let contacte = {
      nom: nom,
      telefon: telefon,
      email: email,
      addicionals: []
   };
   CONTACTES.push(contacte);

   // 5. Avisem i buidem els camps
   dResultat.innerHTML = "S'ha afegit el contacte " + nom;
   iNom.value = "";
   iTelefon.value = "";
   iEmail.value = "";
}

// Afegeix un telèfon a la llista de telèfons addicionals d'un contacte
function afegirTelefonAddicional() {
   let telefon = iTelefonPrincipal.value.trim();
   let telefonAddicional = iTelefonAddicional.value.trim();

   if (telefonAddicional == "") { //Per si no ha escri el telèfon addicional
      alert("Escriu el telèfon addicional");
      return;
   }

   // Busquem el contacte i guardem la seva posició
   let ndx = revisarTelefon(telefon);

   if (ndx == -1) {
      alert("No hi ha cap contacte amb el telèfon " + telefon);
   } else {
      CONTACTES[ndx].addicionals.push(telefonAddicional);
      dResultat.innerHTML = "S'ha afegit el telèfon addicional a " + CONTACTES[ndx].nom;
      iTelefonAddicional.value = "";
   }
}

// Mostra tots els contactes amb tots els seus telèfons
function mostrarAgenda() {
   if (CONTACTES.length == 0) {
      dResultat.innerHTML = "L'agenda està buida";
      return;
   }

   let resultat = "";
   for (let i = 0; i < CONTACTES.length; i++) {
      // Si no té telèfons addicionals, mostrem "cap"
      let addicionals = "cap";
      if (CONTACTES[i].addicionals.length > 0) {
         addicionals = CONTACTES[i].addicionals.join(", ");
      }

      resultat += CONTACTES[i].nom + " - " + CONTACTES[i].telefon +
         " - Addicionals: " + addicionals +
         " - " + CONTACTES[i].email + "<br>";
   }
   dResultat.innerHTML = resultat;
}

// OPCIONAL: elimina el contacte a partir del seu telèfon principal
function eliminarContacte() {
   let telefon = iTelefonPrincipal.value.trim();
   let ndx = revisarTelefon(telefon);

   if (ndx == -1) {
      alert("No hi ha cap contacte amb el telèfon " + telefon);
   } else {
      let nom = CONTACTES[ndx].nom;     // el guardem abans d'esborrar-lo
      CONTACTES.splice(ndx, 1);         // traiem 1 element a partir de ndx
      dResultat.innerHTML = "S'ha eliminat el contacte " + nom;
      iTelefonPrincipal.value = "";
   }
}

// Retorna la posició del contacte amb aquest telèfon, o -1 si no hi és
function revisarTelefon(telefon) {
   let ndx = -1;
   for (let i = 0; i < CONTACTES.length; i++) {
      if (CONTACTES[i].telefon == telefon) {
         ndx = i;
         break;
      }
   }
   return ndx;
}
