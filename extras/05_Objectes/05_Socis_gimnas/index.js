"use strict";

/*
5 - Socis del gimnàs  (★★★)

Gestiona els socis d'un gimnàs. Cada soci és { nom, dni, quota, actiu }.
- "Alta": afegeix un soci nou amb actiu = true.
  No es pot donar d'alta si el DNI ja existeix o si no té el format 8 dígits + 1 lletra
  (fes servir una regex).
- "Baixa": posa actiu = false al soci amb aquest DNI.
- "Actius": mostra només els socis actius.
- "Recaptació": mostra la suma de les quotes dels socis actius.
*/

// Si et cal, pots importar funcions de validacions:
// import { esBuit, esEnter, estaEntre } from "../../../utils/validacions.js";

const SOCIS = [
    { nom: "Laura", dni: "12345678A", quota: 30, actiu: true },
    { nom: "Marc", dni: "87654321B", quota: 25, actiu: false }
];
