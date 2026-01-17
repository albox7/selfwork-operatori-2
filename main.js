

let anno_corrente = 2026;
const anno_di_nascita = 1990;
const limite_anni = 100;


// Calcolo l'età della persona
let age = anno_corrente - anno_di_nascita;


// Calcolo quanti anni mancano per compierne 100
let anni_mancanti = limite_anni - age;


console.log('Hai ' + age + ' anni e ti mancano ' + anni_mancanti + ' anni per compierne ' + limite_anni + '.')

