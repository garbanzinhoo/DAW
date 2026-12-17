"use strict";

/*
4 - Inventari de botiga  (★★★)

A partir de l'array INVENTARI, fes una web amb:
- un camp de codi i un camp de quantitat;
- "Entrada": suma la quantitat a l'estoc del producte amb aquest codi;
- "Venda": resta la quantitat, però només si n'hi ha prou (si no, avisa);
  si l'estoc arriba a 0, elimina el producte de l'array (splice);
- "Mostrar": mostra tot l'inventari.
Si el codi no existeix, avisa.
*/

// Si et cal, pots importar funcions de validacions:
// import { esBuit, esEnter, estaEntre } from "../../../utils/validacions.js";

const INVENTARI = [
    { codi: "A1", nom: "Llapis", estoc: 50 },
    { codi: "B2", nom: "Llibreta", estoc: 20 },
    { codi: "C3", nom: "Goma", estoc: 5 }
];
