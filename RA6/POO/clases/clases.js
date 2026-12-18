class Animal {


  #edat;
  #pes;
  #color;

  constructor(nom, edat) {
    this.nom = nom;  //abans a la classe Gos
    this.edat = edat;  //abans a la classe Gos
    this.viu = true;  // atribut NOMÉS d'Animal
  }

  respirar() {
    console.log(`${this.nom} respira.`);
  }

  dormir() {
    console.log(`${this.nom} dorm...`);
  }

  esCadell() {  //abans a la classe Gos
    return this.edat < 2;
  }
  calculProfunditatOcea() {       //metode només per Peixos
    return this.profunditat;

  }

}

class Mamifer extends Animal {

  //atribut
  temperaturaCorporal;
  sexe;
  constructor(nom, edat) {
    super(nom, edat);
    this.temperaturaCorporal = 37;
  }


  alletar() {                   // mètode NOMÉS de Mamifer
    console.log(`${this.nom} alleta les cries.`);
  }

}

class Omnivor extends Mamifer {
  constructor(nom, edat) {
    super(nom, edat);
    this.dieta = "carn i vegetals";
  }

}

class Gos extends Mamifer {
  //atributs

  raca;
  nom;


  //mètodes

  bordar() {
    console.log(`${this.nom} diu: Guau!`);
  }

  aniversari() {
    this.edat++;
    console.log(`${this.nom} ja té ${this.edat} anys!`);
  }


  esCadell() {
    return this.edat < 2;
  }


}

//fora de la classe
const gos1 = new Gos("Rex", 3);
const gos2 = new Gos("Lluna", 5);

gos1.bordar();
gos2.aniversari();




