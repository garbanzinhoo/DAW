"use strict"
/*Exercici 1
let nradom = Math.floor(Math.random() * 100) + 1;
let intents = 0;
let encertat = false;

do{
    let endevinar = Number(prompt("Digues un numero:"));
    if (endevinar < nradom){
        alert("El número es mes gran");
        intents++;
    }else if (endevinar > nradom){
        alert("El numero es mes petit");
        intents++;
    }else{
        encertat = true
        alert("Correcte! El numero era el " + nradom +
            "\nL'has endevinat en " + intents + " intents"
        )
    }
}while(intents <= 7 && encertat === false);
*/
import { mitjanaArray, ordenarAscendent } from "./utils/validacions2.js";

let nAlumnes = Number(prompt("Digues quants alumnes sou"));
let notes = [];
let aprovats = 0;
let suspesos = 0;


// Demana una nota entre 0 i 10, amb com a molt 2 decimals (accepta "," o ".")
function demanarNota(){
    let text = prompt("Digues la nota:");
    while (text === null || !/^\d+([.,]\d{1,2})?$/.test(text.trim()) ||
           Number(text.trim().replace(",", ".")) > 10){
        alert("ERROR: la nota ha de ser entre 0 i 10, amb màxim 2 decimals.");
        text = prompt("Digues la nota:");
    }
    return Number(text.trim().replace(",", "."));
}

for (let i = 0; i < nAlumnes; i++){
    notes[i] = demanarNota();
}

function calculMitjana (array){
    let mitjana = 0;
    for (let i = 0; i < array.length; i++){
        mitjana += array[i];
    }
    mitjana = mitjana / notes.length;
    return mitjana
}
let nMitjana = calculMitjana(notes)


function nAlta(array){
    let notaAlta = array[0];
    for (let i = 1; i < array.length; i++){
        if (array[i] > notaAlta){
            notaAlta = array[i];
        }
    }
    return notaAlta;
}

let mesAlta = nAlta(notes)


function nBaixa(array){
    let notaBaixa = array[0];
    for (let i = 1; i < array.length; i++){
        if (array[i] < notaBaixa){
            notaBaixa = array[i];
        }
    }
    return notaBaixa;
}

let mesBaixa = nBaixa(notes);

function aprovatsSuspesos (array){
    for (let i = 0; i < array.length; i++){
        if (array[i] < 5){
            suspesos++;
        }else{
            aprovats++
        }
    }
    
}
aprovatsSuspesos(notes)

alert("La mitjana es de: " + nMitjana.toFixed(2) +
    "\nLa nota mes alta es: " + mesAlta +
    "\nLa nota mes baixa es: " + mesBaixa + 
    "\nNotes ordenades: " + ordenarAscendent(notes)
)