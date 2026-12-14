"use strict";

/*
5 - Garatge

Crea un array (cotxes) amb 4 objectes. Cada cotxe ha de tenir: matrícula, marca,
model, any i quilòmetres.
Fes una web que:
1. Mostri tots els cotxes en una taula.
2. Tingui un camp per escriure una matrícula i un botó Cercar. Si la troba, mostra
   les dades d'aquell cotxe; si no, mostra un avís.
3. Tingui un botó Més quilòmetres que mostri el cotxe amb més quilòmetres.
4. Tingui un botó Antics que mostri només els cotxes de més de 10 anys
   (any actual - any > 10).
*/

const COTXES = [
   { matricula: "4088HKW", marca: "Renault", model: "Megane", any: 2013, km: 270000 },
   { matricula: "2345JHG", marca: "Fiat", model: "Punto", any: 2010, km: 70000 },
   { matricula: "9087YTR", marca: "Lamborghini", model: "Veneno", any: 2006, km: 900 },
   { matricula: "5140NBV", marca: "Ferrari", model: "488 Pista", any: 2018, km: 10000 }
];

// ===== Elements de la pàgina =====

const iMatricula = document.getElementById("matricula");
const bCercar = document.getElementById("cercar");
const bMostrar = document.getElementById("mostrar");
const bMesKm = document.getElementById("mesKm");
const bAntics = document.getElementById("antics");
const dResultat = document.getElementById("resultat");

// Connectem cada botó amb la seva funció
bCercar.addEventListener("click", cercarCotxe);
bMostrar.addEventListener("click", function () {
   mostrarCotxes(COTXES);
});
bMesKm.addEventListener("click", mostrarMesKm);
bAntics.addEventListener("click", mostrarAntics);

const CAPCALERA = "<tr><th>Matrícula</th><th>Marca</th><th>Model</th><th>Any</th><th>Km</th></tr>";
// ===== Funcions =====

// Mostra tots els cotxes en una taula
function mostrarCotxes(matriu) {
   let resultat = "<table>";
   resultat += "<tr><th>Matrícula</th><th>Marca</th><th>Model</th><th>Any</th><th>Quilòmetres</th></tr>";

   // Una fila per cada cotxe
   for (let i = 0; i < matriu.length; i++) {
      resultat += "<tr>";
      resultat += "<td>" + matriu[i].matricula + "</td>";
      resultat += "<td>" + matriu[i].marca + "</td>";
      resultat += "<td>" + matriu[i].model + "</td>";
      resultat += "<td>" + matriu[i].any + "</td>";
      resultat += "<td>" + matriu[i].km + "</td>";
      resultat += "</tr>";
   }

   resultat += "</table>";
   dResultat.innerHTML = resultat;
}

// Cerca el cotxe amb la matrícula escrita; si no hi és, mostra un avís
function cercarCotxe() {
   let matricula = iMatricula.value.trim().toUpperCase();
   let ndx = -1;

   // 1. Busquem la posició del cotxe 
   for (let i = 0; i < COTXES.length; i++) {
      if (COTXES[i].matricula == matricula) {
         ndx = i;
         break;
      }
   }

   // 2. Ara que els hem mirat tots, decidim
   if (ndx == -1) {
      alert("El cotxe no està registrat");
   } else {
      dResultat.innerHTML = "<table>" + CAPCALERA + filaCotxe(COTXES[ndx]) + "</table>";
   }
}


// Mostra el cotxe amb més quilòmetres
function mostrarMesKm() {
   let ndx = 0;                         // suposem que és el primer

   // Comparem amb la resta de cotxes
   for (let i = 1; i < COTXES.length; i++) {
      if (COTXES[i].km > COTXES[ndx].km) {
         ndx = i;                     // n'hem trobat un amb més km
      }
   }

   // Després del bucle, ja sabem quin és
   dResultat.innerHTML = "<table>" + CAPCALERA + filaCotxe(COTXES[ndx]) + "</table>";
}


// Mostra els cotxes de més de 10 anys
function mostrarAntics() {
   let anyActual = 2026;
   let resultat = "<table>" + CAPCALERA;   // capçalera UNA vegada, abans del bucle
   let trobats = 0;                         // comptador de cotxes antics

   for (let i = 0; i < COTXES.length; i++) {
      if (anyActual - COTXES[i].any > 10) {
         resultat += filaCotxe(COTXES[i]);   // afegim el cotxe
         trobats++;
      }
   }

   resultat += "</table>";

   // Fora del bucle: mostrem UNA vegada
   if (trobats == 0) {
      dResultat.innerHTML = "No hi ha cap cotxe de més de 10 anys";
   } else {
      dResultat.innerHTML = resultat;
   }
}

// Retorna la fila de la taula amb les dades d'UN cotxe
function filaCotxe(cotxe) {
   return "<tr>" +
      "<td>" + cotxe.matricula + "</td>" +
      "<td>" + cotxe.marca + "</td>" +
      "<td>" + cotxe.model + "</td>" +
      "<td>" + cotxe.any + "</td>" +
      "<td>" + cotxe.km + "</td>" +
      "</tr>";
}