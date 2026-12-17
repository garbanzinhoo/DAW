"use strict";

/*
3 - Pel·lícules  (★★☆)

Fes una web per consultar l'array PELLICULES:
- "Cercar": busca una pel·lícula pel títol (sense distingir majúscules) i mostra-la,
  o "No trobada";
- "Per gènere": mostra totes les pel·lícules del gènere triat al select;
- "Mitjana": mostra la puntuació mitjana de totes.
*/

// Si et cal, pots importar funcions de validacions:
// import { esBuit, esEnter, estaEntre } from "../../../utils/validacions.js";

const PELLICULES = [
    { titol: "Inception", genere: "ciència-ficció", any: 2010, puntuacio: 8.8 },
    { titol: "Coco", genere: "animació", any: 2017, puntuacio: 8.4 },
    { titol: "Interstellar", genere: "ciència-ficció", any: 2014, puntuacio: 8.7 },
    { titol: "Joker", genere: "drama", any: 2019, puntuacio: 8.4 },
    { titol: "Up", genere: "animació", any: 2009, puntuacio: 8.3 },
    { titol: "Whiplash", genere: "drama", any: 2014, puntuacio: 8.5 }
];
