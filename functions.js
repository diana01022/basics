/*
* Funktsionnid - arendaja poolt paika pandnud reeglite pandnud reeglite järgi sisendi (input) manipuleerimine, et saada tahetud väljund (output).
* Funktsioonid koosneb märksõnast function, parameetridest ja koodilokist.
* 
* Kui me tahame midagi funktsiooni seest tagastada, siis me peame kasutama return võtmesõna.
* Parameeter on kohahoidja, millele me saame kaasa anda ka algväärtuse.
* Parameetrid me kasutame funktsiooni sees.
*
* */

function calculateMyAge(birthYear = 2009) { 
const currentYear = new Date().getFullYear();  
return currentYear - birthYear;
}                    

const output = calculateMyAge(2009);
console.log(output);

/*
* IIFE - faili lugedes automaalselt kõivituv koodiplokk.
* */
(function() {
 console.log("See on IIFE(IIFE = Immediately Invoked Function Expression)");   
})();