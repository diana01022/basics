/*
* NUUTUJAD
* Tarkvaras on vaja hoida meeles andmeid
* Andmete seeles hoidmiseks me kasutame muutujaid (ehk koht mälus)
millele on anname nime, et saaksime hiljem tema poole pöörduda
*
* Javascrript > coonst vs let.
* const = KONSTANT => väärtused, mida ei saa muuta.
* let = muutuja => väärtused, mida saab muuta.
* */

// Andmetüüp number (integer, sest täisarv)
const birthYear = 2009; 
let age = 16;

// Andmetüüp string. (Võib kasutada "", '', ``)
const personName  = "Diana Bohutska";

// Andmetüüp boolean (true/false)
const isStudent = true;

// Andmetüüp null
const emptyValue  = null;

// Konsoli logimiseks kasutame console.lob() meetodit.
age = 40;
console.log(age)