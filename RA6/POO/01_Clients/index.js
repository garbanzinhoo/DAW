"use strict";

const CLIENTS = [
    {
        DNI: "123456789A",
        Nom: "Aitor",
        Telèfon: 777666555,
        email: "a.zoilo@sapalomera.cat",
    },
    {
        DNI: "987654321S",
        Nom: "Pep",
        Telèfon: 111222333,
        email: "p.pep@sapalomera.cat",
    },
    {
        DNI: "123459876D",
        Nom: "Sandra",
        Telèfon: 444555666,
        email: "s.ferndandez@sapalomera.cat",
    }
];

const dResultat = document.getElementById("resultat");

let text = "";
for (let i = 0; i < CLIENTS.length; i++) {
    text += " <br>" + "Client "+ (i+1) + " <br>" + 
    "DNI: " + CLIENTS[i].DNI + " <br>" + 
    "Nom: " + CLIENTS[i].Nom + " <br>" + 
    "Telèfon: " + CLIENTS[i].Telèfon + " <br>" + 
    "E-mail: " + CLIENTS[i].email + " <br>";
}
dResultat.innerHTML = text;