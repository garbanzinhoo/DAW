"use strict";

import { comprovaMenu, esBuit, ordenarArray, cercaBinaria } from "../../utils/validacions.js";

// ==========================================
// DADES DEL FESTIVAL
// ==========================================

const MIN = 0;
const MAX = 4;

// Menú principal
const MENU = "SOUNDWAVE\n" +
		"1 - Cercar artista\n" +
		"2 - Venda d'entrades\n" +
		"3 - Control del nivell acústic\n" +
		"0 - Sortir\n\n" +
		"Escull una opció:"

// Artistes
const GRUPS = [
	"Els Pèsols",
	"Miau Miau",
	"Pocavergonya",
	"La Truita",
	"Bum Bum",
	"Els Torrats",
	"Gat Fum",
	"Pijama",
	"Salsitxa",
	"Los Crocs",
	"Xafarranxo",
	"Els Mandrosos",
	"Patapam",
	"La Coliflor",
	"Bocamoll",
	"Trempera",
	"Els Punyets",
	"Fregits",
	"Ñam Ñam",
	"Cul de Sac"];

// Entrades venudes
// Format: tipus: import
const ENTRADES = [
	"General: 134",
	"VIP: 187",
	"Premium: 162",
	"General: 105",
	"Premium: 198",
	"VIP: 143",
	"General: 121",
	"VIP: 176",
	"Premium: 109",
	"General: 158",
	"Premium: 173",
	"VIP: 125",
	"General: 192",
	"VIP: 101",
	"Premium: 146",
	"General: 169",
	"Premium: 131",
	"VIP: 200",
	"General: 117",
	"VIP: 154"];

// Nivells acústics del recinte
const NIVELLS = [
	[72, 68, 65, 70, 74],
	[63, 40, 38, 42, 77],
	[69, 35, 50, 41, 66],
	[71, 73, 67, 75, 80]
];

// Estils musicals
const ESCENARIS = ["Principal", "Rock", "Electro", "Indie", "Acustic", "Dance"];

// Distàncies entre escenaris
const DISTANCIES = [
   [0, 40, 25, 30, 60, 50],
   [40, 0, 20, 35, 45, 25],
   [25, 20, 0, 15, 55, 20],
   [30, 35, 15, 0, 50, 30],
   [60, 45, 55, 50, 0, 40],
   [50, 25, 20, 30, 40, 0]
];

menu();

//--------------------FUNCIONS--------------------
function menu() {
	let opcio = 0;
	do {
		let text = prompt(MENU);
		// Si prem "Cancel·lar" sortim del programa
		if (text === null) {
			break;
		}
		// Si no escriu res, no ho convertim a número (Number("") seria 0 i sortiria)
		opcio = esBuit(text) ? -1 : Number(text);

		if (comprovaMenu(opcio, MIN, MAX)) {
			switch (opcio) {
				case 1: {
					cercarArtista(GRUPS)
					break;
				}
				case 2: {
					vendaEntrades(ENTRADES);
					break;
				}
				case 3: {
					nivellAcustic(NIVELLS);
					break;
				}
				case 0: {
					break;
				}
			}
		} else {
			alert("Introdueix una dada vàlida");
		}
	
	} while (opcio !== 0);
}






function cercarArtista (grups) {
	let nom = prompt("Quin artista vols cercar?");
	// Fem validacio
	if (esBuit(nom)) {
		alert("Has d'escriure un nom");
		return;
	}
	nom = nom.trim().toLowerCase(); //Passem a minuscules per buscar despres

	// Fem un nou array per posar els noms dels grups a minuscules
	let minuscules = [];
	for (let i = 0; i < grups.length; i++) {
		minuscules.push(grups[i].toLowerCase());
	}
	//Ordenem l'array
	let ordenats = ordenarArray(minuscules);

	//Fem la cerca binària
	if (cercaBinaria(ordenats, nom) === -1) {
		alert("L'artista no actua al festival");
	} else {
		alert("Sí que actua al festival");
	}
}



function vendaEntrades (matriu){
	let preuVip = 0;
	let preuGeneral = 0;
	let preuPremium = 0;

	for (let e of matriu){
		//Dividim les parts per saber el preu
		let parts = e.split(":");
		let tipus = parts[0]; //Assignem el tipus a la primera part
		let preu = Number(parts[1]); //El mateix per el preu a la segona part

		if (tipus === "VIP") {
			preuVip += preu;
		} else if (tipus === "General") {
			preuGeneral += preu;
		} else if (tipus === "Premium") {
			preuPremium += preu;
		}
	}

	alert("Import total per tipus d'entrada:\n" +
		"General: " + preuGeneral + " €\n" +
		"VIP: " + preuVip + " €\n" +
		"Premium: " + preuPremium + " €");
}



function nivellAcustic (matriu){ 
	let resultat = [];

	for (let i = 0; i < matriu.length; i++){
		for (let j = 0; j < matriu[0].length; j++){
			//Mirem la primera fila i l'ultima i les afegim
			if (i == 0 || i == matriu.length -1){
				resultat.push(matriu[i][j])
			//Mirem que la j sigui a la posició que volem per quan la i no sigui la primera ni l'ultima fila	
			}else if (j == 0 || j == matriu[0].length -1){
				resultat.push(matriu[i][j])
			}
		}
	}

	// Ordenem de petit a gran
	let ordenats = ordenarArray(resultat);

	// Comptem superen nivells superen els 75
	let superen = 0;
	for (let i = 0; i < ordenats.length; i++) {
		if (ordenats[i] > 75) {
			superen++;
		}
	}
	alert(ordenats + "\n" + "Nivells que superen els 75: " + superen);
}



